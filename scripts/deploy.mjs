/**
 * 一键发布到 GitHub Pages（gh-pages 分支）。
 * 不依赖 GitHub Actions / workflow 权限，只需要一个带 repo 权限的 token。
 *
 * 用法：
 *   GITHUB_TOKEN=ghp_xxx node scripts/deploy.mjs
 * 或者本地已配置 git 凭据时直接 node scripts/deploy.mjs
 */
import { execSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const run = (command, cwd) => execSync(command, { stdio: 'inherit', cwd, shell: true })

const remote = execSync('git remote get-url origin', { encoding: 'utf8' }).trim()
const match = remote.match(/github\.com[:/]([^/]+)\/([^/.]+)/)
if (!match) throw new Error(`无法从 origin 解析 owner/repo：${remote}`)
const [, owner, repo] = match

const token = process.env.GITHUB_TOKEN
const pushUrl = token
  ? `https://x-access-token:${token}@github.com/${owner}/${repo}.git`
  : remote

console.log(`\n▸ 构建 ${owner}/${repo}`)
run('pnpm build')

const dir = mkdtempSync(join(tmpdir(), 'nexus-gh-pages-'))
cpSync('dist', dir, { recursive: true })
writeFileSync(join(dir, '.nojekyll'), '')

console.log(`\n▸ 发布到 gh-pages (${dir})`)
run('git init -b gh-pages', dir)
run('git add -A', dir)
run(
  'git -c user.name="nexus-deploy" -c user.email="deploy@nexus.local" commit -m "deploy: publish dist to gh-pages"',
  dir,
)
run(`git push -f "${pushUrl}" gh-pages`, dir)
rmSync(dir, { recursive: true, force: true })

console.log(`\n✓ 已发布：https://${owner}.github.io/${repo}/`)
