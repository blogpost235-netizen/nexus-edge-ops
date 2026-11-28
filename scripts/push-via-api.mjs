/**
 * 通过 GitHub Git Data API 推送提交（当 git 协议连不上 github.com 时使用）。
 * 只读取当前 HEAD 已跟踪的文件，按目录自底向上构建 tree。
 *
 * 用法：GITHUB_TOKEN=... node scripts/push-via-api.mjs
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const TOKEN = process.env.GITHUB_TOKEN
const OWNER = process.env.GH_OWNER ?? 'blogpost235-netizen'
const REPO = process.env.GH_REPO ?? 'nexus-edge-ops'
if (!TOKEN) throw new Error('missing GITHUB_TOKEN')

const api = async (path, init = {}) => {
  const response = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'User-Agent': 'nexus-push-script',
      ...(init.headers ?? {}),
    },
  })
  const text = await response.text()
  const body = text ? JSON.parse(text) : null
  if (!response.ok) {
    throw new Error(`${init.method ?? 'GET'} ${path} -> ${response.status}: ${text.slice(0, 400)}`)
  }
  return body
}

const git = (...args) =>
  execFileSync('git', args, { maxBuffer: 64 * 1024 * 1024 }).toString()

// 读取本地 HEAD 的作者信息，尽量让远端提交与本地一致
const raw = git('cat-file', '-p', 'HEAD')
const authorLine = raw.split('\n').find((line) => line.startsWith('author '))
const committerLine = raw.split('\n').find((line) => line.startsWith('committer '))
const message = raw.split('\n\n').slice(1).join('\n\n')

const parseIdent = (line) => {
  const match = line.match(/^(\w+) (.*) <(.*)> (\d+) ([+-]\d{4})$/)
  if (!match) throw new Error(`bad ident line: ${line}`)
  return { name: match[2], email: match[3], timestamp: Number(match[4]), tz: match[5] }
}

const toIso = ({ timestamp, tz }) => {
  const sign = tz[0] === '-' ? -1 : 1
  const offsetMinutes = sign * (Number(tz.slice(1, 3)) * 60 + Number(tz.slice(3, 5)))
  const local = new Date((timestamp + offsetMinutes * 60) * 1000)
  const pad = (v) => String(v).padStart(2, '0')
  return (
    `${local.getUTCFullYear()}-${pad(local.getUTCMonth() + 1)}-${pad(local.getUTCDate())}` +
    `T${pad(local.getUTCHours())}:${pad(local.getUTCMinutes())}:${pad(local.getUTCSeconds())}` +
    `${tz.slice(0, 3)}:${tz.slice(3, 5)}`
  )
}

const author = parseIdent(authorLine)
const committer = parseIdent(committerLine)

const files = git('ls-files', '-z').split('\0').filter(Boolean)
console.log(`tracked files: ${files.length}`)

// 1. blobs（限并发，避免被限流）
const blobs = new Map()
const queue = [...files]
const worker = async () => {
  while (queue.length > 0) {
    const path = queue.shift()
    const content = readFileSync(path)
    const sha = (
      await api(`/repos/${OWNER}/${REPO}/git/blobs`, {
        method: 'POST',
        body: JSON.stringify({ content: content.toString('base64'), encoding: 'base64' }),
      })
    ).sha
    blobs.set(path, sha)
    process.stdout.write(`blob ${path}\n`)
  }
}
await Promise.all(Array.from({ length: 6 }, worker))

// 2. 按目录自底向上建 tree
const root = { files: [], dirs: new Map() }
for (const path of files) {
  const parts = path.split('/')
  let node = root
  for (const part of parts.slice(0, -1)) {
    if (!node.dirs.has(part)) node.dirs.set(part, { files: [], dirs: new Map() })
    node = node.dirs.get(part)
  }
  node.files.push({ name: parts[parts.length - 1], sha: blobs.get(path), path })
}

const createTree = async (node) => {
  const entries = node.files.map((file) => ({
    path: file.name,
    mode: '100644',
    type: 'blob',
    sha: file.sha,
  }))
  for (const [name, child] of node.dirs) {
    const sha = await createTree(child)
    entries.push({ path: name, mode: '040000', type: 'tree', sha })
  }
  return (await api(`/repos/${OWNER}/${REPO}/git/trees`, { method: 'POST', body: JSON.stringify({ tree: entries }) }))
    .sha
}

const treeSha = await createTree(root)
console.log('root tree', treeSha)

// 3. commit（沿用本地 commit 的元信息，尽量保证 sha 一致）
const commit = await api(`/repos/${OWNER}/${REPO}/git/commits`, {
  method: 'POST',
  body: JSON.stringify({
    message,
    tree: treeSha,
    author: { name: author.name, email: author.email, date: toIso(author) },
    committer: { name: committer.name, email: committer.email, date: toIso(committer) },
  }),
})
console.log('commit', commit.sha, 'local head', git('rev-parse', 'HEAD').trim())

// 4. 创建/更新分支
try {
  await api(`/repos/${OWNER}/${REPO}/git/refs`, {
    method: 'POST',
    body: JSON.stringify({ ref: 'refs/heads/main', sha: commit.sha }),
  })
  console.log('branch main created')
} catch (error) {
  console.log('create ref failed, trying patch:', error.message.slice(0, 120))
  await api(`/repos/${OWNER}/${REPO}/git/refs/heads/main`, {
    method: 'PATCH',
    body: JSON.stringify({ sha: commit.sha, force: true }),
  })
  console.log('branch main updated')
}

await api(`/repos/${OWNER}/${REPO}`, {
  method: 'PATCH',
  body: JSON.stringify({ default_branch: 'main' }),
})
console.log('default branch set to main')
