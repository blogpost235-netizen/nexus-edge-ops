import{n as e,r as t,t as n}from"./index-DE8cNzKo.js";var r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,j=1029,M=1030,ee=1031,N=1033,P=33776,F=33777,I=33778,L=33779,te=35840,ne=35841,re=35842,ie=35843,ae=36196,R=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,z=36286,je=2300,Me=2301,Ne=2302,B=2303,Pe=2400,V=2401,H=2402,Fe=3200,Ie=`srgb`,Le=`srgb-linear`,Re=`linear`,ze=`srgb`,Be=7680,Ve=35044,He=2e3;function Ue(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function We(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ye(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xe(...e){let t=e.join(` `);t in qe||(qe[t]=!0,U(...e))}function Ze(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},$e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=1234567,nt=Math.PI/180,rt=180/Math.PI;function G(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function it(e,t){return(e%t+t)%t}function at(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ot(e,t,n){return e===t?0:(n-e)/(t-e)}function st(e,t,n){return(1-n)*e+n*t}function ct(e,t,n,r){return st(e,t,1-Math.exp(-n*r))}function lt(e,t=1){return t-Math.abs(it(e,t*2)-t)}function ut(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ft(e,t){return e+Math.floor(Math.random()*(t-e+1))}function pt(e,t){return e+Math.random()*(t-e)}function mt(e){return e*(.5-Math.random())}function ht(e){e!==void 0&&(tt=e);let t=tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gt(e){return e*nt}function _t(e){return e*rt}function vt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function yt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function xt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function St(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ct(e,t){if(t.constructor===Float32Array)return e;let n=St(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function wt(e,t){if(t.constructor===Float32Array)return e;let n=St(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Tt={DEG2RAD:nt,RAD2DEG:rt,generateUUID:G,clamp:K,euclideanModulo:it,mapLinear:at,inverseLerp:ot,lerp:st,damp:ct,pingpong:lt,smoothstep:ut,smootherstep:dt,randInt:ft,randFloat:pt,randFloatSpread:mt,seededRandom:ht,degToRad:gt,radToDeg:_t,isPowerOfTwo:vt,ceilPowerOfTwo:yt,floorPowerOfTwo:bt,setQuaternionFromProperEuler:xt,normalize:wt,denormalize:Ct},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ot.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ot.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dt.copy(this).projectOnVector(e),this.sub(Dt)}reflect(e){return this.sub(Dt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dt=new J,Ot=new Et,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Xe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(kt.makeScale(e,t)),this}rotate(e){return Xe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(kt.makeRotation(-e)),this}translate(e,t){return Xe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(kt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kt=new Y,At=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jt=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mt(){let e={enabled:!0,workingColorSpace:Le,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Nt(e.r),e.g=Nt(e.g),e.b=Nt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Pt(e.r),e.g=Pt(e.g),e.b=Pt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Re:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Le]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:At,fromXYZ:jt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:At,fromXYZ:jt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var X=Mt();function Nt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Pt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ft,It=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ft===void 0&&(Ft=Ge(`canvas`)),Ft.width=e.width,Ft.height=e.height;let t=Ft.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ft}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Nt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Nt(t[e]/255)*255):t[e]=Nt(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Lt=0,Rt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lt++}),this.uuid=G(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(zt(r[t].image)):e.push(zt(r[t]))}else e=zt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function zt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?It.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Bt=0,Vt=new J,Ht=class e extends $e{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=G(),this.name=``,this.source=new Rt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vt).x}get height(){return this.source.getSize(Vt).y}get depth(){return this.source.getSize(Vt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=300,Ht.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wt=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ht({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Rt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Gt=class extends Wt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kt=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qt=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Jt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Yt.setFromMatrixColumn(e,0).length(),i=1/Yt.setFromMatrixColumn(e,1).length(),a=1/Yt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zt,e,Qt)}lookAt(e,t,n){let r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),$t.crossVectors(n,tn),$t.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),$t.crossVectors(n,tn)),$t.normalize(),en.crossVectors(tn,$t),r[0]=$t.x,r[4]=en.x,r[8]=tn.x,r[1]=$t.y,r[5]=en.y,r[9]=tn.y,r[2]=$t.z,r[6]=en.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Yt.set(r[0],r[1],r[2]).length(),o=Yt.set(r[4],r[5],r[6]).length(),s=Yt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Xt.copy(this);let c=1/a,l=1/o,u=1/s;return Xt.elements[0]*=c,Xt.elements[1]*=c,Xt.elements[2]*=c,Xt.elements[4]*=l,Xt.elements[5]*=l,Xt.elements[6]*=l,Xt.elements[8]*=u,Xt.elements[9]*=u,Xt.elements[10]*=u,t.setFromRotationMatrix(Xt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yt=new J,Xt=new Jt,Zt=new J(0,0,0),Qt=new J(1,1,1),$t=new J,en=new J,tn=new J,nn=new Jt,rn=new Et,an=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rn.setFromEuler(this),this.setFromQuaternion(rn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER=`XYZ`;var on=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},sn=0,cn=new J,ln=new Et,un=new Jt,dn=new J,fn=new J,pn=new J,mn=new Et,hn=new J(1,0,0),gn=new J(0,1,0),_n=new J(0,0,1),vn={type:`added`},yn={type:`removed`},bn={type:`childadded`,child:null},xn={type:`childremoved`,child:null},Sn=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sn++}),this.uuid=G(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new an,r=new Et,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Y}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new on,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.multiply(ln),this}rotateOnWorldAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.premultiply(ln),this}rotateX(e){return this.rotateOnAxis(hn,e)}rotateY(e){return this.rotateOnAxis(gn,e)}rotateZ(e){return this.rotateOnAxis(_n,e)}translateOnAxis(e,t){return cn.copy(e).applyQuaternion(this.quaternion),this.position.add(cn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hn,e)}translateY(e){return this.translateOnAxis(gn,e)}translateZ(e){return this.translateOnAxis(_n,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dn.copy(e):dn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(fn,dn,this.up):un.lookAt(dn,fn,this.up),this.quaternion.setFromRotationMatrix(un),r&&(un.extractRotation(r.matrixWorld),ln.setFromRotationMatrix(un),this.quaternion.premultiply(ln.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vn),bn.child=e,this.dispatchEvent(bn),bn.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yn),xn.child=e,this.dispatchEvent(xn),xn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vn),bn.child=e,this.dispatchEvent(bn),bn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,e,pn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,mn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Sn.DEFAULT_UP=new J(0,1,0),Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},wn={type:`move`},Tn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},En={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Dn={h:0,s:0,l:0},On={h:0,s:0,l:0};function kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,X.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=X.workingColorSpace){return this.r=e,this.g=t,this.b=n,X.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=X.workingColorSpace){if(e=it(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=kn(i,r,e+1/3),this.g=kn(i,r,e),this.b=kn(i,r,e-1/3)}return X.colorSpaceToWorking(this,r),this}setStyle(e,t=Ie){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=En[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nt(e.r),this.g=Nt(e.g),this.b=Nt(e.b),this}copyLinearToSRGB(e){return this.r=Pt(e.r),this.g=Pt(e.g),this.b=Pt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return X.workingToColorSpace(An.copy(this),e),Math.round(K(An.r*255,0,255))*65536+Math.round(K(An.g*255,0,255))*256+Math.round(K(An.b*255,0,255))}getHexString(e=Ie){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=X.workingColorSpace){X.workingToColorSpace(An.copy(this),t);let n=An.r,r=An.g,i=An.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=X.workingColorSpace){return X.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Ie){X.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,r=An.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(On);let n=st(Dn.h,On.h,t),r=st(Dn.s,On.s,t),i=st(Dn.l,On.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Z;Z.NAMES=En;var jn=class extends Sn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mn=new J,Nn=new J,Pn=new J,Fn=new J,In=new J,Ln=new J,Rn=new J,zn=new J,Bn=new J,Vn=new J,Hn=new Ut,Un=new Ut,Wn=new Ut,Gn=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Mn.subVectors(e,t),r.cross(Mn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Mn.subVectors(r,t),Nn.subVectors(n,t),Pn.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(Nn),s=Mn.dot(Pn),c=Nn.dot(Nn),l=Nn.dot(Pn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Fn)!==null&&Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Fn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Fn.x),s.addScaledVector(a,Fn.y),s.addScaledVector(o,Fn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Hn.setScalar(0),Un.setScalar(0),Wn.setScalar(0),Hn.fromBufferAttribute(e,t),Un.fromBufferAttribute(e,n),Wn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Hn,i.x),a.addScaledVector(Un,i.y),a.addScaledVector(Wn,i.z),a}static isFrontFacing(e,t,n,r){return Mn.subVectors(n,t),Nn.subVectors(e,t),Mn.cross(Nn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),Mn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;In.subVectors(r,n),Ln.subVectors(i,n),zn.subVectors(e,n);let s=In.dot(zn),c=Ln.dot(zn);if(s<=0&&c<=0)return t.copy(n);Bn.subVectors(e,r);let l=In.dot(Bn),u=Ln.dot(Bn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(In,a);Vn.subVectors(e,i);let f=In.dot(Vn),p=Ln.dot(Vn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ln,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Rn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Rn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(In,a).addScaledVector(Ln,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Jn):Jn.fromBufferAttribute(r,t),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Yn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Yn.copy(e.boundingBox)),Yn.applyMatrix4(e.matrixWorld),this.union(Yn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),rr.subVectors(this.max,nr),Xn.subVectors(e.a,nr),Zn.subVectors(e.b,nr),Qn.subVectors(e.c,nr),$n.subVectors(Zn,Xn),er.subVectors(Qn,Zn),tr.subVectors(Xn,Qn);let t=[0,-$n.z,$n.y,0,-er.z,er.y,0,-tr.z,tr.y,$n.z,0,-$n.x,er.z,0,-er.x,tr.z,0,-tr.x,-$n.y,$n.x,0,-er.y,er.x,0,-tr.y,tr.x,0];return!or(t,Xn,Zn,Qn,rr)||(t=[1,0,0,0,1,0,0,0,1],!or(t,Xn,Zn,Qn,rr))?!1:(ir.crossVectors($n,er),t=[ir.x,ir.y,ir.z],or(t,Xn,Zn,Qn,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new J,new J,new J,new J,new J,new J,new J,new J],Jn=new J,Yn=new Kn,Xn=new J,Zn=new J,Qn=new J,$n=new J,er=new J,tr=new J,nr=new J,rr=new J,ir=new J,ar=new J;function or(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ar.fromArray(e,a);let o=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),s=t.dot(ar),c=n.dot(ar),l=r.dot(ar);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var sr=new J,cr=new q,lr=0,ur=class extends $e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ve,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:St(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix4(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyNormalMatrix(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.transformDirection(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.array):Math.round(e*t)}},dr=class extends ur{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fr=class extends ur{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pr=class extends ur{constructor(e,t,n){super(new Float32Array(e),t,n)}},mr=new Kn,hr=new J,gr=new J,_r=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(gr)),this.expandByPoint(hr.copy(e.center).sub(gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vr=0,yr=new Jt,br=new Sn,xr=new J,Sr=new Kn,Cr=new Kn,wr=new J,Tr=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=G(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ue(e)?fr:dr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yr.makeRotationFromQuaternion(e),this.applyMatrix4(yr),this}rotateX(e){return yr.makeRotationX(e),this.applyMatrix4(yr),this}rotateY(e){return yr.makeRotationY(e),this.applyMatrix4(yr),this}rotateZ(e){return yr.makeRotationZ(e),this.applyMatrix4(yr),this}translate(e,t,n){return yr.makeTranslation(e,t,n),this.applyMatrix4(yr),this}scale(e,t,n){return yr.makeScale(e,t,n),this.applyMatrix4(yr),this}lookAt(e){return br.lookAt(e),br.updateMatrix(),this.applyMatrix4(br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new pr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sr.setFromBufferAttribute(n),this.morphTargetsRelative?(wr.addVectors(this.boundingBox.min,Sr.min),this.boundingBox.expandByPoint(wr),wr.addVectors(this.boundingBox.max,Sr.max),this.boundingBox.expandByPoint(wr)):(this.boundingBox.expandByPoint(Sr.min),this.boundingBox.expandByPoint(Sr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(Sr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cr.setFromBufferAttribute(n),this.morphTargetsRelative?(wr.addVectors(Sr.min,Cr.min),Sr.expandByPoint(wr),wr.addVectors(Sr.max,Cr.max),Sr.expandByPoint(wr)):(Sr.expandByPoint(Cr.min),Sr.expandByPoint(Cr.max))}Sr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wr.fromBufferAttribute(a,t),o&&(xr.fromBufferAttribute(e,t),wr.add(xr)),r=Math.max(r,n.distanceToSquared(wr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ur(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ur(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wr.fromBufferAttribute(e,t),wr.normalize(),e.setXYZ(t,wr.x,wr.y,wr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ur(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ve,this.updateRanges=[],this.version=0,this.uuid=G()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=G()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Or=new J,kr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:St(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix4(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyNormalMatrix(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.transformDirection(e),this.setXYZ(t,Or.x,Or.y,Or.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Je(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ur(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Je(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.data.array):Math.round(e*t)}},Ar=new J,jr=new J,Mr=new Y,Nr=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ar.subVectors(n,t).cross(jr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ar),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mr.getNormalMatrix(e),r=this.coplanarPoint(Ar).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pr=0,Fr=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pr++}),this.uuid=G(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Nr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ir=class extends Fr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Z(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,Rr=new J,zr=new J,Br=new J,Vr=new q,Hr=new q,Ur=new Jt,Wr=new J,Gr=new J,Kr=new J,qr=new q,Jr=new q,Yr=new q,Xr=class extends Sn{constructor(e=new Ir){if(super(),this.isSprite=!0,this.type=`Sprite`,Lr===void 0){Lr=new Tr;let e=new Er(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute(`position`,new kr(e,3,0,!1)),Lr.setAttribute(`uv`,new kr(e,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),zr.setFromMatrixScale(this.matrixWorld),Ur.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Br.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Zr(Wr.set(-.5,-.5,0),Br,a,zr,r,i),Zr(Gr.set(.5,-.5,0),Br,a,zr,r,i),Zr(Kr.set(.5,.5,0),Br,a,zr,r,i),qr.set(0,0),Jr.set(1,0),Yr.set(1,1);let o=e.ray.intersectTriangle(Wr,Gr,Kr,!1,Rr);if(o===null&&(Zr(Gr.set(-.5,.5,0),Br,a,zr,r,i),Jr.set(0,1),o=e.ray.intersectTriangle(Wr,Kr,Gr,!1,Rr),o===null))return;let s=e.ray.origin.distanceTo(Rr);s<e.near||s>e.far||t.push({distance:s,point:Rr.clone(),uv:Gn.getInterpolation(Rr,Wr,Gr,Kr,qr,Jr,Yr,new q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Zr(e,t,n,r,i,a){Vr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Hr.copy(Vr):(Hr.x=a*Vr.x-i*Vr.y,Hr.y=i*Vr.x+a*Vr.y),e.copy(t),e.x+=Hr.x,e.y+=Hr.y,e.applyMatrix4(Ur)}var Qr=new J,$r=new J,ei=new J,ti=new J,ni=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qr.copy(this.origin).addScaledVector(this.direction,t),Qr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$r.copy(e).add(t).multiplyScalar(.5),ei.copy(t).sub(e).normalize(),ti.copy(this.origin).sub($r);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ei),o=ti.dot(this.direction),s=-ti.dot(ei),c=ti.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($r).addScaledVector(ei,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qr.subVectors(e.center,this.origin);let n=Qr.dot(this.direction),r=Qr.dot(Qr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,I=T-N*D,L=E-P*D,te=O-N*A,ne=k-P*A,re=j-N*ee,ie=M-P*ee,ae=re*ne-ie*te,R=I*ie-L*re,oe=te*L-ne*I;if(r){if(ae<0||R<0||oe<0)return null}else if((ae<0||R<0||oe<0)&&(ae>0||R>0||oe>0))return null;let se=ae+R+oe;if(se===0)return null;let ce=F*(ae*D+R*A+oe*ee);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends Fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ii=new Jt,ai=new ni,oi=new _r,si=new J,ci=new J,li=new J,ui=new J,di=new J,fi=new J,pi=new J,mi=new J,hi=class extends Sn{constructor(e=new Tr,t=new ri){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(di.fromBufferAttribute(s,e),a?fi.addScaledVector(di,r):fi.addScaledVector(di.sub(t),r))}t.add(fi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oi.copy(n.boundingSphere),oi.applyMatrix4(i),ai.copy(e.ray).recast(e.near),oi.containsPoint(ai.origin)===!1&&(ai.intersectSphere(oi,si)===null||ai.origin.distanceToSquared(si)>(e.far-e.near)**2)||(ii.copy(i).invert(),ai.copy(e.ray).applyMatrix4(ii),(n.boundingBox===null||ai.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=_i(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=_i(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=_i(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=_i(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;mi.copy(s),mi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(mi);return l<n.near||l>n.far?null:{distance:l,point:mi.clone(),object:e}}function _i(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ci),e.getVertexPosition(c,li),e.getVertexPosition(l,ui);let u=gi(e,t,n,r,ci,li,ui,pi);if(u){let e=new J;Gn.getBarycoord(pi,ci,li,ui,e),i&&(u.uv=Gn.getInterpolatedAttribute(i,s,c,l,e,new q)),a&&(u.uv1=Gn.getInterpolatedAttribute(a,s,c,l,e,new q)),o&&(u.normal=Gn.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};Gn.getNormal(ci,li,ui,t.normal),u.face=t,u.barycoord=e}return u}var vi=class extends Ht{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yi=new _r,bi=new q(.5,.5),xi=new J,Si=class{constructor(e=new Nr,t=new Nr,n=new Nr,r=new Nr,i=new Nr,a=new Nr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=He,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476+bi.distanceTo(e.center),yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xi.x=r.normal.x>0?e.max.x:e.min.x,xi.y=r.normal.y>0?e.max.y:e.min.y,xi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new Jt,wi=class e{constructor(){this.coordinateSystem=He,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ci.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Si),n[e].setFromProjectionMatrix(Ci,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Si),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ti=class extends Fr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ei=new J,Di=new J,Oi=new Jt,ki=new ni,Ai=new _r,ji=new J,Mi=new J,Ni=class extends Sn{constructor(e=new Tr,t=new Ti){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ei.fromBufferAttribute(t,e-1),Di.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ei.distanceTo(Di);e.setAttribute(`lineDistance`,new pr(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ai.copy(n.boundingSphere),Ai.applyMatrix4(r),Ai.radius+=i,e.ray.intersectsSphere(Ai)===!1)return;Oi.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Oi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Pi(this,e,ki,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Pi(this,e,ki,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Pi(this,e,ki,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Pi(this,e,ki,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Pi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ei.fromBufferAttribute(s,i),Di.fromBufferAttribute(s,a),n.distanceSqToSegment(Ei,Di,ji,Mi)>r)return;ji.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ji);if(!(c<t.near||c>t.far))return{distance:c,point:Mi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Fi=new J,Ii=new J,Li=class extends Ni{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Fi.fromBufferAttribute(t,e),Ii.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Fi.distanceTo(Ii);e.setAttribute(`lineDistance`,new pr(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ri=class extends Fr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zi=new Jt,Bi=new ni,Vi=new _r,Hi=new J,Ui=class extends Sn{constructor(e=new Tr,t=new Ri){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vi.copy(n.boundingSphere),Vi.applyMatrix4(r),Vi.radius+=i,e.ray.intersectsSphere(Vi)===!1)return;zi.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(zi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Hi.fromBufferAttribute(l,n),Wi(Hi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Hi.fromBufferAttribute(l,a),Wi(Hi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Wi(e,t,n,r,i,a,o){let s=Bi.distanceSqToPoint(e);if(s<n){let n=new J;Bi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gi=class extends Ht{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ki=class extends Ht{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class extends Ht{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ji=class extends qi{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yi=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class e extends Tr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new pr(c,3)),this.setAttribute(`normal`,new pr(l,3)),this.setAttribute(`uv`,new pr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zi=class e extends Tr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new pr(p,3)),this.setAttribute(`normal`,new pr(m,3)),this.setAttribute(`uv`,new pr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Qi=class e extends Tr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new pr(p,3)),this.setAttribute(`normal`,new pr(m,3)),this.setAttribute(`uv`,new pr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $i(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ta(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ta(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ea(e){let t={};for(let n=0;n<e.length;n++){let r=$i(e[n]);for(let e in r)t[e]=r[e]}return t}function ta(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function na(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ra(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:X.workingColorSpace}var ia={clone:$i,merge:ea},aa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sa=class extends Fr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aa,this.fragmentShader=oa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=na(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ut().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ca=class extends sa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},la=class extends Fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Fe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends Fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function da(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ma=class extends pa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case V:i=e,o=2*t-n;break;case H:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case V:a=e,s=2*n-t;break;case H:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ha=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ga=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_a=class extends pa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ba(n,t,g,y,r);i[p]=va(x,o,_,b,m)}return i}};function va(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ya(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ba(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=va(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ya(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fa(e.settings)&&(n.settings={inTangents:da(e.settings.inTangents,Array),outTangents:da(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth;break;case B:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return B}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fa(this.settings)&&(Sa(this.settings.inTangents,e),Sa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fa(this.settings)&&(Ca(this.settings.inTangents,e),Ca(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&We(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ca(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xa.prototype.ValueTypeName=``,xa.prototype.TimeBufferType=Float32Array,xa.prototype.ValueBufferType=Float32Array,xa.prototype.DefaultInterpolation=Me;var wa=class extends xa{constructor(e,t,n){super(e,t,n)}};wa.prototype.ValueTypeName=`bool`,wa.prototype.ValueBufferType=Array,wa.prototype.DefaultInterpolation=je,wa.prototype.InterpolantFactoryMethodLinear=void 0,wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName=`color`;var Ea=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}};Ea.prototype.ValueTypeName=`number`;var Da=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Et.slerpFlat(i,0,a,c-o,a,c,s);return i}},Oa=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName=`quaternion`,Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends xa{constructor(e,t,n){super(e,t,n)}};ka.prototype.ValueTypeName=`string`,ka.prototype.ValueBufferType=Array,ka.prototype.DefaultInterpolation=je,ka.prototype.InterpolantFactoryMethodLinear=void 0,ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName=`vector`;var ja=new J,Ma=new Et,Na=new J,Pa=class extends Sn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ja,Ma,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ma,Na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fa=new J,Ia=new q,La=new q,Ra=class extends Pa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z)}getViewSize(e,t){return this.getViewBounds(e,Ia,La),t.subVectors(La,Ia)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},za=class extends Pa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ba=-90,Va=1,Ha=class extends Sn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ra(Ba,Va,e,t);r.layers=this.layers,this.add(r);let i=new Ra(Ba,Va,e,t);i.layers=this.layers,this.add(i);let a=new Ra(Ba,Va,e,t);a.layers=this.layers,this.add(a);let o=new Ra(Ba,Va,e,t);o.layers=this.layers,this.add(o);let s=new Ra(Ba,Va,e,t);s.layers=this.layers,this.add(s);let c=new Ra(Ba,Va,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ua=class extends Ra{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wa=`\\[\\]\\.:\\/`,Ga=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ka=`[^\\[\\]\\.:\\/]`,qa=`[^`+Wa.replace(`\\.`,``)+`]`,Ja=`((?:WC+[\\/:])*)`.replace(`WC`,Ka),Ya=`(WCOD+)?`.replace(`WCOD`,qa),Xa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ka),Za=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ka),Qa=RegExp(`^`+Ja+Ya+Xa+Za+`$`),$a=[`material`,`materials`,`bones`,`map`],eo=class{constructor(e,t,n){let r=n||to.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},to=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ga,``)}static parseTrackName(e){let t=Qa.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);$a.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};to.Composite=eo,to.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},to.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},to.prototype.GetterByBindingType=[to.prototype._getValue_direct,to.prototype._getValue_array,to.prototype._getValue_arrayElement,to.prototype._getValue_toArray],to.prototype.SetterByBindingTypeAndVersioning=[[to.prototype._setValue_direct,to.prototype._setValue_direct_setNeedsUpdate,to.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[to.prototype._setValue_array,to.prototype._setValue_array_setNeedsUpdate,to.prototype._setValue_array_setMatrixWorldNeedsUpdate],[to.prototype._setValue_arrayElement,to.prototype._setValue_arrayElement_setNeedsUpdate,to.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[to.prototype._setValue_fromArray,to.prototype._setValue_fromArray_setNeedsUpdate,to.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function no(e,t,n,r){let i=ro(r);switch(n){case T:return e*t;case A:case j:return e*t/i.components*i.byteLength;case M:case ee:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case te:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case R:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case z:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ro(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function io(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ao(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},oo={basic:{uniforms:ea([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:ea([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:ea([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:ea([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:ea([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Z(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:ea([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:ea([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:ea([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:ea([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:ea([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:ea([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:ea([$.common,$.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:ea([$.lights,$.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};oo.physical={uniforms:ea([oo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var so={r:0,b:0,g:0},co=new Jt,lo=new Y;lo.set(-1,0,0,0,1,0,0,0,1);function uo(e,t,n,r,i,a){let o=new Z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new hi(new Xi(1,1,1),new sa({name:`BackgroundCubeMaterial`,uniforms:$i(oo.backgroundCube.uniforms),vertexShader:oo.backgroundCube.vertexShader,fragmentShader:oo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(co.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lo),l.material.toneMapped=X.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hi(new Zi(2,2),new sa({name:`BackgroundMaterial`,uniforms:$i(oo.background.uniforms),vertexShader:oo.background.vertexShader,fragmentShader:oo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=X.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(so,ra(e)),n.buffers.color.setClear(so.r,so.g,so.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function fo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function po(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ho(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Nr,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var go=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Gi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Xi(5,5,5),i=new sa({name:`CubemapFromEquirect`,uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new Ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_o=256,vo=3,yo=20,bo=256,xo=16,So=3,Co=new J,wo=new Z,To=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ha(1,10,null),this._boxMesh=new hi(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Co}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wo));let h=new Ha(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_o,bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_o:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eo(e,!1,!1),n=Math.log2(e)-vo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Oo(),this._integrationMaterial=ko());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-So)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ao());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Eo(e,t,n){return new go(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:Le,depthBuffer:n})}function Do(e,t,n){return new sa({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Oo(){return Do(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ko(){return Do(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xo}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ao(){return Do(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jo(){return Do(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mo(){return Do(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function No(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new go(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new To(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new To(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Po(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Fo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?fr:dr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Io(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Lo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ro(e,t,n){let r=new WeakMap,i=new Ut;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Kt(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function zo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Bo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Vo(e,t,n,r,i,a){let o=new Gt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Tr;u.setAttribute(`position`,new pr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new pr([0,2,0,0,2,0],2));let d=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new hi(u,d),p=new za(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Gt(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new Gt(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new qi(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},X.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Bo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ho=new Ht,Uo=new qi(1,1),Wo=new Ji(1),Go=new Kt,Ko=new qt,qo=new Gi,Jo=[],Yo=[],Xo=new Float32Array(16),Zo=new Float32Array(9),Qo=new Float32Array(4);function $o(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Jo[i];if(a===void 0&&(a=new Float32Array(i),Jo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function es(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ts(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ns(e,t){let n=Yo[t];n===void 0&&(n=new Int32Array(t),Yo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(es(n,t))return;e.uniform2fv(this.addr,t),ts(n,t)}}function as(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(es(n,t))return;e.uniform3fv(this.addr,t),ts(n,t)}}function os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(es(n,t))return;e.uniform4fv(this.addr,t),ts(n,t)}}function ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(es(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ts(n,t)}else{if(es(n,r))return;Qo.set(r),e.uniformMatrix2fv(this.addr,!1,Qo),ts(n,r)}}function cs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(es(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ts(n,t)}else{if(es(n,r))return;Zo.set(r),e.uniformMatrix3fv(this.addr,!1,Zo),ts(n,r)}}function ls(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(es(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ts(n,t)}else{if(es(n,r))return;Xo.set(r),e.uniformMatrix4fv(this.addr,!1,Xo),ts(n,r)}}function us(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(es(n,t))return;e.uniform2iv(this.addr,t),ts(n,t)}}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(es(n,t))return;e.uniform3iv(this.addr,t),ts(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(es(n,t))return;e.uniform4iv(this.addr,t),ts(n,t)}}function ms(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(es(n,t))return;e.uniform2uiv(this.addr,t),ts(n,t)}}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(es(n,t))return;e.uniform3uiv(this.addr,t),ts(n,t)}}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(es(n,t))return;e.uniform4uiv(this.addr,t),ts(n,t)}}function vs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ys(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?vs(Uo):Ho,n.setTexture2D(t||a,i)}function bs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ko,i)}function xs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?vs(Wo):qo,n.setTextureCube(t||a,i)}function Ss(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Go,i)}function Cs(e){switch(e){case 5126:return rs;case 35664:return is;case 35665:return as;case 35666:return os;case 35674:return ss;case 35675:return cs;case 35676:return ls;case 5124:case 35670:return us;case 35667:case 35671:return ds;case 35668:case 35672:return fs;case 35669:case 35673:return ps;case 5125:return ms;case 36294:return hs;case 36295:return gs;case 36296:return _s;case 35678:case 36198:case 36298:case 36306:case 35682:return ys;case 35679:case 36299:case 36307:return bs;case 35680:case 36300:case 36308:case 36293:return xs;case 36289:case 36303:case 36311:case 36292:return Ss}}function ws(e,t){e.uniform1fv(this.addr,t)}function Ts(e,t){let n=$o(t,this.size,2);e.uniform2fv(this.addr,n)}function Es(e,t){let n=$o(t,this.size,3);e.uniform3fv(this.addr,n)}function Ds(e,t){let n=$o(t,this.size,4);e.uniform4fv(this.addr,n)}function Os(e,t){let n=$o(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ks(e,t){let n=$o(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function As(e,t){let n=$o(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function js(e,t){e.uniform1iv(this.addr,t)}function Ms(e,t){e.uniform2iv(this.addr,t)}function Ns(e,t){e.uniform3iv(this.addr,t)}function Ps(e,t){e.uniform4iv(this.addr,t)}function Fs(e,t){e.uniform1uiv(this.addr,t)}function Is(e,t){e.uniform2uiv(this.addr,t)}function Ls(e,t){e.uniform3uiv(this.addr,t)}function Rs(e,t){e.uniform4uiv(this.addr,t)}function zs(e,t,n){let r=this.cache,i=t.length,a=ns(n,i);es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?vs(Uo):Ho;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Bs(e,t,n){let r=this.cache,i=t.length,a=ns(n,i);es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ko,a[e])}function Vs(e,t,n){let r=this.cache,i=t.length,a=ns(n,i);es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?vs(Wo):qo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Hs(e,t,n){let r=this.cache,i=t.length,a=ns(n,i);es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Go,a[e])}function Us(e){switch(e){case 5126:return ws;case 35664:return Ts;case 35665:return Es;case 35666:return Ds;case 35674:return Os;case 35675:return ks;case 35676:return As;case 5124:case 35670:return js;case 35667:case 35671:return Ms;case 35668:case 35672:return Ns;case 35669:case 35673:return Ps;case 5125:return Fs;case 36294:return Is;case 36295:return Ls;case 36296:return Rs;case 35678:case 36198:case 36298:case 36306:case 35682:return zs;case 35679:case 36299:case 36307:return Bs;case 35680:case 36300:case 36308:case 36293:return Vs;case 36289:case 36303:case 36311:case 36292:return Hs}}var Ws=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cs(t.type)}},Gs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Us(t.type)}},Ks=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},qs=/(\w+)(\])?(\[|\.)?/g;function Js(e,t){e.seq.push(t),e.map[t.id]=t}function Ys(e,t,n){let r=e.name,i=r.length;for(qs.lastIndex=0;;){let a=qs.exec(r),o=qs.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Js(n,l===void 0?new Ws(s,e,t):new Gs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ks(s),Js(n,e)),n=e}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ys(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Zs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Qs=37297,$s=0;function ec(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tc=new Y;function nc(e){X._getMatrix(tc,X.workingColorSpace,e);let t=`mat3( ${tc.elements.map(e=>e.toFixed(4))} )`;switch(X.getTransfer(e)){case Re:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ec(e.getShaderSource(t),r)}return i}function ic(e,t){let n=nc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ac={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function oc(e,t){let n=ac[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var sc=new J;function cc(){return X.getLuminanceCoefficients(sc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sc.x.toFixed(4)}, ${sc.y.toFixed(4)}, ${sc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function lc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fc).join(`
`)}function uc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function dc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fc(e){return e!==``}function pc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hc=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(e){return e.replace(hc,_c)}function _c(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gc(n)}var vc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(e){return e.replace(vc,bc)}function bc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Sc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Cc(e){return Sc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var wc={302:`ENVMAP_MODE_REFRACTION`};function Tc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:wc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ec={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Dc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ec[e.combine]||`ENVMAP_BLENDING_NONE`}function Oc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Cc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Tc(n),d=Dc(n),f=lc(n),p=uc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fc).join(`
`),g.length>0&&(g+=`
`)):(h=[xc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fc).join(`
`),g=[xc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:oc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,ic(`linearToOutputTexel`,n.outputColorSpace),cc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fc).join(`
`)),o=gc(o),o=pc(o,n),o=mc(o,n),s=gc(s),s=pc(s,n),s=mc(s,n),o=yc(o),s=yc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Zs(i,i.VERTEX_SHADER,v),x=Zs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rc(i,b,`vertex`),n=rc(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Xs(i,m),w=dc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Qs)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$s++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var kc=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jc(e),t.set(e,n)),n}},jc=class{constructor(e){this.id=kc++,this.code=e,this.usedTimes=0}};function Mc(e){return e===1030||e===37490||e===36285}function Nc(e,t,n,r,i,a){let o=new on,s=new Ac,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=oo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,R=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=me&&!!i.transmissionMap,Oe=me&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:X.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?B.length-1:null,envMapSize:I?B[0].width:null,aoMap:L,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&Mc(i.normalMap.format),metalnessMap:R,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&X.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&X.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=oo[t];n=ia.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Oc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Pc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Fc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ic(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Lc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Fc),r.length>1&&r.sort(t||Ic),i.length>1&&i.sort(t||Ic)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Rc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Lc,e.set(t,[i])):n>=r.length?(i=new Lc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function zc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Z};break;case`SpotLight`:n={position:new J,direction:new J,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Bc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Vc=0;function Hc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Uc(e){let t=new zc,n=Bc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Jt,o=new Jt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Hc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Vc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Wc(e){let t=new Uc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Gc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Wc(e),t.set(n,[a])):r>=i.length?(a=new Wc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jc=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Yc=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Xc=new Jt,Zc=new J,Qc=new J;function $c(e,t,n){let r=new Si,i=new q,a=new q,s=new Ut,c=new la,u=new ua,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new sa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:Kc,fragmentShader:qc}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Tr;g.setAttribute(`position`,new ur(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new hi(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Gt(i.x,i.y,{format:M,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new qi(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new go(i.x),p.map.depthTexture=new Ji(i.x,_)):(p.map=new Gt(i.x,i.y),p.map.depthTexture=new qi(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Zc.setFromMatrixPosition(d.matrixWorld),e.position.copy(Zc),Qc.copy(e.position),Qc.add(Jc[t]),e.up.copy(Yc[t]),e.lookAt(Qc),e.updateMatrixWorld(),n.makeTranslation(-Zc.x,-Zc.y,-Zc.z),Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Gt(i.x,i.y,{format:M,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function el(e,t){function n(){let t=!1,n=new Ut,r=null,i=new Ut(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),ee=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),ee=N>=1);let F=null,I={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Ut().fromArray(L),re=new Ut().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),R(e.CULL_FACE),fe(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?oe(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ve(t){t?R(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function be(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function xe(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function B(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function H(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:V,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:H}}function tl(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new q,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ge(`canvas`)}function D(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Re:X.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){te(e.target)}function L(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,I),F(e),re(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,L),F(e),ae(e)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ie(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ae(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&te(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let R=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,r){let i=f.get(t);if(t.isVideoTexture&&Te(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function ce(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?_e(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let le={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},ue={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=pe(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=X.getPrimaries(X.workingColorSpace),i=r.colorSpace===``?null:X.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let t=D(r.image,!1,p.maxTextureSize);t=Ee(r,t);let l=m.convert(r.format,r.colorSpace),u=m.convert(r.type),d=M(r.internalFormat,l,u,r.normalized,r.colorSpace,r.isVideoTexture);fe(a,r);let f,h=r.mipmaps,g=r.isVideoTexture!==!0,_=c.__version===void 0||o===!0,v=s.dataReady,y=N(r,t);if(r.isDepthTexture)d=ee(r.format===k,r.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,d,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,l,u,null));else if(r.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,d,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,u,f.data):n.texImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,l,u,f.data);r.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height),v&&he(r,t,l,u)):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,l,u,t.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,d,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(f=h[i],r.format!==1023){if(l!==null){if(g){if(v){if(r.layerUpdates.size>0){let t=no(f.width,f.height,r.format,r.type);for(let a of r.layerUpdates){let r=f.data.subarray(a*t/f.data.BYTES_PER_ELEMENT,(a+1)*t/f.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,f.width,f.height,1,l,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,f.width,f.height,t.depth,l,f.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,d,f.width,f.height,t.depth,0,f.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,f.width,f.height,t.depth,l,u,f.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,d,f.width,f.height,t.depth,0,l,u,f.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,d,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)f=h[t],r.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,u,f.data):n.texImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,l,u,f.data):l===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,f.data):n.compressedTexImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,f.data)}}else if(r.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,d,t.width,t.height,t.depth),v){if(r.layerUpdates.size>0){let i=no(t.width,t.height,r.format,r.type);for(let a of r.layerUpdates){let r=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,l,u,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,l,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,d,t.width,t.height,t.depth,0,l,u,t.data)}else if(r.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,d,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,l,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,d,t.width,t.height,t.depth,0,l,u,t.data);else if(r.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height);else{let r=t.width,i=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,d,r,i,0,l,u,null),r>>=1,i>>=1}}}else if(r.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(r),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=De(h[0]);n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height)}for(let t=0,r=h.length;t<r;t++)f=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,f):n.texImage2D(e.TEXTURE_2D,t,d,l,u,f);r.generateMipmaps=!1}else if(g){if(_){let r=De(t);n.texStorage2D(e.TEXTURE_2D,y,d,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,t)}else n.texImage2D(e.TEXTURE_2D,0,d,l,u,t);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function _e(t,r,i){if(r.image.length!==6)return;let a=pe(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=X.getPrimaries(X.workingColorSpace),c=r.colorSpace===``?null:X.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=Ee(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=M(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=N(r,h);fe(e.TEXTURE_CUBE_MAP,r);let C;if(r.isDepthTexture){if(v=ee(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=De(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function ve(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=M(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,Ce(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?ce(r.depthTexture,0):se(r.depthTexture,0);let c=o.__webglTexture,l=Ce(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)we(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)we(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)be(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(r.__webglFramebuffer[0],t,0):be(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),ye(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),ye(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(p.maxSamples,e.samples)}function we(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(X.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=R;return e>=p.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=se,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?ge(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?ge(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=ce,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&ve(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&xe(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,L),P(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&we(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=M(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),fe(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)ve(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else ve(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),fe(c,a),ve(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),fe(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)ve(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else ve(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=j(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function nl(e,t){function n(n,r=``){let i,a=X.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var rl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,il=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sa({vertexShader:rl,fragmentShader:il,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hi(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ol=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new al,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new q,E=null,A=null,j=new Ra;j.viewport=new Ut;let M=new Ra;M.viewport=new Ut;let ee=[j,M],N=new Ua,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Tn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Tn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Tn,C[e]=t),t.getHandSpace()};function I(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,F=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Gt(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new qi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Gt(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ne(N,i);for(let e=0;e<a.length;e++)ne(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),re(e,N,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ie=null;function ae(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ee[n];o===void 0&&(o=new Ra,o.layers.enable(n),o.viewport=new Ut,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Yi,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let R=new io;R.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},sl=new Jt,cl=new Y;cl.set(-1,0,0,0,1,0,0,0,1);function ll(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ra(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ul(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var dl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fl=null;function pl(){return fl===null&&(fl=new vi(dl,16,16,M,y),fl.name=`DFG_LUT`,fl.minFilter=l,fl.magFilter=l,fl.wrapS=i,fl.wrapT=i,fl.generateMipmaps=!1,fl.needsUpdate=!0),fl}var ml=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([N,ee,j]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,I=!1,L=null,te=null,ne=null,re=null;this._outputColorSpace=Ie;let ie=0,ae=0,R=null,oe=-1,se=null,ce=new Ut,le=new Ut,ue=null,de=new Z(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new Ut(0,0,pe,me),ye=new Ut(0,0,pe,me),be=!1,xe=new Si,Se=new wi,Ce=!1,we=!1,Te=new Jt,Ee=new J,De=new Ut,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return R===null?he:1}let z=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,B,Pe,V,H,Fe,Le,Re,ze,Be,Ve,Ue,We,Ge,qe,Ye,Xe,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,K,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,at,!1),z===null){let t=`webgl2`;if(z=je(t,e),z===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,K,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),W(`WebGLRenderer: `+e.message),e}function rt(){Me=new Po(z),Me.init(),et=new nl(z,Me),Ne=new mo(z,Me,e,et),B=new el(z,Me),Ne.reversedDepthBuffer&&p&&B.buffers.depth.setReversed(!0),te=z.createFramebuffer(),ne=z.createFramebuffer(),re=z.createFramebuffer(),Pe=new Lo(z),V=new Pc,H=new tl(z,Me,B,V,Ne,et,Pe),Fe=new No(F),Le=new ao(z),tt=new fo(z,Le),Re=new Fo(z,Le,Pe,tt),ze=new zo(z,Re,Le,tt,Pe),Xe=new Ro(z,Ne,H),Ge=new ho(V),Be=new Nc(F,Fe,Me,Ne,tt,Ge),Ve=new ll(F,V),Ue=new Rc,We=new Gc(Me),Ye=new uo(F,Fe,B,ze,g,s),qe=new $c(F,ze,Ne),nt=new ul(z,Pe,Ne,B),Qe=new po(z,Me,Pe),$e=new Io(z,Me,Pe),Pe.programs=Be.programs,F.capabilities=Ne,F.extensions=Me,F.properties=V,F.renderLists=Ue,F.shadowMap=qe,F.state=B,F.info=Pe}v!==1009&&(P=new Vo(v,t.width,t.height,o,r,i));let G=new ol(F,z);this.xr=G,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){G.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(ce.copy(ve).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(le.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=C.has(t)}if(e){let e=R.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferiv(z.COLOR,0,E))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,K,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),Ye.dispose(),Ue.dispose(),We.dispose(),H.dispose(),V.dispose(),Fe.dispose(),ze.dispose(),Re.dispose(),tt.dispose(),nt.dispose(),Be.dispose(),G.dispose(),G.removeEventListener(`sessionstart`,ft),G.removeEventListener(`sessionend`,pt),mt.stop()};function K(e){e.preventDefault(),Je(`WebGLRenderer: Context Lost.`),I=!0}function it(){Je(`WebGLRenderer: Context Restored.`),I=!1;let e=Pe.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;rt(),Pe.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function at(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),V.remove(e)}function ct(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Le.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ce===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),k=We.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),L!==null&&L.updateLights(k.state.lightsArray),we=this.localClippingEnabled,Ce=Ge.init(this.clippingPlanes,we),Ce===!0&&Ge.setGlobalState(this.clippingPlanes,t),L!==null&&qe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),k=M.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new io;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,G.setAnimationLoop(e),e===null?mt.stop():mt.start()},G.addEventListener(`sessionstart`,ft),G.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(I===!0)return;L!==null&&L.renderStart(e,t);let n=G.enabled===!0&&G.isPresenting===!0,r=P!==null&&(R===null||n)&&P.begin(F,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(t),t=G.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,R),k=We.get(e,M.length),k.init(t),k.state.textureUnits=H.getTextureUnits(),M.push(k),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,He,t.reversedDepth),we=this.localClippingEnabled,Ce=Ge.init(this.clippingPlanes,we),O=Ue.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,F.sortObjects)}ht(e,t,0,F.sortObjects),O.finish(),L!==null&&L.updateLights(k.state.lightsArray),F.sortObjects===!0&&O.sort(ge,_e),ke=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,ke&&Ye.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Ge.beginShadows();let i=k.state.shadowsArray;if(qe.render(i,e,t),Ce===!0&&Ge.endShadows(),(r&&P.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);ke&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(O,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),ke&&Ye.render(e),gt(O,e,t)}R!==null&&ae===0&&(H.updateMultisampleRenderTarget(R),H.updateRenderTargetMipmap(R)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),tt.resetDefaultState(),oe=-1,se=null,M.pop(),M.length>0?(k=M[M.length-1],H.setTextureUnits(k.state.textureUnits),Ce===!0&&Ge.setGlobalState(F.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,L!==null&&L.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=ze.update(e),a=e.material;a.visible&&O.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,De.z,s,t)}}else a.visible&&O.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ce===!0&&Ge.setGlobalState(F.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Gt(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:X.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(de),fe=F.getClearAlpha(),fe<1&&F.setClearColor(0xffffff,.5),F.clear(),ke&&Ye.render(n);let u=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ce===!0&&Ge.setGlobalState(F.clippingPlanes,r),vt(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(de,fe),p!==void 0&&(r.viewport=p),F.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=Oe);let r=V.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Be.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,F),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),wt(e,s),r.needsLights=Et(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Xs.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?F.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:X.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=k.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===oe;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?St(r,t,i,s,h):xt(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==oe&&(oe=r.id,w=!0),C||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,H),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,H),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,H),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,H)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,H),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,H),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=pl()),w){if(E.setValue(z,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&q(O,T),a&&r.fog===!0&&Ve.refreshFogUniforms(O,a),Ve.refreshMaterialUniforms(O,r,he,me,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Xs.upload(z,Ct(v),O,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Xs.upload(z,Ct(v),O,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function q(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Et(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),oe=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=te),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function Dt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Dt(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=R===null?null:V.get(R).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=Dt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=R===null?null:V.get(R).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ze(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,ne),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ie=0,ae=0,R=null,B.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return He}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=X._getDrawingBufferColorSpace(e),t.unpackColorSpace=X._getUnpackColorSpace()}},hl=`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3jw23sxQ3mQV3uxa3oRK3owf3hw63qxU3kRE3kQZ3mRO3gQT3oxY3iRI3iQd3qxi3rQ33kRS3uQW3mxc3vxL3iRW3rxF3sQa3txP3nwU3gRa3pxJ3qQe3jQ53rxT3lwY3nxN3pxX3jRH3jwc3sRh3sw23lxR3vwV3nxb3hRL3hwg3qw63jxV3tRE3twZ3vRO3pQT3hxZ3rRI3rwd3kQ43dRS3XQX3fxc3ZRM3bRW3UxG3VQb3XRQ3QwV3ZRa3SxK3TQf3cQ53VRU3eRD3ewY3QxO3awS3TRY3cRH3cwc3Vw33exR3YwW3RRc3aRL3Tw73cxV3WRF3Wwa3fRf3YRP3SQU3axZ3URJ3Uwe3dQ43WRT3QQY3Yxd3SRN3URX3dxG3eQb3Wxh3XQ23QRR3ZwV3SRb3bxK3cQf3VQ63eRU3XRE3XwZ3JxO3DwT3MRY3FRI3Fwd3ORi3Ow33HxS3BwX3KRc3DRM3FxW3PRF3Pwa3BRQ3LQU3Dxa3NRJ3Nwe3Gw53PRT3IxD3JQY3LRN3NRX3GxH3HQc3Pxh3AQ33JRR3CwW3LRb3ExL3OQ63HRV3AxF3Awa3CxP3MwT3FRZ3OxI3Owd3Hw43AxT3KwX3DRd3MRM3OxW3IRG3Iwb3KRQ3EQV28xa22RK22wf2/w524RU2xxE2yQZ20RO22RY2/xH2wQd24xi25Q32yRS28QW20Rc29xL2wRW25xF26Qa27xP21wU2+RZ23xJ24Qe2ww525xT2zwY28Rd21xN23xX2xRH2xwc26Rh26w22zxR29QV21xb2/RK2/wf24w62xxV26xE27QZ29RO23QT2/xY24xI25Qd2yQ427RS21QX29xc22xM2pRW2ixG2jQb2kxQ2uwU2nRa2gxK2hQf2pw52ixU2sRD2swY2uxN2gxY2qRH2qwc2jRi2jw32sxR2mQW2uxb2oRL2hw72qxV2jxF2kQa2mRP2gQU2oxZ2hxJ2iQe2rQ42kRT2uQX2mxd2vxM2iRX2rxG2sQb2kxh2lQ22txQ2nwV2gRb2pxK2qQf2jQ62rxU2lRE2lwZ2nxO2hQT2pxY2jRI2jwd2sRi2cw32VxS2fQW2Xxc2RRM2TxW2dRF2dQa2fRP2ZQU2Rxa2bRJ2bQe2UQ52dRT2WxD2XQY2YxN2bRX2UxH2VQc2eQ22WxR2QwW2ZRb2SxL2cQ62UxV2eRE2ewZ2QxP2awT2SxZ2cRI2cwd2Vw42exS2YwX2Qxd2aRM2cxW2WRG2Wwb2YRQ2SQV2axa2URK2Uwf2dQ52WRU2fxD2QQZ2CRO2ERY2NxH2OQc2HQ32ARS2JwW2CRc2LxL2FQ72ORV2HRF2Hwa2JxP2DwU2MRZ2FRJ2Fwe2Ow42HxT2BwY2KRd2DRN2FxX2PRG2Pwb2IRh2IQ22BRR2LQV2Dxb2NRK2Nwf2GQ62PRU2IxE2JQZ2LRO2EwT2NRY2GxI2HQd2AQ42JRS2CwX2LRc2ExM2HRW2ARG2Awb2CxQ18wU11Ra1+RJ1+we13w51wxU16RD16wY18RN1+xX14RH14wc1xRi1xw316RR10QW18xb12RL1/w614RV1xxF1yQa10RP19wT12RZ1/xI1wQe15Q41yRT17wX10Rd19xM1wRX15xG15wb1yRh1yw217xQ11wV1+Ra13xK13wf1ww615xU1zRE1zwZ11RO13xY1xRI1xwd16Ri16w31zRS19QW11xc1/RL1hRW1qxF1rQa1tRP1nQU1vRZ1oxJ1pQe1iQ51rRT1lQY1tRd1mxN1pRX1ixH1jQc1rw21kxR1uwV1nRb1gxL1pw61ixV1sRE1swZ1uxO1oQT1gxZ1qRI1qwd1jw41sxS1mQX1uxc1oRM1qxW1jxG1kQb1mRQ1gQV1oxa1hxK1iQf1rQ51kRU1txD1uQY1vxN1iRY1rxH1sQc1kxi1Uw31dxR1XwW1QRc1ZxL1Sw71bxV1VRF1Vwa1XxP1RQU1ZxZ1TRJ1Twe1cw41VxT1fQX1Xxd1RRN1TxX1cxG1dQb1WQ21fRQ1ZQV1Rxb1axK1UQ61dRU1WxE1XQZ1YxO1bRY1UxI1VQd1eQ31WxS1QwX1ZRc1SxM1UxW1eRF1ewa1QxQ1aQU1Sxa1cRJ1cwe1Vw51exT1YRD1YQY1KRN1MxX1GRH1GQc1Oxh1PQ21IRR1CQW1Kxb1ERL1NQ61GRV1PxE1AQa1BxP1LwT1ERZ1NxI1OQd1HQ41PxS1JwX1CRd1LxM1NxW1HRG1Hwb1ARh1Aw21JxQ1DwV1Lxa1FRK1Fwf1Ow51HxU1BRE1BwZ1DRO1FxY1PRH1Pwc1IQ31BRS1LQW1Dxc1NRL1GQ71PRV1IxF1JQa1LRP1EwU09RZ02xJ03Qe0wQ505RT0ywY07Rd00xN03RX0wRH0wwc05w20yxR08wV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rxxYr0Q3r9RRr2xBr3QWr/xbr4xLryQ7r7RVr0xFr1Qar2xPrwQ/r5RZryxJrzQer8Q4r0xTruRCruwXrnRdrgxNrqQ8rixXrsRGrswbrlw2ruxQroRAroQVrgxbrqRKrjw6rsxUrmRErmQZroROrhw+rqxYrkRIrtQ3rmRSrvxBrgQXroxcriRMrrQ7rkRWrtxFruQarnQ1rgRQrpQ/riRarrxJrsQerlQ5ruRTrnRDrnwYrgRerpxNrjQ9rrxXruw2rnxRrhRBrhwWrpxbrjRLrsw6rlxVrvRErvwZrhRPrqw+rjxZrdRIrWQ4rfRSrYxCrZQXrRxdrbRMrUQ8rdRWrWxGrXQbrQQ2rZRQrSRArSwVrbRarUxKreQ5rXRUrQRErQwZrSxOrcQ9rVRYrXw3rQxSraRBrawWrTRcrcRLrVw7rexVrYRFrYwaraRPrTw/rUQUrcxZrWRJrWwerfQ4rYRTrRxDrSQYraxdrURNrdQ8rWRXrfxGrQQcrZQ2rSRRrbRArbwVrURbrdxKrXQ6rQRVrZRErZwZrLxOrFQ+rORYrHRIrAw4rJxSrDRCrDwXrMRcrFRMrOw7rHxWrBRGrKw1rDRQrMw/rFxarPRJrIw5rBRUrKxDrLQYrDxerNRNrGw9rPRXrCQ3rLRRrExBrEwWrNRbrGxLrAQ7rJRVrCxFrCwarExPrOQ+rHRZrAxJrJw4rCxTrMRCrMwXrFRdrOxMrHw8rAxXrKRGrDw2rMxQrFxArGQVrOxarIRKrBw6q6xUqzxEq0QZq2ROq/w9q4RYqxxIq7Q3q0RSq9xBq+QWq2Rcq/xLq5Q7qyRWq7xFq0w1q9xPq3Q/q3wUqwRaq5xJq6Qeqyw5q7xTq1RDq1wYq+Rdq3xNqww9q5xXqzRHqzwcq8w2q1xRq+xAq/QVq3xbqxRLq6w6qzxVq8xEq9QZq/ROq4w+qxxZq6xIq0Q4q9RSq3QXq/xcq4xMqyQ8q7RWq0xGq9w1q2xQqwRAqpRaqixKqrw5qkxUquRDquwYqgxOqpw9qixYqlw3quxRqnxBqoQWqgxcqqRLqjw7qsxVqlxFqmQaqoRPqhw/qqxZqjxJqkQeqtQ4qmRTqvxCqgQYqoxdqhxNqrQ8qkRXqtxGquQbqnQ2qvxQqpRAqpwVqiRbqrxKqlQ6qtxUqnREqnwZqpxOqjQ+qrxYqlRIquw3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n/xOn5Q+nyRZn7RIn0w4n9xSn3RCn3wXnwRdn5RMnyw8n7xWn1RGn+Q1n3RQnwxAn5xanzRKn8Q5n1RUn+xDn/QYnxROn6Q9nzRYn2Q3n/RRn4RBn4wWnxRcn6xLn0Q7n9RVn2RFn/w0n4xPnyQ/nrRZnkRJntw4nmxTngwYnpRdniRNnrw8nkxXnuRGnnw2ngRRnpxAnqQVnixbnsRKnlw6nuRUnnxEnoQZnqROnjw+nsRYnlxInvQ3noRSnhxCnhwXnqRcnjxMntQ7nmRWnvxFnow1nhxQnrQ/nrwUnkRantxJntwenmw5nvxTnpRDnpwYniRenrxNnkw9ntxXngw3npxRnixBnjQWnrxbnlRLnuw6nnxVngxFnqQ0nTRPncw+nVxZnexInYQ4nRRTnbQXnTRdncxMnWQ8nfRWnYxGnRw2naxQnURAndRanWxKnfw5nYxUnSREnSwZnUxOndw9nWxYnZw3nSxSnbxBncQWnUxcneRLnXw7nQxWnZxFnTQ1ncRPnVw/nexZnXxJnYQenRQ5naRTnTxDnUQYncxdnVxNnfQ8nYRXnRxHnaw2nTxRndRAndwVnWRbnfxKnYw6nRxVnLREnLwZnNxOnGw+nPxYnJRInCw4nLxSnExCnFQXnNxcnHRMnAw8nJxWnCxGnMQ1nFRQnOw/nPQUnHxanAxKnBQfnKQ5nDRUnMxDnNQYnOxNnIQ9nBRYnEQ3nMxRnGRBnGwWnPRbnIxLnCQ7nKxVnERFnNw0nGxPnAQ/nIxZnCRJnLw4nExTnORCnOQXnGxdnARNnJw8nCxXnMRGnFQ2nORQnHxAnAxbnKRKmzQ6m8RUm1xEm2QZm4ROmxQ+m6RYm9Q3m2RSm/RBm/wWm4RcmxxMm7Q7m0RWm9RFm2w1m/xPm5Q/m5wUmyRam7RJm7wem0w5m9xTm3RDm3wYm/xdm5RNmyw9m7xXm1RHm+Q2m3RRmwxBmxQWm5xbmzRLm8Q6m1RVm+xEm4Q0mxRPm6Q+mzRZm8xIm2Q4m/RSm4RCm4wXmxRdm6xMm0Q8m9RWm2RGm/w1m4xQmyRAmrRamkRKmtw5mmxUmgREmgwZmiROmrw9mkxYmnQ3mgRSmpxBmqQWmixcmsRLmlQ7muRVmnxFmhQ1mqRPmjQ/msRZmlxJmmQemvQ4moRTmhwYmqRdmjxNmtQ8mmRXmvRGmow2mhxRmrRAmrwVmkRbmtRKmmw6mvxUmpREmpwZmrROmkw+mtxYmgw4mpRSmixCmjQXmrxcmlRMmuw7mnRWmgxGmqQ1mTRQmcw/mcwUmVRamexJmfQemYQ5mRRUmaxDmawYmcxNmWQ9mfRXmRw3maxRmURBmUwWmdRbmWxLmfw6mYxVmSRFmbw0mUxPmdw+mWxZmQRJmZw4mSxTmcQXmUxdmeRMmXw8mQxXmZxGmTQ2mcRQmVxAmexamXxKmRQ6maRUmTxEmUQZmVxOmfQ9mYRYmaw3mTxSmdRBmdwWmWRcmfxLmYw7mRxWmLRFmEw1mNxPmGw/mHQUmPxZmJRJmJwemCw5mLxTmFQYmNxdmHRNmAw9mJxXmCxHmMQ2mFRRmOxAmPQVmHxbmAxLmKQ6mDRVmMxEmNQZmGQ0mOxOmIQ+mBRZmKxImDw4mMxSmGRCmGwXmPRcmIxMmBw8mKxWmERGmNw1mGxQmPw/mAQVmIxamCRKmLw5mExUmNxDmOQYmAROmJw9mCxYmFQ3mORRmHxBmIQWmAxcmJxLlzQ7l8RVl1xFl/Q0l3xPlxQ/l6RZlzxJl9Q4l1xTl/wXl4RdlxxNl7Q8lzxXl9RGl2w2l/xQl5RAlxxbl7RKl0w6l9xUl3REl3QZl5ROlyw+l7xYl+Q3l3RSlwxClxQXl5xclzRMl8Q7l1RWl+xFl4Q1lxRQl6Q/l6wUlzRal8xJl9Qel2Q5l/RTl4RDl4wYl6xNl0Q9l9RXl2RHl/w2l4xRlyRBlywWl7RblkRLltw6lmxVlgRFlpQ0liRPlrw+lkxZluRIlnQ4lgRTlpxClqQXlixdlsRMllQ8luRWlnxGlhQ2lqRQljRAlsRallxKlvQ5loRUlhRElhwZljxOltQ9lmRYlow3lhxSlrRBlrwWlkRcltRLlmw7lvxVlpRFliw1lrRPlkw/ltxZlnRJlnwelgQ5lpRTljQYlrxdllRNluQ8lnRXlgxHlqQ2ljRRlcRAlcwVlVRblexKlYQ6lRRVlaRElawZlTw0lcxOlWQ+lfRYlRw4laxSlURClUwXldRclWRMlfw7lYxWlSRGlbw1lURQldw/leQUlWxalQRKlQwflZw5lSRUlbxDlcQYleRNlXw9lQRYlZxHlTQ3lcRRlVxBlVwWleRblXxLlRQ7laRVlTxFlcw0lVxPlfQ+lYRZlRxJlaw4lTxTldwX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+EtX+HM2+ANR+JtA+FM6+HtE+BM0+DM++MNY+GMd+PM3+BNC+NM7+Is1+BtQ+LM/+Dta+Gs5+JND90s99wM39ytB9+M69wtF96M098M+91NZ9/Md94M496NC99Mh92M89xs296tQ90NA9/s59yNE97Ne97Mz99s99wNI95M397tB93M795tF9zM191M/9+NZ9xM59zND92Mi9/M89qs29tNA9os69rNE9ks09ms+9vtY9psd9is49ktC9nsh9gs89sM19lNQ9us/9qM59stD9oM99qNH9js39mNB9hs79kNF9ts09vs+9otZ9rs49ttC9ps89iNX9lM29uNQ9ntA9TM69VtE9esz9RM+9aNY9TtI9cs39fNB9as79dNF9Ws19ftP9Ys/9Rta9Us59WtD9Zsi9Ss99eM29QtB9cM69etE9Xtf9Xs09aM+9TNZ9dMd9Vs49YNC9bMh9Ts89fs19YtQ9RtA9ds59PtD9Ite9JMz9Ls99NtH9HM39JtB9FM79HtF9BM19DM/9MNZ9PM49BND9EMi9NM89FtX9Is29BtR9LNA9Gs69JNE9CM09Es+9NtY9HMd9AM49CtC9FMh9OM79KM19CtQ9MM/9IM59KND9NMi82M984NH8xs380NB8/s68yNF87M089s+82tZ8wse85M487tC83M88zM288NQ81NA8xM68zNE88sz8/M984NY8xNI86s389NB8/sg84s787NF80M182s/8/tZ8yM580tD83si8wM98ytH88M28uNA8qM68sNE8lNf8ls08oM+8hNZ8qsd8js48mNC8osh8hs88ts18mNQ8vs/8rs58ttD8mte8ps98rtH8lM38ntB8jM78ltF8us08hM/8qNZ8ss48vNC8hsi8qs88jtX8ms28vNQ8otA8Us68WtE8fte8QM08Ss+8bNY8eM38QtC8TMh8cM78Xs18QtQ8aM/8Vs58YND8asi8Ts98WNH8fs28RtB8ds68ftE8ZM08bs+8UtZ8eMd8XM48ZtC8cMh8VM88Qs28ZtQ8TNA8es58RNE8asz8Ms98PNH8Is38KtB8Nsg8Gs78ItF8CM18Es/8NtZ8AM58CtD8FMi8OM88AtH8KM28CtR8MNA8IM68KNE8Ds08GM+8OtY8Isd8Bs48ENC8Gsh8Ps78LM18ENQ8Ns/8JM58LtD8OMi8HM98JtH7zM371NB7xM77zNF78s07/M+73tZ7xse76s479NC7/sh74s87xtX77NG70M279NQ72tA7yM670tE7+Mz7wM+7ytI78M37+NB7xMh76M778NF71s174M/7zs572ND74si7xs970NH79M27/tA7rM67ttE7nM07pM+7iNZ7sMd7lM47nNC7qMh7jM87us17ntQ7hNA7ss57vND7qs97tNH7ms37otB7rsg7ks77mtF7gM17psk7is/7rNZ7uM47gtD7pNd7jMi7sM87lNX7utG7ns27gtR7qNA7ls67oNE7Rs07Ts+7ctY7fs37RtC7Ush7ds77ftF7ZM17SNQ7Ssl7bs/7XM57ZtD7cMi7VM97XtH7Qs37TNB7es67RNF7as07Tsk7cs+7VtZ7fsd7Ys47atC7dsh7Ws87YtG7SM27bNQ7UtA7QM67StE7bte7bsz7VMj7eM97AtI7Js37MNB7PMg7Hs77KNF7Ds17Fs/7Bs57DtD7Gsi7Ps87BtH7LM27NtA7JM67LtE7Etf7FM07HM+7ANZ7KMd7DM47FNC7IMh7BM87DNG7Ms17FtQ7PM/7Ks57NND7Psi7Is97LNH7EM37GtB6yM760tF6+M063Mk6wM/65NZ6zMe68M46+NC63Nd6xMi66M86ytX68NG61s26+tQ64NA6zs662NE6+te6/Mz64sj6xs+69M36/tB6ysh67M769tF63M16wMl65M/61M563ND66Mi6zM961NH6+s26xNB68s66vNE6oM06hsk6qs+6jtZ6tsd6mM46otC6rsh6kM86mtG6gM26pNQ6iNA6uM56gNE6jMj6sM96uNH6ns36qNB6ssg6ls76oNF6hs16qsk6js/6vs46htD6ksi6ts86vtG6pM26rtA6nM66ptE6is06sMj6lM+6Xsd6Qs46TNC6Vsh6es76RNG6as16TNQ6cs/6Ys56atD6dsi6Ws96YtH6SM36UtB6QM76StF6bs06VMk6eM+6XNZ6RMe6Zs46cNC6Xs86aNG6Ts26ctQ6VtA6Rs66TtE6cte6dMz6Wsj6fs96RtI6bM36NtB6AMh6JM76LtF6Es16HM/6Cs56FND6IMi6As96DNH6Ms26OtA6Ks66MtE6GM06Psj6Is+6BtZ6LMd6EM46GtC6JMh6CM86EtG6OM16GtQ6ANA6MM56OND6BMj6KM96MNH6Fs36INB6Ksg6Ds752NF5/M054sk5xs/50Me59M45/tC5yMi57M859tG53M255NA51M653NE5ws056Mj5zM+5+s35xNC5zsh58s75/NF54M156s/52M554tD57si50M952tH5wM35yNB5+M65wNF55s05zMk5sM+5lNZ5usd5ns45qNC5ls85oNG5hM25qNQ5jtA5vM55htE5qte5ksj5tM95vtH5pM35rNB5uMg5nM75pNF5is15sMk5lM/5gs55jND5lsi5us85hNH5qs25stA5os65qtE5kM05tsj5ms+5iM45UtC5XMh5QM85StG5bs15UtQ5eM/5Zs55cND5esi5Xs95aNH5Ts35VtB5Rs75TtF5dM05Wsk5fs+5YNZ5SMe5bM45dtC5ZM85SNX5btG5Us25dtQ5XNA5Ss65VNE5YMj5Qs+5cs35etB5Rsh5Ks75MtF5GM15Psk5Is/5EM55GtD5JMi5CM95EtH5Ns25ANB5Ls65ONE5Hs05BMk5Js+5CtZ5Fs45HtC5Ksh5Ds85FtG5PM15INQ5BtA5NM55PtD5CMj5LM95NtH5HM35JNB5MMg5FM75HNF5As146Mk4zM/41se4+s44xND4zsi48s84/NG44M246tA42M644tE4yM047Mj40M+4wM44yNC41Mh4+M74wNG45s14ytQ4zMl48M/43s546ND48si41s944NH4xM34ztB4/M64xtF47M040sk49M+42NZ4wMe45M44rNC4kNd4nM84pNG4is24rtQ4lNA4nsf4gs64jNE4sNe4lsj4us94hNI4qM34stB4vsg4oM74qtF4kM14tsk4mM/4iM54kND4nMi4gM94iNH4rs24ktR4uNA4ps64sNE4ls04usj4ns+4gtZ4js44ltC4osh4Rs84TtG4dM14WNQ4fs/4bM54dtD4QMj4ZM94btH4Us34XNB4Zsg4Ss74VNF4es04Xsk4Qs/4Tse4cs44etC4Rsi4as84TNX4ctG4WM24fNQ4YtA4bMf4UM64WtE4ZMj4SM+4ds34QNC4TMh4bs74eNF4Xs14BMl4Js/4Fs54HtD4Ksi4Ds94FtH4PM24INR4BtB4NM64PtE4Itf4Is04CMk4LM+4ENZ4Gs44JNC4CNd4MMh4Es84HNG4As24JtQ4CtA4Fsf4Os54AtE4Dsj4Ms94OtH4IM34KtB4NMg4GM74ItF4CM14LMk4EM/4HMe3wM53yND31Mi3+M832tX3wNH35s238NA33s636NE3zM038sj31s+3xM43ztC32Mh3/M73xtG37M13ztQ39M/35M537ND3+Mi33M935NH3ys331NB33sg3ws73zNF38M031sk3+s+36M438tC3vsh3oM83hNX3qtG3kM23tNQ3mNA3pMf3iM63kNE3nMj3gM+3rs33uNB3gsh3ps73sNF3lM13usk3ns/3jM53ltD3osi3hM93jtH3tM23mNR3vNA3rM63tNE3mNf3ms03gMk3pM+3iNZ3ks43nNC3psh3is83lNG3us13XNQ3QtA3Tsf3cs53etD3Rsj3as93ctH3WM33YtB3bMg3UM73WtF3fs03ZMk3SM/3Use3ds43QND3Ssi3bs83UtX3eNG3Xs23ZtA3csf3Vs63XtE3asj3Ts+3fM33RtC3UMh3dM73ftF3Ys13SMl3bM/3Gs53JND3MMi3Es93HNH3As33JtR3CtB3Fsg3Os63AtF3Jtf3KM03Dsk3Ms+3IM43KtC3NMh3GM83ItG3Bs23KtQ3ENA3Ps53CNE3FMj3Ns93Js33LtB3Osg3Hs73JtF3DM13Msk3Fs/3IMe3BM53DtD22Mi2/M824NX2xtH27M22ztR29NA2wMg25M627NE20Nf20s02+Mj23M+2ys421NC23sh2ws82zNG28M121NQ2+s/2xMf26M528tD2/Mi24M926tH20M322NB25Mg2yM720NF29s023Mk2wM/2yse27s42+NC2wsi25s82ytX28NG21M22ntA2jM62ltE2osj2hM+2tM32vNB2iMh2rM72tNF2ms12gMl2pM/2rse2ks52nND2psi2is92lNH2uM22nNR2gtB2jsg2sM62utE2ntf2oM02hsk2qM+2mM42oNC2rMh2kM82mNG2vs12otQ2iNA2ksf2ds52QNE2Ssj2bs92eNH2Xs32ZtB2csg2Vs72XtF2RM12ask2Ts/2WMe2fM42RtD2UMi2dM82WNX2ftG2Ys22bNA2dsf2Ws62ZNE2Ss02bsj2Us+2Qs42StC2Vsh2es72QtG2aM12Tsl2cs/2fMe2YM52atD2NMi2GM92ItH2Bs32KtR2ENB2HMg2Ps62CNF2LNf2Ls02FMk2Ns+2Js42LtC2Osh2Hs82AtX2JtG2DM22FtA2BM62DtE2Mte2GMj2PM92Ks32NNB2AMh2Is72LNF2Es12OMk2Gs/2Jse2Cs52EtD2Hsi2As92CtH2MM211NR1+tA1xMg16M618tE11tf12M01/Mj14M+10M412NC15Mh1yM810NG19s112tQ13Ml1wNA17s51+ND1wsj15s918NH11M313tB16Mg1zM711tF1/M014Mk1xM/19M41/NC1yMi17M81ztX19NG12s215NA1ks61nNE1vte1psj1is+1uM31gtC1jsh1sM71utF1oM11hsl1qM/1tMe1mM51oND1rMi1kM91mNH1vs21otR1iNB1ksg1ts61gNF1pNf1pM01isk1rs+1nM41ptC1ssh1lM81ntG1hM21qsl1jNA1vM51hNE1qNe1UMj1dM91Ys31bNB1dsg1Ws71ZNF1Ss11bsk1Us/1Qs51StD1Vsi1es81XNX1QtH1aM21TNR1ctA1fMf1YM61atE1TNf1Ts01dMj1WM+1Rs41UNC1Wsh1fs71SNG1bs11Usl1ds/1Qsf1Zs51btD1esi1Xs91ZtH1TM31FtB1IMg1BM71DtF1Ms01GMk1PM+1Ks41NNC1AMi1Is81LNG1Es21GtA1Cs61EtE1Nte1Hsj1As+1MM31OtB1BMh1KM71MtF1Fs11PMk1IM/1Ds51GND1JMi1Bs91ENH1Ns21GtR1PtA1Csg07s609tE02tf03M00wsk05s+01M403tC06Mh0zM801tG0/M104Ml0xNA09M50/ND04Ne0yMj07M909NH02s305NB07sg00s703NF0wM105sk0ys/0+M40wtD0zMi08M801NX0+tG04M206NA09Mf02M604NE0xNf07Mj0kM+0vs30iNC0ksh0ts70gNG0pM10isl0rs/0use0nM50ptD0ssi0lM90ntH0hM30qNR0jNB0mMg0vM60hNF0qNf0qs00kMk0tM+0os40rNC0tsh0ms80pNG0iM20rsl0ktA0gM60itE0rte0lsj0uM90qM30cNB0fMg0YM70aNF0Ts10dMk0WM/0Rs50UND0Wsi0fs80YtX0SNH0bs20UNR0dtA0Qsg0Zs60btE0Utf0VM00esj0Xs+0TM40VtC0YMh0RM80TtG0cs10WMl0fM/0Rsf0as50dND0fsi0Ys90bNH0Us30WtB0Zsg0Ss70EtF0OM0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pnNYpjMnpsNBplNcpvMgpoM7pqNFptMkpmM/pkNDpmsipvs8pksmpttAprtEpuMjpnM+psMnplNCpuNcpoMhphM8pqNWpjNGpmMlpfM/pdNDpfsipYs9pRtYpdsmpWtBpftbpZsgpUtFpXskpQM/peNCpRMipaM8pTNXpcNGpfMlpYNApWNEpYsjpRs+pWsnpftBpYtcpSshpbM7pdtFpQslpZM/pHNDpKMipDM9pIMmpBNBpKNbpDsgpPNEpBskpKs+pPsnpItCpLshpEs8pNNWpGtGpJslpCtApAtEpDMjpMM9pFNYpBMnpKNBpDNcpMsgpFs7pINFpKskpDs/pBtDpEsipNs8pGtXoysmo7tAo5tEo8Mjo1M+o6MnozNCo8Nco2Mho+s7oxNGo0Mlo8s/o6tDo9sio2s9o/tXo7smo0tBo9tbo3MgoytFo1Mko+M+ozMoo8NCo/Mho3s8owtXo6NGo9Mlo1tAojtEomsjovs9ootYoksnottBomtcogMhopM7ortFouMkonM/olNDooMiohM9omMmovNAontbohsgotNEovsjoos+otsnomtCovtcopMhoiM8orNWoktGonMlogNAouNDoRMjoaM9oTNYofMmoYNBoRNcoasgoWNFoYskoRs/oftCoSsiobM8oUNXoQsmoZNAoXNEoaMjoTM+oYMnoRNCoaNcoTshocs7ofNFoRsloas/oYtDobsioUM9oJsmoCNBoLNboFMgoANFoDMkoMM+oBMooKNCoMshoFs8oOtWoINGoKsloDtAoBtEoEsjoNs9oGNYoCsnoLtBoENcoOMgoHM7oJtFoMMkoFM/oDNDoFsioOs8oHtXoDsmoMtAoFtboPsfn6tEn9sjn2s+n7snn0tCn9tcn3MhnwM8nytGn1Mln+M/n8NDn/Min3s9nwtYn9Mmn1tBn+tbn4sgnztFn2skn/s+n0son9tCnwMin5M8nyNXn7tGn+Mln3NAn1NEn4Mjnws+nptYnmMnnutBnntcnhshnqs7nstFnvsknos/nmtDnpMiniM9nnMmngNBnpNbnjMgnuNEnhMknqM+nvMnnoNCngtdnqshnjs8nstWnmNGnoslnhtAnvtDniMjnrM9nkNYngMnnpNBnSNcncMgnVM7nXNFnaMknTM/nRNDnTsincs8nVtXnRsmnatAnTtbndsfnYtEnbsjnUM+nZsnnSNCnbNcnVMhneM7nQNGnTMlncM/naNDncsinVs9nasmnTtBnctbnWsgnRtFnEsknNM+nCsonLNCnOMhnHM8nANXnJNGnMMlnFNAnDNEnFsjnOs9nHtYnDsnnMtBnFtcnPsgnIs7nKtFnNsknGs/nEtDnHMinAM9nJNXnFMmnONAnHNbnAsgnMNEnOsjnHs+m8snm1tCm+tcm4shmxs8mztGm2slm/s/m9tDmwMjm5M9m+Mmm3NBmwNcm6Mgm1NFm4Mkmws/m2Mom+tCmxsim6s8mztXm/slm4tAmxtbm7Mfm2tEm5MjmyM+m7NYm3MnmwNCm5NcmjMhmsM7muNFmhMlmps/mntDmqsimjs9mosmmhtBmqtbmkMgmvtEmiMkmrM+mgMompNCmiNdmsMhmlM8mnNGmqMlmjNAmhNEmjsjmss9mltYmhsnmqtBmjtcmtMgmmM7motFmbMkmUM/mSNDmVMimeM8mXNXmTMmmcNAmVNbmesfmaNEmcsjmVs+masnmTtCmctcmWshmfM7mRtGmUslmdM/mbNDmeMimXM9mQNYmcMmmVNBmeNbmXsgmTNFmVskmes+mDsomMtCmPshmIs8mBNXmNslmGNAmENEmHMjmAM+mJNYmFMnmONBmHNcmAshmJs7mMNFmOskmHs/mFtDmIsimBs9mKNXmGsmmPtAmINbmCMgmNtEmAMkmJM+mOMnmHNCmANdmJshmCs8l1NGl3sllwtAl+tDlxsjl6s9l/sml4tBlxtcl7Mgl0M7l2tFl5MklyM/l3MolwNDlzMil7s8l0tXlxMml5tAlytbl8sfl3tEl6sjlzs+l8tYl4snlxtCl6tcl0Mhl9M7l/tFlyMll7M/lpNDlsMillM9lttXlqMmlitBlrtbllsglgtFljsklss+lhsolqtCltMhlmM8lrMllkNAliNEllMjluM9lmtYljMnlsNBlktclusglns7lqNFlitglssklls/ljtDlWMilfM8lYNXlUMmldNAlWNblQMglbNEleMjlXM+lcMnlVNCleNclXshlQs8lTNGlVslles/lXtalctDlfsilYM9lRNYldsmlWNBlfNblZMglUNFlXMklQM/lVMoleNClQsilZs8lStXlOsllHtAlAtblKsflFtElIsjlBs+lKNYlGsnlPNBlINclCMhlLM7lNNFlAMllJM/lHNDlJsilCs9lLtXlHsmlAtBlJtblDsglOtElBsklKs+lPsnlItClBNdlLMhlEM8lJMllCNAlLNakwNEkysjk7s9kwsnk5tBkytck8sgk1s7k3tFk6skkzs/k4sokxtDk0Mik9M8k2NXkyMmk7NAk0Nbk+Mfk5NEk8Mjk0s+k6MnkytCk7tck1shk+s7kwtGkzslk8s/k6tDk9MikmM9kvNXkrMmkkNBktNbknMgkiNFklMkkuM+kjMokrtCkushkns8ksslkltAkutakjtEkmMjkvM9kkMnktNBkmNckgMhkpM7krNFkkNgkuMkknM/klNDknsikgs9kptXklsmketAkXtbkRMgkctEkVtfkfMjkYM+kdMnkWNCkfNckZMhkSM8kXMlkQNAkZNakeNDkQsjkZs9kStYkesmkXtBkQtckasgkTM7kVtFkYskkRM/kWsokfNCkSMikbM8kUNXkQMmkZNAkSNbkbsfkHNEkJsjkCs+kHsnkAtCkJtckDshkMs7kOtFkBslkKs/kINDkBNekLMikEM9kNNXkJMmkCNBkLNbkEsgkANFkCskkLs+kAsokJtCkCtdkMshkFs8kKslkDtAkMNakBtEkEMjkNM9jyMnj7NBj0Ncj9sgj2s7j5NFjyNgj7skj0s/j5sojytDj1sij+s8j3tXjzsmj8tAj1tbj/Mfj6tEjztfj9Mjj2M+j7Mnj0NCj9Ncj3Mhj/s7j1Mlj9s/j2taj7tDj+sij3s9jwtYj8smj1tBj+tbjoMgjjtFjmMkjvM+jkMojtNCjmNdjgMijpM8juMljnNAjvtajpsfjktEjnsjjgs+jlsnjutBjntcjhMhjqM7jstFjltgjvMkjoM/jmNDjvNdjpMijiM9jqtXjnMmjgNBjotbjisgjuNEjQskjZs+jesnjXtCjQtdjaMhjTM8jYMljRNAjaNajfNDjYNejSMjjbM9jUNYjQMnjZNBjSNcjbsgjUs7jXNFjZskjSs/jXsojQtDjTsijcM8jVNXjRsmjaNAjTNbjdMfjYNEjRNfjbMjjUM+jJMnjCNCjLNcjEshjNs7jCsljLs/jJtDjCtejMsijFs9jONXjKsmjDtBjMNbjGMgjBNFjEMkjNM+jCMojLNCjNshjGs8jLsljEtAjNtajHsfjCtEjLtejFsjjOs9jDsnjMtBjFNcjPMgjIM7i6tFizNgi9Mki2M/i0NDi2sii/s8i4tXi0smi9tAi2tbiwsgi7tEi+sji3s+i8sni1tCi+tci4MhixM8i2Mli/M/i4Nai9NDi2NeiwMji4s9ixtYi+Mmi2tBi/tbi5sgi0tFi3skiws/ilsoiutCihMiiqM8ivMlioNAihNbirMfimNEivNeipMjiiM+inMnigNCiotciishirs7imtgigslips/intDigteiqMiijM9isNXioMmihNBiqNbikMgivNEiiMkirM+igMoipNCibshiUs8iZsliStAibtaiVMfiQtEiZteiTMjicM9iVNYiRMniaNBiTNcidMgiWM7iYNFibMkiUM/iSNDiUsiids8iWtXiSsmibtAiUtbiesfiZtEicsjiVM+iasniTNCicNciWMhifM7iEMliNM/iGNaiLNDiENeiNsiiGs9iPtXiLsmiEtBiNtbiHsgiCtFiFskiOs+iDsoiMtCiPMhiIM8iNMliGNAiPNaiIsfiENEiNNeiGsjiPs9iItYiEsniNtBiGtciAshiJs7iLtFiEtgiOskiHs/h1tDh+Ndh4MihxM9h6NXh2Mmh/NAh4Nbhxsgh9NEh/sjh4s+h9snh2tCh/tch5shhys8h3slhwtAh5tah+tDhxMjh6M9hzNYh/Mmh4NBhxNch7Mghzs7h2NFh5Mkhxs/h/tChysihrs8hktXhgsmhptAhitbhsMfhntEhqMjhjM+hoMnhhNChqNchkMhhtM7hiMlhrM/hpNDhrsihks9httXhpsmhitBhrtbhlMghgtFhjMkhsM+hhMohqNChtMhhmM8hrMlhUNAhctahWsfhSNEhUsjhds9hWtYhSsnhbtBhUtcheMghXM7hZtFhStghcMkhVM/hTNDhcNdhWMihfM8hYNXhUMmhdNAhWNbhfsfhbNEhdsjhWs+hbsnhUtChdtchXshhQM8hVslheM/hXNahMNDhPMihIM9hBNYhNMmhGNBhPNbhIsghENFhGskhPs+hEsohNtChAsihJs8hOslhHtAhANbhKMfhFtEhIMjhBM+hKNYhGMnhPNBhINchBshhKs7hPskhIs/hGtDhJsihCs9hLNXg3smgwtBg5NbgzMgg+tEgxMkg6M+g/Mng4NCg6shgzs8g4slgxtAg6tag0sfg/tDgysjg7s9g0tYgwsng5tBgytcg8Mgg1M7g3tFg6MkgzM/g4MogxNDg0Mig8s8gyMmg6tAgztbgtsfgotEgrsjgks+gpsngitCgrtcglMhguM7gjMlgsM/gqNDgtMigmM9gutXgrMmgkNBgstbgmsggiNFgkskgts+gisogrtCguMhgnM8gsMlglNAguNagoMfgjNEgWMjgfM9gXtYgUMngdNBgVtcgfsggYs7gTtggdskgWs/gbsogUtDgXMigQM9gZNXgVMmgeNAgXNbgRMggcNEgfMjgYM+gdMngWNCgfNcgYshgRs8gWslgfs/gYtagSsfgdtDgQsjgZM9gSNYgOsmgHNBgANcgKMggDM7gFNFgIMkgBM/gGMogPNCgBsigKs8gPslgItAgBtbgLsfgGtEgJsjgCs+gHsngAtCgJNcgDMhgMM7gBMlgKM/gPMogINDgKsigDs9gMtXgIsmgBtBgKtbgEsgf/tEfyskf7s+fwsof5tCf8Mhf1M8f6MlfzNAf8Naf2MffxNEfzsjf8s9f1tYfxsnf6tBfztcf9sgf2s7f7skf0s/f5sofytDf7tdf1Mif+M8f5thfzMmf8NAf1Nbf/Mff6NEf9Mjf1s+frMnfjtCfstcfmshfvs7fkslfts/fmtafrtDfuMifnM9fgNYfsMmflNBfuNbfoMgfjNFfmMkfvM+fkMoftNCfvshfos8ftslfmtAfvtafpMffktEfnMjfgM+fpNYflMnfuNBfXNcfRMhfaM7fVNgffMkfYM/fdMofWNDfYsifRs9fatXfcthfWsmfftAfYtbfSsgfdtEfQMkfZM+feMnfXNCfaMhfTM8fYMlfRNAfaNafTsffWMpffNDfRsjfas9fTtYffsmfYtBfRtcfbsgfUM7fWtFfJskfCM/fHsofANDfDMifMM8fHNhfBMmfKNAfDNbfMsffINEfKsjfDs+fIsnfBtCfKtcfEshfNs7fCslfLs/fAspfJtDfMMifFM9fONXfANifKMmfDNBfMNbfFsgfBNFfDskfMs+exsoe6tCe9she2s8e7sle0tAe9Nae3Mfe5speytEe7Nee1Mje+M9e3NYezMne8NBe1Nce/Mge3s7e8ske1s/e6soeztDe8tde2sie/s8e6the0sme9tAe2tbewMge7tEe+Mje3M+e8Mne1NCe+Nce4Mhegs8emMleus/entaehsfekMpestDelteevsieos9ehtYetsmemtBevtbepMgeiM7ektFenMkegM/elMoeuNCehMieqM8elNhevMleoNAegtbeqsfemNEeosjehs+eqtYemsnevtBeotceiMherM7egMleZM/eeMoeXNDeaMieTM9ebtXeeNheYMmeRNBeZtbeTsgefNEeRskeas+efsneYtCebsheUM8eZMleSNAebNaeVMfeXMpeQNEeZNeeTMjecM9eVNYeRMneaNBeTNcecsgeVs7easkeTs/eYsoeBtDeKtdeEsieNM8eItheCsmeLNAeENbeOMfeJNEeMMjeFM+eONYeKMneDNCeMNceFsheOs7eDsleMs/eBspeKtDeDteeNsieGs9ePNXeBtieLsmeEtBeNNbeHMgeCtFeFMkeOM+eDMoeMNCeOsheHs8dzNhd8sld1tAd+tad4sfd6spdztEd2sjd/s9d4NYd0snd9tBd2NcdwMhd5M7d+Mkd3M/d8Mod1NDd+Ndd4Midws9d8Nhd1smd+tAd3tbdxsgd8tEd/sjd4s+d9snd2tCd5MhdyM8d3MldwNAd5NadjMfdlMpduNDdnNedhMjdps9ditYdvMmdntBdgtcdqsgdjs7doskdhs/dmsodvtCdiMidrM8dmthdgMmdpNAdiNbdsMfduMpdnNEdqMjdjM+drtYdoMndhNCdptcdjshdss7dhsldqs/dvsodotDdhtedbMidUM9ddNXdfthdZMmdSNBdbNbdVMgdQNFdTMkdcM+dRModaNCdcshdVs8dasldTtAdctadWsfdYspdRtEdUsjddM9dWNYdSMndbNBdUNcdeMgdXM7dcMkdVM/daModTNDdcNddVsides8daNhdDsmdMtAdFtbdPsfdBsqdKtEdNsjdGM+dLsndENCdHMhdAM8dFMldOM/dAsfdDMpdMNDdFNedOsidHs9dAtYdDNidMsmdFtBdOtbdIsgdDtFdGskdPs+dEsodNtCdAMidJM8dOMldHNAdANbdJsfc8Mpc1NEc3sjcws+c5tYc1snc+tBc3tccxshc6s7c/skc4s/c9soc2tDc/Ndc5MicyM9c9Nhc3MmcwNBc5NbczMgc+NEcxMkc5s+c1Njc+snc3tCc6shczs8c4slcxtAc0Mfc2spc/tDcyMjc7M9ckNYcgMncpNBciNccsMgcks7cqMkcis/coMocgtDcptdcjsicss8chsmcqtAcjtbctMfcvspcotEcrMjckM+ctNYcpMnciNCclMhcuM7cjMlcsM/chMpcqNDcitecssicls9cutXcgticqsmcjtBcctbcWMgcRtFcUMkcdM+cYtjcSMocbNCceMhcXM8ccMlcVNAcdtacXsfcaMpcTNEcVsjces9cXtYcTsncctBcVtccfsgcYM7cdskcWM/cbMocUNDcdNdcXMicQM9cbNhcVMmceNAcXNbcQsgcTMqccNEcOsjcHs+cDNjcMsncFtCcIshcBM8cGslcPM/cCMfcEspcNNDcAMjcJM9cCNYcOMmcHNBcANccJsgcHskcAs/cFsocOtCcBsicKs8cPslcItAcBNbcLMfcNspcGtEcJMjcCM+cLNYb3MnbwNCb5Ncbyshb7s7bwslb5s/b+sob3tDbwteb6sibzs9b+thb4smbxtBb6Nbb0Mgb/tEbyMkb7M+b2NjbwMob5NCb8Mhb0s8b6MlbytAb7tab1sfb3spbwtEbzsjb8s9b1tYbxsnb6tBbztcbtMgbmM7brMkbkM/bpMobiNDbrNdblMibts8bjMmbrtAbktbbusfbhMqbptEbssjbls+butYbgtjbqsnbjtCbmMhbvM7bkMlbtM/bgMfbiMpbrNDbkNebuMibnM9bvtXbiNibsMmblNBbttbbnsgbVskbes+bZtjbTsobctCbfMhbYM8bdMlbWNAbfNabZMfbbMpbUNEbXMjbQM+bYtYbVMnbeNBbWtcbQshbZs7beskbXs/bcsobVtDbetdbYsibRM9bWsmbfNAbYNbbSMgbUMqbdNEbQMkbZM+bUNjbOMnbHNCbJshbCs8bHslbAtAbDsfbFspbOtDbBsjbKM9bDNYbPsmbINBbBNcbLMgbJMkbCM/bNNjbHMobANDbJNdbCsibLs8bAsmbJtAbCtbbMsfbOspbHtEbKsjbDs+bMNYbOtibIsnbBtCbKNcbEMhbNM7ayMla7M/awMpa5NDayNea7sia0s9awNia5smaytBa7tba1sgazska8s+a3tjaxsoa6tCa9Mha2M8a7Mla0NAa9Naa3Mfa5MpayNEa1Mja9s9a2tYazMna7tBa0tca+sga3s7a8ska1s/agtkaqsoajtDastdamMiavM8akMmatNAamNbagMgaiMqarNEauMjams+avtYaiNjasMnaktCanshags8alslaus/ajspastDalteavMiaoM9ahNYajtiatMmamNBavNbapMgarMqanMkagM/arNjalMoauNCamtdaQsiaZs8aeslaXtAaQtbaaMfacspaVtEaYMjaRM+aaNYactiaWMnafNBaYNcaSMhabM7aQMlaZM/aUNkaeMoaXNDaftdaZsiaSs9adthaXsmaQtBaZtbaTsgaVsqaRskaaM+aTNZaVtjafsnaYNCabMhaUM8aJMlaCNAaHMpaANEaCsjaLs9aEtYaAsnaJtBaCtcaMsgaOsqaKskaDM/aOtjaIsoaBNDaKNdaEMiaNM8aCMmaLNAaENbaNsfaAMqaJNEaLsjaEs+aNtYaANjaJsnaCtCaFshaOs7aJtgaDslaMs/aHtkZxspZ6tDZzNeZ9MiZ2M9ZxNiZ7MmZ0NBZ9NbZ2sgZ5MqZ0skZ9s+Z5NjZysoZ7tCZ+shZ3s8Z8slZ1tAZ+NaZ4MfZ6spZztEZ2MjZ/M9Z4NYZ0MnZ9NBZ2NcZwMhZ4s7ZyMrZ+MkZ2s/ZyNkZ8MoZ0tDZ3siZgs9ZrthZlsmZutAZntbZhMgZjsqZstEZvMjZoM+ZhNZZjtjZtMnZmNCZpMhZhs8ZrMrZtNgZnMlZvs/ZlMpZttDZmteZgsjZps9ZitYZktiZusmZntBZgtcZqMgZssqZoMkZhM/ZstjZmMoZvNCZoNdZiMiZqtnZrM8ZgMmZZNAZbsfZeMpZXNEZZsjZSs+ZbtYZdtiZXsnZQtCZZtcZTMhZcM7ZVsrZXtgZRMlZaM/ZVtkZfMoZYNDZRNeZbMiZUM9ZfNhZZMmZSNBZatbZUsgZXMqZSskZbs+ZUtZZWtjZQsoZZtCZcshZVM8ZQthZaslZTNAZWMfZYspZBNEZEMjZNM9ZGNYZCMnZLNBZENcZNsgZAMrZLskZEs/ZANkZJsoZCtDZLtdZFsiZOM8ZDsmZMNAZFNbZPMfZBsqZKNEZNMjZGM+ZPNYZBNjZLMnZENCZGshZPs7ZJMrZLNgZEslZNs/ZJNkZCspZLtDZEteZOsiZHs9YytiY8smY1tBY+NbY4MgY6sqY8NfY2MkY/M+Y6NjY0MoY9NCY/shY4s8Y9slY2tAY5sfY7spY0tEY3sjYws+Y5NYY7tiY1snY+tBY3NcYxMhY6M7YzsrY1NgY/MkY4M/YzNkY9MoY2NDY5MiYxs9Y9NhY3MmY/tAYisgYlMqYgskYps+YitZYktjYusnYntCYqMhYjM8YssrYutgYoMlYhNAYkMfYstkYmMpYvNDYiMjYqs9YjtYYmNiYgMnYotBYhtcYrsgYuMqYvtfYpskYis/YttjYnsoYgtDYptdYjMiYrtnYsM8YhMmYqNAYtMfYvMpYoNEYbMjYUM+YctYYfNiYZMnYSNCYUshYds7YXMrYSslYbs/YWtkYQspYZtDYSteYcMiYVM9YQtiYaMmYTNBYWMgYYMqYUMkYdM+YVtZYYNjYSMoYbNCYdshYWs8YQMsYbslYUtAYXsfYftkYZspYStEYVsjYeM9YXNYYZtiYDsnYMNBYFNcYPMgYBMrYNMkYGM/YBNkYLMoYENDYNNdYGsiYPs8YEsmYNtAYAsgYCsqYOsjYHM+YANZYCtjYMsnYFNCYIMhYBM8YKsrYGMlYPM/YBsfYKNkYEMpYNNDYGNeYPsiYIs9YENiYNsmYGtBYJsgX7sqX9tfX3skXws/X7tjX1soX+tCXxMiX6M8X/MlX4NAX6sfXzNlX9MpX2NEX4sjXxs+X6tYX9NiX2snX/tBX4tcXyshX7s7X0srXwslX5s/X0tkX+soX3tDX6MiXzM9X+NhX4MmXxNBX0MgX2MqXyMkXqs+XjtZXmNjXgMoXotCXrshXks8XtsrXpslXitAXlMfXttkXnspXgtEXjMjXsM9XlNYXntiXhMnXqNBXjNcXtMgXvMqXrMkXjs/XvNjXpMoXhtDXqtdXksiXts8XismXrtAXuMfXgsqXptEXsMjXlM+XuNYXgtjXqMnXTNCXWMhXfM7XYMrXUMlXdM/XYNkXSMpXbNDXTteXdsiXWs9XbsmXUtBXXMgXZsqXVMkXeM+XZtjXTMoXcNCXfMhXYM8XRMsXdMlXWNAXYsfXRNlXbMpXUNEXWsjXfs9XYtYXatiXUsnXdtBXQshXSsrXOskXHM/XCtkXMsoXFNDXIMiXAtoXBM9XGMmXPNAXBsgXEMqXPsjXIs+XBtZXENjXNsnXGtCXJshXCM8XLsrXHslXANAXDMfXLtkXFspXONDXHNeXBMjXKM9XFNiXPMmXINBXKsgXNMqXIskXBs/W9NjW2soW/tCWysiW7s8W0ssWwsmW5tAW8MfW0tlW+spW3tEW6MjWzM+W8NYW+NiW4MnWxNCWzshW8s7W2MrWxslW6s/W2NkW/soW4tDW7siW0s9W5smWytBW1MgW3sqWzMkW8M+W1NZW3NjWxMoW6NCWtMhWls8WvMrWrMlWjtAWmsfWvNkWpMpWhtEWksjWts9WmtYWotiWisnWrtBWuMgWgsrWsMkWlM/WgtkWqMoWjNDWsNdWmMiWus8WkMmWstAWvsfWoNlWiMqWtsjWms+WvtYWhtjWrsnWktCWnMhWgM8WpsrWVMlWeM/WRMfWZtkWTMpWcNDWVNeWfMiWYM9WdMmWWNBWYsgWbMqWWskWfs+WatjWUsoWdtCWQMiWZM8WSssWeMlWXNAWaMfWStlWcMpWVNEWYMjWRM+WZtYWcNiWWMnWfNBWRshWUMrWfskWYs/WTtkWNsoWGtDWJsiWCM9WHsmWANBWDMgWFsqWBMkWKM+WDNZWFNjWPMnWINCWKshWDs8WNMrWIslWBtAWEsfWNNkWGspWPtDWIteWCsjWLM9WAsnWJNBWMMgWOsqWKMkWDM/WONjWIMoWBNDWDsiWMNnV8s8V2MsVxsmV6tAV9sfV2NlV/spV4tEV7sjV0s+V9NYV/tiV5snVytCV1MhV+M7V3srVzMlV8M/V+seV3NkVxMpV6NDV8siV1s9V6smVztBV2sgV4sqV0skV9s+V4tjVysoV7tCV+MhV3M8VwssV8MlVlNAVoMfVgNlVqMpVjNEVmMjVus9VkMnVstBVvsgViMrVtskVms/VhtkVrsoVktDVttdVnMiVgM9VlMmVuNAVhMgVptlVjMqVvMjVns+VgtZVjNjVtMnVltCVoshVhs8VrMrVmslVvs/ViMfVqtkVkspVdtDVWteVQMjVZM9VeMmVXNBVaMgVcMqVYMkVRM/VcNjVWMoVfNCVRsiVas8VUMsVfslVYtAVbMfVTtlVdspVWtEVZMjVSM+VbNYVXMnVQNCVTMhVVMrVRMlVaM/VVNkVfMoVYNDVasiVTs9VIsmVBtBVEsgVGsqVCskVLM+VENZVGtjVAsoVJNCVMMhVFM8VOsrVKMlVDNAVFsfVONkVIMpVBNEVKNeVDsjVMs9VBsnVKtBVNsgVPsqVLskVEM/VPtjVJsoVCNDVLNdVFMiVNtnVOM8VHssVDMmVMNAU+sfU3NlUxMqU8sjU1s+U+tYUxNjU6snUztCU2shU/s7U4srU0slU9s/UwMfU4tkUyspU7tDU+MiU3M9U8MmU1NBU3sgU6MqU1skU+s+U6NjUzsoU8tCU/shU4s8UxssU9slU2tAU5MfUxtlU7spU0tEUnMjUgM+UlMnUuNBUhMhUjMrUvMkUns/UjNkUtMoUltDUosiUhs9UrMsUmsmUvtAUiMgUqtlUksqUgMkUpM+UiNZUktjUuMnUnNCUqMhUitnUis8UsMrUoMlUgtAUjsfUsNkUmMpUutDUhsjUqs9UfsmUYtBUbMgUdsqUZMkUSM/UdtjUXMoUQNDUTMiUbtnUcM8UVMsURMmUaNAUcsfUVNlUfMpUasjUTs+UctYUYsnURtCUUMhUWsrUSMlUbM/UWtkUQMpUZNDUcMiUVM9UeMsUaMmUTNBUVsgUIMqUDskUMs+UHtjUBsoUKtCUNshUGM8UPsrULslUENAUHMfUPtkUJspUCNEULNeUFMjUOM9UDMnUMNBUOsgUBMrUMskUFs/UBNkUKsoUDtDUMtdUGsiUPM8UIssUEsmUNNAUAMgUItlUCsqT+MjT3M+TwNZT8MnT1NCT3shTws8T6MrT1slT+s/TxsfT6NkTzspT8tDT/siT4s9TxstT9smT2tBT5MgT7sqT3MkTwM/T7NjT1MoT+NCTwsiT5NnT5s8TzMsT+slT3tAT6sfTzNlT8spT1tET4sjTxs+TmsnTvtBTiMhTksrTgMlTpM/TkNkTuMoTnNDTqMiTis9TsMsToMmTgtBTjsgTsNlTmMqThskTqs+TjtZTvsnTotCTrMhTkM8TtsrTpMlTiNATlMfTttkTnMpTgNETpNeTjMjTrs9ThMnTptBTssgTfMqTaskTTs/TetjTYsoTRtDTatdTUMiTdM8TWssTSMmTbNATeMfTWtlTQMqTcMjTVM+TdtYTaMnTTNCTVshTYMrTTslTcs/TfMeTXtkTRspTatDTdMiTWM9TfssTbMmTUNBTXMgTZMqTVMkTeM+TJNjTDMoTMNCTOshTHNnTHs8TBMsTMslTFtATIsfTAtlTKspTDtETGsjTPM9TEsnTNNBTAMhTCsrTOMkTHM/TCNkTMMoTFNDTHsiTAs9TKMsTFsmTOtATBsgTKNlTDsqTPsjTIM+TBNZTNsnTGNCS5MhSxtnSyM8S7srS3MlSwNASysfS7NkS1MpS+NDSwsjS5s9SzMtS1NiS+smS3tBS6sgS8sqS4skSxs/S8tjS2soS/tCSyMiS7M8S0ssSwMmS5NAS7sfS0NlS+MpS5sjSys+S3snSwtCSzshS8NmS1srShslSqs/SltkSvsoSotDSrMiSkM9StssSpMmSiNBSlMgStNlSnMqSjMkSrs+SktZSnNjShMoSptCSsshSlNnSls8SvMrSqslSjtASmMfSutkSospShtESkMjStM9SiMnSrNBSuMgSgMrSsMkSks/SQNkSaMoSStDSVsiSes8SYMsSTsmSctASfMfSXtlSRsqSdMjSWM+SbMnSUNCSXMhSftmSZMrSVMlSeM/SQsfSZNkSTMpScNDSesiSXs9SRMtScsmSVtBSYMgSQtmSasqSWMkSfM+SYNZSatjSUMoSdNCSAMiSJM8SCMsSOMlSHNASJsfSCNlSMMpSFNESHsjSAs+SFsnSOtBSBshSDsrSPskSIM/SDtkSNsoSGNDSJMiSCM9SLssSHMmSANBSCsgSLNlSFMqSAskSJs+SOsnSHtCSKshSDNnSDM8SMsrR4slRxNAR0MfR8tkR2spR/NDRyMjR6toR7M9R0stRwMnR5NBR7sgR0NmR+MqR5skRys/R7tZR+NjR3soRwtDRzsiR8s8R1ssRxsmR6tAR9MfR1tlR/spR7MjR0M+R5MnRyNCR0shR3MrRyslR7s/R+seRnNkRgspRptDRssiRls9RussRqsmRjtBRmMgRutlRosqRkMkRtM+RmNZRoNjRiMoRrNCRuMhRms8RgMsRsMlRktARnsfRgNlRqMpRitERlsjRus9RjsnRstBRvMgRhsrRtMkRmM/RvNZRhtkRrMoRkNDRXMiRfs8RZMsRVMmRdtARQsgRZNlRTMqResjRXs+RcsnRVtCRYMhRQtnRasrRWMlRfM/RSMfRatkRUMpRdNDRQMjRZM9RSMtRUNiReMmRXNBRZsgRSNmRcMqRXskRQs/RZtZRbtjRVsoRetCRRMiRaM8RTssRPMlRINARLMfRDtlRNMpRJMjRCM+RHMnRANCRCshRFMrRAslRJs/REtkROsoRHtDRKsiRDM9RMssRIsmRBNBREMgRMtlRGsqRCMkRLM+RAMoRJNCRLshREs8ROMrRJslRCtARFsfRONkQ3spQwtEQzsjQ8NoQ8M9QxsnQ6NBQ9MgQ1tmQ/sqQ7MkQ0M/Q9NZQ/NjQ5MoQyNDQ0siQ9s8Q3MsQysmQ7tAQ+sfQ3NlQwsqQ8sjQ1s+Q6snQztCQ2MhQ4srQ0MlQ9M/Q4NkQyMpQ7NDQ9siQms9QgMtQrsmQktBQnsgQgNmQpsqQlskQus+QntZQptjQjsoQstCQvMhQoM8QhssQtMlQmNAQvNaQpMfQhNlQrMpQkNEQnMjQvNoQvs9QlMnQttBQgshQjMrQuskQns/QgtaQitkQssoQltDQoMiQhM9QqssQmMmQfNAQSMgQatlQUMqQQMkQYs+QeMnQWtCQZshQcMrQXslQQtAQTMfQbtkQVspQetDQRMjQaM9QTstQfMmQYNBQbMgQdMqQZMkQSM/QatZQdNjQXMoQQNDQSsiQbs8QVMsQQsmQZtAQStbQcMfQUtlQOspQHtEQKMjQCtpQDM+QIMnQBNCQEMhQGMrQCMlQLM/QGNkQAMpQJNDQLsiQEs9QOMsQJsmQCtBQFsgQNtlQHsqQDskQMM+QFNZQBsoQKNCQNMhQGM8QPsrQLMlQENAQGsfQPNkQJMpQCNEQEsjQNs9PysnP7tBP+sgPwsrP8skP1M/P+NZPwtkP6soPzNDP2MiP/M8P4ssP0MmP9NAP2NbP/sfP4NlPyMqP9sjP2s+P7snP0tCP3shP5srP1slP+s/P3NaP5tkPzspP8tDP/MiP4M9PxstP9MmP2NBPosgPhNmPrMqPmskPvs+PotZPrNjPksoPttCPgsiPps8PissPuslPntAPgtbPqMfPitlPsspPltEPoMjPhM+PmMnPvNBPiMhPkMrPgMlPos/PhtaPkNkPuMoPmtDPpsiPis9PsMsPnsmPgtBPjMgPrtlPlsqPRMkPaM+PfMnPYNCPbMhPdMrPZMlPRtAPataPdNkPXMpPftDPSsjPbs9PVMtPQsnPZtBPcMgPesqPaMkPTM/PcNZPetjPYMoPRNDPUMiPdM8PWMsPSMmPbNAPTtbPdsfPWNlPQMqPZNEPbsjPUs+PJsnPCtCPFMhPHsrPDMlPMM/PFNaPHtkPBMpPKNDPNMiPGM9PPMsPLMmPENBPGsgPPNlPJMqPEskPNs+PCsoPLtCPOshPHM8PAssPMslPFNAPONaPIMfPAtlPKspPDNEPGMjPPM9PEMnPNNBO/sgOyMrO9skO2s/O/tZOyNkO7soO0tDO3siOwM9O5ssO1smO+NAO3NbOxMgO5tlOzsqO/MjO4M+O9MnO2NCO4shO7MrO2slO/s/O4taO7NkO0spO9tDOwsjO5s9OystO+smO3tBO6MgOytmO8sqOoMkOhM/OqNZOsNjOmMoOvNCOhsiOqs8OkMsOvslOotAOhtbOrsfOkNlOtspOmtEOpsjOis+OnsnOgtCOjMhOlsrOhMlOqM/OjNaOlNkOvMoOoNDOrMiOjs9OtMsOpMmOhtBOksgOtNlOnMqOiskOrs+OQsoOZtCOcMhOVM8OesrOaMlOTNAOcNaOWMfOetkOYMpORNEOUMjOcs9OWMtOSMnOatBOdsgOQMrObskOUs/OdtZOftjOZsoOStDOVMiOeM8OXssOTMmOcNAOVNbOfMfOXtlORMqOdMjOWM+ObMnOUNCOGshOJMrOEslONs/OGtaOItkOCspOLtDOOMiOHM9OAstOMMmOFNBOIMgOAtmOKMqOGMkOOtpOPM+OKNjOEMoONNCOPshOIs8OCMsONslOGtAOPtaOJsfOBtlOLspOEtEOHsjOAM+OFsnOONBOBMhODsrN/MkN4M/NxNaNzNkN9MoN2NDN4siNxs9N7MsN2smN/tAN4tbNysgN7NlN0sqNwskN5M+N+snN3NCN6MhN8srN4MlNxNAN6NaN8NkN2MpN/NDNxsjN6s9N0MtN/smN4tBN7sgN0NmN9sqN5skNys/NttjNnsoNgtDNjMiNsM8NlssNhMmNqNANjNbNssfNlNlNvMpNoNENqsjNjs+NosnNhtCNkshNmsrNislNrs/NmtkNgspNptDNsMiNlM9NussNqMmNjNBNsNbNmMgNuNlNoMqNkMkNss+NoNjNiMoNqtCNdshNWs8NQMsNbslNUtANdtaNXMfNftkNZspNStENVMjNeM9NTMnNcNBNfMgNXtmNRMrNdMkNVs/NRNkNbMoNTtDNWsiNfs8NZMsNUsmNdtANWtbNQMgNSsqNeMjNXM+NcMnNVNCNYMhNaMrNGMlNPM/NKNkNEMpNNNDNPsiNIs9NCMtNNsmNGtBNPtbNJMgNBtmNLsqNHMkNPtpNAM/NLtjNFMoNONCNBMiNKM8NDMsNPMlNINANBNbNKsfNNMpNGNENIsjNBs+NGsnNPtBNCshNEsrNAslNJM/M0tkM+soM3NDM6MiMzM9M8ssM4MmMxNBM6NbMzsgM2MqMxskM6s+M2NjM/snM4tCM7shM9srM5slMyNAM9tkM3spMwNEMzMjM8M9M1stMxMnM6NBMzNcM8sgM1NmM/MqM6skMzs/M/NjM4soMxtDMksiMts8MmssMismMrtAMkNbMuMfMgsqMsMjMlM+MqMnMjNCMlshMoMrMjslMss/MoNkMhspMqtDMtsiMms9MvssMrsmMktBMttbMnMgMvtlMpsqMlMkMuM+MpNjMjMoMsNCMvMhMns8MhMsMdMlMVtAMYsfMbMpMTtEMWsjMfs9MUsnMdtBMQMhMYtmMSsrMeMkMXM/MStkMcMoMVNDMYMiMQs9MaMsMWMmMetAMXtbMRsgMUMqMfsjMYs+MdsnMWtCMZMhMbsrMXMlMQNAMbtkMFMpMONDMBMjMKM9MDMtMPMmMINBMAtcMKsgMDNmMNMqMOtfMIskMBs/MGsoMPtCMCMiMLM8MEssMAMmMJNAMMMfMOMpMHNEMKMjMDM+MIMnMBNCMDshMGMrMBslMKs/MFtkMPsoMItDMBteL7siL0M9L9ssL5smLyNBL1MgL3sqL5NfLzMkL8M+LxMoL6NCLzNdL8shL/MrL6slLztAL/NkL4spLxtEL0sjL9M9LysnL7NBL0NcL+MgL2tmLwsrL8MkL1M/L6MoLzNDL8NdL1siL+s8L4MsLjsmLstALvsfLhsqLtsjLms+LrsnLktCLtNcLnMhLpsrLlMlLuM/LpNkLjMpLsNDLlNeLusiLns9LhMtLssmLltBLosgLhNmLqsqLstfLmskLvs+LksoLttCLmtdLgMiLpM8LissLuMlLnNALqMfLcMpLVNELYMjLQs+LWMnLetBLRshLaNmLUMrLfskLYNqLYs/LTtkLdsoLWtDLftdLZMiLSM9LbssLXMmLQNBLTMgLVMqLXNfLRMkLZs+LfMnLXtCLQtdLashLdMrLYslLRtALctkLWspLftDLCMjLLM9LEstLAMnLJNBLMMgLEtmLOMqLKMkLDM/LIMoLBNDLDsiLMs8LGMsLBsmLKtALNMfLPspLItELLMjLEM+LJMnLCNCLFMhLHMrLDMlLMM/LHNkLBMpLKNDLDNeLMsiLFs9LPMsK6smKztBK2sgK4sqK6tfK0skK9M+KysoK7NCK+MhK3M8KwssK8MlK1NAKwNlK6MpKzNEK1sjK+s9KzsnK8tBK/sgK4NmKxsrK9skK2M/K7soK0NDK3MiKwM9K5ssK1MmK+NAKwsgKjMqKlNfKusjKns+KssnKltCKutcKoshKqsrKmslKvs/KqtkKkspKttDKgMjKpM9KistKuMmKnNBKpsgKiNmKsMqKnskKgs/KlsoKutCKhsiKqs8KjssKvslKotAKrMfKtspKmtEKZMjKSM+KXMnKQNCKTMhKbNmKVMrKRMlKZNqKZs/KfMoKXtDKasiKTs9KdMsKYsmKRtBKUMgKWsqKYtfKSMkKbM+KQMoKZNCKcMhKVM8KeMrKaMlKStAKeNkKYMpKQtEKTsjKcs9KBsnKKtBKNMgKFtmKPsqKLMkKEM/KJMoKCNDKFMiKOM8KHMsKDMmKMNAKOsfKBMqKKNEKCtfKMsjKFs+KKsnKDtCKGMhKIsrKEMlKNM/KCMpKLNDKOMiKHM9KAMtKMMmKFNBKHsgJ6MqJ1skJ+s+JzsoJ8tCJ/shJ4M8JxssJ9slJ2NAJ7spJ0NEJ3MjJwM+J1MnJ+NBJwshJ5NmJzMrJ+skJ3s/J8soJ1tDJ4siJxs9J6ssJ2smJ/NAJyMgJ0sqJgMkJpM+JuMnJnNCJpshJsMrJnslJgtAJlspJutDJhsjJqs9JvsmJotBJrMgJjtmJtsqJpMkJiM/JnMoJgNDJisiJrs8JlMsJgsmJptAJssfJuspJntEJgtfJqsjJjs+JYsnJRtCJUMhJctmJWsrJSMlJatqJbM/JQMpJZNDJcMiJUs9JeMsJaMmJStBJVsgJYMqJTskJcs+JRsoJatCJdMhJWM8JfsrJbMlJUNAJZMpJSNEJVMjJeM9JTMnJbtBJOsgJHNmJBMrJMskJFNqJFs/JKsoJDtDJMtdJGMiJPM8JIssJEMmJNNAJAMgJCMqJENfJOMjJHM+JMMnJFNCJHshJANnJKMrJFslJOs/JDspJMtDJPMiJIM9JBstJNMmJGNBJJMgJLMqI3MkIwM/I1MoI+NCIwsiI5s8IzMsI+slI3tAI8spI1tEI4sjIxM+I2snI/NBIyMhI6tmI0srIwMlI5M/I+MoI3NDI5siIys9I8MsI3smIwtBIzsgI1sqIxskI6s+IvsnIoNCIrMhItsrIpMlIiNAInMpIgNEIisjIrs9IgsnIptBIssgIusqIqskIjs/IosoIhtDIqNdIkMiItM8ImssIiMmIrNAItsfIgMqIpNEIiNfIrsjIks+IpsnIitCIVshIeNmIXsrITslIcs/IRspIatDIdMiIWM9IfssIbMmIUNBIXMgIZMqIVMkIds+ITMoIbtCIeshIXs8IRMsIcslIVtAIaspITtEIWMjIfM9IUMnIdNBIQMhIYtmISMrIOMkIHM/IMMoIEtDINtdIHsiIAs9IKMsIFsmIOtAIBMgIDsqIPMjIIM+INMnIGNCIJMhIBtnILMrIHMlIANAIFMpIONDIAsjIJs9IOsmIHtBIKMgIMsqIIMkIBM/H2MoH/NCHyMiH7M8H0MsHwMmH5NAH+MpH3NEHwNfH5sjHys+H3snHwtCHzshH7tmH1srHxslH6M/H/soH4NDH7MiH0M9H9ssH5MmHyNBH0sgH3MqHyskH7s+HwsoH5tCHsshHusrHqslHjtAHospHhNEHkMjHtM9HiMnHrNBHtsgHgMrHrskHks/HpsoHitDHlsiHus8HnssHjsmHstAHvMfHhsqHqtEHtMjHmM+HrMnHkNCHmshHvNmHpMrHUslHds/HSspHbtDHesiHXs9HcsmHVtBHYMgHasqHWMkHfM+HUMoHdNCHQMiHYs8HSMsHeMlHWtAHcMpHUtEHXsjHQs+HVsnHetBHRMhHTsrHfMkHYM/HNMoHGNDHJMiHCM9HLMsHHMmHANBHCsgHFMqHAskHJs+HOsnHHtCHKMhHCtnHMsrHIMlHBNAHGMpHPNDHCMjHLM9HAMnHJNBHLsgHOMqHJskHCs/HHsoGwtDGzMiG8M8G1ssGxMmG6NAG/MpG4NEG7MjG0M+G5MnGyNCG0shG3MrGyslG7s/GwspG5tDG8siG1M9G6smGzNBG2MgG4sqG0MkG9M+GyMoG7NCG9shGgMsGrslGktAGpspGitEGlsjGus9GjsnGstBGvMgGhsrGtMkGmM/GrMoGkNDGmsiGvs8GpMsGksmGttAGgsgGisqGrtEGusjGns+GssnGltCGoMhGqsrGmMlGutqGfM/GUMpGdNDGfsiGYs9GdsmGWtBGZsgGbsqGXskGQs/GVsoGetCGRMiGaM8GTssGfMlGYNAGdMpGWNEGZMjGRs+GXMnGftBGSshGVMrGQslGZs/GOsoGHtDGKMiGDM9GIMmGBNBGEMgGGMqGCMkGLM+GAMoGJNCGLshGOMrGJslGCtAGHspGAtEGDMjGMM9GBMnGKNBGNMgGPMqGLMkGEM/GJMoGCNDGEsiF9s8F3MsFysmF7tAFwsqF5tEF8MjF1M+F6MnFzNCF2MhF4MrF0MlF9M/FyMpF7NDF9siF2s9F7smF0tBF3sgF5sqF1skF+M+FzsoF8NCF/MhFxssFtMlFmNAFrMpFkNEFmsjFvs9FksnFttBFgshFisrFuskFns/FssoFltDFoMiFhM9FqssFmMmFvNAFhsgFkMqFtNEFvsjFos+FtsnFmtCFpshFrsrFnslFgtAFbtkFVspFetDFRMjFaM9FfMmFYNBFasgFdMqFYskFRs/FWsoFftCFSsiFbs8FUssFQsmFZtAFespFXtEFaMjFTM+FYMnFRNCFUMhFWMrFSMlFas/FQMpFYtDFLsiFEs9FJsmFCtBFFMgFHsqFDMkFMM+FBMoFKNCFNMhFPMrFLMlFENAFJMpFCNEFEsjFNs9FCsnFLtBFOMgFAsrFMMkFFM/FKMoFDNDFGMiFPM8FIMsE6NhE0MmE9NAEyMqE7NEE9sjE2s+E7snE0tCE3MhE5srE1MlE+M/EzMpE8NDE/MiE4M9E9MmE2NBE4sgE7MqE2skE/s+E0soE9tCEwsiE5M8EyssE+slE3NAEsspElNEEoMjEhM+EmMnEvNBEhshEkMrEvskEos/EtsoEmtDEpsiEis9EnsmEgtBEjMgElsqEutEEhMkEqM+EvMnEoNCEqshEtMrEoslEhtAEtNkEmspEftDESsjEbs9EQsnEZtBEcMgEesqEaMkETM/EYMoERNDETsiEcs8EWMsERsmEatAEfspEYtEEbsjEUs+EZsnEStCEVMhEXsrETMlEcM/ERMpEaNDEdMiEVs9ELMmEDtBEGsgEJMqEEskENs+ECsoELtCEOMhEAssEMMlEFNAEKMpEDNEEGMjEPM9EEMnENNBEPsgECMrENskEGs/ELsoEEtDEHMiEAM9ELthEFMmD+NADzMqD8NED/MjD4M+D9MnD2NCD4shD7MrD2slD/s/D6tkD0spD9tDDwMjD5M9D+MmD3NBD6MgD8MqD4MkDxM/D2MoD/NCDxsiD6s8D0MsD/slD4tADtspDmtEDpsjDiM+DnsnDgNCDjMhDlsrDhMlDqM/DvMoDoNDDqsiDjs9DvNhDosmDhtBDksgDmsqDiskDrs+DgsoDptCDsMhDusrDqMlDjNADuNkDoMpDhNEDTsjDcs9DRsnDatBDdsgDfsqDbskDUs/DZsoDStDDVMiDeM8DXssDTMmDcNADRMqDaNEDcsjDVs+DasnDTtCDWshDYsrDUslDds/DSspDbtDDeMiDXM9DCtiDMMmDFNBDIMgDKMqDGMkDOs+DEMoDMtCDPshDIs8DCMsDNslDGtADLspDEtEDHMjDAM+DLtiDFMnDONBDBMhDDMrDPMkDIM/DNMoDGNDDIsiDBs9DMthDGsmDPtACyMgC0sqC9tECwMkC5M+C+MnC3NCC6MhC8MrC4MlCxNAC8NkC2MpC/NDCxsjC6s9C1tiC/smC4tBC7sgC9sqC5MkCyM/C3MoCwNDCzMiC8M8C1MsCxMmC6NAC/MpCoNECqsjCjs+CvNiCosnChtCCkshCmsrCislCrM/CgspCpNDCsMiClM9CgNiCqMmCjNBClsgCoMqCjskCss+ChsoCqtCCtshCvsrCrslCktACvtkCpspCitEClMjCuM9CZNiCTMnCcNBCesgCRMrCcskCVs/CasoCTtDCWsiCfs8CathCUsmCdtACSsqCbtECeMjCXM+CcMnCVNCCYMhCaMrCVslCes/CaNkCTspCctDCfsiCYs9CatHCTtiCNsmCGtBCJMgCLsqCHMkCAM/CFMoCONCCBMiCJs8CDMsCFNhCPMlCHtACNMpCFtECIsjCBs+CMtiCGsnCPtBCCMhCEsrCAMlCJM/COMoCHNDCKMiCDM9CONhCIMmCBNBCDsgB2MqBxskB6s+B/snB4tCB7MhB9srB5MlByNAB9tkB3MpBwNEBzMjB8M9B3NiBxMnB6NBB8sgB/MqB6skBzs/B4soBxtDB0siB9M8B4thByMmB7NABwMqB5NEBsMjBlM+BgNjBqMnBjNCBlshBoMrBjslBss/BhspBqtDBtsiBmM9BotHBhtiBrsmBkNBBnMgBpsqBlMkBuM+BjMoBsNCBushBns8BhMsBjNhBsslBltABhNlBqspBjtEBmsjBvs9BatiBUsnBdtBBQMhBSsrBeMkBXM/BcMoBVNDBXsiBQs9BcNhBVsmBetABTsqBctEBfsjBYs+BdsnBWtCBZMhBbsrBXMlBQNABbNkBVMpBeNDBRMjBZs9BcNHBVNiBesmBXtBBKsgBMsqBIskBBs/BGsoBPtCBCMiBLM8BEssBGthBAMmBJNABOMpBHNEBKMjBCs+BONiBIMnBAtCBDshBGMrBBslBKs/BPsoBItDBLMiBEM9BPthBJMmBCNBBFMgA3MqAzMkA8M+AxMoA6NCA8shA1s8A/MrAwthA6slAztAA+tkA4spAxtEA0MjA9M9A4tiAyMnA7NBA+MgAwMrA8MkA1M/A6MoAzNDA1siA+s8A5thAzsmA8tAAxsqA6tEA9sjAmM+ArMnAkNCAnMhApMrAlMlAuM/ApNkAjMpAsNDAusiAns9AqNHAjNiAssmAltBAosgAqsqAmskAvM+AksoAtNCAgMiApM8AissAkNhAuMlAnNAAsMpAlNEAnsjAgs+AsNiAVsnAetBARshATsrAfskAYs/AdsoAWtDAZMiASM9AdNhAXMmAQNBAVMqAeNEAQskAZs+AesnAXtCAashAcsrAYslARtAActkAWspAftDASMjAbM9AdtHAWNiAQMnAZNBAMMgAOMqAKMkACs/AHsoAAtDADsiAMs8AHthABsmAKtAAPspAItEALMjAEM+AJMnACNCAFMhAHMrADMlALs/ABMpAJtDAMsiAFs9AHtHAAtiAKsmADtBAGMgAIsq/0Ik/9I+/yIo/7JC/+Ih/3I8/wIs/yJh/8Il/1JA/wJl/6Ip/zJE/1oj/+o9/5pi/zon/8pB//Ig/xor/9Ik/2I//7Io/0JD/3Ii/wI9/7Jh/1Im/+JA/zIq/8JE/+oj/3o+/son/lpC/ooh/qor/mol/vI//qpk/kIp/tJD/gIj/pI9/rJH/kJi/uIm/nJB/pog/sIq/nok/go//loo/upC/hoi/qI8/lph/vol/oJA/top/mJE/pIj/iI+/XIn/QJC/Soh/VIr/Qol/Zo//eoo/XpD/aoi/To9/eph/Yom/RpB/Woq/SIk/bI+/QIo/ZJC/boh/Uo8/eIr/QJh/Zol/SpA/eJk/Xop/QpE/Toj/co9/Xpi/Ron/apB/NIg/Poq/LIk/EI//JIo/CJD/FIi/No8/JJh/DIm/LpA/Aoq/JpE/Moj/Fo+/Kon/DpC/GIh/Ior/EIl/NI//Ipk/CIp/LJD/OIi/Go9/JJH/CJi/MIm/EpB/Hog/KIq+1ok++o++zoo+8pC+/Ih+4I8+zph+9Il+2JA+xpl+7Ip+0JE+3Ij+wI++7Ji+1In++JB+woh+zIr++ok+3o/+8oo+1pD+4Ii+xI9+8ph+2Im+/JA+0Iq+9JE+wIk+5I++uIn+nJC+poh+io8+sIr+tpg+nol+gpA+rpk+lop+upD+hoj+qI9+spH+lpi+vom+oJB+rIg+tIq+pIk+iI/+nIo+gJD+ioi+ro8+nJh+gom+ppA+uop+npE+qoj+jI++Yon+RJC+UIh+Wor+SIl+bI/+QIp+ZJD+boi+Uo9+XJH+QJi+Zom+SpB+Xoq+Tok+co++Roo+apC+dIh+WI8+for+RJh+bIl+UJA+fJk+ZIp+SJE+Uoj+do9+ZJi+Son+bpB+Oog+Aor+Mok+Fo/+Koo+DpD+GIi+PI8+KJh+EIm+NJA+CIq+LJE+OIj+Go++MIn+EpC+Hoh+Jor+Fol+Oo/+Jpk+Dop+MpD+PIi+II9+KpH+Dpi+NIm+GJB+JIg+LIq99Jf93Ik9/o+91Io99pC9woi95o890ph9+ol93pA98op91pE94Ij9xI+92In9/JB9yIh90Ir9wIl95I/9+Io93JD95oi9yo991JH99ph93om9wpB91oq9+pE9xIk96I+9vIn9oJC9rIh9kI89tIr9vJg9pIl9iJA9tJk9nIp9gJE9ioj9ro99uJH9mpi9gon9ppB9sog9uoq9gpg9qok9jI/9oIo9hJD9kIi9tI89oJh9iIm9rJA9gIq9pJE9roj9ko+9Zon9SpC9Voh9Xor9Tol9cI/9Rop9aJD9dIi9WI99YJH9RJi9bIm9UJB9ZIq9bJf9Uok9do+9Soo9bpC9eoh9Xo89Qos9Sph9col9VpA9Qpl9aop9TpE9WIj9fI99aJi9UIn9dJB9Pog9CIr9Nok9Go/9Loo9EpD9Hoi9Ao99Lph9Fom9OpA9Doq9MpE9PIj9II+9NIn9GJC9JIh9Bo89LIr9NJg9HIl9Po/9LJk9Eop9NpD9Aoj9Jo99LpH9Epi9Oom9HpB9KIg9Moq8+pf84Ik8xI/82Io8/JC8yIi86o882Jh8wIm84pA8+Ip82pE85oj8yo+83on8wpC8zIh81or8xIl86I/8/Io84JD87Ii80I982JH8/Jh85Im8yJB83Iq84pf8yok8ro+8goo8ppC8sIh8lI88uor8gph8qIl8jJA8upk8oIp8hJE8kIj8tI98oJi8iIn8rJB8tog8gIr8hpg8rok8ko/8poo8ipD8loi8uI88pph8jom8sJA8npl8hIq8qJE8tIj8mI+8bIn8UJC8Woh8ZIr8Uol8do/8ZJk8Sop8bpD8eoi8XI98ZpH8Spi8com8VJB8aoq8cJf8WIk8fI+8UIo8dJC8foh8Yo88UJh8dol8WpA8SJl8bop8UpE8Xoj8Qo+8Von8epB8BIh8Dor8FJg8PIk8II/8NIo8GJD8Ioi8Bo98EJH8NJh8Gom8PpA8Eoq8NpE8Gpf8Aok8Jo+8Oon8HpC8KIh8DI88Mor8OJg8IIl8BJA8MJk8GIp8PJD8CIj8Ko98NJH8GJi8AIn8IpB8Log79oq7/pf75ok7yo/73oo7wpD7zIi78I873ph7xIm76JA71pl7/Ip74JE77Ij7zo+75In7xpC70oh73Ir74pg7yol77o/7wop75pD78Ii71I973pH7wpi76Im7zJB74Iq76Jf7kIk7tI+7iIo7rJC7toh7mo87gIs7hph7rol7kpA7vpk7pop7ipE7lIj7uI97ppi7jIn7sJB7vIg7hIr7jJg7tIk7mI/7rIo7kJD7moi7vo87iJH7qph7kom7tpA7opl7ioq7rpE7uoj7nI+7con7VJC7YIh7RI87aIr7cJg7WIl7fI/7aJk7UIp7dJD7foi7Yo97bJH7UJi7dom7WJs7WpB7boq7dpf7Xok7QI/7Voo7eJC7RIi7aI87VJh7fIl7YJA7TJl7dIp7WJE7Yoj7Ro+7Won7PpB7Coh7Eor7Gpg7Aol7Jo/7Ooo7HpD7KIi7DI97FpH7OJh7IIm7BJB7GIq7IJf7Bok7Ko+7Pon7IpC7Loh7Eo87Nor7Ppg7Jol7CpA7Npk7Hop7ApE7DIj7MI97OpH7HJi7BIn7KJB7NIg6/Iq6xJg67Ik6zo/65Io6xpD60oi69o86/pG64ph6yom67pA62pl6woq65pE68Ij61I+66In6zJC62Ih64Ir66Jg60Il68o/6yIp66pD69oi62o964pH6xpi67om60pB65oq6rpf6lIk6uI+6jIo6sJC6vIh6oI86hIs6jJh6tIl6mJA6hJl6rIp6kJE6moj6vo96qpi6kon6tpB6gIh6ior6kpg6uIk6nI/6sIo6lJD6oIi6hI96jJH6sJh6mIm6vJA6qJl6kIq6tJE6lpf6voj6oo+6don6WpC6Zoh6SI86bor6dpg6Xol6QJA6bpk6Vop6eJD6RIj6aI96cJH6VJi6fIm6Xps6YJB6dIq6fJf6Yok6Ro/6Woo6fpC6Soi6bI86dpG6Wph6Qom6ZJA6Upl6eop6XJE6aIj6TI+6IIn6BJC6Doh6GIr6IJg6Bol6Ko/6Poo6IpD6Loi6Eo96GpH6Pph6Jom6CpB6Hoq6JJf6DIk6MI+6BIo6KJC6Moh6Fo86PIr6BJh6Kol6DpA6PJk6Iop6BpE6Eoj6No96PpH6Ipi6Con6LpB5wor5yJg58Ik51I/56Io5zJD52Ii5+o85xJH56Jh50Im58pA54Jl5yIq56pE5zpf59oj52o+57on50pC53Ih5wI855or57pg51Il5+I/55pk5zIp58JD5/Ii53o956JH5zJi59Im51pB5rIq5spf5mok5vo+5koo5tpC5gIi5pI85kph5uIl5nJA5ipl5sIp5lJE5oIj5hI+5sJi5mIn5vJB5hoh5kIr5lpg5vok5oo/5too5mpD5pIi5iI95kpH5tph5nIm5gJB5lIq5nJf5RIk5aI+5fIn5YJC5aoh5To85dIr5epg5Yol5RpA5cpk5Wop5fpD5Soj5bI95Wpi5Qon5ZJB5eoq5QJg5aIk5TI/5YIo5RJD5Toi5co85fJG5YJh5Rom5apA5WJl5fop5YpE5boj5UI+5Ppi5Jon5CJC5FIh5Hor5JJg5DIl5MI/5HJk5BIp5KJD5Moi5Fo95IJH5BJi5Kom5DpB5Ioq5Kpf5Eok5No+5Coo5LpC5OIh5HI85Aos5JpG5CJh5MIl5FJA5AJl5KIp5DJE5Foj5Oo95KJi4zon48pB4xor4zpg49ok42o/4/JZ4/ou4wIE44pJ45Ie4xpk4yI54yoO47JT47oo40Ju40pD41IY49Jd49oy4+IH42pN43Ii4/pn4wI94woS45JX45os46IB4ypH4zIc47Jh47o248IL40pR41Im49pr4+JA4+oV43Jb43ow44IF4wpL4xIg45Jl45o646IP4ypV4zIq47pv48JE48oZ41Jf41o042IJ4+pO4/Ij43Jp43o+44IT4wpZ4xIu4xoD46JI46od4zJj4zo440IN48pS49In41Jt41pC42IX4+pc4/Ix4/oG44JM44oh4xJn4xo84yIR46pW47Ir47IA4zpG40Ib48pg49I149oK42JQ42ol4/Jq4/o/4wIV44pa44ov45IE4xpK4yIf46pk47I547oO40JU40op49Ju49pD4+IY42pe42oz43II4/pN4wIj44po45I945oS4yJY4yot4zIC47pH48Ic40pi40o341IM49pR4+Im42ps43JB43oW4wJc4wox4xIG4ppL4qIg4ipm4io74jIQ4rpV4sIq4kpw4lJF4loa4uJf4uo04vIJ4npP4oIk4gpq4go/4hIU4ppZ4qIu4qoD4jJJ4joe4sJj4so44tIN4lpT4mIo4upt4upC4vIX4npd4oIy4ooH4hJN4hoi4qJn4qo84rIR4jpX4kIs4koB4spG4tIb4lph4mI24moL4vJQ4vol4oJr4opA4pIV4hpb4iIw4ioF4qpK4rIf4jpl4kI64koP4tJU4top4mJv4mpE4nIZ4vpe4gI04goJ4opO4pIj4hpp4iI+4ioT4rJY4rot4sIC4kpI4lId4tpi4uI34uIM4mpS4nIn4vps4gJC4goX4pJc4pox4qIG4ipM4jIh4rpm4sI74sIQ4kpW4lIr4loA4uJF4uoa4nJg4no14oIK4gpQ4hIl4ppq4qI/4qIU4ipa4jIv4joE4sJJ4soe4lJk4lo54mIO4upT4vIo4npu4oJD4oIY4gpe4hIz4hoI4qJN4qoi4jJo4jo94kIS4spX4tIs4toB4mJH4mIc4uph4vI24voL4oJR4oom4hJs4hpB4iIW4qpb4rIw4roF4kJL4kIg4spl4tI64toP4mJV4Woq4fJv4fpE4QIa4Ypf4ZI04ZoJ4SJP4SIk4app4bI+4boT4UJZ4Uou4VID4dpI4eId4Wpj4XI44XoN4QJT4QIo4Ypt4ZJC4ZoX4SJd4Soy4TIH4bpM4cIh4Upn4VI84VoR4dpW4eIr4eoA4XJG4Xob4QJh4Qo24RIL4ZpQ4aIl4Spr4TJA4ToV4bpa4cIv4coE4VJK4Vof4eJk4eo54fIO4XpU4YIp4Qpv4RJE4RoZ4Zpe4aIz4aoI4TJO4Toj4cJo4co94dIS4VpY4WIt4WoC4fJH4foc4Xpi4YI34YoM4RJS4Ron4aJs4apB4bIW4Tpc4UIx4UoG4dJL4dog4Vpm4WI74WoQ4fJV4foq4YpF4ZIa4Rpg4SI14SoK4bJP4bok4Tpq4UI/4UoU4dJZ4dou4eID4WpJ4XIe4fpj4QI54QoO4ZJT4Zoo4Rpu4SJD4SoY4bJd4boy4cIH4UpN4VIi4dpn4eI84eoR4XJX4Xos4XoB4QJH4Qoc4ZJh4Zo24aIL4SpR4TIm4bpr4cJA4coV4VJb4VIw4VoF4eJK4eof4XJl4Xo64YIP4QpV4RIq4Zpv4aJE4aoZ4TJf4TI04ToJ4MJO4Moj4FJp4Fo+4GIT4OpY4PIt4PoC4IJI4Iod4BJj4BI44BoN4KJS4Kon4DJt4DpC4EIX4Mpc4NIx4NoG4GJM4Goh4PJm4PI74PoQ4IJW4Ior4JIA4BpG4CIb4Kpg4LI14LoK4EJQ4Eol4NJq4NI/4NoU4GJa4Gov4HIE4PpJ4AIf4Ipk4JI54JoO4CJU4Cop4LJu4LJD4LoY4EJe4Eoz4FII4NpN4OIi4Gpo4HI94HoS4AJY4Aot4BIC4JJH4Joc4CJi4Co34DIM4LpR4MIm4Eps4FJB4FoW4OJb4Oow4PIF4HJL4Hog4AJm4Ao74BIQ4JpV4KIq4Cpw4DJF4Doa4MJf4Mo04NIJ4FJP4Fok4OJp4Oo+4PIT4HpZ4IIu4IoD4BJJ4Boe4KJj4Ko44KoN4DJT4Doo4MJt4MpC4NIX4Fpd4GIy4GoH4PJM4Poh4IJn4Io84IoR4BJX4Bos4CIB4KpG4LIb4Dph4EI24EoL4NJQ4Nol4GJr4GpA4GoV4PJa4Pov4AIF4IpK4JIf4Bpl4CI64CoP4LJU4Lop4EJv4EpE4EoZ4NJe4Noz4OII4GpO4HIj4Ppo4AI+4AoT4JJY4Jot36IC3ypI3yod37Ji37o338IM30pS31In39ps3+JB3+oW33Jc33ox34IG3wpM3woh35Jm35o736IQ3ypW3zIr3zoA38JF38oa31Jg31o132IK3+pP3+ok33Jq33o/34IU3wpa3xIv3xoE36JJ36oe3zJk3zo530IO38pT38oo31Ju31pD32IY3+pd3/Iy3/oH34JN34oi3xJo3xo93yIS36JX36os37IB3zpH30Ic38ph39I239oL32JR32om3/Jr3/pA3wIW34Jb34ow35IF3xpL3yIg36pl37I637oP30JV30oq39Jv39pE3+IZ32Jf32o033IJ3/pO3wIk34pp35I+35oT3yJZ3you3zID37pI38Id30Jj30o431IN39pS3+In32pt33JC33oX3wJd3woy3xIH35pM36Ih3yJn3yo83zIR37pW38Ir38oA31JG31ob3+Jg3+o13/IK33pQ34Il3wJr3wpA3xIV35pa36Iv36oE3zJK3zof38Jk38o539IO31pU32Ip3+Ju3+pD3/IY33pe34Iz34oI3xJO3xoj36Jo36o937IS3zpY30It30IC38pH39Ic31pi32I332oM3/JR3vom3oJs3opB3pIW3hpc3hox3iIG3qpL3rIg3jpm3kI73koQ3tJV3toq3mpF3nIa3vpf3vo03gIK3opP3pIk3hpq3iI/3ioU3rJZ3rou3kpJ3lIe3tpj3to43uIN3mpT3nIo3vpt3gJD3goY3pJd3poy3ipN3jIi3rpn3ro83sIR3kpX3lIs3uJG3uob3nJh3no23gpR3hIm3ppr3ppA3qIV3ipb3jIw3sJK3sof3lJl3lo63upU3vIp3npv3npE3oIZ3gpf3hI03qJO3qoj3jJp3jo+3spY3tIt3lpI3mId3upi3vI33oJS3oon3hJt3hpC3qpc3rIx3jpM3kIh3spm3tI73mJW3mor3vpF3opg3pI13hpQ3iIl3qpq3rI/3kJa3kov3tpJ3mpk3nI53vpT3gIp3opu3pJD3iJe3ioz3rpN3sIi3kpo3lI93tpX3uIs3nJH3gJi3go33ppR3qIm3ips3jJB3rpb3sIw3VJL3eJl3eo63XpV3YIq3Qpw3RJF3Zpf3aI03TJP3Tok3cJp3co+3VpZ3fJI3Xpj3YI43RJT3Roo3aJt3apC3Tpd3dJM3dIh3Vpn3WI83fJW3for3YpG3Rph3bJQ3bIl3Tpr3UJA3dJa3WpK3fpk3ZJU3ZIp3Rpv3SJE3bJe3UpO3VIj3dpo3eI93WpY3QJI3ZJi3SpS3TIn3bps3cJB3Upc3eJL3XJm3QpW3RIr3Spg3cJP3cok3VJq3Vo/3epZ3Qpk3aJT3aoo3TJu3TpD3cpd3Woi3epn3fI83YJX3RpH3aph3Uom3cpr3dJA3WJb3Ypl3Coq3Kpv3EJf3OIj3Gpp3HI+3CJj3MIn3Ept3FJC3AJn3Ao83KIr3DJG3MJg3Fol3OJq3Oo/3KJk3Dop3MJu3MpD3Poi3II93KpH3Dpi3Nom3GJB3Loq3EJw3NJf3HIk3AI/3FIo3OJC3Aoi3Jo83MJG3FJh3Ool3HpA3DJl3Mop3FpE3Ope24oj2xo+28pi22on2/pB20or22Jg2wIl25I/2+Io23JD25oi2yo921JH2+Jh23om2wpB28Jl21oq23pf2xok26o+21pj2/on24pC27Ih20I829or22pG2/Jg25Il2yJA29Jk23Ip2wJE25Je2zIj27o92nJi2hIn2ppB2vIq2gpg2qok2jo/2ooo2hpD2kIi2tI82vpG2oph2iIm2rJA2mpl2gIq2iJf2sIj2ko+2gJj2qIn2ipC2oIr2ppg2jol2so/2npk2hop2qpD2tIi2mI92opH2hpi2bIm2UJB2ZIq2bJf2VIk2eI+2ZJj2TIo2cJC2eoh2Xo82aJG2Sph2col2VpA2Qpl2aop2TpE2cpe2WIj2fI92api2UIn2dJB2SIr2UJg2eIk2XI/2cIo2VJD2Xoi2Qo92TJH2bph2Vom2epA2Jpl2Doq2Fpf2Poj2II+2Dpj2Non2GJC2CI82Lor2EJG2NJg2HIl2AJA2LJk2FIp2OJD2Aoj2Jo92FJi2Oom2HpB2Moq2Opf2Iok2BI/2Goo2PJC2CIi2LI82NJG2GJh2AIm2JJA2EJl1+Ip1wJf15oj1yo+1+Ji13on1wpC11or13pg1xol16o/11pk1/oo14pD17Ii10I912pH1/Jh15Im1yJB19Jl13Iq15Jf1yok17o+13Jj1woo15pC11o81+or13pG1wph16ol1zpA1+pk14op1xpE1qJe1kIj1tI91oJi1iIn1rJB1gIr1iJg1sIk1ko/1qIo1ipD1loi1uo81gpH1pph1jom1spA1npl1hoq1jpf1tIj1mI+1hpj1rIn1kJC1vo71pIr1iJG1rJg1lIl1to/1pJk1jIp1rpD1eoi1Xo91ZpH1Spi1com1VpB1aoq1cpf1WIk1fI+1apj1UIo1dJC1QIi1ZI81bJG1UJh1eIl1XJA1SJl1cIp1dpe1Xoj1Qo+1bpi1Von1epB1Tor1Vpg1fIk1YI/1Tpk1dIo1WJD1ZIi1SI91EJH1NJh1HIm1AJB1LJl1FIq1Npv1Gpf1Aok1Jo+1Epj1Oon1HpC1DI81Mor1FpG1Opg1Iol1BJA1Mpk1Gop1IJe1CIj1LI91GJi1AIn1JJB1OIq1AJg1Jok1Co/1OJj1Hoo1ApD1Doi1MI81OpG1Hph0xom06JA01pl0/op0xJf07Ij00I+0/Ji05In0yJC03Ir05Jg0yol07o/03Jk0wop05pD08oi01o903pH0wpi06om0zpB0+pl04oq0xJw06Jf00Ik09I+04Jj0yIo07JC02o805JG0yJh07ol00pA0gJl0pop0rpe0loj0uo90ppi0jon0spB0hor0jJg0tIk0mI/0hJk0rIo0kJD0nIi0vo80iJH0rJh0lIm0tpA0pJl0jIq0rJv0kpf0uoj0no+0ipj0son0lpC0hI80qor0jpG0spg0mIl0vI/0qpk0UIp0dJD0QIj0Yo90bJH0UJi0eIm0WpB0cIq0dpf0Xok0Qo/0bpj0Voo0epC0RIi0aI80cpG0Vph0fIl0YJA0Tpl0dIp0fJe0ZIj0SI+0dJi0XIn0QJC0VIr0Wpg0Qol0Zo/0Upk0eoo0XpD0KIi0DI90FpH0Oph0IIm0BJB0Mpl0GIq0Opv0IJf0CIk0LI+0GJj0AIo0JJC0Eo80OIr0HJG0Ppg0Jol0CpA0Npk0Hop0Jpe0Doj0MI90Hpi0Bon0KJB0Poq0BJg0LIk0EI/0PJj0JIo0CJDz0oiz9o8zwJHz5Jhzyomz7pAz3Jlzwoqzypfz8ojz1I+zwpjz6onzzJCz4orzxJGz6Jgz0Ilz9I/z4JkzyIpz7JDz9oiz2o9z5JHzyJiz7omz0pBz5oqz7pfz1okz+o+z5pjzzooz8pCz4I8zqpGzjJhztIlzmJAzhJlzrIpztJezmojzvo9zrJizkonztpBziorzkpgzuokzno/zipkzsoozlpDzoIizhI9zjpHzsJhzmImzvJAzqJlzkIqzspvzmJfzgIkzoo+zkJjzuInzmpCzio8zsIrzkpGztpgzXolzQpAzbpkzVopzXpezRIjzaI9zVpizfImzYJBzdIqzfJfzZIkzRo/zdJjzXIozfpCzbo8zdpGzWphzQomzZpAzUplzeopzQpfzaIjzTI+zepizYInzRJCzWIrzYJgzSIlzbI/zGJkzAIpzJJDzLoizEo9zHJHzPphzJomzCpBzNplzHoqzJpfzDIkzMI+zHpjzBIozKJCzGI8zIJGzBJhzLIlzEJAzPJkzJIpzKpezEojzNo9zIpizConzLpBzAorzCpgzMokzFI/ywpky6ooyzJDy2Iiy/I8yxJHy6Jhy0Imy9JAy4JlyyIqy0Jfy9ojy2o+yyJjy7ony0pCy5oryypGy7pgy1oly+I/y5pkyzopy/Iiy4I9yzJiy9Imy2JBy7Iqy9Jfy2oky/o+y7JjykooytpCypo8yrpGykphyuolynpAyiplysopyuJeyoIjyhI+ysJiymInyvJBykIrymJgyvokyoo/ykJkytooympDypoiyio9ykpHytphynomygpByrplyloqynJfyhIkyqI+ylJjyvInyoJCyTo8ydIryWJGyfJgyZIlyRpAydJkyXIpyYpeySojybo9yWpiyQonyZpByeoqyQpgyaIkyTI/yepjyYIoyRJDyco8yfJGyYJhySImyapAyWJlyQIqyRpfybojyUo+yfpiyZonySpCyHoryJpgyDIlyMI/yHpkyBIpyNIiyGI9yIJHyBJiyLImyEJByPJlyJIqyKpfyEokyNo+yIpjyCooyLpCyHI8yJpGyCphyMIlyFJAyAplyKIpyMJeyGIjyPI9yKJiyEInyNJByCIrxzpgx9okx2o/xxpkx7oox0pDx3oixwI9xypHx7phx1omx+JAx5plxzoqx1Jfx/Ijx4I+xzJjx9Inx2JCx7Irx0JGx9Jgx2olx/o/x7Jkx0opx2pexwojx5I9x0pix+omx3JBx8oqx+JfxoIkxhI/xsJjxmIoxvJCxqo8xtJGxmJhxvolxopAxkJlxtopxvpexpojxio+xtpixnonxgpCxlorxnJgxhIlxqI/xlJkxvIoxqoixjo9xmJHxvJhxoomxhpBxtJlxmoqxopfxiokxbo+xWpjxQooxZpCxVI8xXpGxQJhxaIlxTJAxeJkxYIpxaJexUIjxco9xYJixSInxapBxQIrxRpgxbokxUo/xfpjxZooxSpDxVIixeI8xQpHxZphxTImxcJAxXplxRIqxTJfxdIjxVo+xBJjxLInxDpCxJIrxBpGxKpgxEolxNo/xIpkxCopxEpexOIixHI9xCpixMImxFJBxApmxKIqxMJfxGIkxPI+xKJjxEIoxNJCxIo8xLJGxDphxNolxGpAxBplxLopxNpexHIjxAI+xLpiw1Inw+JBwzIrw1Jgw/Ikw4I/wzJkw9Iow4oiwxo9w0JHw8phw2omw/pAw6plw0oqw2pfwwokw5I+w0pjw+onw3JCw8orw1JGw+Jgw4IlwxJAw8Jkw2Ipw4Jewxojw6o9w2Jiw/omwopBwkJmwtoqwvpfwpokwiI/wtpjwnoowgJDwsI8wuJGwnJhwhImwqJAwlJlwvIpwhJfwqojwjo+wvJiwoonwhpCwmorwopgwiolwro/wmpkwgopwiJewsIiwlI9wnpHwgJiwqImwjJBweJlwYIqwaJfwTokwco+wYJjwRoowapCwWo8wYpGwRphwbolwUpAwfpkwZopwbpewVIjweI9wZJiwTInwcJBwRIrwTJgwdIkwVo/wRJkwbIowTpDwWoiwfo8wRpHwaphwUomwdpAwYplwCoqwEpfwOIjwHI+wCpjwMInwFJCwKIrwDJGwMJgwGIlwOo/wKJkwEIpwFpewPoiwIo9wDpiwNomwGpBwBpmwLoqwNpfwHIkwAI/wLpjwFIowOJCwKI8wMJGwFJhwPIlwIJAwDJlwNIpv+pev4ojvxo+v8piv2onv/pBv0orv2pgvwIlv5I/v0pkv+Iov6IivzI9v1JHv+Jhv4ImvxJBv8Jlv2Iqv3pfvxokv6o+v1pjv/onv4pCv2pGv/pgv5olvyJAv9pkv3opv5JevjIjvsI9vnJivhInvqJBvlJmvvIqvhJgvqokvjo/vvJjvooovhpDvtI8vvpGvophviomvrJAvmplvgoqviJfvsIjvlI+vgJjvqInvjJCvoIrvqJgvjolvso/voJkvhopvjpevtoivWo9vRpivbomvUpBvfplvZoqvbJfvVIkveI+vZJjvTIovcJCvXo8vaJGvTJhvcolvVpAvRJlvaopvcpevWojvfo9vapivUonvdpBvYpmvSorvUJgveIkvXI/vSJkvcIoveJdvYIivQo9vDJHvMJhvGImvOpAvKJlvEIqvFpfvPojvIo+vDpjvNonvGpCvLorvEpGvNpgvHIlvAJAvLpkvFIpvHJevBIjvJo9vFJivPImvHpBvDJmvNIqvOpfvIokvBo/vMpjvGoovPpCvIpdvLI8vNpGu2phuwImu5JAu0plu+IpuwJfu6IjuzI+u+Jiu4InuxJCu2Iru3pguxolu6o/u1pku/oouxpeu7Iiu0I9u2pHu/phu5ImuyJBu9plu3Iqu5JfuzIku8I+u3JjuxIou6JCu1o8u4JGuwphuqolujpAuupkuoopuqpeukojutI9uopiuionurJBumpmugoruiJgusIkulI/ugJkuqIousJduloiuuo8uhJHuqJhujomuspAuoJluhoqujpfutojumI+uhpjuronukJCuporuiJGurJgulIlueI/uZJkuTIpuVJeueoiuXo9uTJiucomuVpBuRJmuaoqucpfuWokufo+uapjuUooudpCuWJduZI8ubpGuUJhueIluXJAuSJlucIpueJeuXojuQo+ucJiuVonuepBuaJmuToruVpgufokuYo/uDpkuNoouPpduJIiuCI9uEpHuNJhuHImuAJBuLJluFIquHJfuBIkuJo+uFJjuPInuHpCuFpGuOpguIoluBpAuMpkuGopuIpeuCIjuLI9uGpiuAInuJJBuEpmuOIquAJguKIkuCo/t+Jjt4IotwpDt5pdt8o8t+pGt3phtxomt6Jrt6pAt1plt/optxpft7Ijt0I+t/pit5IntyJCt3Irt5JgtzIlt8I/t3JktxIptypet8oit1o9twpit6omtzpBt+plt4oqt6pft0Ikt9I+t4pjtiIotrJCtkJdtnI8tpJGtiJhtsIltlJAtgJltqIptsJetlojtuo9tppitjontspBtnpmthortjpgttoktmI/thpktroottJdtnIitgI9tiJHtrJhtlImttprtuJAtpJltjIqtlJftuojtno+tjJjtsontVpCtTpGtcpgtWoltfI/tapktUoptWJetQIjtZI9tUJiteImtXJBtSJmtcIqteJftXoktQo/tcJjtVootepCtXpdtao8tcpGtVphtfoltYpAtTpltdoptfJetZIjtSI+tdJitXIntQJCtLJmtFIrtHJgtAoltJo/tFJktOootApetKoitDo9tFpHtOphtIomtBpBtMpltGoqtIpftCIktLI+tGJjtAIotJJCtCJdtHJGtAJhtKIltCpAtOJktIIptJpetDojtMo9tHpitBontKpBs1pms/oqsxpgs7Iks0I/s/pjs5IosyJDs7Jds+I8swJHs5JhszIms7prs7pAs3JlsxIqsypfs8ojs1o+swpjs6onszpCs8pcsxpGs6pgs0Ils9I/s4pksyIps0Jes+Iis3I9syJis8Ims1JBswJmsqIqsrpfsloksuo+sppjsjoosspCslpdsoI8sqpGsjphstIlsmJAshplsrIpstJesnIjsgI+srJislInsuJBspJmsjIrslJgsuoksno/sipkssoosupdsooishI9sjpHssphsmomsuprsvJAsqplsUoqsWJfsQIksZI+sUJjseInsXJCsQJdsVJGseJgsXolsQpAscJksVopsXpesRojsao9sVpisfomsYJBsTpmsdoqsfJfsZIksSI/sdJjsXIosQJDsZJdsbo8seJGsXJhsQomsZpAsVJlseopsApfsKojsDo+sOpisIonsBpCsKJcsMpmsGorsIJgsCIlsLI/sGJksAIpsCJesLoisEo9sAJisJomsCpBsOJlsHoqsJpfsDoksMo+sHpjsBoosKpCsDpdsIpGsBphsLIlsEJAsPJksJIpsLJer1Ijr9o9r5JirzInr7pBr3JmrxIrrypgr8okr1o/rwpkr6oorzpDr8pdr2Iir/I8rxpHr6phr0Imr9JAr4plryIqr0Jfr+Ijr3I+ryJjr8Inr0pCr9pcrypGr7pgr1olr+o/r5pkrzopr1pervIiroI9rjpirtImrmJBrhpmrrIqrtJfrnIkrgI/rrJjrlIoruJCrmpdrpo8rsJGrkphruolrnpAriplrsopruperoIjrhI+rspirmInrvJBroJcrqpmrkIrrtJFrmJgrgIlrpI/rkJkruIorgJerpoirSo9rVJHreJhrXomrQJsrQpBrbplrVoqrXpfrRokraI+rVpjrfonrYJCrRJdrWJGrfJgrZIlrSJArdJkrXIprZJerSojrbo9rXJirQonrZpBrVJmreoqrQpgraokrTo/repjrYoorRJDraJdrdI8rPJGrIJhrCImrLJArGJlrAIqrCJfrLojrEo+rAJjrJonrCpCrLpcrOJmrApGrJpgrDolrMo/rHpkrBoprDJerNIirGI9rBJirLImrDpsrEJBrPJlrJIqrLJfrEokrNo+rJJjrCoorLpCrEpdq5pGqyphq8olq1pAqwplq6opq8peq2Ijq/I9q6piq0Inq9JBq2Jcq4JmqyIrq0Jgq+Ikq2o/qyJkq8Ioq9pdq3oiqwo9qypHq7phq1omq+pAq5plqzoqq1pfq/Ijq4I+qzpjq9Inq2JCq/Jcq0JGqtJgqnIlqgJAqrJkqlIpqmpeqgojqpo9qkpiquomqnpBqipmqsoqqupfqoIkqhI/qspjqmIoqvJCqoJdqrI8qtJGqmJhqgImqpJAqkJlquIpqvpeqpojqio+qtpiqnonqgpCqppcqrpmqlorqupFqnpgqRIlqaI/qVpkqfIoqRJeqbIiqUI9qfJhqZImqRpsqSJBqdJlqXIqqZJfqSokqbo+qXJjqQooqZpCqSpdqXpGqQphqaolqTJAqepkqYopqaJeqUIjqdI9qYJiqSInqbJBqUJcqWJmqQIrqSJgqLokqEo/qAJkqJooqCpDqLpdqFoiqOo8qApHqJphqDomqMpAqHplqBoqqDJfqNIjqGI+qBJjqLInqEJCqNJcqPJmqCJGqLJgqEolqNo/qJJkqCopqEpeqOoiqHo9qCpiqMomqFJsqFpBqOJbqApmqKoqqMJfp2Ikp/I+p6Jjp0Iop9JCp2Jdp7JGp0Jhp9olp2pApyJlp7opp9pep3ojpwo+p7pip1onp+pBp3pcp5pmpzorp8pFp1pgp/Ikp4I/pzpkp9Iop/Jdp5Iipxo9p0JHp9Jhp3Imp/pAp7Jlp1Iqp2pfpwokppo+pkpjpuonpnpCpgpdplpGpupgpoIlphJApspkpmIppoJepiIjprI9pmJipgInppJBphpcpkJmpuIqpvpfppokpio/ptpjpnoopgpDpppdpsI8pupGpnphphImpqJAplplpvIpphJfprIjpkI+pfJipZInpSJCpapcpdJmpQJGpYpgpSolpbo/pWpkpQoppSpepcIipVI9pQpipaImpTJBpeplpYIqpaJfpUIkpdI+pYJjpSIopbJCpUJdpZJGpSJhpbolpUpApQJlpZoppbpepVojpeI9pJpipDonpMJBpFJcpHpmpBorpDJgpNIkpGI/pBJkpLIopEJDpNJdpGoipPo8pCJHpLJhpEompNpApJJlpCoqpEpfpOojpHo+pCpjpMonpFpCpOJcpApnpDJGpMJgpGIlpPI/pKJkpEIppGJepPoipIo9o0Jio9omo2pBo/pboyJmo7oqo9pfo3okowo/o7pjo1ooo+pCo3Jdo8pGo1Jho/Ilo4JAozJlo9Ipo/Jeo4ojoxo+o9Jio2ono/pBo4pco7Jmo9pFo2pgowolo5o/o0pko+ooowpeo6IiozI9ouphooImohJBosplomIqooJfoiIkoqo+omJjogIooopCohpdokJnompGovpgopoloipAotpkonopoppeojIjosI9onpiohInoqJBojJcolpmovIqohJgorIkokI/ovJjopIoohpDoqpdoto8ovpGoYphoSomobpAoWploQoqoSpfocIjoVI+oQpjoaInoTJCocJcoepmoRJGoaJgoUIlodI/oYJkoSIpoTpeodoioWo9oRpiobomoUpBodpbofploZoqobpfoVIkoeI+oZpjoTIoocJCoVJdoaJGoDJhoNIloGJAoBJloLIpoNJeoGojoPo9oLJioEonoNpBoGpcoJJmoEpgoOokoHI/oCpkoMoooFJDoOJdoIIioBI9oMJhoGImoPJAoKJloEIqoGJfoPojoIo+oEJjoNonoGpCoPpcoCJnoEpGoNpgn3olnwpAn7pkn1opn3JenxIjn6I9n1Jin/Imn4JBnxJcnzJmn9Iqn/Jfn4oknxo/n9Jjn2oon/pCn4pdn9pGn2phnwomn5pAn0pln+opnwJfn6IjnzI+n+Jin4InnxJCn6Jcn8Jmn/JFn4Jgnholnqo/nmJknvoonhpenroinko9nvphnpomnipBntplnnoqnppfnjIknsI+nnpjnhIonqJCnjJdnlpnnoJGnhJhnrIlnjpAnvJknpIpnqpenkojnto9nopinionnrpBnkpcnmpmnipgncIknVI/nQpknaIonTJDncJdnWIinfI8nRJHnaJhnUImndJAnYJlnSIqnTpfndojnWo+nRpjnbonnUpCndpcnfpmnSpGnbpgnVIlneI/nZpknTIpnVJenfIinYI9nTJindImnWJBnepbnRJmncpfnGoknPo+nKpjnEoonNpCnGpdnLpGnEphnOIlnHJAnCplnMIpnOJenIIjnBI+nMJinGInnPJBnIJcnKJmnGJgnPoknIo/nEJknNoonPpdnJoinCI9nNphnHomnAJBnLplnFoqnHJfmxIkm6I+m1Jjm/Inm4JCmxJdmzJnm2JGm/Jgm4olmxpAm9Jkm2opm4pemyojm7o9m2pimwonm5pBmyJcm0pmmwJgm6IkmzI/m+Jjm4IomxJDm6Jdm8o8m/JGm4Jhmxomm6pAm2Jlm/opmxpfmrojmko+mvpimponmipCmrJcmtpmmgpGmpJgmjIlmsI/mnJkmhIpmjJemsoimlo9mhJimqommjpBmvJlmqpfmkokmto+mopjmioomrpCmkpdmppGmiphmsIlmlJAmgplmqIpmsJemWIjmeo9maJimUInmcpBmVpcmYJmmTpgmdokmWo/mRpkmboomUpDmdpdmXIimQI9mbphmVImmeJAmZplmTIqmVJfmfIjmYI+mTJjmdInmWJCmepcmRJnmTpGmcpgmWolmfo/mapkmUopmWpemAIjmJI9mEpimOImmHJBmAJcmCpmmOJfmIIkmBI/mMJjmGIomPJCmHpdmNJGmFphmPolmIpAmDplmNopmPpemJIjmCI+mNpimHInmAJCmJJcmLpmmHJgmBIlmKI/mFJkmPIomBJel6oilzo9l/Jhl4omlxpBl9Jll4pflyokl7I+l2pjlwool5JClyJdl0pnl3JGlwJhl6IllzJAl+Jkl4Ipl6Jelzojl8o9l4Jilxonl6pBlzpcl2Jmlxpgl7okl0o/l/pjl5oolypDl7JdllIiluI8lgJHlpJhljImlsJAlnJllhIqljJflsojllo+lhJjlqonljpClspclvJmlhpGlqpglkollto/lopklioplkJeluIilnI9liJilsImllJBluJblgJmlsJfllokluo+lqJjljoolspCllpdlYJnlapGlTphldollWpAlRpllbopldpelXIjlQI+lbpilVInleJBlXJclZpmlVJglfIklXo/lTJkldIolepdlYoilRo9lcphlWomlfpAlapllWpflQIklZI+lUpjleInlXJClQJdlCpnlFJGlOJglIIllBJAlMJklGIplHpelBojlKo9lFpilPomlIpBlBpclDpmlPpflJIklCI/lNpjlHIolAJDlJJdlOJGlHJhlBImlKJAlFJllApflKojlDo+lOpilIonlBpClKpck8pmk/pFk4pgkyIlk7I/k2pkkwIpkyJek8Iik1I9kwJik6ImkzJBk8Jbk+Jlk6Jfkzokk8o+k4Jjkxook6pCkzpdk2Jnk4pGkxphk7olk0JAk/pkk5opk7Jek1Ijk+I9k5JikzInk8JBk1JcknJmkjJgksokklo/khJkkqookjpDkspdkmoikvo8kqphkkomktpAkoplkkJfkuIjknI+kiJjksInklJCkuJckgJnkjJGksJgklolkuo/kqJkkjopklpekvoikoo9kjpiktomkmpBkfJbkRpmkdJfkXIkkQI/kbJjkVIokeJCkXJdkZJnkcJGkVJhkeolkXpAkTJlkepekYojkRo+kcpikWonkfpBkYpckapmkWpgkQIlkZI/kUpkkeIokQJekaIikSo9keJhkYImkQpBkMJlkHpfkBokkKo+kFpjkPonkIpCkBpdkDpnkGpGkPpgkJIlkCJAkNpkkHIpkJJekDIjkMI9kHJikBInkKJBkCpckFJmkApgkKokkDo/kOpjkIookBpDkKpdkEIikNI8kPpGkIphkCImkLJAj2pljyJfj8Ijj1I+jwJjj6InjzJCj7pcj+JmjxJGj5pgjzolj8o/j3pkjxopjzpej9oij2I9jxpij7Imj0JBj9Jbj/plj7Jfj1Ikj+I+j5JjjzIoj8JCj1Jdj3Jnj6JGjzJhj8oljlpAjhJljspejmojjvI9jqpijkonjtJBjmJcjopmjkJgjuIkjnI/jiJkjsIojuJdjnoijgo9jsJhjlomjupAjqJljlpfjvojjoo+jjpjjtonjmpCjvJcjhpnjkpGjtJgjXIljQJAjbJkjVIpjXJejQojjZo9jVJijeomjXpBjQpcjTJmjepfjYokjRo/jcpjjWoojfpCjYJdjapnjdpGjWJhjQImjZJAjUJljQJfjaIjjSo+jeJijXonjQpCjZpcjcJmjXpgjBoljKo/jFpkjPoojBpejLIijEI9jPphjJImjCJBjNpljJJfjDIkjLo+jHJjjBIojJpCjCpdjFJnjHpGjAphjKoljDpAjOpkjKpejEIjjNI9jIpijCInjLJBjEJcjGpmjCJgi8Iki1I/iwJki6Ioi7pdi1oii+Jni+o8i5phizomi8pAi3plizpfi9Iji2I+ixpji7Ini0JCi9Jci/pmiyJGi7Jgi1Ili+I/i5JkizIpi0pei+oii3o9iypii8omi1pBi+pbiwpmispfimokivI+iqpjikIoitJCimJdiopnirJGikJhiuIlinJAiiJliuJeinojigo+isJiiloniupBinpciqJmilpgivokioI/ijpkitooivJdipIiiiI9itJhinImigJBirJliXJfiQokiZo+iVJjieoniXpCiQpdiTJniVpGiepgiYoliRpAicpkiYJeiSIjibI9iWJiiQIniZJBiSJciUJmiQJgiZokiSo/ieJjiXooiZpdiToiicJniXphiRomiapAiVpliBJfiLIjiEI+iPJiiJIniCJCiLJciNJmiJJgiDIliLo/iHJkiAopiCpeiMoiiFo9iApiiKomiDpBiOpliKpfiEIkiNI+iIpjiCIoiEJdiGpniJJGiCJhiMIliEpAiAJlh7peh1ojh+o9h5pihzonh8pBh1pch3pmhzpgh9Ikh2I/hxpkh7Ioh9Jdh3Iih/pnhwI9h7Jhh1Imh+JAh5Jlh0pfh+ojh3o+hypjh8onh1pCh+pchwpnh8pgh2Ilh/I/h6pkhmJehgIjhpI9hkJihuImhnJBhvpbhiJmhtpfhnokhgo/hrpjhloohnpdhppnhlphhvIlhoJAhjplhvJehpIjhiI+htJihnInhgJChpJchrJmhnJghgolhpo/hVJkheoohQpehaoihTI9hephhYomhRJBhcplhYJfhSIkhbI+hWJjhQIohSJdhUJnhXJGhQJhhZolhSpAheJkhZpehTojhco9hXpihRonhapBhTJchVpmhRJghbIkhUI/hPJjhJIohLJdhEoihNJnhJJhhComhLpAhHJlhCpfhMojhFo+hApjhKonhDpChMJchOpmhKJghEIlhNI/hIJkhCIphEJehOIihGo9hCJihLomhEpBhAJmhLpfhFokhOo+g5pjgzoog1pdg3pngzphg9Ilg2JAgxplg9Jeg3Ijg/o9g7Jig1Ing9pBg2pcg5Jmg0pgg+okg3o/gypkg8oog+pdg4IigwpogxI9g8phg2Img/JAg6plg2JfgwIkgpI+gkJjguIngnJCgvpcgiJngtpggnolggpAgrpkgnpeghIjgqI9glpigvImgoJBghJcgjpmgvJfgpIkgiI/gtJjgnIogopdgioigrJngmphggomgppAgkplggpfgaojgTI+gepigYIngRJCgaJcgcpmgYJggSIlgbI/gWJkgQIpgSJegboigUo9gQJigZomgSpBgeJlgZpfgTokgcI+gXpjgRoogTJdgVpngRJhgbIlgUJAgfJkgLJegEojgNo9gJJigCongLpBgEpcgHJmgCpggMokgFo/gApkgKoogMJdgGIigOpngPI8gKJhgEImgNJAgIJlgEJfgNojgGo+gCJjgLongEpCgNpcgAJngLpggFolgOo/gJpkf1Jef/Iif4I9fzJif9Imf2JBfxJmf9Jff3Ikf/o+f7Jjf0oof2pdf5Jnf0phf+olf3pAfyplf+pef4IjfxI+f8pif2Inf/JBf4Jcf6pmf2JgfwIlf4o/f0JkfuIofvpdfpoifio9ftphfnomfgpBfrplfnpffhIkfqI+flpjfvInfoJCfhJdfjpnfvJgfpIlfiJAftJkfopefiojfro9fmpifgonfppBfipcfkpmfgpgfqIkfjI/fepjfYIofaJdfUIifcpnfYJhfSImfbJAfWJlfRpffbojfUo+ffpifZonfSpCfbpcfdpmfZpgfTolfcI/fXpkfTJefdIifWI9fRJifbImfUJBfdJbffJlfbJffUokfdo+fJJjfCoofEpdfHJnfCphfMolfFJAfAplfMJefGIjfPI9fKJifEInfNJBfGJcfIJmfEJgfNokfGo/fCJkfLoofNpdfHoifAJofAo9fLphfFomfOpAfJplfFJffPIje4I+ezJje9Ine2JCe/JcexJne9Jge2ole/o/e7Jke2peewoje5o9e0pie+ome3pBewJceypme+Jfe4IkexI/e8Jje2Ioe4Jde6Jne2JhewIme4pAe0Jle/peepojeio+etpienonegpCeppcerpmenpgehIleqI/elpkevIoehJeerIiejo9evJhepImehpBetJleopfeiokero+empjegooeipdekpnegpheqIlejJAeupkeaJeeUIjedI9eYJieSInebJBeTpceWJmeRpgebokeUo/efpjeZooebpdeVIiedpneZpheTImecJAeXpleTJfedIjeWI+eRJjebIneUJCecpcefJmeapgeUoledo/eYpkeEpeeOoieHI9eCpieMomeFJBeOJbeApmeMJfeGIkePI+eKJjeEIoeGJdeIJneEJheNoleGpAeCJleNpeeHojeAI+eLpieFoneOJBeHJceJpmeFJgePIkeII/dzJkd9Iod/Jdd4oidxJodxo9d9Jhd2omd/pAd7Jld2pfdwokd5o+d0pjd+ond3pCdwJddypnd+Jgd4IldxJAd8Jkd4Jedxojd6o9d2Jid/omd4pBdxpcd0Jmd/pfd5okdyo/dtpjdnoodpJddjIidrpndnJhdhImdqJAdlJldhJfdrIjdjo+dvJidpIndhpCdqpcdtJmdopgdioldro/dmpkdgopdipedsIidlI9dgpidqImdjJBdupldqJfdUIkdco+dYJjdSIodTpddWJndRphdboldUpAdfpkdbpedVIjdeI9dZpidTIndcJBdVJcdXpmdTJgddIkdWI/dRJkdbIodcpddWoidfJndaphdUomddpAdYpldEpfdOIjdHI+dCpjdMIndFJCdOJcdApndMJgdGIldPI/dKJkdFpedPoidIo9dDpidNomdGpBdPpbdBpmdNpfdHokdAI/dLpjdFoodHJddJpndFJhdPIldIJAdDJlc/Jec4ojcxo+c9Jic2onc/pBc4pcc7Jmc2pgcwolc5I/c0pkc+oocwJec6IiczI9c+Jhc4ImcxJBc8Jlc4Jfcxokc6o+c2Jjc/oncxpdc0Jnc/pgc5olcypActpkcpJecjIjcsI9cnJichIncqJBcjJcclJmchJgcqokcjo/cvJjcooocqpdckoictJncophciomcrpAcmplciJfcsIjclI+cgJjcqIncjJCcsJccuJmcqJgckIlcso/cYJkcTpecdoicWo9cRpicbomcUpBcfplcbpfcVIkceI+cZpjcTIocVJdcXpncTJhcdIlcVpAcRJlccpecWojcfo9capicUoncdpBcWpccYpmcUpgcOIkcHI/cCpkcMIocOJdcIIicApocMJhcGImcPJAcKJlcFpfcPojcIo+cDpjcNoncGpCcPpccBpncNpgcHIlcAJAcLpkcHJecBIjcKI9cFJicPImcIJBcApccDJmb+pfb4okbxo/b8pjb2oob4pdbyoib6pnb2phbwomb5JAb0plbwJfb6IjbzI+b+Jib4InbxJCb6Jcb8Jmb4Jgbxolb6o/b2Jkb/oobxpeb7oib0I9b/phb5ombyJBb9plbpJfbjIkbsI+bnJjbhIobjJdblJnbhJhbqolbjpAbvJkbqpebkojbto9bopibionbrpBbkJcbmpmbiJgbsIkblI/bgJkbqIobsJdbloibuJnbqJhbjombspAbYJlbTpfbdojbWo+bRpjbbonbUpCbdJcbfpmbbJgbVIlbeI/bZJkbVJebfIibXo9bTJibdImbVpBbRJmbcpfbWokbfo+bapjbUoobWpdbYpnbUphbOIlbHJAbCplbOJebIIjbAo+bMJibGInbOpBbHpcbKJmbFpgbPokbIo/bDpkbNoobPpdbJIibBpobNphbHImbAJBbLplbHJfbBIkbKI+bFJjbPInbApdbDJna+pga4olaxpAa8pka4peayIja7I9a2piawIna5JBayJca0pmawJga6IkazI/a+Jja4Ioa5pdazoia8Jna3phaxoma6pAa1plaxpfa7oja0I+a/pia5onayJCa7Jca9pmapJgajIlasI/anJkajJeasoialo9ahJiaqomajpBavJlaqpfakokatI+aopjaiooakJdampnaiJhasIlalJAagJlasJealojauo9aqJiajonaspBalpcaYJmaTpgadokaWo/aRpkabooadJdaXIiafpnabJhaVImaeJAaZJlaVJfaeojaXo+aTJjaconaVpCaepcaRJnacpgaWolafo/aapkaWJeaQIjaZI9aUJiaOImaHJBaCJmaOJfaIIkaAo/aMJjaGIoaHpdaBoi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zekizcltzAEizHkjzJEiy3Fty6EhyyEjyjEiyrEjyhltyskiyaltydkhyVkjyGkiyFFtyIEhyPkixxEix5Ejx/FsxykhxqEixoltxrkhxTEjxUkixcEjxSltxGEhxNkixLltxPEhw2kjw9Fswwkhw4EiwmFtwpkhwhEjwikiwQltwUEhwbkiwJltwNEhwEkjwLFsv2Eiv0Ftv3Ehv/EivgkivulsvhkhvZkivXltvakhvSkjvJFsvDkivCFtvFEhu9Eiu+EhuslsuvkgunEiuVltuYkhuQEjuWlsuRkiuPlsuDEhuKkit8Eht6Fst9kgtlEitjFttmkhtuEitfkhtdlstREhtIkitKEhtBkjs7EgszEisxFtskkhssEistkhsekgsWkisHkhsPkisBEiryEhr6EirrEhrjEjrUEirVkhrdkirOkhrGkjqwEhq3kiq5EhqgkjqiEiqaEjqTkhqbEiqMkhqEEjqOEgqFkip3Ehp+kipgEipnkjphkhpZEipakhpSEjpLkgpDkipFEho8kio+EholkjovEgonEioYEhoQEjoBkioCkhoKkin7khnzkjn9EgnkkinmEhneEinfEhnAkhnIEim5khmxEjm7EgmykimkEhmrkimdEhmUFOmekgmGEimHkhl+lNl/EilwkiliEhlpkilbEhlSFOlcEglUEilFkhlMlNlNEik+khk/kgknkikokhkQkjkSEikDEhkLEij8Ehj9kgj1EijmkhjfkhjREhjIkijKEhi7kgizEiikkhidkhifEgiGkiiIEhhxEihikhhqEihrkhhUkihGEhg/EhgwEhgoEigpEhgnElgSkigQkmgDkhgLkif8khf6klf+EgflkifnEhflElfQEifeElfBkhfJEie6khezkielEheskieeEhePkgeHEieIkhdxkidjEhdqkidcEhdGkhc/khcgkhcokicZkhcEEhb8Eib9EhbmEibfkibAkia5kiakEiaVkhadEiaOkhZ3kiZ5EhZgkjZiEiZbEiZMkhZEEjY1kiYukiYQEiYXkjYJEiXyEjXzkiXrEjXskiXHEiWwEjWqEiCxEmB0kmBfElA5klAUEl/Ygk92gk9KAk8Ugk8HhY8KBi8IhJ7/Aj7iBY7gBc7oAk7jBJ7Rhb7ZAj7bBY7MBJ7Ohh7Khb6ygk69hI6wBh66Be61hY6oBi6jhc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`,gl=Math.PI/180;function _l(e,t,n=1){let r=e*gl,i=t*gl,a=Math.cos(r);return[n*a*Math.cos(i),n*Math.sin(r),n*a*Math.sin(i)]}function vl(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function yl(e,t,n=72,r=.24){let i=vl(e),a=vl(t),o=Math.max(-1,Math.min(1,i[0]*a[0]+i[1]*a[1]+i[2]*a[2])),s=Math.acos(o),c=Math.sin(s)||1e-6,l=[];for(let e=0;e<=n;e++){let t=e/n,o=Math.sin((1-t)*s)/c,u=Math.sin(t*s)/c,d=vl([i[0]*o+a[0]*u,i[1]*o+a[1]*u,i[2]*o+a[2]*u]),f=1+r*Math.sin(Math.PI*t);l.push([d[0]*f,d[1]*f,d[2]*f])}return l}function bl(e=1.002){let t=atob(hl.trim()),n=Math.floor(t.length/3),r=new Float32Array(n*3),i=new Float32Array(n);for(let a=0;a<n;a++){let n=a*3,o=t.charCodeAt(n)|t.charCodeAt(n+1)<<8|t.charCodeAt(n+2)<<16,s=Math.floor(o/2048)/10-180,[c,l,u]=_l(o%2048/10-90,s,e);r[n]=c,r[n+1]=l,r[n+2]=u,i[a]=l}return{positions:r,latitudes:i}}Math.floor(atob(hl.trim()).length/3);var xl=`
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uHubs[12];
  uniform float uWeights[12];
  varying float vHeat;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;

    float heat = 0.0;
    for (int i = 0; i < 12; i++) {
      float d = distance(position, uHubs[i]);
      heat += uWeights[i] * smoothstep(0.32, 0.0, d);
    }
    vHeat = clamp(heat, 0.0, 1.0);

    float size = uSize * (1.0 + vHeat * 1.1);
    gl_PointSize = size * uPixelRatio * (2.4 / max(0.4, -mv.z));
  }
`,Sl=`
  uniform vec3 uColorCool;
  uniform vec3 uColorHot;
  varying float vHeat;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, d);
    vec3 color = mix(uColorCool, uColorHot, vHeat);
    gl_FragColor = vec4(color, alpha * (0.55 + vHeat * 0.45));
  }
`,Cl=`
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,wl=`
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float rim = pow(1.0 - facing, 3.2);
    gl_FragColor = vec4(uColor, rim * uIntensity);
  }
`,Tl=`
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio;
    vAlpha = 0.25 + 0.55 * (0.5 + 0.5 * sin(uTime * 0.6 + aPhase));
  }
`,El=`
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (length(c) > 0.5) discard;
    gl_FragColor = vec4(vec3(0.78, 0.88, 1.0), vAlpha * 0.8);
  }
`;function Dl(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(190,240,255,0.85)`),n.addColorStop(.55,`rgba(90,200,255,0.25)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Ki(e);return r.colorSpace=Ie,r}var Ol=class{canvas;options;renderer;scene;camera;group;landMaterial;atmosphereMaterial;starMaterial;routes=[];pulses;pulsePositions;markers;markerMaterial;hubVectors=new Map;disposables=[];frame=0;lastFrame=performance.now();elapsed=0;ro;disposed=!1;rotation={x:.15,y:-.26};velocity={x:0,y:0};dragging=!1;pointerDownAt={x:0,y:0,moved:0};hovered=null;focus=null;autoRotate=!0;reducedMotion=!1;constructor(e,r={}){this.canvas=e,this.options=r,this.reducedMotion=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.renderer=new ml({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(0,0),this.scene=new jn,this.camera=new Ra(42,1,.1,100),this.camera.position.set(0,.32,2.92),this.camera.lookAt(0,0,0),this.group=new Cn,this.group.rotation.set(this.rotation.x,this.rotation.y,0),this.scene.add(this.group),n.forEach(e=>{this.hubVectors.set(e.id,new J(..._l(e.lat,e.lon,1.004)))});let{positions:i}=bl(1.001),a=new Tr;a.setAttribute(`position`,new ur(i,3)),this.landMaterial=new sa({uniforms:{uSize:{value:2.35},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uColorCool:{value:new Z(`#2b6f9c`)},uColorHot:{value:new Z(`#8ff3ff`)},uHubs:{value:n.map(e=>new J(..._l(e.lat,e.lon,1.001)))},uWeights:{value:n.map(e=>.16+e.weight*.16)}},vertexShader:xl,fragmentShader:Sl,transparent:!0,depthWrite:!1,blending:2});let o=new Ui(a,this.landMaterial);this.group.add(o),this.disposables.push(a,this.landMaterial);let s=new Qi(.992,64,64),c=new ri({color:199190});this.group.add(new hi(s,c)),this.disposables.push(s,c);let l=this.buildGraticule();this.group.add(l),this.disposables.push(l);let u=Dl(),d=new Ir({map:u,color:new Z(`#2fd2ff`),transparent:!0,opacity:.5,blending:2,depthWrite:!1}),f=new Xr(d);f.scale.set(3.1,3.1,1),f.renderOrder=-2,this.scene.add(f),this.disposables.push(d,u);let p=d.clone();p.map=Dl(),p.color=new Z(`#4f7dff`),p.opacity=.16;let m=new Xr(p);m.scale.set(5.4,5.4,1),m.renderOrder=-3,this.scene.add(m),this.disposables.push(p,p.map),this.atmosphereMaterial=new sa({uniforms:{uColor:{value:new Z(`#7beaff`)},uIntensity:{value:.55}},vertexShader:Cl,fragmentShader:wl,side:0,transparent:!0,depthWrite:!1,blending:2});let h=new Qi(1.012,64,64);this.scene.add(new hi(h,this.atmosphereMaterial)),this.disposables.push(h,this.atmosphereMaterial);let g=new Tr,_=1400,v=new Float32Array(_*3),y=new Float32Array(_),b=new Float32Array(_);for(let e=0;e<_;e++){let t=14+Math.random()*18,n=Math.random()*Math.PI*2,r=Math.acos(2*Math.random()-1);v[e*3]=t*Math.sin(r)*Math.cos(n),v[e*3+1]=t*Math.cos(r),v[e*3+2]=t*Math.sin(r)*Math.sin(n),y[e]=.7+Math.random()*1.9,b[e]=Math.random()*Math.PI*2}g.setAttribute(`position`,new ur(v,3)),g.setAttribute(`aSize`,new ur(y,1)),g.setAttribute(`aPhase`,new ur(b,1)),this.starMaterial=new sa({uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:Tl,fragmentShader:El,transparent:!0,depthWrite:!1,blending:2}),this.scene.add(new Ui(g,this.starMaterial)),this.disposables.push(g,this.starMaterial),this.pulsePositions=new Float32Array(t.length*3),this.buildRoutes();let x=new Tr;x.setAttribute(`position`,new ur(this.pulsePositions,3));let S=Dl(),C=new Ri({map:S,size:.085,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:2,color:new Z(`#c9f5ff`)});this.pulses=new Ui(x,C),this.group.add(this.pulses),this.disposables.push(x,C,S);let w=new Tr,T=new Float32Array(n.length*3);n.forEach((e,t)=>{let n=_l(e.lat,e.lon,1.004);T.set(n,t*3)}),w.setAttribute(`position`,new ur(T,3)),this.markerMaterial=new Ri({map:Dl(),size:.085,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:2,color:new Z(`#a5f3ff`)}),this.markers=new Ui(w,this.markerMaterial),this.group.add(this.markers),this.disposables.push(w,this.markerMaterial),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e.parentElement??e),e.addEventListener(`pointerdown`,this.onPointerDown),e.addEventListener(`pointermove`,this.onPointerMove),e.addEventListener(`pointerup`,this.onPointerUp),e.addEventListener(`pointerleave`,this.onPointerLeave),e.addEventListener(`wheel`,this.onWheel,{passive:!1}),this.resize(),this.animate()}buildGraticule(){let e=[],t=(t,n)=>e.push(..._l(t,n,1.003));for(let e=-75;e<=75;e+=15)for(let n=0;n<360;n+=4)t(e,n),t(e,n+4);for(let e=0;e<360;e+=15)for(let n=-90;n<90;n+=4)t(n,e),t(n+4,e);let n=new Tr;return n.setAttribute(`position`,new pr(e,3)),new Li(n,new Ti({color:2056079,transparent:!0,opacity:.16,depthWrite:!1,blending:2}))}buildRoutes(){let e=new Z(`#2ee6ff`),n=new Z(`#8b5cf6`);t.forEach((t,r)=>{let i=this.hubVectors.get(t.from),a=this.hubVectors.get(t.to),o=.07+i.distanceTo(a)*.11,s=yl([i.x,i.y,i.z],[a.x,a.y,a.z],96,o),c=new Float32Array(s.length*3),l=new Float32Array(s.length*3),u=new Z;s.forEach((t,r)=>{c.set(t,r*3);let i=r/(s.length-1),a=Math.sin(Math.PI*i)**.65;u.copy(e).lerp(n,i**.85).multiplyScalar(a*.92),l.set([u.r,u.g,u.b],r*3)});let d=new Tr;d.setAttribute(`position`,new ur(c,3)),d.setAttribute(`color`,new ur(l,3));let f=new Ti({vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:2}),p=new Ni(d,f);this.group.add(p),this.disposables.push(d,f),this.routes.push({stat:{...t,value:t.base,intensity:.6},line:p,points:c,offset:r*.137%1,speed:.09+r%5*.012})})}resize(){let e=this.canvas.parentElement??this.canvas,t=e.clientWidth||1,n=e.clientHeight||1;this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}onPointerDown=e=>{this.dragging=!0,this.pointerDownAt={x:e.clientX,y:e.clientY,moved:0},this.velocity={x:0,y:0},this.canvas.setPointerCapture(e.pointerId),this.canvas.style.cursor=`grabbing`};onPointerMove=e=>{if(this.dragging){let t=e.movementX,n=e.movementY;this.pointerDownAt.moved+=Math.abs(t)+Math.abs(n),this.rotation.y+=t*.005,this.rotation.x=Tt.clamp(this.rotation.x+n*.004,-.85,.85),this.velocity.y=t*6e-4,this.velocity.x=n*4e-4}else this.detectHover(e)};onPointerUp=e=>{if(this.dragging=!1,this.canvas.style.cursor=`grab`,this.pointerDownAt.moved<6){let t=this.pickHub(e);t&&this.options.onSelect?.(t)}this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId)};onPointerLeave=()=>{this.hovered&&(this.hovered=null,this.options.onHover?.(null,null)),this.canvas.style.cursor=`grab`};onWheel=e=>{e.preventDefault();let t=Tt.clamp(this.camera.position.z+e.deltaY*.0016,2.15,4.4);this.camera.position.z=t};pickHub(e){let t=this.canvas.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top,a=null,o=22;for(let e of n){let t=this.projectHub(e);if(!t)continue;let n=Math.hypot(t.x-r,t.y-i);n<o&&(o=n,a=e)}return a}projectHub(e){let t=this.hubVectors.get(e.id);if(!t)return null;let n=t.clone().applyMatrix4(this.group.matrixWorld).project(this.camera);if(n.z>1)return null;let r=this.canvas.getBoundingClientRect();return{x:(n.x+1)/2*r.width,y:(1-n.y)/2*r.height}}detectHover(e){let t=this.pickHub(e);if(this.canvas.style.cursor=t?`pointer`:`grab`,t===this.hovered){if(t){let n=this.canvas.getBoundingClientRect();this.options.onHover?.(t,{x:e.clientX-n.left,y:e.clientY-n.top})}return}if(this.hovered=t,!t){this.options.onHover?.(null,null);return}let n=this.canvas.getBoundingClientRect();this.options.onHover?.(t,{x:e.clientX-n.left,y:e.clientY-n.top})}setFocus(e){this.focus=e;let t=n.map(e=>.16+e.weight*.16);if(e){let r=n.findIndex(t=>t.id===e);r>=0&&(t[r]=.95)}this.landMaterial.uniforms.uWeights.value=t;for(let t of this.routes){let n=!e||t.stat.from===e||t.stat.to===e,r=t.stat.intensity;t.line.material.opacity=n?.38+r*.55:.05,t.line.visible=!0}}setRoutes(e){for(let t of e){let e=this.routes.find(e=>e.stat.id===t.id);if(!e)continue;e.stat.intensity=t.intensity,e.stat.value=t.value;let n=!this.focus||e.stat.from===this.focus||e.stat.to===this.focus;e.line.material.opacity=n?.32+t.intensity*.55:.05}}setAutoRotate(e){this.autoRotate=e}animate=()=>{if(this.disposed)return;this.frame=requestAnimationFrame(this.animate);let e=performance.now(),t=Math.min((e-this.lastFrame)/1e3,.05);this.lastFrame=e,this.elapsed+=t;let n=this.elapsed;if(!this.dragging){this.rotation.y+=this.velocity.y,this.rotation.x=Tt.clamp(this.rotation.x+this.velocity.x,-.85,.85),this.velocity.y*=.94,this.velocity.x*=.94;let e=this.reducedMotion||!this.autoRotate?0:.035;this.rotation.y+=e*t}this.group.rotation.set(this.rotation.x,this.rotation.y,0),this.group.updateMatrixWorld(),this.starMaterial.uniforms.uTime.value=n,this.updatePulses(t);let r=.082+Math.sin(n*1.8)*.008;this.markerMaterial.size=this.hovered?r*1.35:r,this.renderer.render(this.scene,this.camera)};updatePulses(e){for(let t=0;t<this.routes.length;t++){let n=this.routes[t];n.offset=(n.offset+e*(n.speed+n.stat.intensity*.08))%1;let r=.03+n.offset*.94,i=n.points,a=i.length/3,o=r*(a-1),s=Math.floor(o),c=Math.min(a-1,s+1),l=o-s,u=s*3,d=c*3;this.pulsePositions[t*3]=i[u]+(i[d]-i[u])*l,this.pulsePositions[t*3+1]=i[u+1]+(i[d+1]-i[u+1])*l,this.pulsePositions[t*3+2]=i[u+2]+(i[d+2]-i[u+2])*l}this.pulses.geometry.attributes.position.needsUpdate=!0}dispose(){this.disposed=!0,cancelAnimationFrame(this.frame),this.ro.disconnect(),this.canvas.removeEventListener(`pointerdown`,this.onPointerDown),this.canvas.removeEventListener(`pointermove`,this.onPointerMove),this.canvas.removeEventListener(`pointerup`,this.onPointerUp),this.canvas.removeEventListener(`pointerleave`,this.onPointerLeave),this.canvas.removeEventListener(`wheel`,this.onWheel);for(let e of this.disposables)e.dispose();this.renderer.dispose()}static hubOf(t){return e.get(t)}};export{Ol as GlobeEngine};