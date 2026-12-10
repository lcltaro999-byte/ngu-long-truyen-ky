(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,L(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=1234567,at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function dt(e,t,n){return e===t?0:(n-e)/(t-e)}function ft(e,t,n){return(1-n)*e+n*t}function pt(e,t,n,r){return ft(e,t,1-Math.exp(-n*r))}function mt(e,t=1){return t-Math.abs(lt(e,t*2)-t)}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _t(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vt(e,t){return e+Math.random()*(t-e)}function yt(e){return e*(.5-Math.random())}function bt(e){e!==void 0&&(it=e);let t=it+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xt(e){return e*at}function St(e){return e*ot}function Ct(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Dt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function kt(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var At={DEG2RAD:at,RAD2DEG:ot,generateUUID:st,clamp:ct,euclideanModulo:lt,mapLinear:ut,inverseLerp:dt,lerp:ft,damp:pt,pingpong:mt,smoothstep:ht,smootherstep:gt,randInt:_t,randFloat:vt,randFloatSpread:yt,seededRandom:bt,degToRad:xt,radToDeg:St,isPowerOfTwo:Ct,ceilPowerOfTwo:wt,floorPowerOfTwo:Tt,setQuaternionFromProperEuler:Et,normalize:kt,denormalize:Ot},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mt.copy(this).projectOnVector(e),this.sub(Mt)}reflect(e){return this.sub(Mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mt=new B,Nt=new jt,Pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ft.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ft.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ft=new Pt,It=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lt=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var zt=Rt();function Bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ht,Ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=Je(`canvas`)),Ht.width=e.width,Ht.height=e.height;let t=Ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bt(t[e]/255)*255):t[e]=Bt(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wt=0,Gt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kt(r[t].image)):e.push(Kt(r[t]))}else e=Kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var qt=0,Jt=new B,Yt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=st(),this.name=``,this.source=new Gt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=300,Yt.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Yt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qt=class extends Zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$t=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},en=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nn.setFromMatrixColumn(e,0).length(),i=1/nn.setFromMatrixColumn(e,1).length(),a=1/nn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(an,e,on)}lookAt(e,t,n){let r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),sn.crossVectors(n,ln),sn.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),sn.crossVectors(n,ln)),sn.normalize(),cn.crossVectors(ln,sn),r[0]=sn.x,r[4]=cn.x,r[8]=ln.x,r[1]=sn.y,r[5]=cn.y,r[9]=ln.y,r[2]=sn.z,r[6]=cn.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nn.set(r[0],r[1],r[2]).length(),o=nn.set(r[4],r[5],r[6]).length(),s=nn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rn.copy(this);let c=1/a,l=1/o,u=1/s;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=l,rn.elements[5]*=l,rn.elements[6]*=l,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nn=new B,rn=new tn,an=new B(0,0,0),on=new B(1,1,1),sn=new B,cn=new B,ln=new B,un=new tn,dn=new jt,fn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return un.makeRotationFromQuaternion(e),this.setFromRotationMatrix(un,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dn.setFromEuler(this),this.setFromQuaternion(dn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER=`XYZ`;var pn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mn=0,hn=new B,gn=new jt,_n=new tn,vn=new B,yn=new B,bn=new B,xn=new jt,Sn=new B(1,0,0),Cn=new B(0,1,0),wn=new B(0,0,1),Tn={type:`added`},En={type:`removed`},Dn={type:`childadded`,child:null},On={type:`childremoved`,child:null},kn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mn++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new fn,r=new jt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tn},normalMatrix:{value:new Pt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.multiply(gn),this}rotateOnWorldAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.premultiply(gn),this}rotateX(e){return this.rotateOnAxis(Sn,e)}rotateY(e){return this.rotateOnAxis(Cn,e)}rotateZ(e){return this.rotateOnAxis(wn,e)}translateOnAxis(e,t){return hn.copy(e).applyQuaternion(this.quaternion),this.position.add(hn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sn,e)}translateY(e){return this.translateOnAxis(Cn,e)}translateZ(e){return this.translateOnAxis(wn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vn.copy(e):vn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(yn,vn,this.up):_n.lookAt(vn,yn,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),gn.setFromRotationMatrix(_n),this.quaternion.premultiply(gn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,e,bn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,xn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};kn.DEFAULT_UP=new B(0,1,0),kn.DEFAULT_MATRIX_AUTO_UPDATE=!0,kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends kn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},jn={type:`move`},Mn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Pn={h:0,s:0,l:0},Fn={h:0,s:0,l:0};function In(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=lt(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=In(i,r,e+1/3),this.g=In(i,r,e),this.b=In(i,r,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=Nn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return zt.workingToColorSpace(Ln.copy(this),e),Math.round(ct(Ln.r*255,0,255))*65536+Math.round(ct(Ln.g*255,0,255))*256+Math.round(ct(Ln.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,r=Ln.g,i=Ln.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=ze){zt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,r=Ln.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Fn);let n=ft(Pn.h,Fn.h,t),r=ft(Pn.s,Fn.s,t),i=ft(Pn.l,Fn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new V;V.NAMES=Nn;var Rn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new V(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},zn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bn=class extends kn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new B,Yn=new B,Xn=new B,Zn=new Xt,Qn=new Xt,$n=new Xt,er=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vn.subVectors(e,t),r.cross(Vn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Vn.subVectors(r,t),Hn.subVectors(n,t),Un.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(Hn),s=Vn.dot(Un),c=Hn.dot(Hn),l=Hn.dot(Un),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wn)!==null&&Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Wn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Wn.x),s.addScaledVector(a,Wn.y),s.addScaledVector(o,Wn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Zn.setScalar(0),Qn.setScalar(0),$n.setScalar(0),Zn.fromBufferAttribute(e,t),Qn.fromBufferAttribute(e,n),$n.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Zn,i.x),a.addScaledVector(Qn,i.y),a.addScaledVector($n,i.z),a}static isFrontFacing(e,t,n,r){return Vn.subVectors(n,t),Hn.subVectors(e,t),Vn.cross(Hn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Vn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Gn.subVectors(r,n),Kn.subVectors(i,n),Jn.subVectors(e,n);let s=Gn.dot(Jn),c=Kn.dot(Jn);if(s<=0&&c<=0)return t.copy(n);Yn.subVectors(e,r);let l=Gn.dot(Yn),u=Kn.dot(Yn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Gn,a);Xn.subVectors(e,i);let f=Gn.dot(Xn),p=Kn.dot(Xn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Kn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return qn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(qn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Gn,a).addScaledVector(Kn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tr=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,rr):rr.fromBufferAttribute(r,t),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),fr.subVectors(this.max,dr),ar.subVectors(e.a,dr),or.subVectors(e.b,dr),sr.subVectors(e.c,dr),cr.subVectors(or,ar),lr.subVectors(sr,or),ur.subVectors(ar,sr);let t=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-ur.z,ur.y,cr.z,0,-cr.x,lr.z,0,-lr.x,ur.z,0,-ur.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-ur.y,ur.x,0];return!hr(t,ar,or,sr,fr)||(t=[1,0,0,0,1,0,0,0,1],!hr(t,ar,or,sr,fr))?!1:(pr.crossVectors(cr,lr),t=[pr.x,pr.y,pr.z],hr(t,ar,or,sr,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nr=[new B,new B,new B,new B,new B,new B,new B,new B],rr=new B,ir=new tr,ar=new B,or=new B,sr=new B,cr=new B,lr=new B,ur=new B,dr=new B,fr=new B,pr=new B,mr=new B;function hr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){mr.fromArray(e,a);let o=i.x*Math.abs(mr.x)+i.y*Math.abs(mr.y)+i.z*Math.abs(mr.z),s=t.dot(mr),c=n.dot(mr),l=r.dot(mr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gr=new B,_r=new z,vr=0,yr=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix4(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyNormalMatrix(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.transformDirection(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.round(e*t)}},br=class extends yr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xr=class extends yr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sr=class extends yr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cr=new tr,wr=new B,Tr=new B,Er=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Tr)),this.expandByPoint(wr.copy(e.center).sub(Tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dr=0,Or=new tn,kr=new kn,Ar=new B,jr=new tr,Mr=new tr,Nr=new B,Pr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?xr:br)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Pt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Or.makeRotationFromQuaternion(e),this.applyMatrix4(Or),this}rotateX(e){return Or.makeRotationX(e),this.applyMatrix4(Or),this}rotateY(e){return Or.makeRotationY(e),this.applyMatrix4(Or),this}rotateZ(e){return Or.makeRotationZ(e),this.applyMatrix4(Or),this}translate(e,t,n){return Or.makeTranslation(e,t,n),this.applyMatrix4(Or),this}scale(e,t,n){return Or.makeScale(e,t,n),this.applyMatrix4(Or),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(this.boundingBox.min,jr.min),this.boundingBox.expandByPoint(Nr),Nr.addVectors(this.boundingBox.max,jr.max),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(jr.min),this.boundingBox.expandByPoint(jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(jr.min,Mr.min),jr.expandByPoint(Nr),Nr.addVectors(jr.max,Mr.max),jr.expandByPoint(Nr)):(jr.expandByPoint(Mr.min),jr.expandByPoint(Mr.max))}jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nr.fromBufferAttribute(a,t),o&&(Ar.fromBufferAttribute(e,t),Nr.add(Ar)),r=Math.max(r,n.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yr(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Fr=new B,Ir=new B,Lr=new Pt,Rr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Fr.subVectors(n,t).cross(Ir.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Fr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lr.getNormalMatrix(e),r=this.coplanarPoint(Fr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zr=0,Br=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zr++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Rr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Vr=new B,Hr=new B,Ur=new B,Wr=new B,Gr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vr.copy(this.origin).addScaledVector(this.direction,t),Vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hr.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(Hr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ur),o=Wr.dot(this.direction),s=-Wr.dot(Ur),c=Wr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Hr).addScaledVector(Ur,d),f}intersectSphere(e,t){if(e.radius<0)return null;Vr.subVectors(e.center,this.origin);let n=Vr.dot(this.direction),r=Vr.dot(Vr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Vr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kr=class extends Br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qr=new tn,Jr=new Gr,Yr=new Er,Xr=new B,Zr=new B,Qr=new B,$r=new B,ei=new B,ti=new B,ni=new B,ri=new B,H=class extends kn{constructor(e=new Pr,t=new Kr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ti.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ei.fromBufferAttribute(s,e),a?ti.addScaledVector(ei,r):ti.addScaledVector(ei.sub(t),r))}t.add(ti)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Jr.copy(e.ray).recast(e.near),Yr.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Yr,Xr)===null||Jr.origin.distanceToSquared(Xr)>(e.far-e.near)**2)||(qr.copy(i).invert(),Jr.copy(e.ray).applyMatrix4(qr),(n.boundingBox===null||Jr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ai(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ai(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ai(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ai(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ii(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ri.copy(s),ri.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ri);return l<n.near||l>n.far?null:{distance:l,point:ri.clone(),object:e}}function ai(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Zr),e.getVertexPosition(c,Qr),e.getVertexPosition(l,$r);let u=ii(e,t,n,r,Zr,Qr,$r,ni);if(u){let e=new B;er.getBarycoord(ni,Zr,Qr,$r,e),i&&(u.uv=er.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=er.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=er.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};er.getNormal(Zr,Qr,$r,t.normal),u.face=t,u.barycoord=e}return u}var oi=class extends Yt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},si=class extends yr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ci=new tn,li=new tn,ui=[],di=new tr,fi=new tn,pi=new H,mi=new Er,hi=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ci),di.copy(e.boundingBox).applyMatrix4(ci),this.boundingBox.union(di)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ci),mi.copy(e.boundingSphere).applyMatrix4(ci),this.boundingSphere.union(mi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pi.geometry=this.geometry,pi.material=this.material,pi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mi.copy(this.boundingSphere),mi.applyMatrix4(n),e.ray.intersectsSphere(mi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ci),li.multiplyMatrices(n,ci),pi.matrixWorld=li,pi.raycast(e,ui);for(let e=0,n=ui.length;e<n;e++){let n=ui[e];n.instanceId=i,n.object=this,t.push(n)}ui.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gi=new Er,_i=new z(.5,.5),vi=new B,yi=class{constructor(e=new Rr,t=new Rr,n=new Rr,r=new Rr,i=new Rr,a=new Rr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476+_i.distanceTo(e.center),gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vi.x=r.normal.x>0?e.max.x:e.min.x,vi.y=r.normal.y>0?e.max.y:e.min.y,vi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bi=new tn,xi=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yi),n[e].setFromProjectionMatrix(bi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Si=class extends Br{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ci=new tn,wi=new Gr,Ti=new Er,Ei=new B,Di=class extends kn{constructor(e=new Pr,t=new Si){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ti.copy(n.boundingSphere),Ti.applyMatrix4(r),Ti.radius+=i,e.ray.intersectsSphere(Ti)===!1)return;Ci.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Ci);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ei.fromBufferAttribute(l,n),Oi(Ei,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ei.fromBufferAttribute(l,a),Oi(Ei,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Oi(e,t,n,r,i,a,o){let s=wi.distanceSqToPoint(e);if(s<n){let n=new B;wi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ki=class extends Yt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends Yt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class extends Yt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mi=class extends ji{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ni=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class e extends Pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sr(c,3)),this.setAttribute(`normal`,new Sr(l,3)),this.setAttribute(`uv`,new Sr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Fi=class e extends Pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sr(a,3)),this.setAttribute(`normal`,new Sr(o,3)),this.setAttribute(`uv`,new Sr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ii=class e extends Pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Sr(u,3)),this.setAttribute(`normal`,new Sr(d,3)),this.setAttribute(`uv`,new Sr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class e extends Ii{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class e extends Pr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Sr(i,3)),this.setAttribute(`normal`,new Sr(i.slice(),3)),this.setAttribute(`uv`,new Sr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},zi=class e extends Ri{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Bi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new tn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vi=class extends Bi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hi=class extends Vi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ui(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Wi=new B,Gi=new B,Ki=new Ui,qi=new Ui,Ji=new Ui,Yi=class extends Bi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Gi.subVectors(r[0],r[1]).add(r[0]),c=Gi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Wi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Wi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ki.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),qi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ji.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ki.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),qi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ji.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ki.calc(s),qi.calc(s),Ji.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Zi(e,t){let n=1-e;return n*n*t}function Qi(e,t){return 2*(1-e)*e*t}function $i(e,t){return e*e*t}function ea(e,t,n,r){return Zi(e,t)+Qi(e,n)+$i(e,r)}function ta(e,t){let n=1-e;return n*n*n*t}function na(e,t){let n=1-e;return 3*n*n*e*t}function ra(e,t){return 3*(1-e)*e*e*t}function ia(e,t){return e*e*e*t}function aa(e,t,n,r,i){return ta(e,t)+na(e,n)+ra(e,r)+ia(e,i)}var oa=class extends Bi{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(aa(e,r.x,i.x,a.x,o.x),aa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Bi{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(aa(e,r.x,i.x,a.x,o.x),aa(e,r.y,i.y,a.y,o.y),aa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Bi{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Bi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Bi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ea(e,r.x,i.x,a.x),ea(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Bi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ea(e,r.x,i.x,a.x),ea(e,r.y,i.y,a.y),ea(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Xi(o,s.x,c.x,l.x,u.x),Xi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:Hi,CatmullRomCurve3:Yi,CubicBezierCurve:oa,CubicBezierCurve3:sa,EllipseCurve:Vi,LineCurve:ca,LineCurve3:la,QuadraticBezierCurve:ua,QuadraticBezierCurve3:da,SplineCurve:fa}),ma=class extends Bi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new pa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new pa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ha=class extends ma{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ca(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ua(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new oa(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Vi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ga=class extends ha{constructor(e){super(e),this.uuid=st(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ha().fromJSON(n))}return this}};function _a(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=va(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ta(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ba(a,o,n,s,c,l,0),o}function va(e,t,n,r,i){let a;if(i===Ya(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ka(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ka(i/r|0,e[i],e[i+1],a);return a&&Ra(a,a.next)&&(qa(a),a=a.next),a}function ya(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ra(n,n.next)||La(n.prev,n,n.next)===0)){if(qa(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ba(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Aa(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Sa(e,r,i,a):xa(e))t.push(c.i,e.i,l.i),qa(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ca(ya(e),t),ba(e,t,n,r,i,a,2)):o===2&&wa(e,t,n,r,i,a):ba(ya(e),t,n,r,i,a,1);break}}}function xa(e){let t=e.prev,n=e,r=e.next;if(La(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Fa(i,s,a,c,o,l,m.x,m.y)&&La(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(La(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ma(p,m,t,n,r),v=Ma(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Fa(s,u,c,d,l,f,y.x,y.y)&&La(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Fa(s,u,c,d,l,f,b.x,b.y)&&La(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Fa(s,u,c,d,l,f,y.x,y.y)&&La(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Fa(s,u,c,d,l,f,b.x,b.y)&&La(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ca(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ra(r,i)&&za(r,n,n.next,i)&&Ua(r,i)&&Ua(i,r)&&(t.push(r.i,n.i,i.i),qa(n),qa(n.next),n=e=i),n=n.next}while(n!==e);return ya(n)}function wa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ia(o,e)){let s=Ga(o,e);o=ya(o,o.next),s=ya(s,s.next),ba(o,t,n,r,i,a,0),ba(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ta(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=va(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Na(o))}i.sort(Ea);for(let e=0;e<i.length;e++)n=Da(i[e],n);return n}function Ea(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Da(e,t){let n=Oa(e,t);if(!n)return t;let r=Ga(n,e);return ya(r,r.next),ya(n,n.next)}function Oa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ra(e,n))return n;do{if(Ra(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Pa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ua(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ka(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ka(e,t){return La(e.prev,e,t.prev)<0&&La(t.next,e,e.next)<0}function Aa(e,t,n,r){let i=e;do i.z===0&&(i.z=Ma(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ja(i)}function ja(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ma(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Na(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Pa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Fa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Pa(e,t,n,r,i,a,o,s)}function Ia(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ha(e,t)&&(Ua(e,t)&&Ua(t,e)&&Wa(e,t)&&(La(e.prev,e,t.prev)||La(e,t.prev,t))||Ra(e,t)&&La(e.prev,e,e.next)>0&&La(t.prev,t,t.next)>0)}function La(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ra(e,t){return e.x===t.x&&e.y===t.y}function za(e,t,n,r){let i=Va(La(e,t,n)),a=Va(La(e,t,r)),o=Va(La(n,r,e)),s=Va(La(n,r,t));return!!(i!==a&&o!==s||i===0&&Ba(e,n,t)||a===0&&Ba(e,r,t)||o===0&&Ba(n,e,r)||s===0&&Ba(n,t,r))}function Ba(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Va(e){return e>0?1:e<0?-1:0}function Ha(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&za(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ua(e,t){return La(e.prev,e,e.next)<0?La(e,t,e.next)>=0&&La(e,e.prev,t)>=0:La(e,t,e.prev)<0||La(e,e.next,t)<0}function Wa(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ga(e,t){let n=Ja(e.i,e.x,e.y),r=Ja(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ka(e,t,n,r){let i=Ja(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function qa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ja(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ya(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Xa=class{static triangulate(e,t,n=2){return _a(e,t,n)}},Za=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Qa(e),$a(n,e);let a=e.length;t.forEach(Qa);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,$a(n,t[e]);let o=Xa.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Qa(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function $a(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var eo=class e extends Pr{constructor(e=new ga([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Sr(r,3)),this.setAttribute(`uv`,new Sr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?to:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Za.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Za.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=Za.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Za.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return no(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pa[i.type]().fromJSON(i)),new e(r,t.options)}},to={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function no(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ro=class e extends Ri{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},io=class e extends Ri{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ao=class e extends Pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},oo=class e extends Pr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Sr(s,3)),this.setAttribute(`normal`,new Sr(c,3)),this.setAttribute(`uv`,new Sr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},so=class e extends Pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},co=class e extends Pr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sr(c,3)),this.setAttribute(`normal`,new Sr(l,3)),this.setAttribute(`uv`,new Sr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lo=class e extends Pr{constructor(e=new da(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Sr(u,3)),this.setAttribute(`normal`,new Sr(d,3)),this.setAttribute(`uv`,new Sr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(po(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(po(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fo(e){let t={};for(let n=0;n<e.length;n++){let r=uo(e[n]);for(let e in r)t[e]=r[e]}return t}function po(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ho(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var go={clone:uo,merge:fo},_o=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yo=class extends Br{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_o,this.fragmentShader=vo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=mo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Xt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Pt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends yo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xo=class extends Br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},So=class extends Br{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new V(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Co=class extends Br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends Br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function To(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Eo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Do=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Oo=class extends Do{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ko=class extends Do{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ao=class extends Do{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jo=class extends Do{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Po(n,t,g,y,r);i[p]=Mo(x,o,_,b,m)}return i}};function Mo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function No(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Po(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Mo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=No(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Fo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=To(t,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:To(e.times,Array),values:To(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Eo(e.settings)&&(n.settings={inTangents:To(e.settings.inTangents,Array),outTangents:To(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Eo(this.settings)&&(Io(this.settings.inTangents,e),Io(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Eo(this.settings)&&(Lo(this.settings.inTangents,e),Lo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Eo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Lo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Fo.prototype.ValueTypeName=``,Fo.prototype.TimeBufferType=Float32Array,Fo.prototype.ValueBufferType=Float32Array,Fo.prototype.DefaultInterpolation=Pe;var Ro=class extends Fo{constructor(e,t,n){super(e,t,n)}};Ro.prototype.ValueTypeName=`bool`,Ro.prototype.ValueBufferType=Array,Ro.prototype.DefaultInterpolation=Ne,Ro.prototype.InterpolantFactoryMethodLinear=void 0,Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Fo{constructor(e,t,n,r){super(e,t,n,r)}};zo.prototype.ValueTypeName=`color`;var Bo=class extends Fo{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName=`number`;var Vo=class extends Do{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ho=class extends Fo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName=`quaternion`,Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Fo{constructor(e,t,n){super(e,t,n)}};Uo.prototype.ValueTypeName=`string`,Uo.prototype.ValueBufferType=Array,Uo.prototype.DefaultInterpolation=Ne,Uo.prototype.InterpolantFactoryMethodLinear=void 0,Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Fo{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName=`vector`;var Go=class extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ko=class extends Go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qo=new tn,Jo=new B,Yo=new B,Xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jo),Yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new B,Qo=new jt,$o=new B,es=class extends kn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Qo,$o),$o.x===1&&$o.y===1&&$o.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Qo,$o.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zo,Qo,$o),$o.x===1&&$o.y===1&&$o.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Qo,$o.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new B,ns=new z,rs=new z,is=class extends es{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,ns,rs),t.subVectors(rs,ns)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=class extends es{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},os=class extends Xo{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new os}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cs=-90,ls=1,us=class extends kn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new is(cs,ls,e,t);r.layers=this.layers,this.add(r);let i=new is(cs,ls,e,t);i.layers=this.layers,this.add(i);let a=new is(cs,ls,e,t);a.layers=this.layers,this.add(a);let o=new is(cs,ls,e,t);o.layers=this.layers,this.add(o);let s=new is(cs,ls,e,t);s.layers=this.layers,this.add(s);let c=new is(cs,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ds=class extends is{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fs=`\\[\\]\\.:\\/`,ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),ms=`[^\\[\\]\\.:\\/]`,hs=`[^`+fs.replace(`\\.`,``)+`]`,gs=`((?:WC+[\\/:])*)`.replace(`WC`,ms),_s=`(WCOD+)?`.replace(`WCOD`,hs),vs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ms),ys=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ms),bs=RegExp(`^`+gs+_s+vs+ys+`$`),xs=[`material`,`materials`,`bones`,`map`],Ss=class{constructor(e,t,n){let r=n||Cs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ps,``)}static parseTrackName(e){let t=bs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cs.Composite=Ss,Cs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cs.prototype.GetterByBindingType=[Cs.prototype._getValue_direct,Cs.prototype._getValue_array,Cs.prototype._getValue_arrayElement,Cs.prototype._getValue_toArray],Cs.prototype.SetterByBindingTypeAndVersioning=[[Cs.prototype._setValue_direct,Cs.prototype._setValue_direct_setNeedsUpdate,Cs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_array,Cs.prototype._setValue_array_setNeedsUpdate,Cs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_arrayElement,Cs.prototype._setValue_arrayElement_setNeedsUpdate,Cs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_fromArray,Cs.prototype._setValue_fromArray_setNeedsUpdate,Cs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ws=new tn,Ts=class{constructor(e,t,n=0,r=1/0){this.ray=new Gr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ws.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ws),this}intersectObject(e,t=!0,n=[]){return Ds(e,this,n,t),n.sort(Es),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ds(e[r],this,n,t);return n.sort(Es),n}};function Es(e,t){return e.distance-t.distance}function Ds(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ds(r[e],t,n,!0)}}var Os=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,L(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function ks(e,t,n,r){let i=As(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function As(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function js(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ms(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ns={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Ps={basic:{uniforms:fo([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:Ns.meshbasic_vert,fragmentShader:Ns.meshbasic_frag},lambert:{uniforms:fo([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:Ns.meshlambert_vert,fragmentShader:Ns.meshlambert_frag},phong:{uniforms:fo([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ns.meshphong_vert,fragmentShader:Ns.meshphong_frag},standard:{uniforms:fo([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ns.meshphysical_vert,fragmentShader:Ns.meshphysical_frag},toon:{uniforms:fo([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:Ns.meshtoon_vert,fragmentShader:Ns.meshtoon_frag},matcap:{uniforms:fo([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:Ns.meshmatcap_vert,fragmentShader:Ns.meshmatcap_frag},points:{uniforms:fo([U.points,U.fog]),vertexShader:Ns.points_vert,fragmentShader:Ns.points_frag},dashed:{uniforms:fo([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ns.linedashed_vert,fragmentShader:Ns.linedashed_frag},depth:{uniforms:fo([U.common,U.displacementmap]),vertexShader:Ns.depth_vert,fragmentShader:Ns.depth_frag},normal:{uniforms:fo([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:Ns.meshnormal_vert,fragmentShader:Ns.meshnormal_frag},sprite:{uniforms:fo([U.sprite,U.fog]),vertexShader:Ns.sprite_vert,fragmentShader:Ns.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ns.background_vert,fragmentShader:Ns.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ns.backgroundCube_vert,fragmentShader:Ns.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ns.cube_vert,fragmentShader:Ns.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ns.equirect_vert,fragmentShader:Ns.equirect_frag},distance:{uniforms:fo([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ns.distance_vert,fragmentShader:Ns.distance_frag},shadow:{uniforms:fo([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:Ns.shadow_vert,fragmentShader:Ns.shadow_frag}};Ps.physical={uniforms:fo([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ns.meshphysical_vert,fragmentShader:Ns.meshphysical_frag};var Fs={r:0,b:0,g:0},Is=new tn,Ls=new Pt;Ls.set(-1,0,0,0,1,0,0,0,1);function Rs(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new Pi(1,1,1),new yo({name:`BackgroundCubeMaterial`,uniforms:uo(Ps.backgroundCube.uniforms),vertexShader:Ps.backgroundCube.vertexShader,fragmentShader:Ps.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Is.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ls),l.material.toneMapped=zt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new ao(2,2),new yo({name:`BackgroundMaterial`,uniforms:uo(Ps.background.uniforms),vertexShader:Ps.background.vertexShader,fragmentShader:Ps.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=zt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Fs,ho(e)),n.buffers.color.setClear(Fs.r,Fs.g,Fs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function zs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Bs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Vs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Hs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Rr,s=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Us=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ki(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pi(5,5,5),i=new yo({name:`CubemapFromEquirect`,uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new us(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ws=256,Gs=3,Ks=20,qs=256,Js=16,Ys=3,Xs=new B,Zs=new V,Qs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new us(1,10,null),this._boxMesh=new H(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Xs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Zs));let h=new us(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ws,Tt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ws:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$s(e,!1,!1),n=Math.log2(e)-Gs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$s(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ic()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tc(),this._integrationMaterial=nc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Js);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ys)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(qs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function $s(e,t,n){return new Us(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Be,depthBuffer:n})}function ec(e,t,n){return new yo({name:e,uniforms:t,vertexShader:Ns.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tc(){return ec(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qs}u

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
	`)}function nc(){return ec(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Js}},`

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
	`)}function rc(){return ec(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ks}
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
	`)}function ic(){return ec(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ac(){return ec(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Us(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Qs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Qs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function sc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?xr:br)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function lc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function uc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function dc(e,t,n){let r=new WeakMap,i=new Xt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new $t(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function fc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var pc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mc(e,t,n,r,i,a){let o=new Qt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Pr;u.setAttribute(`position`,new Sr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sr([0,2,0,0,2,0],2));let d=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new as(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ji(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},zt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hc=new Yt,gc=new ji(1,1),_c=new Mi(1),vc=new $t,yc=new en,bc=new ki,xc=[],Sc=[],Cc=new Float32Array(16),wc=new Float32Array(9),Tc=new Float32Array(4);function Ec(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xc[i];if(a===void 0&&(a=new Float32Array(i),xc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Dc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Oc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function kc(e,t){let n=Sc[t];n===void 0&&(n=new Int32Array(t),Sc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ac(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dc(n,t))return;e.uniform2fv(this.addr,t),Oc(n,t)}}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Dc(n,t))return;e.uniform3fv(this.addr,t),Oc(n,t)}}function Nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dc(n,t))return;e.uniform4fv(this.addr,t),Oc(n,t)}}function Pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Oc(n,t)}else{if(Dc(n,r))return;Tc.set(r),e.uniformMatrix2fv(this.addr,!1,Tc),Oc(n,r)}}function Fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Oc(n,t)}else{if(Dc(n,r))return;wc.set(r),e.uniformMatrix3fv(this.addr,!1,wc),Oc(n,r)}}function Ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Oc(n,t)}else{if(Dc(n,r))return;Cc.set(r),e.uniformMatrix4fv(this.addr,!1,Cc),Oc(n,r)}}function Lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dc(n,t))return;e.uniform2iv(this.addr,t),Oc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dc(n,t))return;e.uniform3iv(this.addr,t),Oc(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dc(n,t))return;e.uniform4iv(this.addr,t),Oc(n,t)}}function Vc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dc(n,t))return;e.uniform2uiv(this.addr,t),Oc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dc(n,t))return;e.uniform3uiv(this.addr,t),Oc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dc(n,t))return;e.uniform4uiv(this.addr,t),Oc(n,t)}}function Gc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Kc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Gc(gc):hc,n.setTexture2D(t||a,i)}function qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yc,i)}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Gc(_c):bc,n.setTextureCube(t||a,i)}function Yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vc,i)}function Xc(e){switch(e){case 5126:return Ac;case 35664:return jc;case 35665:return Mc;case 35666:return Nc;case 35674:return Pc;case 35675:return Fc;case 35676:return Ic;case 5124:case 35670:return Lc;case 35667:case 35671:return Rc;case 35668:case 35672:return zc;case 35669:case 35673:return Bc;case 5125:return Vc;case 36294:return Hc;case 36295:return Uc;case 36296:return Wc;case 35678:case 36198:case 36298:case 36306:case 35682:return Kc;case 35679:case 36299:case 36307:return qc;case 35680:case 36300:case 36308:case 36293:return Jc;case 36289:case 36303:case 36311:case 36292:return Yc}}function Zc(e,t){e.uniform1fv(this.addr,t)}function Qc(e,t){let n=Ec(t,this.size,2);e.uniform2fv(this.addr,n)}function $c(e,t){let n=Ec(t,this.size,3);e.uniform3fv(this.addr,n)}function el(e,t){let n=Ec(t,this.size,4);e.uniform4fv(this.addr,n)}function tl(e,t){let n=Ec(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nl(e,t){let n=Ec(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rl(e,t){let n=Ec(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function il(e,t){e.uniform1iv(this.addr,t)}function al(e,t){e.uniform2iv(this.addr,t)}function ol(e,t){e.uniform3iv(this.addr,t)}function sl(e,t){e.uniform4iv(this.addr,t)}function cl(e,t){e.uniform1uiv(this.addr,t)}function ll(e,t){e.uniform2uiv(this.addr,t)}function ul(e,t){e.uniform3uiv(this.addr,t)}function dl(e,t){e.uniform4uiv(this.addr,t)}function fl(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Gc(gc):hc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pl(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yc,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Gc(_c):bc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hl(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vc,a[e])}function gl(e){switch(e){case 5126:return Zc;case 35664:return Qc;case 35665:return $c;case 35666:return el;case 35674:return tl;case 35675:return nl;case 35676:return rl;case 5124:case 35670:return il;case 35667:case 35671:return al;case 35668:case 35672:return ol;case 35669:case 35673:return sl;case 5125:return cl;case 36294:return ll;case 36295:return ul;case 36296:return dl;case 35678:case 36198:case 36298:case 36306:case 35682:return fl;case 35679:case 36299:case 36307:return pl;case 35680:case 36300:case 36308:case 36293:return ml;case 36289:case 36303:case 36311:case 36292:return hl}}var _l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xc(t.type)}},vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gl(t.type)}},yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function xl(e,t){e.seq.push(t),e.map[t.id]=t}function Sl(e,t,n){let r=e.name,i=r.length;for(bl.lastIndex=0;;){let a=bl.exec(r),o=bl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xl(n,l===void 0?new _l(s,e,t):new vl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yl(s),xl(n,e)),n=e}}}var Cl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tl=37297,El=0;function Dl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ol=new Pt;function kl(e){zt._getMatrix(Ol,zt.workingColorSpace,e);let t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Al(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Dl(e.getShaderSource(t),r)}return i}function jl(e,t){let n=kl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ml={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Nl(e,t){let n=Ml[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Pl=new B;function Fl(){return zt.getLuminanceCoefficients(Pl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Pl.x.toFixed(4)}, ${Pl.y.toFixed(4)}, ${Pl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Il(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(zl).join(`
`)}function Ll(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Rl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function zl(e){return e!==``}function Bl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(e){return e.replace(Hl,Wl)}function Wl(e,t){let n=Ns[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ul(n)}var Gl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(e){return e.replace(Gl,ql)}function ql(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Jl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Yl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Xl(e){return Yl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Zl={302:`ENVMAP_MODE_REFRACTION`};function Ql(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Zl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var $l={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function eu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:$l[e.combine]||`ENVMAP_BLENDING_NONE`}function tu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Xl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ql(n),d=eu(n),f=Il(n),p=Ll(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(zl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(zl).join(`
`),g.length>0&&(g+=`
`)):(h=[Jl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(zl).join(`
`),g=[Jl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ns.tonemapping_pars_fragment,n.toneMapping===0?``:Nl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ns.colorspace_pars_fragment,jl(`linearToOutputTexel`,n.outputColorSpace),Fl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(zl).join(`
`)),o=Ul(o),o=Bl(o,n),o=Vl(o,n),s=Ul(s),s=Bl(s,n),s=Vl(s,n),o=Kl(o),s=Kl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wl(i,i.VERTEX_SHADER,v),x=wl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Al(i,b,`vertex`),n=Al(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Cl(i,m),w=Rl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Tl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=El++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nu=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=nu++,this.code=e,this.usedTimes=0}};function au(e){return e===1030||e===37490||e===36285}function ou(e,t,n,r,i,a){let o=new pn,s=new ru,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ps[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&au(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&zt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&zt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ps[t];n=go.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new tu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function su(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||cu),r.length>1&&r.sort(t||lu),i.length>1&&i.sort(t||lu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function du(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new uu,e.set(t,[i])):n>=r.length?(i=new uu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function fu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function pu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var mu=0;function hu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gu(e){let t=new fu,n=pu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new tn,o=new tn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(hu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=mu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function _u(e){let t=new gu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function vu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _u(e),t.set(n,[a])):r>=i.length?(a=new _u(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var yu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bu=`uniform sampler2D shadow_pass;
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
}`,xu=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Su=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Cu=new tn,wu=new B,Tu=new B;function Eu(e,t,n){let i=new yi,a=new z,s=new z,c=new Xt,l=new Co,u=new wo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new yo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:yu,fragmentShader:bu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Pr;y.setAttribute(`position`,new yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new H(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Qt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ji(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Us(a.x),p.map.depthTexture=new Mi(a.x,m)):(p.map=new Qt(a.x,a.y),p.map.depthTexture=new ji(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wu.setFromMatrixPosition(d.matrixWorld),e.position.copy(wu),Tu.copy(e.position),Tu.add(xu[t]),e.up.copy(Su[t]),e.lookAt(Tu),e.updateMatrixWorld(),n.makeTranslation(-wu.x,-wu.y,-wu.z),Cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Cu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Qt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Du(e,t){function n(){let t=!1,n=new Xt,r=null,i=new Xt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Xt().fromArray(ie),se=new Xt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:Be}}function Ou(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:zt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=zt.getPrimaries(zt.workingColorSpace),n=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ae(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=ks(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=ks(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=je(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=je(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=zt.getPrimaries(zt.workingColorSpace),o=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ae(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=je(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,De(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=De(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Oe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=De(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function ku(e,t){function n(n,r=``){let i,a=zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Au=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ju=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ni(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yo({vertexShader:Au,fragmentShader:ju,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new ao(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Mu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,ee=new is;ee.viewport=new Xt;let j=new is;j.viewport=new Xt;let te=[ee,j],M=new ds,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Qt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ji(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Qt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new is,o.layers.enable(n),o.viewport=new Xt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ni,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new js;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Pu=new tn,Fu=new Pt;Fu.set(-1,0,0,0,1,0,0,0,1);function Iu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ho(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Pu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Fu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Lu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ru=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zu=null;function Bu(){return zu===null&&(zu=new oi(Ru,16,16,k,g),zu.name=`DFG_LUT`,zu.minFilter=o,zu.magFilter=o,zu.wrapS=t,zu.wrapT=t,zu.generateMipmaps=!1,zu.needsUpdate=!0),zu}var Vu=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Xt,pe=new Xt,me=null,he=new V(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Xt(0,0,_e,ve),Ce=new Xt(0,0,_e,ve),we=!1,Te=new yi,Ee=new xi,De=!1,Oe=!1,ke=new tn,Ae=new B,je=new Xt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),R(`WebGLRenderer: `+e.message),e}function lt(){Ie=new sc(F),Ie.init(),ot=new ku(F,Ie),Le=new Vs(F,Ie,e,ot),I=new Du(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new uc(F),Be=new su,Ve=new Ou(F,Ie,I,Be,Le,ot,Re),He=new oc(N),Ue=new Ms(F),st=new zs(F,Ue),We=new cc(F,Ue,Re,st),Ke=new fc(F,We,Ue,st,Re),rt=new dc(F,Le,Ve),$e=new Hs(Be),qe=new ou(N,He,Ie,Le,st,$e),Je=new Iu(N,Be),Xe=new du,Qe=new vu(Ie),nt=new Rs(N,He,I,Ke,x,s),tt=new Eu(N,Ke,Le),ct=new Lu(F,Re,Le,I),it=new Bs(F,Ie,Re),at=new lc(F,Ie,Re),Re.programs=qe.programs,N.capabilities=Le,N.extensions=Ie,N.properties=Be,N.renderLists=Xe,N.shadowMap=tt,N.state=I,N.info=Re}S!==1009&&(ne=new mc(S,t.width,t.height,o,r,i));let ut=new Nu(N,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ut.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),nt.dispose(),Xe.dispose(),Qe.dispose(),Ve.dispose(),Be.dispose(),He.dispose(),Ke.dispose(),We.dispose(),st.dispose(),ct.dispose(),qe.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,bt),ut.removeEventListener(`sessionend`,xt),St.stop()};function dt(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function ft(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;lt(),Re.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function pt(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),ht(t)}function ht(e){gt(e),Be.remove(e)}function gt(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=Ue.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&$e.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Qe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=$e.init(this.clippingPlanes,Oe),De===!0&&$e.setGlobalState(this.clippingPlanes,t),ie!==null&&tt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function bt(){St.stop()}function xt(){St.start()}let St=new js;St.setAnimationLoop(yt),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){vt=e,ut.setAnimationLoop(e),e===null?St.stop():St.start()},ut.addEventListener(`sessionstart`,bt),ut.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Qe.get(e,M.length),j.init(t),j.state.textureUnits=Ve.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ge,t.reversedDepth),Oe=this.localClippingEnabled,De=$e.init(this.clippingPlanes,Oe),k=Xe.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,N.sortObjects)}Ct(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ne&&nt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&$e.beginShadows();let i=j.state.shadowsArray;if(tt.render(i,e,t),De===!0&&$e.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);Ne&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(k,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),Ne&&nt.render(e),wt(k,e,t)}P!==null&&le===0&&(Ve.updateMultisampleRenderTarget(P),Ve.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),st.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Ve.setTextureUnits(j.state.textureUnits),De===!0&&$e.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ke.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&$e.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Qt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&nt.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&$e.setGlobalState(N.clippingPlanes,r),Et(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Me);let r=Be.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=qe.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function z(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:zt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;$e.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?At(r,t,i,s,h):kt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Ve));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Bu()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Nt(O,T),a&&r.fog===!0&&Je.refreshFogUniforms(O,a),Je.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Cl.upload(F,z(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cl.upload(F,z(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Ft(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await et(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}},Hu;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(Hu||={});var Uu=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},Wu=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,Gu=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?Wu(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new Uu(`"${e}" plugin is not implemented on ${c}`,Hu.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new Uu(`"${e}.${t}()" is not implemented on ${c}`,Hu.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=Uu,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},Ku=(e=>e.Capacitor=Gu(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),qu=Ku.registerPlugin,Ju=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new Ku.Exception(e,Hu.Unimplemented)}unavailable(e=`not available`){return new Ku.Exception(e,Hu.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},Yu=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Xu=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Zu=class extends Ju{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=Xu(n).trim(),r=Xu(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=Yu(e.key),n=Yu(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};qu(`CapacitorCookies`,{web:()=>new Zu});var Qu=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),$u=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},ed=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,td=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=$u(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},nd=class extends Ju{async request(e){let t=td(e,e.webFetchExtra),n=ed(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await Qu(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};qu(`CapacitorHttp`,{web:()=>new nd});var rd;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(rd||={});var id;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(id||={});var ad=class extends Ju{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};qu(`SystemBars`,{web:()=>new ad});var od=`modulepreload`,sd=function(e,t){return new URL(e,t).href},cd={},ld={},ud=function(e){return e.pathname.endsWith(`.css`)},dd=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},fd=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=sd(t,n);let r=s(t),i=ud(r);return dd(cd,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ld[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:od,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ld[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ld[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},pd=qu(`App`,{web:()=>fd(()=>import(`./web-CJ-NJlM8.js`).then(e=>new e.AppWeb),[],import.meta.url)});function md(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Pr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=hd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=hd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function hd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var W=new V,gd=(()=>{let e=new oi(new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),3,1);return e.minFilter=e.magFilter=r,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function G(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));r[e*3]=i.r,r[e*3+1]=i.g,r[e*3+2]=i.b}return e.setAttribute(`color`,new yr(r,3)),e}var _d=e=>{if(e>=.5)return Math.sqrt(Math.max(0,1-((e-.5)/.5)**2));let t=e/.5;return .2+.8*(t*t*(3-2*t))**.55},vd=e=>(e>=.52?Math.max(0,1-((e-.52)/.48)**2.15)**.46:.25+.75*(e/.52*(e/.52)*(3-e/.52*2))**.48)*(1+.14*Math.exp(-(((e-.62)/.18)**2)));function yd(e,t,n,r,i,a,o){let s=!e.deco&&!e.icon,c=e.form??1,l=(e.fat||1)*(c===0?1.06:1),u=(s?.82:.78)*l*o,d=(s?.62:.56)*l*o,f=[],p=[],m=s?vd:_d;for(let e=0;e<=8;e++){let o=n+(r-n)*(e/8),c=m(o),l=t+(.95-t)*o;for(let e=0;e<=18;e++){let t=i+(a-i)*(e/18),n=s?1+.05*Math.cos(t*2):1;f.push(l,Math.cos(t)*c*u*n-.03*c,Math.sin(t)*c*d*(s?1.04:1))}}for(let e=0;e<8;e++)for(let t=0;t<18;t++){let n=e*19+t,r=n+18+1;p.push(n,n+1,r,r,n+1,r+1)}let h=new Pr;return h.setAttribute(`position`,new Sr(f,3)),h.setIndex(p),h.computeVertexNormals(),h}function bd(e){let t=!e.deco,n=e.form??1,r=n===0?-.76:n===2?t?-1.34:-1.25:t?-1.04:-.95,i=t?.98:.95,a=(e.fat||1)*(n===0?1.04:1),o=(t?.82:.78)*a,s=(t?.62:.56)*a,c=[],l=[],u=t?vd:_d;for(let e=0;e<=40;e++){let n=e/40,a=e===0?0:u(n),l=r+(i-r)*n,d=t&&n<.35?1+(.35-n)*.45:1;for(let e=0;e<=30;e++){let r=e/30*Math.PI*2,i=Math.cos(r),u=Math.sin(r),f=t?1+.05*Math.cos(r*2)+(i>0&&n>.45&&n<.82?.06*i:0):1;c.push(l,i*a*o*f-.03*a,u*a*s*(t?d:1))}}for(let e=0;e<40;e++)for(let t=0;t<30;t++){let n=e*31+t,r=n+30+1;l.push(n,n+1,r,r,n+1,r+1)}let d=new Pr;return d.setAttribute(`position`,new Sr(c,3)),d.setIndex(l),d.computeVertexNormals(),d}function xd(e,t=.05,n=.018){let r=new ga;r.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)r.lineTo(e[t][0],e[t][1]);r.closePath();let i=new eo(r,{depth:t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelSegments:1});return i.translate(0,0,-t/2),i}function Sd(e,t=.05){let n=new ga;n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t+=2){let r=e[t],i=e[t+1]||e[0];n.quadraticCurveTo(r[0],r[1],i[0],i[1])}let r=new eo(n,{depth:t,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:10});return r.translate(0,0,-t/2),r}var Cd=(e,t,n,r,i,a=1,o=1,s=1)=>{let c=new so(e,20,14);return c.scale(a,o,s),c.translate(t,n,r),G(c,()=>W.set(i))},wd={bong:[1,1,1],chep:[1.22,.82,.9],than:[.88,1.15,.68],noc:[.9,1.02,1.3],kiem:[1.22,.78,.85],round:[.95,1.06,1.05],betta:[1.1,.78,.72],koi:[1.34,.74,.86],disc:[.78,1.25,.55],slim:[1.35,.55,.6],small:[1,.85,.85]},Td=[`#d9dde3`,`#5fd35a`,`#3fa9ff`,`#b06bff`,`#ff4a4a`,`#ffcf3a`,`#d4b06a`];function Ed(e){let t=e===6,n=new V(Td[e]),r=new V(t?`#15161b`:`#1d2532`),i=new V(t?`#d4b06a`:`#4a5b70`),a=t?new V(`#fff5d6`):n.clone().lerp(new V(`#ffffff`),.72),o=[];(t?[[84,2.38,.3],[101,2.3,.33],[118,2.15,.34],[135,1.94,.32],[152,1.7,.29],[169,1.42,.26],[186,1.12,.22]]:[[94,1.98,.3],[115,1.86,.32],[136,1.66,.3],[157,1.42,.27],[178,1.14,.24]]).forEach(([e,t,s],c)=>{let l=(c%2?-1:1)*.016,u=xd([[.12,-s*.16],[t*.36,s*.48],[t*.82,s*.34],[t*1.04,0],[t*.68,-s*.44]],.022,.01);u.translate(0,0,l),u.rotateZ(e*Math.PI/180),o.push(G(u,(e,r)=>{let i=Math.hypot(e,r)/t;return W.copy(n).lerp(a,At.clamp((i-.35)*1.65,0,1)),Math.abs(Math.sin(i*26))>.9&&W.lerp(a,.6),W}));let d=t*.48,f=s*.56,p=xd([[0,-f*.35],[d*.45,f*.62],[d,f*.18],[d*.82,-f*.48]],.044,.012);p.translate(0,0,l),p.rotateZ(e*Math.PI/180),o.push(G(p,(e,t)=>Math.hypot(e,t)>d*.78?W.copy(i):W.copy(r).lerp(i,.28)))});let s=new Ii(.22,.25,.14,8);s.rotateX(Math.PI/2),o.push(G(s,(e,t)=>Math.hypot(e,t)<.11?W.copy(a):Math.hypot(e,t)<.16?W.copy(n):W.copy(r)));let c=xd([[-.18,-.14],[.22,.24],[-.14,.48],[-.42,.12]],.11,.018);o.push(G(c,(e,t)=>W.copy(i).lerp(n,At.clamp(t+.2,0,.65))));let l=new Ii(.08,.13,.3,8);if(l.rotateZ(.65),l.translate(-.24,-.14,0),o.push(G(l,(e,t)=>t<-.22?W.copy(a):W.copy(r))),t)for(let[e,t,n]of[[-.28,1.02,.085],[-.88,.8,.075],[-1.26,.34,.065]]){let r=new io(n);r.translate(e,t,.06),o.push(G(r,()=>W.set(`#fff4c8`)))}if(e>=2){let e=new io(t?.16:.12);e.translate(0,.02,.08),o.push(G(e,()=>W.copy(a)))}return o}var Dd=new Map;function Od(e){if(!Dd.has(e)){let t=Ed(e).map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t});Dd.set(e,md(t))}return Dd.get(e)}function kd(e,t,n){let r=e.gear.canh,i=wd[wd[e.sp]?e.sp:`bong`],a=e.form===0?.75:1,o=r===6,s=Od(r),c=new V(o?`#ffd77a`:Td[r]),l=new So({vertexColors:!0,gradientMap:gd,side:2,transparent:!0,opacity:.95,emissive:c,emissiveIntensity:o?.35:.25}),u=new Kr({color:c,transparent:!0,opacity:o?.45:.35,blending:2,depthWrite:!1,side:2}),d=new Kr({color:`#1d2a3a`,side:1});n.push(l,u,d);let f=new An,p=[1,-1].map(e=>{let t=new An;t.position.set(.05*i[0],.5*i[1],e*.2*i[2]);let n=new H(s,l),r=new H(s,d),c=new H(s,u);for(let e of[n,r,c])e.scale.setScalar((o?1.32:1.2)*a);return r.scale.multiplyScalar(1.04),c.scale.multiplyScalar(o?1.2:1.12),c.renderOrder=-1,t.add(r,n,c),f.add(t),{piv:t,sd:e}});return f.userData.tick=()=>{let e=t.uTime.value+t.uPhase.value,n=Math.sin(e*5.5),r=n*n*n;for(let{piv:e,sd:t}of p)e.rotation.x=t*(.55+.42*r),e.rotation.z=-.08*n;u.opacity=(o?.36:.28)+(o?.24:.16)*Math.sin(e*3.1)},f}function Ad(e,t){let n=[],r=e.gear||{},i=new V(`#1b232e`),a=new V(`#47586c`),o=new V(`#ffffff`),s=e=>{let t=new V(e);return(e,n,r)=>W.copy(t).lerp(o,At.clamp(n*.28+r*.16+.12,0,.48))},c=(e,t)=>e>=4?`#ffffff`:new V(t).lerp(o,.58).getStyle();if(r.mu!=null){let e=r.mu,t=Td[e],l=new V(t),u=c(e,t),d=new Ii(.32,.5,.32,8);d.scale(1.18,1,1.05),d.rotateZ(-.18),d.translate(.36,.58,0),n.push(G(d,(e,t,n)=>t<.48?W.copy(i):W.copy(l).lerp(o,At.clamp((t-.5)*1.1,0,.42))));let f=xd([[-.32,.62],[-.08,.92],[.46,.88],[.68,.64],[.35,.58]],.14,.02);f.translate(.14,.08,0),n.push(G(f,(e,t)=>t>.9?W.set(u):W.copy(i).lerp(l,.72)));let p=new Ii(.49,.52,.13,14,1,!1,-Math.PI*.38,Math.PI*.76);p.rotateY(Math.PI/2),p.rotateZ(-.22),p.translate(.43,.44,0),n.push(G(p,()=>W.set(e>=3?`#62f6ff`:u)));let m=new io(.1);m.scale(.7,1.1,1.1),m.translate(.78,.62,0),n.push(G(m,()=>W.set(u)));for(let r of[1,-1]){let c=new Ii(.13,.15,.1,6);c.rotateX(Math.PI/2),c.translate(.34,.48,r*.5),n.push(G(c,()=>W.copy(i).lerp(a,.5)));let u=xd([[0,-.05],[.14,.05],[-.28,.56+(e>=3?.16:0)],[-.36,.46+(e>=3?.14:0)]],.04,.01);if(u.rotateX(r*-.46),u.translate(.56,.64,r*.22),n.push(G(u,(e,t)=>W.copy(l).lerp(o,At.clamp((t-.65)*1.3,0,.75)))),e>=2){let e=xd([[0,0],[.1,.04],[-.38,.28],[-.42,.18]],.035,.008);e.rotateX(r*-.62),e.translate(.32,.52,r*.44),n.push(G(e,s(t)))}}}if(r.giap!=null){let l=r.giap,u=Td[l],d=new V(u),f=new V(c(l,u));if(e.icon){let e=new Ii(.46,.54,1.15,10);e.rotateZ(Math.PI/2),e.scale(1,1.05,.78),e.translate(-.08,-.02,0),n.push(G(e,(e,t)=>W.copy(i).lerp(a,Math.abs(Math.sin(e*12))>.75?.55:.18)))}for(let[r,s]of[[.2,.36],[.38,.54],[.56,.68]]){let c=t+(.95-t)*r,u=t+(.95-t)*s;n.push(G(yd(e,t,r,s,-2.15,2.15,1.13),(e,t,n)=>{let r=(e-c)/(u-c),s=Math.abs(Math.atan2(n/.6,t/.8));return r<.14||r>.86?W.copy(i):r>.14&&r<.22||r>.78&&r<.86?W.copy(f):s>1.92?W.copy(a):Math.abs(n)<.075?W.copy(l>=3?f:a):W.copy(d).lerp(i,.22).lerp(o,At.clamp(t*.45,0,.35))}))}for(let[r,a]of[[.3,.3],[.46,.38],[.61,.32]]){if(l<1&&r<.4)continue;let o=t+(.95-t)*r,s=(e.deco?_d(r):vd(r))*.82*1.08*(e.fat||1),c=xd([[-.12,-.04],[.1,-.04],[-.04,a],[-.22,a*.78]],.06,.012);c.translate(o,s-.02,0),n.push(G(c,(e,t)=>t-s>a*.62?W.copy(f):W.copy(i).lerp(d,.65)))}for(let e of[1,-1]){let t=xd([[-.34,-.18],[.28,-.12],[.36,.18],[-.18,.26],[-.42,.06]],.14,.022);t.rotateX(e*.32),t.translate(.06,.06,e*.58),n.push(G(t,(e,t)=>Math.abs(t-.06)>.17?W.copy(a):W.copy(d).lerp(i,.18)));let r=new Ii(.085,.125,.34,8);r.rotateZ(Math.PI/2-.15),r.translate(-.32,.06,e*.58),n.push(G(r,e=>e<-.44?W.copy(f):W.copy(i).lerp(a,.35)));let o=new Ii(.08,.08,.06,6);if(o.rotateX(Math.PI/2),o.translate(.08,.07,e*.67),n.push(G(o,()=>W.copy(f))),l>=3){let t=xd([[0,-.04],[.16,.04],[-.26,.24],[-.34,.12]],.04,.01);t.rotateX(e*-.55),t.translate(-.04,.2,e*.64),n.push(G(t,s(u)))}}}if(r.vukhi!=null){let e=r.vukhi,t=Td[e],o=new V(t),s=new V(c(e,t)),l=.42,u=2.95,d=(e,t,n,r=0)=>(e.rotateZ(l),e.translate(.35+t*Math.cos(l)-n*Math.sin(l),-.52+t*Math.sin(l)+n*Math.cos(l),.74+r),e),f=new Ii(.048,.052,u,8);f.rotateZ(Math.PI/2),n.push(d(G(f,e=>Math.abs(Math.sin(e*11))>.86?W.copy(s):Math.abs(Math.sin(e*5.5))>.7?W.copy(a):W.copy(i)),0,0));let p=new Pi(.46,.24,.18);n.push(d(G(p,(e,t)=>Math.abs(t)<.05?W.copy(s):W.copy(i).lerp(a,.35)),u*.36,0));let m=new io(.12);n.push(d(G(m,()=>W.copy(s)),u*.38,0,.09));let h=xd([[0,-.11],[.22,-.16],[.92,0],[.22,.16],[0,.11]],.046,.012);n.push(d(G(h,(e,t)=>Math.abs(t)>.08||e>.55?W.copy(s):W.copy(o)),u*.46,0));let g=xd([[-.18,.1],[.26,.12],[.42,.44],[.02,.52],[-.26,.3]],.042,.012);n.push(d(G(g,(e,t)=>t>.34?W.copy(s):W.copy(o).lerp(i,.25)),u*.36,0));let _=xd([[-.12,-.1],[.18,-.12],[.08,-.38],[-.18,-.26]],.04,.01);n.push(d(G(_,(e,t)=>t<-.26?W.copy(s):W.copy(a).lerp(o,.5)),u*.34,0));let v=new Ii(.09,.065,.24,8);v.rotateZ(Math.PI/2),n.push(d(G(v,e=>e<-.08?W.copy(s):W.copy(i)),-1.475,0))}if(r.bua!=null){let t=r.bua,o=Td[t],l=new V(o),u=new V(c(t,o));if(!e.icon){let e=new co(.98,.036,6,28);e.rotateY(Math.PI/2),e.scale(1,.8,.62),e.translate(.3,-.02,0),n.push(G(e,()=>W.copy(i).lerp(a,.45)))}let d=[],f=new co(.24,.042,6,8);f.rotateY(Math.PI/2),d.push(G(f,()=>W.copy(i).lerp(a,.4)));let p=new co(.165,.026,6,16);p.rotateY(Math.PI/2),d.push(G(p,()=>W.copy(l).lerp(u,.45)));for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,n=new Pi(.075,.085,.055);n.rotateX(t),n.translate(0,Math.cos(t)*.24,Math.sin(t)*.24),d.push(G(n,s(o)))}for(let e of[1,-1]){let t=xd([[0,-.04],[.22,.08],[.18,.18],[-.04,.05]],.04,.008);t.rotateY(Math.PI/2),t.scale(1,1,e),t.translate(0,.02,e*.22),d.push(G(t,(e,t)=>W.copy(l).lerp(u,At.clamp(t*3,0,.8))))}let m=new io(.115);d.push(G(m,()=>W.copy(u)));for(let t of d)e.icon||t.scale(.85,.85,.85),t.translate(.46,-.88,0),n.push(t)}if(r.canh!=null&&e.icon)for(let e of[1,-1])for(let t of Ed(r.canh))t.scale(1.1,1.1,1),t.rotateX(e*.48),t.translate(.05,.5,e*.22),n.push(t);return n}function jd(e){if(e.sp===`ngua`)return of(e);let t=!e.deco,n=wd[e.sp]?e.sp:`bong`,r=wd[n],i=new V(e.c1),a=new V(e.c2),o=t?i.clone().lerp(new V(`#18202c`),.25).lerp(new V(`#eef4f8`),.32):i.clone().lerp(new V(`#fff8e8`),.55),s=e.pattern,c=G(bd(e),(n,r,c)=>{let l=At.smoothstep(r,-.42,.08);W.copy(o).lerp(i,l);let u=0;if(s===`stripes`?u=+(Math.sin(n*8+.6)>.55&&n<.45):s===`spots`?u=+(Math.sin(n*12+1)*Math.sin(r*11)*Math.sin(c*15+2)>.32&&l>.4):s===`gradient`?u=At.smoothstep(-n,-.3,.8):s===`saddle`?u=+(Math.abs(n+.05)<.24&&r>-.15):s===`koi`?u=+(Math.sin(n*4.6+1.2)*Math.sin(r*3.4+2.1)+Math.sin(c*5+n*2)*.35>.3&&r>-.45):s===`wavy`?(W.copy(i).lerp(new V(`#ffb08a`),.15*(1-l)),u=+(Math.sin(r*10+Math.sin(n*5)*1.3)>.62)):s===`vstripes`&&(u=+(Math.sin(n*9+.4)>.55)),s===`bands`)for(let e of[.5,-.02,-.62]){let t=Math.abs(n-e);if(t<.1){W.copy(a);break}if(t<.14){W.set(`#1a1214`);break}}else s===`neon`?Math.abs(r-.12+n*.04)<.09&&n<.75?W.copy(a):r<-.08&&n<.15&&W.set(e.c3||`#ff3a4a`):s===`flower`?Math.abs(r+.02)<.2&&Math.sin(n*10+1)>.45&&n<.4?W.lerp(new V(`#2a1420`),.85):Math.sin(n*23)*Math.sin(r*21)*Math.sin(c*19)>.7&&W.lerp(new V(`#fff2a0`),.8):W.lerp(a,u*(s===`koi`||s===`wavy`||s===`vstripes`?1:.45+.55*l));if(t){Math.abs(r-.04+n*.08)<.042&&n>-.95&&n<.32&&Math.abs(c)>.24?W.copy(a).lerp(new V(`#ffffff`),.45):r>.25&&n<.45&&Math.sin(n*16-Math.abs(r)*6)>.84&&W.multiplyScalar(.72);for(let e of[.34,.25,.16])Math.abs(n-e-r*.22)<.024&&r>-.26&&r<.12&&Math.abs(c)>.36&&W.copy(a).lerp(new V(`#ffffff`),.5)}else Math.hypot(n-.55,r+.12)<.13&&Math.abs(c)>.3&&W.lerp(new V(`#ff8fa3`),.75);return W}),l=new V(e.fc||e.c2),u=e.fc2?new V(e.fc2):null,d=(n,r)=>{let i=Math.hypot(n+.2,r);return u?W.copy(l).lerp(u,At.clamp((i-.7)/1.6,0,1)):W.copy(l).lerp(new V(`#ffffff`),Math.min(.4,i*.16)),e.fspots&&i>1&&Math.sin(n*9+1)*Math.sin(r*9)>.55&&W.lerp(new V(`#2a1420`),.55),e.fspots&&i>1&&Math.sin(n*7+3)*Math.sin(r*8+2)>.7&&W.set(`#4dd6ff`),(e.frays||t)&&i>.75&&Math.sin(Math.atan2(r,n+.85)*(t?28:22))>.82&&W.multiplyScalar(t?.68:.75),W},f=e.fin||0,p=e.form??1,m=(e,t,n,r,i=0)=>(e.translate(-n,-r,0),e.scale(t,t,1),e.translate(n+i,r,0),e),h,g,_;t?(h=G(xd(f===4?[[-.9,.24],[-1.5,1.32],[-2.55,1.52],[-2.05,.58],[-2.75,0],[-2.05,-.58],[-2.55,-1.52],[-1.5,-1.32],[-.9,-.24]]:f===3||f===2?[[-.9,.18],[-1.45,.98],[-2.35,1.18],[-1.72,.24],[-2.18,0],[-1.72,-.24],[-2.35,-1.18],[-1.45,-.98],[-.9,-.18]]:[[-.9,.16],[-1.38,.82],[-2.15,.96],[-1.62,.18],[-1.95,0],[-1.62,-.18],[-2.15,-.96],[-1.38,-.82],[-.9,-.16]],.055,.015),d),g=G(xd([[.42,.64],[.22,1.14],[.1,.86],[-.08,1.28],[-.22,.88],[-.46,1.22],[-.58,.58]],.055,.014),d),_=G(xd([[-.04,-.6],[-.22,-1.04],[-.34,-.8],[-.62,-1.12],[-.58,-.52]],.045,.012),d)):(h=G(Sd(f===3?[[-.85,.12],[-1.45,1.25],[-2.3,1.05],[-1.75,.1],[-2.3,-1.05],[-1.45,-1.25],[-.85,-.12]]:f===4?[[-.8,.3],[-1.6,1.7],[-2.6,.85],[-2.75,0],[-2.6,-.85],[-1.6,-1.7],[-.8,-.3]]:f===5?[[-.85,.1],[-1.7,1.25],[-2.5,1.2],[-2.65,0],[-2.5,-1.2],[-1.7,-1.25],[-.85,-.1]]:f===1?[[-.85,.1],[-1.25,.75],[-1.7,.7],[-1.45,0],[-1.7,-.7],[-1.25,-.75],[-.85,-.1]]:f===2?[[-.85,.12],[-1.3,1],[-1.95,.75],[-1.65,0],[-1.95,-.75],[-1.3,-1],[-.85,-.12]]:[[-.85,.1],[-1.2,.55],[-1.6,.62],[-1.75,0],[-1.6,-.62],[-1.2,-.55],[-.85,-.1]],.05),d),g=G(Sd(f===4?[[-.55,.6],[-.75,1.65],[.05,1.55],[.3,1],[.32,.66],[0,.76]]:f===2?[[-.45,.62],[-.35,1.35],[.15,1.15],[.3,.9],[.35,.66],[0,.78]]:[[-.35,.65],[-.2,1.12],[.1,1.08],[.25,.9],[.35,.66],[0,.78]],.05),d),_=G(Sd(f===4?[[-.7,-.45],[-1.25,-1.75],[-.15,-1.65],[.15,-1],[.15,-.6],[-.25,-.62]]:[[-.45,-.55],[-.6,-.95],[-.25,-.88],[-.1,-.75],[-.05,-.62],[-.25,-.68]],.04),d)),p===0&&m(h,.74,-.85,0,.12),p===2&&m(h,1.38,-.85,0,-.34),p===0&&(m(g,.72,0,.66),m(_,.72,-.25,-.6)),(n===`than`||n===`disc`)&&(g.translate(0,-.66,0),g.scale(1,1.45,1),g.translate(0,.66,0),_.translate(0,.6,0),_.scale(1.15,1.6,1),_.translate(0,-.6,0)),p===2&&m(_,1.28,-.25,-.6,-.15);let v=[1,-1].map(e=>{let n=G(t?xd([[.06,-.02],[-.26,.02],[-.72,-.32],[-.36,-.48],[-.04,-.2]],.045,.012):Sd([[0,0],[-.25,-.05],[-.5,-.3],[-.22,-.4],[0,-.18],[.05,-.05]],.04),d);return p===2&&n.scale(1.42,1.42,1),p===0&&n.scale(.82,.82,1),n.rotateX(e*(t?.78:.85)),n.rotateY(e*-.45),n.translate(.26,-.22,e*(t?.46:.42)),n}),y=[c,h,_,...v];if(t&&p===1)for(let t of[1,-1]){let n=xd([[0,-.04],[.12,.04],[-.24,.3],[-.3,.16]],.04,.01);n.rotateX(t*-.48),n.translate(.52,.5,t*.24),y.push(G(n,(t,n)=>W.set(e.zp?`#d4b06a`:`#ffd86b`).lerp(new V(`#ffffff`),At.clamp((n-.55)*2,0,.7))))}if(t&&e.zp){let e=xd([[.32,.62],[.58,1.04],[.64,.78],[.82,.94],[.74,.54]],.05,.014);y.push(G(e,(e,t)=>W.set(`#d4b06a`).lerp(new V(`#fff5d0`),At.clamp((t-.7)*2.2,0,.85))))}if(p===2){let t=new ga,n=[];for(let e=0;e<=8;e++){let t=.48-e*.21;n.push([t,.64-Math.max(0,-t-.3)*.34])}t.moveTo(n[0][0],n[0][1]-.05),n.forEach(([e,r],i)=>{i<n.length-1&&(t.lineTo(e-.06,r+.52-i*.032),t.lineTo(n[i+1][0],n[i+1][1]))}),t.lineTo(n[8][0],n[8][1]-.12),t.lineTo(n[0][0],n[0][1]-.12);let r=new eo(t,{depth:.055,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:1});r.translate(0,0,-.027),y.push(G(r,d));let i=e.zp?`#d4b06a`:`#ffd86b`;for(let t of[1,-1]){let n=xd([[0,-.08],[.14,.04],[-.42,.88],[-.52,.62],[-.18,.14]],.065,.016);n.rotateX(t*-.52),n.translate(.56,.56,t*.24),y.push(G(n,(e,t)=>W.set(`#262830`).lerp(new V(i),At.clamp((t-.5)*2.2,0,1)).lerp(new V(`#fff8df`),At.clamp((t-.95)*2.2,0,1))));let r=xd([[0,0],[.14,-.04],[-.22,-.22],[-.26,-.08]],.04,.01);r.rotateY(t*-.55),r.translate(.46,-.14,t*.44),y.push(G(r,()=>W.set(i)));let a=new Yi([new B(.92,-.08,t*.22),new B(1.34,-.1,t*.44),new B(1.52,-.46,t*.56),new B(1.3,-.88,t*.5)]);y.push(G(new lo(a,20,.03,6),()=>W.set(e.c2)))}}else y.push(g);let b=p===0?-.76:p===2?t?-1.34:-1.25:t?-1.04:-.95;if(y.push(...Ad(e,b)),e.hump&&y.push(Cd(.5,.42,.66,0,e.hump,1.05,.95,.95)),n===`noc`)for(let e=0;e<26;e++){let t=e*2.399%(Math.PI*2),n=1-(e+.5)/13;if(Math.abs(n)>.92)continue;let r=Math.sqrt(1-n*n),i=-.15+n*.62,o=new B(n*.6,Math.cos(t)*r,Math.sin(t)*r).normalize();if(i>.35&&Math.abs(o.z)>.5)continue;let s=new Li(.045,.22,6);s.translate(0,.11,0),s.applyQuaternion(new jt().setFromUnitVectors(new B(0,1,0),o)),s.translate(i,Math.cos(t)*r*.72,Math.sin(t)*r*.54),y.push(G(s,()=>W.copy(a).lerp(new V(`#ffffff`),.3)))}if(t){let e=new Pi(.46,.16,.46);e.rotateZ(.14),e.translate(.74,-.24,0),y.push(G(e,(e,t)=>W.copy(i).lerp(new V(`#1a2230`),t<-.26?.38:.12)));for(let e of[1,-1]){let t=new Li(.036,.15,6);t.rotateZ(-.18),t.translate(.89,-.13,e*.17),y.push(G(t,()=>W.set(`#fff9ea`)))}}for(let e of y)e.scale(r[0],r[1],r[2]);if(n===`kiem`){let e=t?xd([[0,-.09],[1.05,0],[0,.09]],.06,.015):new Li(.07,.9,10);t||e.rotateZ(-Math.PI/2),e.translate((t?.94:.95)*r[0]+(t?0:.4),-.05,0),y.push(G(e,e=>W.copy(a).lerp(new V(`#ffffff`),At.clamp((e-1.1)*.85,0,.7))))}if((n===`chep`||n===`koi`)&&p!==2)for(let e of[1,-1]){let t=new Yi([new B(1.08,-.16,e*.1),new B(1.2,-.3,e*.2),new B(1.15,-.48,e*.24)]);y.push(G(new lo(t,10,.022,5),()=>W.copy(a)))}let x=[];if(t){let t=p===0?1.12:1,n=e.eye||(e.zp?`#ffd46a`:a.clone().lerp(new V(`#ffcf4a`),.45).getStyle()),r=i.clone().lerp(new V(`#141a24`),.42).getStyle();for(let e of[1,-1]){x.push(Cd(.21*t,.53,.19,e*.36,`#eef6ff`,1.12,.88,.72),Cd(.15*t,.62,.18,e*.47,n,1.05,.95,.6),Cd(.085*t,.66,.18,e*.52,`#090b10`,.58,1.12,.58),Cd(.045*t,.68,.24,e*.56,`#ffffff`));let i=new Pi(.36*t,.085*t,.22*t);i.rotateZ(-.34),i.rotateY(e*.22),i.translate(.58,.33,e*.45),x.push(G(i,()=>W.set(r)))}}else{let t=p===0?1.22:1;for(let n of[1,-1])x.push(Cd(.24*t,.5,.2,n*.33,`#ffffff`,1,1.05,.75),Cd(.15*t,.6,.2,n*.45,e.eye||`#2b1d17`,1,1.1,.6),Cd(.09*t,.64,.2,n*.51,`#0b0b10`,1,1.1,.6),Cd(.055*t,.66,.28,n*.55,`#ffffff`),Cd(.026,.6,.12,n*.55,`#ffffff`));x.push(Cd(.07,.92,-.14,0,`#7a2b35`,.6,.55,1.4))}let S=new tr,C=new B;for(let e of x)S.setFromBufferAttribute(e.attributes.position).getCenter(C),e.translate(C.x*(r[0]-1),C.y*(r[1]-1),C.z*(r[2]-1)),y.push(e);let w=md(y.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));return w.computeBoundingSphere(),w}var Md=`
  float tl = clamp((0.7 - position.x) / 2.6, 0.0, 1.0);
  float wv = 0.1 + tl * tl * 1.7;
  transformed.z += sin(uTime * uFreq - position.x * 2.4 + uPhase) * uAmp * wv;
  float dx = 0.7 - position.x;
  transformed.z += uBend * dx * dx * 0.24;`,Nd=`#include <common>
uniform float uTime,uAmp,uFreq,uBend,uPhase;`;function Pd(){return{uTime:{value:0},uAmp:{value:.12},uFreq:{value:7},uBend:{value:0},uPhase:{value:Math.random()*6.28}}}function Fd(e,t){let n=new So({vertexColors:!0,gradientMap:gd,emissive:new V(e.glow||`#000000`),emissiveIntensity:e.glow?.4:0});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,Nd).replace(`#include <begin_vertex>`,`#include <begin_vertex>`+Md)},n}function Id(e,t=`#1d2a3a`,n=.035){let r=new Kr({color:t,side:1});return r.onBeforeCompile=t=>{Object.assign(t.uniforms,e||Pd()),t.vertexShader=t.vertexShader.replace(`#include <common>`,Nd).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        ${e?Md:``}
        transformed += normalize(normal) * ${n.toFixed(3)};`)},r}function Ld(e,t){let n=new Kr({color:t,side:1,transparent:!0,opacity:.7,blending:2,depthWrite:!1});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,Nd).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        ${Md}
        transformed += normalize(normal) * (0.1 + 0.04 * sin(uTime * 4.0));`)},n}var Rd=new Map;function zd(e,t=!1){let n=JSON.stringify([e.c1,e.c2,e.c3,e.fc,e.fc2,e.fspots,e.frays,e.hump,e.pattern,e.fin,e.fat,e.eye,e.form??1,e.sp,e.gear,+!!e.deco,+!!e.zp]),r=Rd.get(n),i=!1;r||(r=jd(e),t?i=!0:Rd.set(n,r));let a=Pd(),o=new An,s=new H(r,Fd(e,a)),c=new H(r,Id(a,e.aura||`#1d2a3a`,e.aura?.045:.035));o.add(c,s);let l=null;e.aura&&(l=new H(r,Ld(a,e.aura)),l.renderOrder=-1,o.add(l));let u=[];if(e.gear?.canh!=null){let t=kd(e,a,u);o.add(t),s.onBeforeRender=t.userData.tick}return o.userData.uniforms=a,o.userData.dispose=()=>{i&&r.dispose(),s.material.dispose(),c.material.dispose(),l?.material.dispose(),u.forEach(e=>e.dispose())},o}var Bd=null,Vd,Hd,Ud,Wd,Gd,Kd=new Map,qd=new Map;function Jd(e){Bd=e}function Yd(e=240,t=160){if(!Ud){Ud=new Qt(e,t),Ud.texture.colorSpace=ze,Vd=new Bn,Vd.add(new Ko(`#ffffff`,`#4a627a`,2.4));let n=new ss(`#ffffff`,2.6);n.position.set(1.5,3.2,4.2),Vd.add(n);let r=new ss(`#a8e8ff`,1.2);r.position.set(-3,1.5,-2),Vd.add(r),Hd=new is(30,e/t,.1,50),Hd.position.set(.1,.6,7.4),Hd.lookAt(-.25,.3,0),Wd=document.createElement(`canvas`),Wd.width=e,Wd.height=t,Gd=Wd.getContext(`2d`)}}function Xd(e,t=``,n=!1){let r=JSON.stringify(e)+t;return Kd.has(r)?Kd.get(r):n&&qd.has(r)?qd.get(r):``}function Zd(e,t=``){let n=JSON.stringify(e)+t;if(Kd.has(n))return Kd.get(n);if(qd.has(n))return qd.get(n);if(!Bd)return``;Yd(108,72);let r=zd({...e,glow:t},!0);r.rotation.y=-.35;let i=ef(r,108,72,`image/webp`,.84);return r.userData.dispose(),qd.set(n,i),i}function Qd(e,t=``){let n=JSON.stringify(e)+t;if(Kd.has(n))return Kd.get(n);if(!Bd)return``;Yd(240,160);let r=zd({...e,glow:t});r.rotation.y=-.35;let i=ef(r,240,160);return r.userData.dispose(),Kd.set(n,i),i}function $d(e,t){let n=`g:`+e+t;if(Kd.has(n))return Kd.get(n);if(!Bd)return``;Yd(192,192);let r=md(Ad({gear:{[e]:t},form:1,fat:1,icon:!0},-.95).map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));r.computeBoundingBox();let i=r.boundingBox.getCenter(new B),a=r.boundingBox.getSize(new B);r.translate(-i.x,-i.y,-i.z);let o=e===`vukhi`?Math.max(a.x*.72,a.y*.9):e===`bua`?Math.max(a.y,a.z)*1.15:Math.max(a.x,a.y*1.15,a.z*.85),s=(e===`vukhi`?3.55:e===`canh`?3.35:3.15)/Math.max(.25,o),c=new So({vertexColors:!0,gradientMap:gd,emissive:new V(Td[t]),emissiveIntensity:t>=4?.28:.14}),l=new An;l.add(new H(r,new Kr({color:`#111924`,side:1})),new H(r,c)),l.children[0].scale.setScalar(1.045),l.scale.setScalar(s),e===`vukhi`?l.rotation.set(.18,.22,.34):e===`bua`?l.rotation.set(.18,-1.18,.06):e===`canh`?l.rotation.set(.2,.92,-.05):e===`mu`?l.rotation.set(.26,-.68,.05):l.rotation.set(.28,-.58,.04),l.position.set(-.24,.3,0);let u=ef(l,192,192);return r.dispose(),c.dispose(),l.children[0].material.dispose(),Kd.set(n,u),u}function ef(e,t,n,r=`image/png`,i){Hd.aspect=t/n,Hd.updateProjectionMatrix(),(Ud.width!==t||Ud.height!==n)&&Ud.setSize(t,n),(Wd.width!==t||Wd.height!==n)&&(Wd.width=t,Wd.height=n),Vd.add(e);let a=Bd.getRenderTarget(),o=Bd.getClearAlpha();Bd.setRenderTarget(Ud),Bd.setClearColor(0,0),Bd.clear(),Bd.render(Vd,Hd);let s=new Uint8Array(t*n*4);Bd.readRenderTargetPixels(Ud,0,0,t,n,s),Bd.setRenderTarget(a),Bd.setClearAlpha(o),Vd.remove(e);let c=Gd.createImageData(t,n);for(let e=0;e<n;e++)c.data.set(s.subarray((n-1-e)*t*4,(n-e)*t*4),e*t*4);return Gd.putImageData(c,0,0),Wd.toDataURL(r,i)}function tf(e){let t=[],n=(e,n,r,i=.09)=>{for(let a of[1,-1])t.push(Cd(i,e,n,a*r,`#ffffff`),Cd(i*.6,e+i*.45,n+.01,a*(r+i*.1),`#141018`),Cd(i*.25,e+i*.7,n+i*.35,a*(r+i*.2),`#ffffff`))};if(e===`cua`){let e=new so(.42,20,12);e.scale(1,.55,.8),t.push(G(e,(e,t)=>W.set(`#ff5a3a`).lerp(new V(`#ffd0a0`),t<-.05?.6:0)));for(let e of[1,-1]){let n=new Ii(.03,.03,.22,6);n.translate(.22,.3,e*.12),t.push(G(n,()=>W.set(`#ff5a3a`)));let r=new Ii(.05,.06,.35,8);r.rotateZ(-1.1),r.rotateY(e*.6),r.translate(.38,.02,e*.34),t.push(G(r,()=>W.set(`#e8452a`))),t.push(Cd(.14,.56,.1,e*.46,`#ff6a45`,1.3,.9,.8));let i=new Li(.06,.2,8);i.rotateZ(-Math.PI/2-.4),i.translate(.72,.18,e*.46),t.push(G(i,()=>W.set(`#ff6a45`)));for(let n=0;n<3;n++){let r=new Ii(.025,.02,.32,5);r.rotateX(+e),r.translate(-.1+n*.13-.1,-.15,e*.38),t.push(G(r,()=>W.set(`#d83a22`)))}}n(.22,.43,.12,.07)}else if(e===`rua`){let e=new so(.45,22,12,0,Math.PI*2,0,Math.PI/2);e.scale(1.15,.75,1),t.push(G(e,(e,t,n)=>{let r=Math.atan2(n,e),i=Math.hypot(e,n);return W.set(`#3fbf8a`).lerp(new V(`#1f7a55`),Math.sin(r*6)*Math.sin(i*14)>.3?.6:0).lerp(new V(`#ffe27a`),t<.04?.7:0)}));let r=new Ii(.5,.48,.08,24);r.scale(1.1,1,.95),t.push(G(r,()=>W.set(`#ffe9a8`))),t.push(Cd(.2,.62,.08,0,`#8fe0a8`,1.2,1,1));for(let[e,n]of[[.35,.42],[-.35,.42],[.35,-.42],[-.35,-.42]])t.push(Cd(.13,e,-.02,n,`#8fe0a8`,1.6,.5,.9));n(.74,.16,.1,.06)}else if(e===`sua`){let e=new so(.45,22,12,0,Math.PI*2,0,Math.PI/2);e.scale(1,1.1,1),t.push(G(e,(e,t)=>W.set(`#c9a8ff`).lerp(new V(`#ffe8ff`),At.clamp(t*1.6,0,.7))));let r=new co(.44,.05,6,30);r.rotateX(Math.PI/2),t.push(G(r,()=>W.set(`#a77bff`)));for(let e=0;e<7;e++){let n=e/7*Math.PI*2,r=.28,i=new Yi([new B(Math.cos(n)*r,0,Math.sin(n)*r),new B(Math.cos(n)*r*1.1,-.3,Math.sin(n)*r*1.1+.05),new B(Math.cos(n)*r*.9,-.6,Math.sin(n)*r*.9-.05),new B(Math.cos(n)*r,-.85,Math.sin(n)*r)]);t.push(G(new lo(i,12,.03,5),()=>W.set(e%2?`#e0c8ff`:`#b58cff`)))}n(.36,.2,.15,.07)}else{let e=new ga;for(let t=0;t<10;t++){let n=t/10*Math.PI*2+Math.PI/2,r=t%2?.2:.5,i=Math.cos(n)*r,a=Math.sin(n)*r;t?e.lineTo(i,a):e.moveTo(i,a)}let r=new eo(e,{depth:.12,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:3});r.translate(0,0,-.06),r.rotateY(Math.PI/2),t.push(G(r,(e,t,n)=>W.set(`#ffb23a`).lerp(new V(`#fff0a0`),Math.hypot(t,n)<.18?.6:Math.sin(t*30)*Math.sin(n*30)>.6?.5:0))),n(.12,.08,.1,.07)}let r=md(t.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));return r.computeBoundingSphere(),r}var nf={};function rf(e){let t=nf[e]||=tf(e),n=new An,r=new So({vertexColors:!0,gradientMap:gd,transparent:e===`sua`,opacity:e===`sua`?.88:1,emissive:new V(e===`sua`?`#6a3aaa`:`#000000`),emissiveIntensity:e===`sua`?.35:0}),i=new H(t,new Kr({color:`#1d2a3a`,side:1}));return i.scale.setScalar(1.06),n.add(i,new H(t,r)),n.userData.dispose=()=>{r.dispose(),i.material.dispose()},n}function af(e){let t=`p:`+e;if(Kd.has(t))return Kd.get(t);if(!Bd)return``;Qd({c1:`#888888`,c2:`#888888`,pattern:`plain`,fin:0,fat:1},``);let n=rf(e);n.scale.setScalar(2.6),n.rotation.set(.3,-.6,0),n.position.set(-.25,e===`sua`?.9:.2,0);let r=ef(n,160,160);return n.userData.dispose(),Kd.set(t,r),r}function of(e){let t=new V(e.c1),n=new V(e.c2),r=[],i=new Yi([new B(.1,1.05,0),new B(-.15,.6,0),new B(-.2,.05,0),new B(-.05,-.45,0),new B(-.1,-.85,0),new B(-.4,-1.1,0),new B(-.62,-.92,0),new B(-.5,-.7,0),new B(-.36,-.82,0)]);for(let e=0;e<=34;e++){let a=e/34,o=i.getPointAt(a),s=a<.12?.28:a<.45?.3+Math.sin((a-.12)/.33*Math.PI)*.12:Math.max(.05,.3*(1-(a-.45)/.6)),c=Math.sin(a*60)>.6;r.push(Cd(s,o.x,o.y,o.z,(c?n.clone().lerp(t,.3):t.clone().lerp(n,a*.6)).getStyle(),1,1,.85))}r.push(Cd(.34,.2,1.2,0,t.getStyle(),1.1,1,.85));let a=new Ii(.07,.1,.62,10);a.rotateZ(-Math.PI/2+.15),a.translate(.66,1.1,0),r.push(G(a,()=>W.copy(t))),r.push(Cd(.1,.98,1.06,0,n.getStyle(),.8,1,1));for(let e=0;e<4;e++){let t=new Li(.06,.24,6);t.translate(.05+e*.09-.12,1.52+Math.sin(e*1.7)*.03,0),r.push(G(t,()=>W.copy(n)))}let o=G(Sd([[-.3,.2],[-.72,.35],[-.75,0],[-.7,-.25],[-.3,-.15],[-.25,0]],.03),()=>W.copy(n).lerp(new V(`#ffffff`),.35));r.push(o);for(let e of[1,-1])r.push(Cd(.13,.28,1.26,e*.24,`#ffffff`,1,1.05,.7),Cd(.08,.33,1.26,e*.3,`#0b0b10`,1,1.1,.6),Cd(.03,.36,1.3,e*.34,`#ffffff`),Cd(.06,.4,1.06,e*.24,`#ff8fa3`,1,.6,.4));let s=md(r.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));return s.rotateY(0),s.computeBoundingSphere(),s}var sf={x:8.2,yMin:-3,yMax:3.4,z:2.4},cf=-3.9;function lf(e){let t=new Vu({canvas:e,antialias:!0,powerPreference:`high-performance`});t.toneMapping=7,t.toneMappingExposure=1,t.outputColorSpace=ze;let n=new Bn,r=new is(42,16/9,.1,120);r.position.set(0,.6,15.5);let i={value:0};n.fog=new Rn(`#3f8cc0`,.02);let a=(e,t={})=>new So({color:e,gradientMap:gd,...t}),o=Id(null,`#1d2a3a`,.04),s=(e,t)=>{let n=new H(e.geometry,t?Id(null,`#1d2a3a`,t):o);return e.add(n),e},c=new H(new so(60,32,16),new yo({side:1,depthWrite:!1,fog:!1,uniforms:{uTime:i,uTop:{value:new V},uMid:{value:new V},uDeep:{value:new V}},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform float uTime; uniform vec3 uTop, uMid, uDeep;
      void main(){ float h = normalize(vP).y;
        vec3 top = uTop, mid = uMid, deep = uDeep;
        vec3 c = mix(mid, top, smoothstep(0.0, 0.55, h)); c = mix(deep, c, smoothstep(-0.45, 0.05, h));
        float sh = smoothstep(0.55,0.95,h) * (0.5+0.5*sin(vP.x*0.4+uTime*0.6)*sin(vP.z*0.35-uTime*0.5));
        gl_FragColor = vec4(c + sh*0.12, 1.0); }`}));n.add(c);let l=new Ko(`#ffffff`,`#5a78a8`,1.5);n.add(l);let u={value:.42},d={value:new V(`#bff2ff`)},f=new ss(`#fff6e0`,1.9);f.position.set(3,12,6),n.add(f);let p=new ao(70,34,140,68);p.rotateX(-Math.PI/2);let m=p.attributes.position;for(let e=0;e<m.count;e++){let t=m.getX(e),n=m.getZ(e);m.setY(e,Math.sin(t*.45)*.18+Math.sin(n*.6+t*.2)*.14+Math.max(0,-n-6)*.25)}p.computeVertexNormals();let h=a(`#f1d79b`);h.onBeforeCompile=e=>{e.uniforms.uTime=i,e.uniforms.uCaus=u,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vW = (modelMatrix * vec4(transformed,1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vW; uniform float uTime, uCaus;
      float caust(vec2 p, float t){ vec2 i = p; float c = 1.0; float inten = 0.005;
        for (int n = 0; n < 4; n++) { float tt = t * (1.0 - (3.5 / float(n + 1)));
          i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
          c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten))); }
        c /= 4.0; c = 1.17 - pow(c, 1.4); return pow(abs(c), 8.0); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float ca = caust(vW.xz * 0.55 + 20.0, uTime * 0.55);
        float fade = smoothstep(-14.0, 2.0, vW.z);
        totalEmissiveRadiance += vec3(0.55, 0.9, 1.0) * clamp(ca, 0.0, 1.2) * uCaus * fade;
        diffuseColor.rgb *= 0.9 + 0.1 * sin(vW.x * 3.1) * sin(vW.z * 2.7);`)};let g=new H(p,h);g.position.y=cf,n.add(g);let _=new yo({transparent:!0,depthWrite:!1,blending:2,fog:!1,side:2,uniforms:{uTime:i,uCol:d},vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec2 vU; uniform float uTime; uniform vec3 uCol;
      void main(){ float e = smoothstep(0.0,0.5,vU.x) * smoothstep(1.0,0.5,vU.x);
        float a = e * pow(vU.y, 1.6) * (0.65 + 0.35*sin(uTime*0.7 + vU.y*3.0));
        gl_FragColor = vec4(uCol, a * 0.16); }`}),v=[];[[-7,2.2,-4],[-3.5,1.4,-2],[.5,2.8,-5],[4,1.8,-3],[8,2.4,-6],[11,1.6,-4]].forEach(([e,t,r],i)=>{let a=new H(new ao(t,20),_);a.position.set(e,2,r),a.rotation.z=.32,a.userData.base=.32,a.userData.ph=i*1.7,n.add(a),v.push(a)});let y=new tn,b=new jt,x=new B,S=new An;n.add(S);let C=a(`#8d9ccc`),w=e=>{let t=new ro(1,3),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=new B().fromBufferAttribute(n,t),i=1+.18*Math.sin(r.x*3+e)*Math.sin(r.y*4+e*2)+.1*Math.sin(r.z*7+e);r.multiplyScalar(i),n.setXYZ(t,r.x,r.y,r.z)}return t.computeVertexNormals(),t},T=(e,t,n,r,i,a,o,c=C)=>{let l=s(new H(w(o),c),.035);return l.position.set(e,t,n),l.scale.set(r,i,a),S.add(l),l},E=(e,t,n,r,i=1,o=.15,c=!0)=>{let l=[],u=(e,t,n,i,a)=>{let o=e.clone().add(t.clone().multiplyScalar(n)),s=e.clone().lerp(o,.5).add(new B(Math.sin(r+a)*.12,0,Math.cos(r*2+a)*.12));l.push(new lo(new Yi([e,s,o]),8,i,8,!1));let c=new so(i*1.05,8,6);if(c.translate(o.x,o.y,o.z),l.push(c),a<3)for(let e=0;e<2;e++){let s=(e?1:-1)*(.45+.2*Math.sin(r*3+a*5))+Math.sin(r+e)*.2,c=t.clone().applyAxisAngle(new B(0,0,1),s).applyAxisAngle(new B(0,1,0),r+e*2+a).normalize();u(o,c,n*.72,i*.72,a+1)}};u(new B(0,0,0),new B(0,1,0),.9,.13,0);let d=new H(md(l.map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e))),a(n,{emissive:n,emissiveIntensity:o})),f=c?s(d,.025):d;return f.position.set(e,-4,t),f.scale.setScalar(i),S.add(f),f},D=a(`#9aa6d8`),O=a(`#7884b8`),k=(e,t,n,r)=>{let i=new An,a=s(new H(new Ii(.55,.62,n,16),D));a.position.y=n/2+.4,i.add(a);let o=s(new H(new Pi(1.6,.4,1.6),O));if(o.position.y=.2,i.add(o),r){let e=s(new H(new Ii(.55,.55,.9,16),D));e.position.set(1.2,.45,.6),e.rotation.z=Math.PI/2.2,i.add(e)}else{let e=s(new H(new Pi(1.6,.35,1.6),O));e.position.y=n+.58,i.add(e)}for(let e=1;e<4;e++){let t=new H(new co(.6,.04,6,24),O);t.rotation.x=Math.PI/2,t.position.y=.4+n*e/4,i.add(t)}return i.position.set(e,-3.9499999999999997,t),S.add(i),i},A=new ao(.32,3.2,1,16);A.translate(0,1.6,0);let ee=(e,t=`#1d6a3a`,n=.25)=>{let r=a(e,{side:2,emissive:t,emissiveIntensity:n});return r.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          float ph = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z;
        #else
          float ph = 0.0;
        #endif
        float k = position.y / 3.2;
        transformed.x += sin(uTime * 1.3 + ph + position.y * 1.2) * 0.35 * k * k;
        transformed.z += cos(uTime * 1.0 + ph + position.y) * 0.18 * k * k;
        transformed.x += sin(position.y * 4.0 + ph) * 0.06;`)},r},j=(e,t,n=1,r=1,i,a)=>{let o=new hi(A,ee(t,i,a),e.length);return e.forEach(([e,t],i)=>{b.setFromAxisAngle(new B(0,1,0),i*1.3+e),x.set(r,n*(.7+i*37%10/14),1),y.compose(new B(e,-4,t),b,x),o.setMatrixAt(i,y)}),S.add(o),o},te={tantich:{top:[.5,.9,.98],mid:[.16,.58,.83],deep:[.12,.24,.52],fog:`#3f8cc0`,floor:`#f1d79b`,ground:`#5a78a8`,hemi:1.5,sun:1.9,caus:.42,ray:`#bff2ff`},thuysinh:{top:[.7,.96,.84],mid:[.22,.64,.58],deep:[.07,.28,.3],fog:`#3c9a88`,floor:`#c2a878`,ground:`#4a7a60`,hemi:1.45,sun:1.8,caus:.36,ray:`#d8ffe8`},sanho:{top:[.56,.96,1],mid:[.08,.7,.86],deep:[.04,.3,.56],fog:`#2aa4cc`,floor:`#ffe8b8`,ground:`#4a8ab8`,hemi:1.6,sun:2,caus:.5,ray:`#c8fbff`},hosen:{top:[.92,.96,.7],mid:[.4,.68,.52],deep:[.15,.32,.28],fog:`#6c9c72`,floor:`#c4ae86`,ground:`#5a7a50`,hemi:1.45,sun:2,caus:.32,ray:`#fff0b8`},cantho:{top:[.98,.82,.54],mid:[.19,.58,.55],deep:[.07,.24,.3],fog:`#2d7b76`,floor:`#d6b27c`,ground:`#4e7366`,hemi:1.5,sun:1.95,caus:.38,ray:`#ffe29a`},zelda:{top:[.2,.2,.24],mid:[.08,.085,.1],deep:[.02,.02,.03],fog:`#15161b`,floor:`#1c1a17`,ground:`#1e1c18`,hemi:1,sun:1.05,caus:.12,ray:`#ffe0a0`},demsau:{top:[.2,.3,.6],mid:[.06,.12,.34],deep:[.02,.03,.12],fog:`#0e1c40`,floor:`#5a6888`,ground:`#1a2448`,hemi:.75,sun:.7,caus:.18,ray:`#9ab8ff`}},M=[],ne=[],N=e=>e.traverse(e=>{e.geometry?.dispose?.(),e.material&&e.material!==C&&e.material!==o&&(e.material.map?.dispose?.(),e.material.dispose?.())}),re=(e,t,n,r,i,o,c,l=1)=>{let u=new so(1,18,12),d=u.attributes.position;for(let e=0;e<d.count;e++){let t=new B().fromBufferAttribute(d,e);t.multiplyScalar(1+.06*Math.sin(t.x*3+l)*Math.sin(t.z*2+l)),d.setXYZ(e,t.x,t.y,t.z)}u.computeVertexNormals();let f=s(new H(u,a(c)),.03);return f.position.set(e,t,n),f.scale.set(r,i,o),S.add(f),f},ie=(e,t,n,r,i,o,s=1)=>{let c=new ro(1,1);t.forEach((t,l)=>{let u=new hi(c,a(t),e);for(let t=0;t<e;t++){let e=e=>{let n=Math.sin((t+1)*12.9898*(e+1)+s*78.233+l*3.1)*43758.5453;return n-Math.floor(n)};b.setFromEuler(new fn(e(1)*3,e(2)*3,0)),x.set(.12+e(3)*.16,.08+e(4)*.08,.12+e(5)*.14),y.compose(new B(n+e(6)*(r-n),-3.78,i+e(7)*(o-i)),b,x),u.setMatrixAt(t,y)}S.add(u)})},ae=(e,t,n,r,i)=>{let o=[],c=(e,t,n,r,a)=>{let s=e.clone().add(t.clone().multiplyScalar(n)),l=e.clone().lerp(s,.5).add(new B(Math.sin(i+a*2)*.3,Math.cos(i+a)*.2,0));o.push(new lo(new Yi([e,l,s]),10,r,7,!1));let u=new so(r,7,5);if(u.translate(s.x,s.y,s.z),o.push(u),a<2)for(let e=0;e<2;e++)c(s,t.clone().applyAxisAngle(new B(0,0,1),(e?.7:-.5)+Math.sin(i+e)*.2).normalize(),n*.65,r*.6,a+1)};c(new B(0,0,0),new B(1,.6,0).normalize(),2.6,.24,0);let l=md(o.map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e))),u=s(new H(l,a(`#7a5236`)),.03);u.position.set(e,-3.85,t),u.rotation.y=n,u.scale.setScalar(r),S.add(u)},oe=(e,t,n,r)=>{let i=s(new H(new ro(n,2),a(r,{flatShading:!0})),.025);i.position.set(e,cf+n*.7,t),S.add(i)},se=(e,t,n,r)=>{let i=new so(.45,20,8,0,Math.PI,0,Math.PI/2),o=i.attributes.position;for(let e=0;e<o.count;e++){let t=Math.atan2(o.getZ(e),o.getX(e));o.setY(e,o.getY(e)*.45+Math.abs(Math.sin(t*7))*.04)}i.computeVertexNormals();let c=s(new H(i,a(r,{side:2})),.02);c.position.set(e,-3.75,t),c.rotation.set(-.5,n,0),S.add(c)},ce=(e,t,n,r)=>{let i=new ga;for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=e%2?.16:.42;e?i.lineTo(Math.cos(t)*n,Math.sin(t)*n):i.moveTo(Math.cos(t)*n,Math.sin(t)*n)}let o=new eo(i,{depth:.06,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});o.rotateX(-Math.PI/2);let c=s(new H(o,a(r)),.02);c.position.set(e,-3.78,t),c.rotation.y=n,S.add(c)},le=(e,t,n,r,i=18,o=.9)=>{let s=[];for(let e=0;e<i;e++){let t=e*2.399,n=.12+e%5*.06,r=new lo(new Yi([new B(Math.cos(t)*n*.5,0,Math.sin(t)*n*.5),new B(Math.cos(t)*n,o*.5,Math.sin(t)*n),new B(Math.cos(t)*n*1.4,o*(.8+e%3*.12),Math.sin(t)*n*1.4)]),6,.05,5);r.deleteAttribute(`uv`),s.push(r.toNonIndexed())}let c=md(s),l=c.attributes.position,u=new Float32Array(l.count*3),d=new V(n),f=new V(r),p=new V;for(let e=0;e<l.count;e++)p.copy(d).lerp(f,At.clamp(l.getY(e)/o,0,1)),u.set([p.r,p.g,p.b],e*3);c.setAttribute(`color`,new yr(u,3));let m=a(`#ffffff`,{vertexColors:!0,emissive:n,emissiveIntensity:.2}),h=new H(new Ii(.3,.38,.3,14),a(n)),g=new H(c,m);g.add(h),h.position.y=.05,g.position.set(e,cf,t),S.add(g),ne.push({m:g,ph:e+t})},P=(e,t,n,r)=>{let i=new so(n,28,16,0,Math.PI*2,0,Math.PI/2),o=i.attributes.position;for(let e=0;e<o.count;e++){let t=new B().fromBufferAttribute(o,e);t.multiplyScalar(1+.05*Math.sin(t.x*18/n+Math.sin(t.z*9/n)*2)),o.setXYZ(e,t.x,t.y,t.z)}i.computeVertexNormals();let c=s(new H(i,a(r)),.025);c.position.set(e,-3.9499999999999997,t),c.scale.y=.8,S.add(c)},ue=(e,t,n,r,i=.16)=>{let a=new H(new so(i,12,8),new Kr({color:r,fog:!1})),o=new H(new so(i*2.6,12,8),new Kr({color:r,transparent:!0,opacity:.22,blending:2,depthWrite:!1,fog:!1}));a.add(o),a.position.set(e,t,n),S.add(a),M.push({m:a,h:o,y:t,ph:e*1.7+n})},de={tantich(){[[-1.2,-4,-2.6,2.4,1.6,1.6,1],[.9,-4.2,-2.2,1.5,1.1,1.2,2],[6.3,-4.1,-1.6,1.3,.9,1.1,3],[-9.5,-3.8,-3.5,2.8,2.2,2,4],[10.5,-3.9,-4.5,3,2.6,2,5]].forEach(e=>T(...e)),E(-6.8,-1.2,`#ff6f7d`,1.3,1.25),E(-5.6,-2.4,`#ff9a4c`,2.1,1),E(7.6,-1.4,`#ff8a5c`,3.7,1.3),E(3.2,-3.2,`#c78bff`,4.4,1.1),E(-3.1,-3.5,`#ffb04c`,5.2,.9),k(-4.6,-6.5,6.5),k(.8,-6.5,6.5);let e=s(new H(new co(2.7,.45,12,32,Math.PI),D));e.position.set(-1.9,3.3000000000000003,-6.5),S.add(e);let t=s(new H(new Pi(.8,1,1),O));t.position.set(-1.9,6,-6.5),S.add(t),k(-12,-8,4,!0),k(7.5,-7.5,3.2,!0);for(let e=0;e<5;e++){let t=s(new H(new Pi(5-e*.7,.55,1.4),e%2?D:O));t.position.set(12.5+e*.35,-3.62+e*.55,-6-e*1.1),S.add(t)}let n=s(new H(new Ii(1.6,1.8,.5,24),O));n.position.set(-1.9,-3.6999999999999997,-6.5),S.add(n),j([[-8.4,-1],[-8,-.6],[-7.7,-1.3],[-2.2,-1.8],[-1.9,-2],[4.6,-.8],[4.9,-1.1],[5.2,-.7],[9.2,-2],[9.5,-1.6],[1.8,-3.4],[-4.4,-.6],[-4.1,-.9]],`#4fcf78`)},thuysinh(){let e=[],t=[],n=[],r=[];for(let t=0;t<46;t++)e.push([-13+t*.58+Math.sin(t*3.1)*.25,-6.5-Math.abs(Math.sin(t*1.7))*2]);for(let e=0;e<18;e++)t.push([-11+e*1.3+Math.sin(e)*.4,-3.6-Math.abs(Math.sin(e*2.3))]);for(let e=0;e<9;e++)n.push([-9+Math.sin(e*7.3)*1.2+(e<5?0:15),-4.2+Math.cos(e*3)*.6]);for(let e=0;e<12;e++)r.push([-2.5+e*.4,-5.2+Math.sin(e*2)*.4]);j(e,`#2f9a50`,2.6,1.2,`#0f4a2a`,.3),j(t,`#5fd36a`,1.5,1.1),j(n,`#e8603a`,1.4,1,`#7a2010`,.3),j(r,`#a8e85a`,1.1,1,`#3a7a10`,.3),ae(-6.5,-2.6,.3,1.1,2),ae(4.5,-3.2,Math.PI-.4,1.25,5),re(-1.5,-3.65,-2.4,1.6,.7,1.1,`#9a9488`,1),re(.6,-3.6999999999999997,-2,.9,.5,.8,`#b0a898`,2),re(7.8,-3.6,-1.6,1.3,.8,1,`#8c8a80`,3),re(-9.6,-3.55,-2.2,1.5,.9,1.2,`#a49c8c`,4),oe(-3.6,-1.4,.45,`#3f9a4a`),oe(-2.9,-1.9,.32,`#4fae5a`),oe(6,-.9,.4,`#3f9a4a`),oe(2.6,-2.6,.3,`#5abf5a`),ie(70,[`#d8c8a8`,`#8c7a60`,`#efe4cc`],-12,12,-4,1.5,3)},sanho(){let e=[`#ff5f7d`,`#ff9a3c`,`#c78bff`,`#ffd24c`,`#ff6fd0`,`#4fd8c8`,`#ff8a5c`];for(let t=0;t<14;t++)E(-11+t*1.7+Math.sin(t*3)*.5,-2.2-Math.abs(Math.sin(t*1.9))*3,e[t%e.length],t*1.37+.5,.9+t%3*.25);P(-3.2,-2.2,1,`#ffb0c4`),P(5.4,-3.4,1.3,`#ffcf7a`),P(9.6,-1.8,.8,`#b8f0a0`),le(-7.8,-1.1,`#ff5fa0`,`#ffd0f0`,20,1),le(1.4,-1.6,`#8a5cff`,`#e0c8ff`,18,.9),le(7.6,-.8,`#ff7a3a`,`#fff0a0`,16,.8),T(-10,-3.9,-4.2,2.6,2.2,2,4),T(11,-3.9,-4.8,3,2.4,2,5),T(0,-4.2,-5.2,2.2,1.4,1.4,1),se(-5,-.4,.4,`#ffd8c0`),se(3.6,-.3,-.6,`#ffe8f0`),ce(-1.2,-.2,.3,`#ff7a3a`),ce(9.8,-.4,1.2,`#ffb23a`),j([[-9,-1.6],[-8.6,-2],[4,-2.6],[4.3,-2.2],[10.5,-2.6]],`#4fcf78`,.8),ie(40,[`#fff2d8`,`#ffd8b8`],-12,12,-3,1.5,7)},hosen(){let e=a(`#4f9a3a`,{side:2,emissive:`#1f4a10`,emissiveIntensity:.25}),t=a(`#6aa848`);[[-9.5,.5,2.2],[-6,-2,1.7],[-2.4,.8,2.4],[1.5,-1.6,1.6],[4.8,.4,2.1],[8.6,-1.2,2.5],[11,1,1.5],[-12,-1,1.8]].forEach(([n,r,i],a)=>{let o=new Fi(i,28,.25,Math.PI*2-.5);o.rotateX(Math.PI/2);let c=s(new H(o,e),.03);c.position.set(n,sf.yMax+1.1+a%3*.2,r-2),c.rotation.set(.45,a*1.3,0,`YXZ`),S.add(c);let l=new H(new lo(new Yi([new B(n+.3,cf,r-2.6),new B(n-.2,0,r-2.3),new B(n,sf.yMax+1.1,r-2)]),16,.07,6),t);S.add(l)});for(let[e,n]of[[-6,-4.5],[6.5,-5]]){let r=new H(new Ii(.06,.08,6.5,6),t);r.position.set(e,-.6499999999999999,n),S.add(r);let i=new An;for(let e=0;e<6;e++){let t=new so(.42,10,8);t.scale(.55,1.2,.35),t.translate(0,.45,.12);let n=s(new H(t,a(e%2?`#ff8fb8`:`#ffb8d0`)),.02);n.rotation.set(.35,e*Math.PI/3,0),i.add(n)}i.position.set(e,2.6999999999999997,n),S.add(i)}let n=[];for(let e=0;e<26;e++)n.push([-13+e*1.05,-7+Math.sin(e*2.7)*.8]);j(n,`#7a9a3a`,2.4,.45,`#2a3a10`,.25),j([[-4,-1.5],[-3.7,-1.8],[3,-1.2],[3.3,-1.5],[9.5,-1.8]],`#5aa848`,1.1),re(-8,-3.6,-2.2,1.4,.7,1.1,`#a89c86`,1),re(-.5,-3.65,-3.4,2,.8,1.3,`#8c8474`,2),re(6.2,-3.65,-2,1.2,.6,.9,`#b4aa94`,3),re(10.8,-3.5,-3.6,1.8,1,1.4,`#988e7a`,4),ie(60,[`#d0c4a8`,`#9a8c70`,`#e8dcc0`],-12,12,-4,1.5,5)},demsau(){[[-1.2,-4,-2.6,2.4,1.6,1.6,1],[6.3,-4.1,-1.6,1.3,.9,1.1,3],[-9.5,-3.8,-3.5,2.8,2.2,2,4],[10.5,-3.9,-4.5,3,2.6,2,5],[3,-4.2,-6,2.6,2,1.6,6]].forEach(e=>T(...e,a(`#3a4468`)));let e=[`#3ff0ff`,`#b06bff`,`#4fffa0`,`#ff6fd0`];for(let t=0;t<8;t++)E(-10+t*2.8+Math.sin(t)*.6,-2.4-Math.abs(Math.sin(t*2.1))*2.4,e[t%4],t*2.1+1,.9+t%2*.3,.9,!1);let t=[];for(let e=0;e<16;e++)t.push([-11+e*1.45,-4.8+Math.sin(e*3.3)*1.2]);j(t,`#1f8a8a`,1.8,1,`#2affd8`,.7);for(let t=0;t<22;t++)ue(-12+t*1.15+Math.sin(t*5)*.5,-3.3+Math.abs(Math.sin(t*2.3))*6,-1.5-Math.abs(Math.cos(t*1.7))*5,e[t%4],.07+t%3*.04);ie(40,[`#6a78a0`,`#4a5478`],-12,12,-3,1.5,9)},cantho(){let e=a(`#e6ebf2`),t=a(`#9aa8bc`),n=a(`#e0563c`),r=a(`#8a5229`),i=a(`#4f2c14`),o=a(`#cfa15a`),c=a(`#f4c44e`,{emissive:`#e09a1e`,emissiveIntensity:.38}),l=new Kr({color:`#fff5dc`}),u=new Kr({color:`#ffe08a`,fog:!1}),d=new Kr({color:`#ff4d3a`,fog:!1}),f=(e,t,n,r,i=!1)=>{let a=new B().subVectors(t,e),o=new H(new Ii(n,n,a.length(),8),r);return o.position.copy(e).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new B(0,1,0),a.normalize()),i?s(o,.022):o},p=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=new Ai(r);i.colorSpace=ze;let a=()=>{let a=r.getContext(`2d`);a.clearRect(0,0,e,t),n(a,e,t),i.needsUpdate=!0};return a(),document.fonts?.ready.then(a),i},m=-10.2,h=.65,g=new An,_=s(new H(new Pi(38,.34,1.15),e),.025);_.position.set(0,h,m),g.add(_);let v=new H(new Pi(38,.1,1.22),n);v.position.set(0,.8500000000000001,m),g.add(v);let b=new H(new Pi(38,.14,.96),t);b.position.set(0,.43000000000000005,m),g.add(b);let x=new hi(new so(.085,8,6),u,29);for(let e=0;e<29;e++)y.makeTranslation(-15.4+e*1.1,.97,-9.58),x.setMatrixAt(e,y);g.add(x);for(let e of[-13.6,13.6]){let n=s(new H(new Pi(.75,4.55,.9),t),.02);n.position.set(e,-1.625,m),g.add(n)}for(let r of[-5.5,5.5]){let i=new An,a=s(new H(new Pi(2.3,.75,1.65),t),.025);a.position.y=-3.55,i.add(a);let o=s(new H(new Pi(1.9,.35,1.35),e),.02);o.position.y=-3.05,i.add(o);for(let t of[-1,1])i.add(f(new B(t*.58,-2.95,0),new B(t*.98,h,0),.22,e,!0)),i.add(f(new B(t*.98,h,0),new B(t*.16,3.65,0),.2,e,!0));let c=s(new H(new Pi(2.15,.26,.7),t),.02);c.position.y=.47000000000000003,i.add(c);let u=s(new H(new Pi(1.18,.22,.55),t),.018);u.position.y=2.25,i.add(u);let p=s(new H(new Pi(.54,1.85,.58),e),.022);p.position.y=4.45,i.add(p);let _=new H(new Li(.32,.5,4),n);_.rotation.y=Math.PI/4,_.position.y=5.58,i.add(_);let v=new H(new so(.12,10,8),d);v.position.y=5.88,i.add(v);let y=new H(new so(.42,10,8),new Kr({color:`#ff5a3a`,transparent:!0,opacity:.28,blending:2,depthWrite:!1,fog:!1}));v.add(y),M.push({m:new kn,h:y,y:0,ph:r});for(let e=1;e<=8;e++){let t=3.55+e*.21,n=.85+e*.56;i.add(f(new B(-.14,t,0),new B(-n,.81,0),.026,l)),i.add(f(new B(.14,t,0),new B(n,.81,0),.026,l))}i.position.set(r,0,m),g.add(i)}S.add(g);let C=new An,w=s(new H(new Pi(5.6,.95,1.8),a(`#7b8798`)),.025);w.position.set(0,.45,0),C.add(w);let T=s(new H(new Pi(5.8,.18,1.95),e),.02);T.position.set(0,.98,0),C.add(T);let E=new Yi([new B(-2.7,1.05,.1),new B(0,1.65,.35),new B(2.7,1.05,.1)]),D=s(new H(new lo(E,20,.18,8,!1),e),.02);C.add(D);let O=new H(new lo(E,20,.06,6,!1),new Kr({color:`#ffcf6a`,fog:!1}));O.position.set(0,-.14,.15),C.add(O);let k=(e,t,n,r)=>{let i=new An,o=new H(new Ii(.06,.08,1,8),a(`#3f8f54`));o.position.y=-.45,i.add(o);for(let e=0;e<2;e++){let t=e?6:8;for(let n=0;n<t;n++){let r=new so(.36,10,8);r.scale(.52,1.25,.26),r.translate(0,.36,.12);let o=s(new H(r,a(e?`#ffb5da`:`#ff5ea3`,{emissive:`#ff3d8a`,emissiveIntensity:.32})),.018);o.rotation.set(e?.38:.72,n/t*Math.PI*2+e*.4,0,`YXZ`),i.add(o)}}let c=new H(new so(.22,10,8),u);c.position.y=.26,i.add(c);let l=new H(new so(.85,12,8),new Kr({color:`#ff7ac6`,transparent:!0,opacity:.22,blending:2,depthWrite:!1,fog:!1}));return l.position.y=.35,i.add(l),M.push({m:new kn,h:l,y:0,ph:e*1.3}),i.position.set(e,t,n),i.scale.setScalar(r),i};C.add(k(-.95,2.35,.25,1.05)),C.add(k(.95,2.55,.2,1.2));for(let e of[-2.2,2.2]){let t=new H(new Ii(.045,.06,1.35,8),a(`#2c3a44`));t.position.set(e,1.68,.55),C.add(t);let n=new H(new so(.14,10,8),u);n.position.set(e,2.4,.55),C.add(n)}let A=s(new H(new Pi(2.7,.72,.14),i),.02);A.position.set(0,.55,.96),C.add(A);let ee=new H(new ao(2.54,.58),new Kr({transparent:!0,fog:!1,map:p(512,128,(e,t,n)=>{e.fillStyle=`#24150c`,e.fillRect(0,0,t,n),e.strokeStyle=`#f4c44e`,e.lineWidth=6,e.strokeRect(6,6,t-12,n-12),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 44px Nunito, sans-serif`,e.fillStyle=`#ffe58f`,e.fillText(`CẦN THƠ`,t/2,n*.4),e.font=`800 24px Nunito, sans-serif`,e.fillStyle=`#9ef0e0`,e.fillText(`BẾN NINH KIỀU`,t/2,n*.76)})}));ee.position.set(0,.55,1.05),C.add(ee),C.position.set(7.6,-3.9499999999999997,-5.6),C.rotation.y=-.24,S.add(C);let te=(e,t,c,l,d,p)=>{let m=new An,h=new An,g=new ga;g.moveTo(-2.1,.42),g.quadraticCurveTo(-1.8,-.18,-1.1,-.22),g.lineTo(1.1,-.22),g.quadraticCurveTo(1.85,-.16,2.25,.52),g.lineTo(1.75,.48),g.lineTo(-1.75,.42);let _=new eo(g,{depth:.92,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});_.translate(0,0,-.46),h.add(s(new H(_,r),.025));let v=new H(new Pi(3.5,.08,1.02),n);v.position.set(0,.43,0),h.add(v);for(let e of[-.51,.51]){let t=new H(new so(.11,10,8),new Kr({color:`#fff8ee`}));t.scale.set(1.5,.75,.3),t.position.set(1.62,.25,e),h.add(t);let n=new H(new so(.055,8,6),new Kr({color:`#141414`}));n.position.set(1.66,.25,e+Math.sign(e)*.03),h.add(n)}let y=s(new H(new Ii(.56,.56,1.55,14,1,!1,0,Math.PI),o),.022);y.rotation.set(0,0,Math.PI/2),y.scale.set(.82,1,.95),y.position.set(-.25,.44,0),h.add(y);let b=[`#2f8f46`,`#ff9a24`,`#f2c938`,`#e84855`];for(let e=0;e<6;e++){let t=s(new H(new so(.16+e%2*.04,10,8),a(b[e%b.length])),.015);t.position.set(.75+e%3*.26,.5+Math.floor(e/3)*.16,(e%2-.5)*.34),h.add(t)}let x=new B(2.55,2.35,0);h.add(f(new B(1.35,.35,0),x,.04,o,!0));let C=f(new B(2.15,2.05,-.45),new B(2.65,2.25,.45),.028,o);h.add(C),p.forEach(([e,t,n],r)=>{let o=new B(1.35,.35,0).lerp(x,e);o.z+=(r-1)*.26,h.add(f(o,new B(o.x,o.y-.34,o.z),.012,i));let c=s(new H(new so(.17,10,8),a(t)),.015);if(c.scale.y=n?1.3:1.05,c.position.set(o.x,o.y-.46,o.z),h.add(c),n){let e=new H(new Li(.11,.2,6),a(`#3ca84a`));e.position.set(o.x,o.y-.26,o.z),h.add(e)}});let w=new H(new so(.1,8,6),u);w.position.set(1.95,.72,0),h.add(w),h.rotation.y=l,h.scale.setScalar(d),m.add(h),m.position.set(e,t,c),S.add(m),ne.push({m,ph:e}),M.push({m,h:new kn,y:t,ph:e*.7})};te(-7.2,1.95,-5.4,.18,.95,[[.65,`#2b8a3e`,!1],[.82,`#f4b428`,!0],[.95,`#ff7a2a`,!1]]),te(-2.3,2.35,-6.4,-.14,.78,[[.7,`#f4b428`,!0],[.9,`#2b8a3e`,!1]]);let N=new An,oe=s(new H(new Pi(3.4,1.35,1.6),a(`#f2d59b`)),.022);oe.position.y=.68,N.add(oe);for(let e of[-1.35,-.45,.45,1.35]){let t=new H(new Ii(.08,.09,1.35,8),i);t.position.set(e,.68,.84),N.add(t)}let se=s(new H(new Li(2.55,1.05,4),a(`#c84628`)),.025);se.rotation.y=Math.PI/4,se.scale.set(1.08,1,.68),se.position.y=1.82,N.add(se);let ce=new H(new Pi(2.2,.14,.16),c);ce.position.y=2.28,N.add(ce);for(let e of[-.9,.9]){let t=new H(new so(.15,10,8),new Kr({color:`#ff4838`,fog:!1}));t.scale.y=1.25,t.position.set(e,1.2,.96),N.add(t)}N.position.set(-11.4,-3.9499999999999997,-7.8),N.rotation.y=.28,S.add(N),[[-9.4,-1.2],[-3.8,-1.8],[2.2,-1.6],[8.8,-1.4]].forEach(([e,t],n)=>{let r=new An;for(let e=0;e<6;e++){let t=e/6*Math.PI*2+n*.7,i=s(new H(new so(.3,10,8),a(e%2?`#58b84c`:`#3f993c`)),.016);i.scale.set(1.1,.55,.85),i.position.set(Math.cos(t)*.3,e%2*.06,Math.sin(t)*.24),i.rotation.set(Math.sin(t)*.35,t,Math.cos(t)*.35),r.add(i)}for(let e=0;e<5;e++){let t=s(new H(new so(.13,8,6),a(e%2?`#d296ff`:`#a85ef4`,{emissive:`#8f44d8`,emissiveIntensity:.28})),.013);t.position.set(Math.sin(e*1.9)*.1,.2+e*.11,Math.cos(e*1.9)*.08),r.add(t)}r.position.set(e,sf.yMax+1.32+n%2*.15,t-1.5),S.add(r),ne.push({m:r,ph:e*1.1})});let le=new An,P=s(new H(new Ii(.36,.52,1.45,12,1,!0),a(`#c6934b`,{side:2})),.02);P.rotation.z=Math.PI/2,le.add(P);for(let e of[-.55,0,.55]){let t=new H(new co(.45-e*.08,.035,6,16),i);t.rotation.y=Math.PI/2,t.position.x=e,le.add(t)}le.position.set(-4.3,-3.52,-2),le.rotation.set(.08,.42,-.12),S.add(le);let de=new An,fe=s(new H(new so(.56,14,10),a(`#a65233`)),.022);fe.scale.set(.95,1.15,.95),de.add(fe);let pe=s(new H(new co(.34,.07,8,16),a(`#7d3820`)),.018);pe.rotation.x=Math.PI/2,pe.position.y=.54,de.add(pe),de.position.set(2.2,-3.54,-2.5),de.rotation.set(.35,-.3,.48),S.add(de),j([[-12.8,-6.5],[-12.1,-7],[-11.4,-6.2],[-10.5,-6.8],[-9.6,-6.4],[11,-6.4],[11.8,-6.9],[12.5,-6.3]],`#5d9e44`,1.9,.55,`#224a18`,.25),j([[-8.9,-1.5],[-8.5,-1.9],[-2.8,-2.6],[.6,-2.8],[11.2,-2.2]],`#4ebd68`,.95),ae(-8.2,-2.8,.35,.95,3),re(-9.6,-3.6,-2.2,1.4,.7,1.1,`#a89274`,1),re(-1.5,-3.66,-3.1,1.7,.7,1.2,`#968166`,2),re(3.7,-3.66,-2.6,1.05,.55,.85,`#b59e7e`,3);for(let e=0;e<16;e++)ue(-11+e*1.45,-3.2+Math.abs(Math.sin(e*2.1))*4.8,-1.8-Math.abs(Math.cos(e*1.6))*4.5,e%3?`#ffd97a`:`#ff9ad0`,.055+e%3*.025);ie(55,[`#d8be94`,`#9e8462`,`#ecd7b4`],-12,12,-4,1.5,13)},zelda(){let e=a(`#262a33`),t=a(`#a8a292`),n=a(`#b08a4a`),r=a(`#121316`),i=a(`#5a3a20`),o=a(`#d4b06a`,{emissive:`#d4b06a`,emissiveIntensity:.45}),c=new Kr({color:`#ffd98a`,fog:!1}),l=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=new Ai(r);i.colorSpace=ze;let a=()=>{let a=r.getContext(`2d`);a.clearRect(0,0,e,t),n(a,e,t),i.needsUpdate=!0};return a(),document.fonts?.ready.then(a),i},u=(e,t,n,r,i)=>{e.font=`900 ${i}px Nunito, Montserrat, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.shadowColor=`#ffcf6a`,e.shadowBlur=i*.35;let a=e.createLinearGradient(0,r*.2,0,r*.8);a.addColorStop(0,`#fff1c4`),a.addColorStop(.5,`#d4b06a`),a.addColorStop(1,`#9a7a3a`),e.fillStyle=a,e.fillText(t,n/2,r/2)},d=(a,l,u,d,f)=>{let p=new An,m=new ga;m.moveTo(0,l*.25),m.lineTo(0,l),m.lineTo(a*.9,l),m.lineTo(a,l*1.12),m.quadraticCurveTo(a*.96,l*.25,a*.78,0),m.lineTo(a*.12,0),m.quadraticCurveTo(a*.02,l*.04,0,l*.25);let h=new eo(m,{depth:u,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2,steps:1});h.translate(0,0,-u/2),p.add(s(new H(h,e),.03));for(let e of[u/2+.09,-u/2-.09]){let t=new H(new Pi(a*.86,.08,.04),o);t.position.set(a*.47,l*.9,e),p.add(t);let n=new hi(new Fi(.07,10),c,18);for(let t=0;t<18;t++)f&&t<3?(y.makeScale(0,0,0),n.setMatrixAt(t,y)):(y.makeTranslation(a*(.1+t*.042),l*(t%2?.72:.58),e+Math.sign(e)*.01),e<0&&y.multiply(new tn().makeRotationY(Math.PI)),n.setMatrixAt(t,y));p.add(n)}let g=s(new H(new Pi(a*.5,l*.38,u*.8),t),.025);g.position.set(a*(f?.32:.45),l+l*.19,0),p.add(g);let _=s(new H(new Pi(a*.36,l*.22,u*.6),t),.02);_.position.set(a*(f?.3:.47),l*1.48,0),p.add(_),d.forEach((e,t)=>{let i=new An,o=s(new H(new Ii(.32,.36,1.5,16),n),.025);o.position.y=.75,i.add(o);let c=new H(new Ii(.335,.33,.35,16),r);c.position.y=1.4,i.add(c),i.position.set(a*e,l*1.58,0),i.rotation.z=.16+(t===d.length-1&&f?.7:0),i.scale.y=t===0&&f?.55:1,p.add(i)});let v=s(new H(new Ii(.05,.07,3.2,6),i),.015);return v.position.set(a*.88,l+1.4,0),v.rotation.z=-.35,p.add(v),p},f=d(10,2.3,2.2,[.36,.52,.68],!1);f.rotation.set(.05,Math.PI+.25,.09),f.position.set(-.6,-4.6,-7.8),f.scale.setScalar(1.3),S.add(f);let p=new H(new ao(3.4,.6),new Kr({map:l(512,96,(e,t,n)=>u(e,`ZELDA PHONE`,t,n,62)),transparent:!0,depthWrite:!1,fog:!1}));p.position.set(7.7,1.55,-1.22),p.rotation.y=Math.PI,f.add(p);let m=d(6.5,2.1,2,[.4,.75],!0);m.rotation.set(-.08,-.35,-.2),m.position.set(7.4,-4.5,-9.2),m.scale.setScalar(1.3),S.add(m);for(let n=0;n<7;n++){let r=s(new H(new Pi(.5+n%3*.3,.12,.4+n%2*.3),n%3?e:t),.015);r.position.set(3.2+n*.7,-3.82,-6.5+Math.sin(n*2.3)*.9),r.rotation.set(Math.sin(n)*.3,n*1.1,Math.cos(n*1.7)*.25),S.add(r)}let h=new An,g=s(new H(new Pi(1.3,.75,.85),i),.025);g.position.y=.37,h.add(g);for(let e of[-.45,.45]){let t=new H(new Pi(.1,.78,.88),o);t.position.set(e,.37,0),h.add(t)}let _=s(new H(new Ii(.43,.43,1.3,16,1,!1,0,Math.PI),i),.025);_.rotation.set(-1.15,0,Math.PI/2),_.position.set(0,.78,-.42),h.add(_);let v=new H(new so(.55,16,8,0,Math.PI*2,0,Math.PI/2),o);v.scale.set(1.05,.45,.7),v.position.y=.72,h.add(v);let C=new H(new so(1.1,16,10),new Kr({color:`#ffcf6a`,transparent:!0,opacity:.18,blending:2,depthWrite:!1,fog:!1}));C.position.y=.9,h.add(C),h.position.set(3.4,-3.88,-2.6),h.rotation.y=-.35,S.add(h),M.push({m:new kn,h:C,y:0,ph:1});let w=new hi(new Ii(.13,.13,.04,14),o,26);for(let e=0;e<26;e++){let t=e*2.4,n=.7+e%5*.28;b.setFromEuler(new fn(Math.sin(e)*.6,e,Math.cos(e*3)*.6)),x.set(1,1,1),y.compose(new B(3.4+Math.cos(t)*n,-3.84+e%4*.03,-2.4+Math.sin(t)*n*.5),b,x),w.setMatrixAt(e,y)}S.add(w);let D=new An,O=new ga,k=1.7,A=3.4,ee=.28;O.moveTo(-.57,-1.7),O.lineTo(k/2-ee,-1.7),O.quadraticCurveTo(k/2,-1.7,k/2,-1.42),O.lineTo(k/2,A/2-ee),O.quadraticCurveTo(k/2,A/2,k/2-ee,A/2),O.lineTo(-.57,A/2),O.quadraticCurveTo(-.85,A/2,-.85,A/2-ee),O.lineTo(-.85,-1.42),O.quadraticCurveTo(-.85,-1.7,-.57,-1.7);let te=new eo(O,{depth:.22,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:3});te.translate(0,0,-.11);let ne=new H(te,r);ne.add(new H(te,Id(null,`#d4b06a`,.04))),D.add(ne);let N=new H(new ao(1.48,3.1),new Kr({fog:!1,map:l(256,512,(e,t,n)=>{let r=e.createRadialGradient(t/2,n*.42,10,t/2,n/2,n*.6);r.addColorStop(0,`#3a3428`),r.addColorStop(1,`#0b0b0d`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(212,176,106,.18)`,e.lineWidth=1;for(let r=0;r<t;r+=24)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=0;r<n;r+=24)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();u(e,`Z`,t,n*.8,190),u(e,`ZELDA`,t,n*1.3,44),u(e,`PHONE`,t,n*1.5,34)})}));N.position.z=.17,D.add(N);let re=new H(new ao(k*2.2,A*1.6),new Kr({color:`#d4b06a`,transparent:!0,opacity:.12,blending:2,depthWrite:!1,fog:!1}));re.position.z=-.2,D.add(re),D.position.set(10.2,-2.55,-4.2),D.rotation.set(-.05,-.45,-.12),S.add(D),M.push({m:new kn,h:re,y:0,ph:2});let ae=a(`#2c2f38`);[[-9.8,-3.9,-3.2,2.4,1.6,1.6,4],[-4.6,-4.1,-2.4,1.4,.9,1.1,2],[6.2,-4.1,-2,1.2,.8,1,3],[12,-3.8,-5,2.4,2.2,1.8,5]].forEach(e=>T(...e,ae)),E(-8.6,-1.2,`#d4b06a`,1.3,1.15,.6,!1),E(-10.6,-1.8,`#f2efe6`,2.2,.85,.35,!1),E(7.6,-1.6,`#d4b06a`,3.1,1.1,.6,!1),E(-1.6,-3.4,`#c9a25a`,4.4,.8,.5,!1),le(1.2,-2.2,`#3a3428`,`#ffd98a`,18,.8),le(-3.2,-1.6,`#2a2c34`,`#f2efe6`,16,.7);let oe=[];for(let e=0;e<14;e++)oe.push([-11+e*1.7,-5+Math.sin(e*3.3)*1.1]);j(oe,`#2f4a44`,1.7,1,`#d4b06a`,.18);for(let e=0;e<18;e++)ue(-12+e*1.4+Math.sin(e*5)*.5,-3.0999999999999996+Math.abs(Math.sin(e*2.3))*6,-2-Math.abs(Math.cos(e*1.7))*5,e%3?`#ffd98a`:`#f2efe6`,.06+e%3*.035);ie(55,[`#3a3a42`,`#56524a`,`#8a7448`],-12,12,-4,1.5,11)}},fe=null;function pe(e){if(de[e]||(e=`tantich`),e===fe)return;fe=e,n.remove(S),N(S),S=new An,n.add(S),M=[],ne=[];let t=te[e];c.material.uniforms.uTop.value.setRGB(...t.top),c.material.uniforms.uMid.value.setRGB(...t.mid),c.material.uniforms.uDeep.value.setRGB(...t.deep),n.fog.color.set(t.fog),h.color.set(t.floor),l.groundColor.set(t.ground),l.intensity=t.hemi,f.intensity=t.sun,u.value=t.caus,d.value.set(t.ray),de[e]()}function me(e){for(let t of M){let n=1+Math.sin(e*2+t.ph)*.25;t.h.scale.setScalar(n),t.m.position.y=t.y+Math.sin(e*.6+t.ph)*.25}for(let t of ne)t.m.rotation.z=Math.sin(e*1.2+t.ph)*.08,t.m.rotation.x=Math.cos(e*.9+t.ph)*.05}let he=new hi(new so(1,12,8),new xo({color:`#dff8ff`,transparent:!0,opacity:.42,roughness:.05,metalness:.2,emissive:`#9fe8ff`,emissiveIntensity:.25,depthWrite:!1}),70),ge=Array.from({length:70},(e,t)=>{let n=[[-1,-2.4],[6.3,-1.4],[-6.8,-1.2]][t%3];return{x:n[0],z:n[1],y:cf+Math.random()*9,s:.03+Math.random()*.07,sp:.6+Math.random()*.8,ph:Math.random()*6,vx:n[0],vz:n[1]}});n.add(he);function _e(e,t){ge.forEach((n,r)=>{n.y+=n.sp*t,n.y>sf.yMax+1.5&&(n.y=-3.6,n.ph=Math.random()*6);let i=n.vx+Math.sin(e*2+n.ph)*.15*(n.y-cf)*.15,a=n.vz+Math.cos(e*1.7+n.ph)*.1;y.compose(new B(i,n.y,a),b.identity(),x.setScalar(n.s*(1+(n.y-cf)*.04))),he.setMatrixAt(r,y)}),he.instanceMatrix.needsUpdate=!0}let ve=new Pr,ye=new Float32Array(900);for(let e=0;e<300;e++)ye[e*3]=(Math.random()-.5)*30,ye[e*3+1]=cf+Math.random()*10,ye[e*3+2]=(Math.random()-.5)*14-2;ve.setAttribute(`position`,new yr(ye,3));let be=new Di(ve,new Si({color:`#cff6ff`,size:.05,transparent:!0,opacity:.55,depthWrite:!1}));n.add(be);let xe=new Kr({map:(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(0,20,30,0.55)`),n.addColorStop(1,`rgba(0,20,30,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Ai(e)})(),transparent:!0,depthWrite:!1}),Se=new ao(1,1).rotateX(-Math.PI/2),Ce=()=>{let e=new H(Se,xe);return n.add(e),e};function we(e,n,i){t.setPixelRatio(i),t.setSize(e,n,!1),r.aspect=e/n,r.position.z=Math.max(15.5,15.5*(1.9/r.aspect)),r.updateProjectionMatrix()}function Te(e,t){i.value=e,v.forEach(t=>{t.rotation.z=t.userData.base+Math.sin(e*.25+t.userData.ph)*.05}),_e(e,t),me(e),be.position.y=Math.sin(e*.2)*.2,be.position.x=Math.sin(e*.13)*.4,r.position.x=Math.sin(e*.07)*.6,r.position.y=.6+Math.sin(e*.11)*.2,r.lookAt(0,-.3,0)}return pe(`tantich`),{renderer:t,scene:n,camera:r,resize:we,update:Te,makeShadow:Ce,time:i,setTheme:pe}}var K={fire:{name:`Lửa`,color:`#ff7a4d`,hues:[0,28],accent:[40,55],prefix:[`Hỏa`,`Viêm`,`Xích`,`Diễm`]},ice:{name:`Băng`,color:`#7cc8ff`,hues:[188,212],accent:[175,230],prefix:[`Băng`,`Sương`,`Lam`,`Tuyết`]},thunder:{name:`Sấm`,color:`#ffd84d`,hues:[44,58],accent:[265,285],prefix:[`Lôi`,`Điện`,`Kim`,`Quang`]},wood:{name:`Mộc`,color:`#8fd16a`,hues:[88,140],accent:[55,75],prefix:[`Lục`,`Diệp`,`Thanh`,`Trúc`]},moon:{name:`Trăng`,color:`#c9a8ff`,hues:[258,290],accent:[200,320],prefix:[`Nguyệt`,`Tử`,`Ngân`,`Huyền`]}},uf=[`Lân`,`Tử`,`Vân`,`Phong`,`Long`,`Ngư`,`Châu`,`Linh`,`Kỳ`,`Hà`,`Sa`,`Khê`],df=[`plain`,`stripes`,`spots`,`gradient`,`saddle`],ff={bong:`Cá Bống`,chep:`Cá Chép`,than:`Cá Thần Tiên`,noc:`Cá Nóc`,kiem:`Cá Kiếm`},pf=e=>ff[e.sp]?e.sp:`bong`,mf={hackim:{name:`Hắc Kim Long`,el:`thunder`,genes:{zp:1,sp:`koi`,c1:`#1c1c22`,c2:`#d4b06a`,fc:`#d4b06a`,fc2:`#1c1c22`,pattern:`saddle`,fin:3,fat:1.04}},ngaphuong:{name:`Ngà Phượng`,el:`fire`,genes:{zp:1,sp:`betta`,c1:`#f2efe6`,c2:`#d4b06a`,fc:`#f2efe6`,fc2:`#d4b06a`,frays:1,pattern:`gradient`,fin:4,fat:1}},kimkiem:{name:`Kim Kiếm`,el:`ice`,genes:{zp:1,sp:`kiem`,c1:`#2a2a30`,c2:`#d4b06a`,fc:`#d4b06a`,fc2:`#2a2a30`,pattern:`stripes`,fin:1,fat:1.04}},thanchi:{name:`Than Chì Tiên`,el:`moon`,genes:{zp:1,sp:`than`,c1:`#25252b`,c2:`#f2efe6`,fc:`#3a3a42`,fc2:`#d4b06a`,pattern:`vstripes`,fin:2,fat:1}},hoangkim:{name:`Hoàng Kim Lân`,el:`wood`,genes:{zp:1,sp:`round`,c1:`#d4b06a`,c2:`#1c1c22`,fc:`#f2e2b0`,fc2:`#1c1c22`,pattern:`spots`,fin:5,fat:1.12}},ngocdia:{name:`Ngọc Đĩa Đen`,el:`ice`,genes:{zp:1,sp:`disc`,c1:`#1c1c22`,c2:`#d4b06a`,fc:`#2a2a30`,fc2:`#d4b06a`,pattern:`wavy`,fin:0,fat:1.08,eye:`#d4b06a`}}},hf=e=>e.zp&&mf[e.zp]?`ZELDA `+mf[e.zp].name:ff[pf(e.genes)],gf=[{name:`Thường`,color:`#d9dde3`},{name:`Tinh xảo`,color:`#5fd35a`},{name:`Hiếm`,color:`#3fa9ff`},{name:`Sử thi`,color:`#b06bff`},{name:`Truyền thuyết`,color:`#ff4a4a`},{name:`Thần thoại`,color:`#ffcf3a`},{name:`Hải Vương`,color:`#d4b06a`}],_f={mu:{name:`Mũ`,base:{def:8,hp:40}},giap:{name:`Giáp`,base:{def:14,hp:90}},vukhi:{name:`Vũ khí`,base:{atk:16}},bua:{name:`Bùa`,base:{atk:5,hp:70}},canh:{name:`Cánh`,base:{atk:6,def:6,hp:40}}},vf=[1,1.7,2.6,4,6,9,16],yf=[{coins:200},{coins:500},{coins:1200},{coins:3e3,gems:5},{coins:6e3,gems:20}],bf={go:{name:`Rương gỗ`,price:{coins:300},odds:[[0,.75],[1,.25]],color:`#c98a4b`},ngoc:{name:`Rương ngọc`,price:{gems:10},odds:[[1,.55],[2,.35],[3,.1]],color:`#ff7ad1`}},xf=e=>Object.fromEntries(Object.entries(_f[e.slot].base).map(([t,n])=>[t,Math.round(n*vf[e.tier]*(1+.12*(e.plus||0)))])),Sf=e=>`${_f[e.slot].name} ${e.set?If[e.set].short+` `:``}${gf[e.tier].name}${e.plus?` +`+e.plus:``}`,Cf=e=>Math.round(80*((e.plus||0)+1)*(e.tier+1)),wf=e=>(e.plus||0)>=7?(e.plus-6)*2:0,Tf=.3,Ef=()=>({id:`w`+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),slot:`canh`,tier:6,el:Nf(),exp:Date.now()+6048e5}),Df=e=>!!e.exp&&e.exp<=Date.now();function Of(e){let t=Math.max(0,e.exp-Date.now()),n=Math.floor(t/864e5),r=Math.floor(t%864e5/36e5),i=Math.floor(t%36e5/6e4);return n?`${n} ngày ${r} giờ`:r?`${r} giờ ${i} phút`:`${i} phút`}function kf(e){let t=[],n=e.bag.length;e.bag=e.bag.filter(e=>!Df(e));let r=n-e.bag.length;for(let n of e.fish)for(let[e,i]of Object.entries(n.equip||{}))Df(i)&&(delete n.equip[e],t.push(n.id),r++);return{n:r,fishIds:t}}function Af(e){let t=e.plus||0;return t>=10?`max`:(e.plus=t+1,`ok`)}var jf=.25,Mf={b3:{atk:.08,def:.08,hp:.08},b5:{atk:.18,def:.18,hp:.18}},Nf=()=>{let e=Object.keys(K);return e[Math.floor(Math.random()*e.length)]},Pf=e=>Object.values(e.equip||{}).filter(t=>t.el===e.el).length;function Ff(e){let t=[];for(let[n,r]of Object.entries(Lf(e))){let e=If[n];t.push({name:e.name,color:e.color,have:r,tiers:[{need:3,b:e.b3},{need:5,b:e.b5}]})}return t.push({name:`Cộng hưởng hệ `+K[e.el].name,color:K[e.el].color,have:Pf(e),tiers:[{need:3,b:Mf.b3},{need:5,b:Mf.b5}],el:!0}),t}var If={sanho:{name:`Bộ San Hô`,short:`San Hô`,color:`#ff7a8a`,b3:{hp:.15},b5:{atk:.1,def:.1,hp:.1}},bangtinh:{name:`Bộ Băng Tinh`,short:`Băng Tinh`,color:`#7fe7ff`,b3:{def:.18},b5:{atk:.12,def:.12,hp:.12}},hoalong:{name:`Bộ Hỏa Long`,short:`Hỏa Long`,color:`#ff7a2a`,b3:{atk:.15},b5:{atk:.15,def:.1,hp:.1}},rongco:{name:`Bộ Rừng Cổ`,short:`Rừng Cổ`,color:`#8fd16a`,b3:{hp:.22},b5:{atk:.15,def:.15,hp:.15}},longvuong:{name:`Bộ Long Vương`,short:`Long Vương`,color:`#ffd23a`,b3:{atk:.22},b5:{atk:.2,def:.2,hp:.2}}};function Lf(e){let t={};for(let n of Object.values(e.equip||{}))n.set&&(t[n.set]=(t[n.set]||0)+1);return t}var Rf=e=>Object.entries(Lf(e)).find(([,e])=>e>=5)?.[0]||null,zf={cua:{name:`Cua Đỏ`,desc:`Kẹp thêm 1 đòn (45% Công) sau mỗi lượt của chủ`,bonus:{atk:.08},price:{coins:1500},color:`#ff5a3a`},rua:{name:`Rùa Ngọc`,desc:`Che chắn: chủ nhận ít hơn 18% sát thương`,bonus:{def:.12},price:{coins:2500},color:`#3fbf8a`},sua:{name:`Sứa Trăng`,desc:`Hồi cho chủ 7% máu tối đa mỗi lượt`,bonus:{hp:.1},price:{gems:25},color:`#c9a8ff`},sao:{name:`Sao Biển Vàng`,desc:`Chủ có thêm 12% tỉ lệ chí mạng`,bonus:{atk:.05,hp:.05},price:{gems:40},color:`#ffcf3a`}},Bf={4:30,5:60},Vf=e=>e.eggSlots||3;function Hf(e){let t=Math.random(),n=0;for(let[r,i]of bf[e].odds)if(n=r,(t-=i)<0)break;let r=Object.keys(_f);return{id:`g`+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),slot:r[Math.floor(Math.random()*r.length)],tier:n,el:Nf()}}var Uf={v:0},Wf=e=>Uf.v?Math.floor(e*(1+Uf.v)+Math.random()):Math.round(e);function Gf(e){let t=tp(e.xp),n={};for(let r of[`atk`,`def`,`hp`])n[r]=Math.round(e.stats[r]*(1+.05*(t-1)));for(let t of Object.values(e.equip||{}))for(let[r,i]of Object.entries(xf(t)))n[r]+=Math.round(i*(t.el===e.el?1.25:1));let r={atk:Uf.v,def:Uf.v,hp:Uf.v},i=Pf(e);if(i>=3)for(let[e,t]of Object.entries(Mf.b3))r[e]+=t;if(i>=5)for(let[e,t]of Object.entries(Mf.b5))r[e]+=t;for(let[t,n]of Object.entries(Lf(e))){if(n>=3)for(let[e,n]of Object.entries(If[t].b3))r[e]+=n;if(n>=5)for(let[e,n]of Object.entries(If[t].b5))r[e]+=n}if(e.pet&&zf[e.pet])for(let[t,n]of Object.entries(zf[e.pet].bonus))r[t]+=n;if(e.equip?.canh?.tier===6&&!Df(e.equip.canh))for(let e in r)r[e]+=Tf;for(let e in n)n[e]=Math.round(n[e]*(1+r[e]));return n}var Kf={cua:150,rua:165,sua:185,sao:210};function qf(e,{form:t=1,zp:n=null,pet:r=null}={}){let i=e.atk*2.4+e.def*2+e.hp*.36;return Math.round(i*(t>=2?1.12:t===1?1.05:1)*(n?1.06:1)+(Kf[r]||0))}var Jf=e=>qf(Gf(e),{form:rp(e),zp:e.zp,pet:e.pet});function Yf(e,t=5,n=6){let r=(e.team||[]).map(t=>e.fish.find(e=>e.id===t)).filter(e=>e&&tp(e.xp)>=t).slice(0,n);return r.length?r:e.fish.filter(e=>tp(e.xp)>=t).sort((e,t)=>Jf(t)-Jf(e)).slice(0,n)}var Xf=e=>Yf(e).reduce((e,t)=>e+Jf(t),0),Zf=[{name:`Thường`,color:`#e6e6e6`,min:0},{name:`Tốt`,color:`#8fd16a`,min:190},{name:`Hiếm`,color:`#6ec3ff`,min:235},{name:`Sử thi`,color:`#c9a8ff`,min:280},{name:`Huyền thoại`,color:`#f2c14e`,min:330}],Qf=e=>{let t=Zf[0];for(let n of Zf)e.atk+e.def+e.hp/10>=n.min&&(t=n);return t},$f={tep:{name:`Tép`,color:`#ff9a6b`,hunger:20,happy:3,xp:12,pack:10,price:40,desc:`Mồi rẻ, no bụng`},rong:{name:`Rong`,color:`#6fd38a`,hunger:12,happy:15,xp:8,pack:10,price:60,desc:`Cá vui hơn`},trun:{name:`Trùn đỏ`,color:`#e2474f`,hunger:26,happy:8,xp:22,pack:10,price:110,desc:`Lớn nhanh hơn tép`},muc:{name:`Mực con`,color:`#ffd1e0`,hunger:45,happy:12,xp:40,pack:5,price:160,desc:`No rất lâu`},ngoc:{name:`Ngọc trai`,color:`#fff3d6`,hunger:35,happy:25,xp:60,pack:1,price:50,desc:`Nhiều kinh nghiệm`},dan:{name:`Linh đan`,color:`#b98cff`,hunger:50,happy:40,xp:320,pack:1,price:3,cur:`gem`,desc:`Tăng cấp cực nhanh`}},ep={fire:{coins:400},ice:{coins:400},thunder:{coins:450},wood:{coins:350},moon:{gems:15}},tp=e=>1+Math.floor(Math.sqrt(e/15)),np=e=>e<120?0:e<2500?1:2,rp=e=>e.form??np(e.xp),ip=[`Cá con`,`Chiến Ngư`,`Ngư Long`],ap=[.68,1.08,1.36],op=[null,{lv:5,coins:200,gems:0},{lv:15,coins:1500,gems:10}];function sp(e){let t=e.equip||{},n={},r=-1;for(let[e,i]of Object.entries(t))n[e]=i.tier,r=Math.max(r,i.tier);let i=Rf(e);return{...e.genes,zp:e.zp?1:+!!e.genes?.zp,form:rp(e),glow:rp(e)===2?K[e.el].color:``,gear:n,aura:i?If[i].color:r>=0?gf[r].color:``}}var cp=e=>1+Math.floor(Math.sqrt(e/40)),lp=(e,t)=>e+Math.random()*(t-e),up=e=>e[Math.floor(Math.random()*e.length)],dp=(e,t,n)=>`hsl(${Math.round((e%360+360)%360)}, ${Math.round(t)}%, ${Math.round(n)}%)`;function fp(e){let t=/hsl\((\d+), (\d+)%, (\d+)%\)/.exec(e);if(!t)return e;let n=t[1]/360,r=t[2]/100,i=t[3]/100,a=e=>{let t=(e+n*12)%12,a=r*Math.min(i,1-i);return i-a*Math.max(-1,Math.min(t-3,9-t,1))};return`#`+[a(0),a(8),a(4)].map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)}function pp(e){let t=K[e];return{c1:fp(dp(lp(...t.hues),lp(70,92),lp(50,62))),c2:fp(dp(lp(...t.accent),lp(70,95),lp(55,72))),pattern:up(df),fin:Math.floor(Math.random()*3),fat:+lp(.92,1.1).toFixed(2),sp:up(Object.keys(ff))}}function mp(e,t=[]){for(let n=0;n<40;n++){let n=up(K[e].prefix)+` `+up(uf);if(!t.includes(n))return n}return up(K[e].prefix)+` `+up(uf)+` `+Math.floor(lp(2,99))}var hp=Date.now()%1e5,gp=()=>`f`+(hp++).toString(36)+Math.floor(Math.random()*1e4).toString(36);function _p({el:e,sex:t,xp:n=0,genes:r,stats:i,name:a,taken:o,form:s=0}){let c=i||{atk:Math.round(lp(60,95)),def:Math.round(lp(60,95)),hp:Math.round(lp(600,950))};return{id:gp(),name:a||mp(e,o),el:e,sex:t||up([`m`,`f`]),form:s,genes:r||pp(e),stats:c,equip:{},xp:n,hunger:80,happy:80,born:Date.now(),nextCoin:Date.now()+lp(2e4,5e4)}}var vp=e=>e.zp?`zp:`+e.zp:e.el+`:`+pf(e.genes);function yp(e,t=!1){let n=e=>Math.round(lp(...{atk:[110,145],def:[110,145],hp:[1100,1450]}[e])*(r?1.12:1)),r=t||Math.random()<.3?up(Object.keys(mf)):null;if(r){let t=mf[r],i=_p({el:t.el,genes:{...t.genes},name:t.name,stats:{atk:n(`atk`),def:n(`def`),hp:n(`hp`)},taken:e});return i.zp=r,i}return _p({el:up(Object.keys(K)),stats:{atk:n(`atk`),def:n(`def`),hp:n(`hp`)},taken:e})}function bp(){let e=[_p({el:`fire`,sex:`m`,xp:1900,name:`Hỏa Lân`,form:1,genes:{c1:`#ff7a45`,c2:`#ffcf4d`,pattern:`saddle`,fin:1,fat:1},stats:{atk:104,def:82,hp:900}}),_p({el:`ice`,sex:`f`,xp:1200,name:`Băng Tử`,form:1,genes:{c1:`#5fb8ff`,c2:`#d8f3ff`,pattern:`gradient`,fin:2,fat:.96,sp:`than`},stats:{atk:86,def:104,hp:850}}),_p({el:`wood`,sex:`m`,xp:60,name:`Lục Diệp`,genes:{c1:`#6cc94f`,c2:`#f4e06a`,pattern:`stripes`,fin:0,fat:1.04,sp:`chep`},stats:{atk:78,def:90,hp:780}})];return{v:1,coins:500,gems:20,food:{tep:30,rong:10,trun:0,muc:0,ngoc:2,dan:0},ownerXp:0,fish:e,eggs:[],bag:[],dex:Object.fromEntries(e.map(e=>[vp(e),1])),floorCoins:3,lastTick:Date.now(),settings:{sound:!0,music:!0}}}var xp=`ngulong_save_v1`,q=null;function Sp(){try{q=JSON.parse(localStorage.getItem(xp))}catch{q=null}let e=!q;q||=bp();for(let e of q.fish)e.form??=np(e.xp);for(let e of q.eggs)e.child&&e.child.form==null&&(e.child.form=0);for(let e in $f)q.food[e]??=0;q.bag??=[],q.deco??=[],q.decoDex??={},q.bg??=`tantich`,q.bgs??=[`tantich`];let t={vong:`bua`,an:`vukhi`};for(let e of q.bag)e.slot=t[e.slot]||e.slot;for(let e of q.fish)for(let[n,r]of Object.entries(t))e.equip?.[n]&&(e.equip[r]={...e.equip[n],slot:r},delete e.equip[n]);for(let e of q.fish)q.dex[vp(e)]=1;for(let e of q.fish)e.equip??={};let n=[`fire`,`ice`,`thunder`,`wood`,`moon`];for(let e of[...q.bag,...q.fish.flatMap(e=>Object.values(e.equip))])e.el??=n[Math.floor(Math.random()*n.length)];return q.deco.forEach((e,t)=>{e.sex??=t%2?`f`:`m`}),Tp(),e}var Cp=null;function J(e=!1){e?(clearTimeout(Cp),Cp=null,q.lastTick=Date.now(),localStorage.setItem(xp,JSON.stringify(q))):Cp||=setTimeout(()=>J(!0),1500)}var wp=100/360;function Tp(){let e=Math.min(10080,Math.max(0,(Date.now()-(q.lastTick||Date.now()))/6e4));if(e<.5)return;let t=0;for(let n of q.fish){let r=Math.min(e,Math.max(0,n.hunger-15)/wp);rp(n)>0&&(t+=Math.floor(r/1.2)),n.hunger=Math.max(0,n.hunger-e*wp),n.happy=Math.max(10,n.happy-e*(n.hunger<=0?.4:.1)),n.nextCoin=Date.now()+15e3+Math.random()*3e4}t+=Math.floor(e/4)*(q.deco?.length||0),q.floorCoins=Math.min(25,(q.floorCoins||0)+t),q.lastTick=Date.now()}var Ep=`open.splash.equip.enhance.fail.pet.reward.error.click.coin.feed.hatch.levelup.breed.buy.swing.hit.crit.fire.ice.thunder.heal.moon.boss.win.lose`.split(`.`),Dp={};for(let e of Ep){let t=new Audio(`./sounds/${e}.mp3`);t.preload=`auto`,t.addEventListener(`canplaythrough`,()=>{Dp[e]=t},{once:!0})}var Op=null,kp=null,Ap={};function jp(){return Op||(Op=new(window.AudioContext||window.webkitAudioContext),kp=Op.createGain(),kp.gain.value=.5,kp.connect(Op.destination)),Op.state===`suspended`&&Op.resume(),Op}function Mp(e,t,{type:n=`sine`,vol:r=.3,to:i=e,at:a=0,attack:o=.005}={}){let s=jp(),c=s.currentTime+a,l=s.createOscillator(),u=s.createGain();l.type=n,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,i),c+t),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(u),u.connect(kp),l.start(c),l.stop(c+t+.02)}var Np=null;function Pp(e,{vol:t=.3,f:n=1200,to:r=n,q:i=.8,type:a=`lowpass`,at:o=0}={}){let s=jp(),c=s.currentTime+o;if(!Np){Np=s.createBuffer(1,s.sampleRate,s.sampleRate);let e=Np.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let l=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain();l.buffer=Np,u.type=a,u.Q.value=i,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(Math.max(30,r),c+e),d.gain.setValueAtTime(t,c),d.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(u),u.connect(d),d.connect(kp),l.start(c,Math.random()*.5),l.stop(c+e+.02)}var Fp=(e,t,n)=>e.forEach((e,r)=>Mp(e,t*2.2,{...n,at:r*t})),Ip={click:()=>Mp(880,.06,{type:`square`,vol:.06,to:620}),coin:()=>{Mp(988,.09,{type:`triangle`,vol:.22}),Mp(1319,.22,{type:`triangle`,vol:.22,at:.07})},feed:()=>{Mp(380,.09,{vol:.2,to:900}),Mp(520,.09,{vol:.15,to:1100,at:.08})},hatch:()=>{Pp(.07,{vol:.35,f:3e3,type:`highpass`}),Fp([523,659,784,1047],.08,{type:`triangle`,vol:.18})},levelup:()=>Fp([523,659,784,1047,1319],.07,{type:`triangle`,vol:.2}),breed:()=>{Fp([1047,1319,1568,2093],.09,{vol:.12}),Mp(660,.6,{vol:.08,to:990})},buy:()=>{Ip.coin(),Mp(1568,.25,{type:`triangle`,vol:.15,at:.15})},swing:()=>Pp(.16,{vol:.25,f:600,to:3500,type:`bandpass`,q:1.5}),hit:()=>{Pp(.09,{vol:.4,f:1800,to:400}),Mp(180,.12,{vol:.35,to:60})},crit:()=>{Pp(.14,{vol:.55,f:2600,to:300}),Mp(220,.2,{type:`square`,vol:.18,to:50}),Mp(1400,.08,{type:`triangle`,vol:.15})},fire:()=>{Pp(.55,{vol:.45,f:300,to:2400}),Mp(110,.5,{type:`sawtooth`,vol:.12,to:55}),Pp(.3,{vol:.4,f:900,to:200,at:.4})},ice:()=>{[1760,2349,2093,2637].forEach((e,t)=>Mp(e,.18,{type:`triangle`,vol:.1,at:t*.05})),Pp(.35,{vol:.2,f:5e3,type:`highpass`})},thunder:()=>{Pp(.05,{vol:.6,f:6e3,type:`highpass`}),Pp(.7,{vol:.55,f:900,to:80,at:.04}),Mp(70,.6,{type:`sawtooth`,vol:.15,to:40})},heal:()=>Fp([660,880,1109,1320],.08,{vol:.14}),moon:()=>{Mp(440,.8,{vol:.12,to:880,attack:.2}),Mp(660,.8,{vol:.1,to:1320,attack:.2}),Fp([1760,2217,2637],.1,{vol:.06})},boss:()=>{Mp(82,1.2,{type:`sawtooth`,vol:.2,to:41}),Pp(1,{vol:.3,f:400,to:60}),Mp(123,1.2,{type:`square`,vol:.06,to:61})},win:()=>{Fp([523,659,784],.1,{type:`triangle`,vol:.2}),Fp([1047,784,1047,1319],.13,{type:`triangle`,vol:.2,at:0}),setTimeout(()=>Fp([1047,1319,1568],.12,{type:`triangle`,vol:.2}),350)},open:()=>{Mp(420,.12,{type:`triangle`,vol:.12,to:840}),Pp(.12,{vol:.08,f:800,to:3e3,type:`bandpass`,q:2})},splash:()=>{Pp(.25,{vol:.25,f:1400,to:300,type:`bandpass`,q:1.2}),Mp(900,.12,{vol:.12,to:300,at:.03}),Mp(1300,.08,{vol:.07,to:500,at:.1})},equip:()=>{Mp(1568,.18,{type:`triangle`,vol:.16}),Mp(2093,.25,{type:`triangle`,vol:.12,at:.05}),Pp(.06,{vol:.25,f:5e3,type:`highpass`})},enhance:()=>{Mp(300,.45,{type:`sawtooth`,vol:.06,to:1200}),Fp([784,988,1175,1568,2093],.06,{type:`triangle`,vol:.16,at:.25})},fail:()=>{Pp(.18,{vol:.3,f:900,to:150}),Fp([440,370],.12,{type:`square`,vol:.07})},pet:()=>{Mp(1200,.08,{vol:.14,to:1800}),Mp(1500,.1,{vol:.12,to:2200,at:.09})},reward:()=>{Fp([784,988,1175,1568],.07,{type:`triangle`,vol:.18}),Fp([2093,2637,3136],.05,{vol:.06,at:.3}),Pp(.4,{vol:.08,f:6e3,type:`highpass`,at:.25})},error:()=>{Mp(220,.12,{type:`square`,vol:.08}),Mp(180,.16,{type:`square`,vol:.08,at:.1})},lose:()=>Fp([392,330,262,196],.18,{type:`triangle`,vol:.18})};function Y(e){if(!q?.settings?.sound)return;let t=performance.now();if(t-(Ap[e]||0)<45)return;Ap[e]=t;let n=Dp[e];if(n)try{let e=n.cloneNode();e.volume=.8,e.play().catch(()=>{})}catch{}else try{Ip[e]?.()}catch{}}var Lp={};function Rp(e){if(!Lp[e]){let t=new Audio(`./sounds/${e}.mp3`);t.loop=!0,t.volume=.45,t.addEventListener(`error`,()=>{t.dead=!0,zp()}),Lp[e]=t}return Lp[e]}function zp(){let e=document.body.classList.contains(`inbattle`)&&!Rp(`boss-music`).dead,t=e?`boss-music`:`music`;for(let[e,n]of Object.entries(Lp))e!==t&&n.pause();let n=Rp(t);if(!n.dead&&(q.settings.music&&!document.hidden?(e&&n.paused&&!n.started&&(n.currentTime=0),n.started=!0,n.play().catch(()=>{})):n.pause(),!e)){let e=Lp[`boss-music`];e&&(e.currentTime=0,e.started=!1)}}var Bp=`1.8.0`,Vp=[`Giao diện mới gọn đẹp & đồng bộ cho Đấu Trường, Ngư Điển, Trang Bị, Cửa Hàng và Lai Cá`,`Trang Bị kiểu RPG trực quan: so sánh tăng/giảm Lực chiến trực tiếp & nút Mặc nhanh tối ưu`,`Lai Cá Cảnh nổi trên nền hồ 3D: lọc nhanh Đực/Cái & nút Ghép nhanh cặp hiếm nhất`,`Cửa Hàng 6 tab thoáng gọn (mở rương x5, lọc cá cảnh) & Ngư Điển chia 3 tab có Nhận tất cả`],Hp=(e,t)=>`<svg viewBox="0 0 40 40" width="${t}" height="${t}" aria-hidden="true">${e}</svg>`,Up=`stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`,Wp={tep:`<path d="M30 12c-9-3-19 2-20 11-1 6 4 10 9 9l-2-4c-3 0-5-2-4-5 1-5 8-8 14-6z" fill="#ff9a6b" ${Up}/>
    <path d="M17.5 28.5 12 33l7 1 1-4" fill="#ffb98f" ${Up}/>
    <path d="M14 16.5l3 3M18 13.5l2 4M22.5 12l1 4.2" stroke="#d9603a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <circle cx="27.5" cy="14.2" r="1.7" fill="#2b1d17"/><circle cx="28" cy="13.6" r=".5" fill="#fff"/>
    <path d="M31 13c3-3 5-7 6-10M30.5 15c4-1 6-3 7.5-6" stroke="#3a1f10" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M16 23l-2 4M20 23.5l-1 4" stroke="#d9603a" stroke-width="1.3" stroke-linecap="round"/>`,rong:`<path d="M13 34c-5-6 2-10-2-17-2-4 1-9 4-11 0 5-2 7 0 11 3 6-3 11 1 17z" fill="#4fbf6a" ${Up}/>
    <path d="M20 34c-3-8 4-11 1-19-2-5 2-9 5-10-1 5-3 7-1 11 3 7-3 11-1 18z" fill="#6fd38a" ${Up}/>
    <path d="M26 34c-2-5 4-8 3-13 0-3 3-5 5-6-1 4-2 5-1 8 1 5-4 7-3 11z" fill="#3aa357" ${Up}/>
    <ellipse cx="20" cy="35" rx="13" ry="3" fill="#8a7a6a" ${Up}/>`,trun:`<path d="M6 26c3-6 7-6 9-2s5 5 8 0 6-8 10-5c2 2 2 5 0 6-2 0-3-1-3-2" fill="none" stroke="#3a1f10" stroke-width="7.6" stroke-linecap="round"/>
    <path d="M6 26c3-6 7-6 9-2s5 5 8 0 6-8 10-5c2 2 2 5 0 6-2 0-3-1-3-2" fill="none" stroke="#e2474f" stroke-width="5" stroke-linecap="round"/>
    <path d="M10.5 21.5l1.4 2.8M17 26.8l2.2-1.8M24 21l2.6 1.2M29 17.4l.6 2.8" stroke="#a52430" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M7.5 23.5c1-1.5 2-2 3-2" stroke="#ff9aa2" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <circle cx="32.6" cy="22" r=".9" fill="#2b1d17"/>`,muc:`<path d="M20 3c6 4 8 10 7 17H13c-1-7 1-13 7-17z" fill="#ffc0d4" ${Up}/>
    <path d="M13 19c-4 3-6 9-4 13M17 20c-2 4-2 9 0 14M23 20c2 4 2 9 0 14M27 19c4 3 6 9 4 13" fill="none" stroke="#3a1f10" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M13 19c-4 3-6 9-4 13M17 20c-2 4-2 9 0 14M23 20c2 4 2 9 0 14M27 19c4 3 6 9 4 13" fill="none" stroke="#ff9cbc" stroke-width="2" stroke-linecap="round"/>
    <path d="M12.5 17h15v4h-15z" fill="#ffc0d4" stroke="#3a1f10" stroke-width="1.6"/>
    <circle cx="16.5" cy="15" r="2.3" fill="#fff" ${Up}/><circle cx="23.5" cy="15" r="2.3" fill="#fff" ${Up}/>
    <circle cx="17" cy="15.3" r="1.1" fill="#2b1d17"/><circle cx="24" cy="15.3" r="1.1" fill="#2b1d17"/>
    <path d="M17 8.5c1.5-1.2 3-1.6 4.5-1.4" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>`,ngoc:`<path d="M4 24c0-9 7-15 16-15s16 6 16 15z" fill="#f3c7a6" ${Up}/>
    <path d="M10 23c0-5 2-9 5-11M16 23c0-6 1-10 3-13M24 23c0-6-1-10-3-13M30 23c0-5-2-9-5-11" stroke="#c9845c" stroke-width="1.2" fill="none"/>
    <path d="M4 25h32c0 5-7 9-16 9S4 30 4 25z" fill="#e8a882" ${Up}/>
    <circle cx="20" cy="24" r="6.2" fill="#fffaf0" ${Up}/>
    <circle cx="18" cy="22" r="2" fill="#fff" opacity=".95"/><path d="M23 27a4.5 4.5 0 0 1-5 .6" stroke="#d9cbb5" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,dan:`<circle cx="20" cy="24" r="14" fill="#b98cff" opacity=".25"/>
    <path d="M17 7h6v4c5 2 9 6 9 12 0 7-5 12-12 12S8 30 8 23c0-6 4-10 9-12z" fill="#9b6cf0" ${Up}/>
    <path d="M16 5h8v3h-8z" fill="#ffcf3a" ${Up}/>
    <circle cx="20" cy="24" r="5" fill="#e8dbff"/><path d="M20 20.5l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1z" fill="#ffcf3a"/>
    <path d="M12.5 20c1-2.5 3-4 5-4.6" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="32" cy="9" r="1.3" fill="#ffe27a"/><circle cx="7" cy="13" r="1" fill="#ffe27a"/>`},Gp=(e,t=36)=>Hp(Wp[e]||Wp.tep,t),Kp={shop:(e=30)=>Hp(`<path d="M7 14h26l-2.2 21H9.2z" fill="#ffcf5a" ${Up}/><path d="M7 14h26l-.6 5H7.6z" fill="#f2a33a"/><path d="M14 14v-3a6 6 0 0 1 12 0v3" fill="none" stroke="#3a1f10" stroke-width="2.4" stroke-linecap="round"/><path d="M15 25l3 3 7-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,e),quest:(e=30)=>Hp(`<path d="M10 5h20a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H10z" fill="#fff6e0" ${Up}/><path d="M7 5h5v32H7z" fill="#e0533d" ${Up}/><path d="M16 13l2 2 4-4M16 21l2 2 4-4M16 29l2 2 4-4" stroke="#3fa35a" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 13h4M25 21h4M25 29h4" stroke="#c9a76a" stroke-width="2" stroke-linecap="round"/>`,e),gift:(e=30)=>Hp(`<path d="M7 17h26v18H7z" fill="#ff5f8f" ${Up}/><path d="M5 12h30v6H5z" fill="#ff7aa3" ${Up}/><path d="M17.5 12h5v23h-5z" fill="#ffcf3a" ${Up}/><path d="M20 12c-3-6-10-7-9-2 1 3 9 2 9 2zM20 12c3-6 10-7 9-2-1 3-9 2-9 2z" fill="#ffcf3a" ${Up}/>`,e),arena:(e=30)=>Hp(`<path d="M10 8H5c0 7 3 11 7 12M30 8h5c0 7-3 11-7 12" fill="none" stroke="#ffcf3a" stroke-width="3.2" stroke-linecap="round"/><path d="M10 8H5c0 7 3 11 7 12M30 8h5c0 7-3 11-7 12" fill="none" ${Up}/><path d="M10 6h20v10c0 7-4.5 11.5-10 12-5.5-.5-10-5-10-12z" fill="#ffd23a" ${Up}/><path d="M13 6h4v10c0 5 1 8.5 3 10.5-4.5-.8-7-4.5-7-10.5z" fill="#fff1a8" opacity=".65"/><path d="M17 28h6v5h-6z" fill="#e89a24" ${Up}/><path d="M12 33h16l1.5 3.5h-19z" fill="#ffd23a" ${Up}/><path d="M20 10.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#fff" stroke="#b86e00" stroke-width="1"/>`,e),gear:(e=26)=>Hp(`<path d="M17 4h6l1 4.5 3.5 1.5 4-2.5 4.2 4.2-2.5 4L34.7 19l4.3 1v6l-4.5 1-1.5 3.5 2.5 4-4.2 4.2-4-2.5L24 37l-1 3h-6l-1-4.5-3.5-1.5-4 2.5-4.2-4.2 2.5-4L5.3 25 1 24v-6l4.5-1 1.5-3.5-2.5-4 4.2-4.2 4 2.5L16 8.5z" transform="scale(.9) translate(2.2 1)" fill="#cfe3ec" ${Up}/><circle cx="20" cy="20" r="5.5" fill="#4a6a7a" ${Up}/>`,e)},qp={thuong:{name:`Thường`,color:`#9aa8b0`,coin:3},hiem:{name:`Hiếm`,color:`#3fa9ff`,coin:6},suthi:{name:`Sử thi`,color:`#b06bff`,coin:12},huyen:{name:`Huyền thoại`,color:`#ffb81a`,coin:20}},Jp={cavang:{name:`Cá Vàng`,rar:`thuong`,price:{coins:600},s:.62,desc:`Cá vàng đuôi voan trong bể kính`,g:{sp:`round`,c1:`#ff8a2a`,c2:`#ffd25a`,fc:`#ffd9a8`,fc2:`#ff8a2a`,pattern:`gradient`,fin:3,fat:1.18,frays:1}},baymau:{name:`Cá Bảy Màu`,rar:`thuong`,price:{coins:500},s:.5,desc:`Cá guppy, đuôi xòe nhiều màu`,g:{sp:`small`,c1:`#a8d8ff`,c2:`#6aa6d8`,fc:`#ff4fa3`,fc2:`#ffb12e`,fspots:1,pattern:`plain`,fin:5,fat:.85}},cahe:{name:`Cá Hề`,rar:`thuong`,price:{coins:700},s:.58,desc:`Cá hề sống trong hải quỳ`,g:{sp:`bong`,c1:`#ff7a10`,c2:`#ffffff`,fc:`#ff8a1a`,pattern:`bands`,fin:0,fat:1}},neon:{name:`Đàn Cá Neon`,rar:`thuong`,price:{coins:800},s:.34,school:3,desc:`Cá neon bơi thành đàn, sọc xanh phát sáng`,g:{sp:`slim`,c1:`#e6eef6`,c2:`#25e3ff`,c3:`#ff3a4a`,fc:`#e8f0f8`,pattern:`neon`,fin:1,fat:.9}},canoc:{name:`Cá Nóc`,rar:`thuong`,price:{coins:900},s:.6,desc:`Cá nóc phồng tròn khi giật mình`,g:{sp:`noc`,c1:`#f2c44a`,c2:`#fff3b0`,fc:`#f2c44a`,pattern:`spots`,fin:0,fat:1.2}},betta:{name:`Cá Xiêm`,rar:`hiem`,price:{gems:20},s:.56,desc:`Cá xiêm đá, vây xòe như dải lụa`,g:{sp:`betta`,c1:`#2a46ff`,c2:`#1b2a9a`,fc:`#3d5bff`,fc2:`#e0245a`,frays:1,pattern:`gradient`,fin:4,fat:.9}},koi:{name:`Cá Koi`,rar:`hiem`,price:{gems:25},s:.78,desc:`Cá koi Kohaku ở hồ sân vườn`,g:{sp:`koi`,c1:`#fbf8f2`,c2:`#e8402e`,fc:`#fff4ee`,pattern:`koi`,fin:0,fat:1}},thantien:{name:`Cá Thần Tiên`,rar:`hiem`,price:{gems:22},s:.62,desc:`Cá ông tiên vây dài trong bể thủy sinh`,g:{sp:`than`,c1:`#eef2f6`,c2:`#2a2430`,fc:`#dfe6ec`,pattern:`vstripes`,fin:2,fat:.95}},hongket:{name:`Cá Hồng Két`,rar:`hiem`,price:{gems:18},s:.66,desc:`Cá hồng két tròn trịa, miệng chúm chím`,g:{sp:`round`,c1:`#ff5a2a`,c2:`#ffb37a`,fc:`#ff7a3a`,pattern:`gradient`,fin:0,fat:1.3}},cadia:{name:`Cá Dĩa`,rar:`suthi`,price:{gems:45},s:.7,desc:`Cá dĩa tròn như chiếc đĩa, vân xanh ngọc`,g:{sp:`disc`,c1:`#c4502a`,c2:`#4fe0e8`,fc:`#d9603a`,pattern:`wavy`,fin:0,fat:1.05,eye:`#e8402e`}},lahan:{name:`Cá La Hán`,rar:`suthi`,price:{gems:50},s:.74,desc:`Cá la hán gù đầu, đốm đen may mắn`,g:{sp:`bong`,c1:`#e8305a`,c2:`#ff8fa6`,fc:`#e8405e`,pattern:`flower`,fin:1,fat:1.05,hump:`#ff9ab0`}},cangua:{name:`Cá Ngựa`,rar:`suthi`,price:{gems:40},s:.62,desc:`Cá ngựa cuộn đuôi, bơi đứng thẳng`,g:{sp:`ngua`,c1:`#ffb43a`,c2:`#ff7a2a`}}};Object.assign(Jp,{mun:{name:`Cá Mún`,rar:`thuong`,lai:!0,s:.5,desc:`Cá mún vàng đỏ, hiền và dễ nuôi`,g:{sp:`small`,c1:`#ffcf3a`,c2:`#ff3a2a`,fc:`#ff5a2a`,pattern:`gradient`,fin:0,fat:1.05}},hobarb:{name:`Cá Hổ`,rar:`thuong`,lai:!0,s:.52,desc:`Cá hổ vàng sọc đen, vây đỏ`,g:{sp:`bong`,c1:`#ffcf6a`,c2:`#1d1a1a`,fc:`#ff3a2a`,pattern:`vstripes`,fin:0,fat:.95}},sacgam:{name:`Cá Sặc Gấm`,rar:`thuong`,lai:!0,s:.55,desc:`Cá sặc gấm sọc cam xanh óng ánh`,g:{sp:`than`,c1:`#ff7a3a`,c2:`#3a8aff`,fc:`#ff9a5a`,fc2:`#3a8aff`,pattern:`vstripes`,fin:1,fat:.95}},duoikiem:{name:`Cá Đuôi Kiếm`,rar:`thuong`,lai:!0,s:.55,desc:`Cá đuôi kiếm đỏ, vây đuôi nhọn dài`,g:{sp:`small`,c1:`#ff4a2a`,c2:`#ffb07a`,fc:`#ff3a1a`,fc2:`#1d1a1a`,pattern:`gradient`,fin:1,fat:.9}},buom:{name:`Cá Bướm`,rar:`hiem`,lai:!0,s:.62,desc:`Cá bướm vàng chanh của rạn san hô`,g:{sp:`disc`,c1:`#ffe03a`,c2:`#ffffff`,fc:`#ffd21a`,pattern:`gradient`,fin:2,fat:.95}},phuonghoang:{name:`Cá Phượng Hoàng`,rar:`hiem`,lai:!0,s:.56,desc:`Cá phượng hoàng vàng xanh, vây hồng`,g:{sp:`round`,c1:`#ffd25a`,c2:`#3fb8ff`,fc:`#ff5a8a`,fc2:`#3fb8ff`,pattern:`spots`,fin:2,fat:1}},alixanh:{name:`Cá Ali Xanh`,rar:`hiem`,lai:!0,s:.6,desc:`Cá ali xanh điện, sọc đậm`,g:{sp:`slim`,c1:`#2a6aff`,c2:`#7ad8ff`,fc:`#3a7aff`,fc2:`#0a1a6a`,pattern:`vstripes`,fin:1,fat:1.15}},xiemvang:{name:`Cá Xiêm Hoàng Kim`,rar:`suthi`,lai:!0,s:.58,desc:`Cá xiêm vàng óng, vây lụa xòe rộng`,g:{sp:`betta`,c1:`#ffd23a`,c2:`#fff1a0`,fc:`#ffe9a0`,fc2:`#ff9a2a`,frays:1,pattern:`gradient`,fin:4,fat:.9}},cauvong:{name:`Cá Cầu Vồng`,rar:`suthi`,lai:!0,s:.6,desc:`Cá cầu vồng xanh vàng đổi màu theo ánh sáng`,g:{sp:`slim`,c1:`#4fa8ff`,c2:`#ffcf3a`,fc:`#ff6a3a`,fc2:`#ffcf3a`,pattern:`gradient`,fin:5,fat:1.15}},rongkim:{name:`Cá Rồng Kim`,rar:`huyen`,lai:!0,s:.85,desc:`Cá rồng kim long, vảy vàng rực, mang tài lộc`,g:{sp:`koi`,c1:`#f2b52e`,c2:`#fff1b0`,fc:`#f7c94a`,fc2:`#c07a10`,pattern:`gradient`,fin:3,fat:.85}},koivang:{name:`Cá Koi Hoàng Kim`,rar:`huyen`,lai:!0,s:.8,desc:`Cá koi Yamabuki vàng ánh kim, cực hiếm`,g:{sp:`koi`,c1:`#ffd23a`,c2:`#fff6c8`,fc:`#ffe27a`,pattern:`koi`,fin:0,fat:1}}});var Yp=Object.keys(Jp),Xp=Yp.filter(e=>!Jp[e].lai),Zp={thuong:10,hiem:5,suthi:2,huyen:.6},Qp={thuong:.02,hiem:.04,suthi:.07,huyen:.12},$p={thuong:20,hiem:45,suthi:90,huyen:180,fish:240};function em(e,t){let n=(Qp[Jp[e].rar]+Qp[Jp[t].rar])/2,r={};for(let n of Yp)r[n]=n===e||n===t?Math.max(14,Zp[Jp[n].rar]*4):Zp[Jp[n].rar];let i=Object.values(r).reduce((e,t)=>e+t,0);return{deco:Object.fromEntries(Object.entries(r).map(([e,t])=>[e,t/i*(1-n)])),fish:n}}function tm(e,t){let n=em(e,t),r=Math.random();if((r-=n.fish)<0)return{kind:`fish`};for(let[e,t]of Object.entries(n.deco))if((r-=t)<0)return{kind:`deco`,k:e};return{kind:`deco`,k:e}}var nm=e=>({...Jp[e].g,form:1,deco:!0}),rm={tantich:{name:`Tàn tích cổ`,price:null,desc:`Cột đá, vòm cổng cổ dưới đáy hồ`},thuysinh:{name:`Bể thủy sinh`,price:{coins:3e3},desc:`Rừng cây thủy sinh, lũa gỗ, sỏi suối`},sanho:{name:`Rạn san hô`,price:{coins:6e3},desc:`San hô rực rỡ, hải quỳ, vỏ sò`},hosen:{name:`Hồ sen`,price:{gems:60},desc:`Lá sen nổi, cọng sen, đá cuội, nắng vàng`},cantho:{name:`Tây Đô Cần Thơ`,price:{coins:6800},desc:`Cầu Cần Thơ dây văng, ghe cây bẹo Chợ nổi Cái Răng, sen Bến Ninh Kiều`},demsau:{name:`Biển đêm`,price:{gems:100},desc:`Đáy biển ban đêm, cây phát sáng lung linh`},zelda:{name:`ZELDA PHONE`,price:null,code:!0,buff:.05,desc:`Tàu đắm, rương vàng, đèn biển ZELDA PHONE · +5% công, thủ, máu, xu, kinh nghiệm · chỉ nhận qua code`}},X=(e,t=document)=>t.querySelector(e),im=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),am=e=>Math.floor(e).toLocaleString(`vi-VN`),om={shop:`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M4 9h16l-1.2 11H5.2zM8 9V7a4 4 0 0 1 8 0v2"/></svg>`,coin:`<span class="i-coin"></span>`,gem:`<span class="i-gem"></span>`,male:`<svg class="sx m" viewBox="0 0 16 16" aria-label="Đực"><circle cx="6.5" cy="9.5" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 6.5 14 2M10 2h4v4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,female:`<svg class="sx f" viewBox="0 0 16 16" aria-label="Cái"><circle cx="8" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10v5M5.5 12.5h5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`},sm=e=>e.sex===`m`?om.male:om.female,cm=e=>`<span class="el" style="color:${K[e].color}">${K[e].name}</span>`;function Z(e,t={}){let n=document.createElement(`div`);n.className=`toast`,n.innerHTML=`<p>${e}</p>${t.progress===void 0?``:`<div class="bar"><i></i></div>`}`,X(`#toasts`).appendChild(n);let r={close:()=>n.remove(),text:e=>{let t=n.querySelector(`p`);t&&(t.textContent=e)},progress:e=>{let t=n.querySelector(`.bar i`);t&&(t.style.width=Math.max(0,Math.min(100,e))+`%`)}};return t.sticky||setTimeout(r.close,t.ms||2600),r}var lm=[];function um(e,t=[{label:`Đóng`,cls:`btn-ghost`}],n=``,r=!0){let i=document.createElement(`div`);i.className=`modal-wrap`,i.innerHTML=`<div class="modal ${n}">${e}<div class="modal-btns"></div></div>`;let a=()=>{i.remove();let e=lm.indexOf(o);e>=0&&lm.splice(e,1)},o={close:a,el:i,closable:r};return t.forEach(e=>{let t=document.createElement(`button`);t.className=`btn `+(e.cls||``),t.textContent=e.label,t.onclick=()=>{Y(`click`),e.fn&&e.fn(),e.keep||a()},X(`.modal-btns`,i).appendChild(t)}),r&&i.addEventListener(`pointerdown`,e=>{e.target===i&&a()}),X(`#overlay`).appendChild(i),lm.push(o),Y(`open`),o}function dm(){for(let e of[...lm])e.close();document.querySelectorAll(`.panel.open`).forEach(e=>e.classList.remove(`open`))}function fm(){let e=[...lm].reverse().find(e=>e.closable);if(e)return e.close(),!0;let t=document.querySelector(`.panel.open`);return t?(t.classList.remove(`open`),!0):!1}var pm=null,mm=()=>pm;function hm(e){pm=e,document.body.insertAdjacentHTML(`beforeend`,`
  <div id="hud">
    <div class="top">
      <button class="chip owner" id="ownerChip" aria-label="Cấp chủ hồ"><b id="ownerLv">1</b><span><small>Chủ hồ</small><span class="xpbar"><i id="ownerXp"></i></span></span></button>
      <div class="chip cc">${om.coin}<b id="coins">0</b></div>
      <div class="chip cg">${om.gem}<b id="gems">0</b></div>
      <button class="chip stam" id="stamChip" aria-label="Thể lực"><span class="i-bolt"></span><b id="stam">0</b><small id="stamT"></small></button>
      <button class="chip pow" id="powChip" aria-label="Lực chiến đội" title="Lực chiến đội"><svg class="i-sw" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 20l4.5-1.5L20 7V4h-3L5.5 15.5z" fill="#e8f1f8" stroke="#2b1d17" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 4l3 0 11.5 11.5L20 20l-4.5-1.5L4 7z" fill="#cfe0ec" stroke="#2b1d17" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 14l5 5M19 14l-5 5" stroke="#ffcf3a" stroke-width="2.4" stroke-linecap="round"/></svg><b id="teamPow">0</b></button>
      <div class="sp"></div>
      <button class="ibtn arena" id="btnArena" aria-label="Đấu Trường Đại Dương" title="Đấu Trường Đại Dương">${Kp.arena(30)}<span class="badge" id="arenaBadge"></span></button>
      <button class="ibtn quest" id="btnCode" aria-label="Nhập code quà" title="Nhập code quà">${Kp.gift(30)}</button>
      <button class="ibtn quest" id="btnQuest" aria-label="Nhiệm vụ" title="Nhiệm vụ">${Kp.quest(30)}<span class="badge" id="questBadge"></span></button>
      <button class="ibtn shop" id="btnShopTop" aria-label="Cửa hàng" title="Cửa hàng">${Kp.shop(32)}</button>
      <button class="ibtn set" id="btnSettings" aria-label="Cài đặt" title="Cài đặt">${Kp.gear(28)}</button>
    </div>
    <div class="side">
      <button class="sbtn breed" id="btnBreed" aria-label="Lai giống" title="Lai giống"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 24c3-6 9-7 13-2-4 5-10 4-13 2zm13-2 3-3v6z" fill="#ffb84d" stroke="#5a2d00" stroke-width="1.4" stroke-linejoin="round"/><circle cx="8" cy="22.5" r="1.2" fill="#2b1d17"/><path d="M37 24c-3-6-9-7-13-2 4 5 10 4 13 2zm-13-2-3-3v6z" fill="#6ec3ff" stroke="#0b3050" stroke-width="1.4" stroke-linejoin="round"/><circle cx="32" cy="22.5" r="1.2" fill="#2b1d17"/><path d="M20 15c-2-4-8-3-7 2 1 3 7 6 7 6s6-3 7-6c1-5-5-6-7-2z" fill="#ff5f8f" stroke="#7a1030" stroke-width="1.4"/><circle cx="17" cy="14" r="1.3" fill="#fff" opacity=".8"/><circle cx="12" cy="8" r="1.4" fill="#ffe27a"/><circle cx="29" cy="9" r="1" fill="#ffe27a"/></svg><span class="badge" id="eggBadge"></span></button>
      <button class="sbtn boss" id="btnBoss" aria-label="Đánh boss" title="Đánh boss"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 5l20 20M34 5 14 25" stroke="#e8eef5" stroke-width="3.4" stroke-linecap="round"/><path d="M6 5l20 20M34 5 14 25" stroke="#7d8a96" stroke-width="1" stroke-linecap="round"/><path d="M23 28l5-5M17 28l-5-5" stroke="#ffcf3a" stroke-width="3.2" stroke-linecap="round"/><path d="M20 17c-6 0-9 4-9 9 0 3 2 4 3 5v4h12v-4c1-1 3-2 3-5 0-5-3-9-9-9z" fill="#fff4e6" stroke="#3a0a10" stroke-width="1.6"/><circle cx="16.3" cy="26" r="2.4" fill="#c8102e"/><circle cx="23.7" cy="26" r="2.4" fill="#c8102e"/><path d="M18.5 30.5h3l-1.5 2z" fill="#3a0a10"/><path d="M17 35v-2.5M20 35v-2.5M23 35v-2.5" stroke="#3a0a10" stroke-width="1.2"/></svg></button>
      <button class="sbtn gear" id="btnGear" aria-label="Trang bị" title="Trang bị"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l14 5v11c0 9-6 15-14 18C12 34 6 28 6 19V8z" fill="#3fa9ff" stroke="#0b2a50" stroke-width="1.8" stroke-linejoin="round"/><path d="M20 6.5l10.5 3.8V19c0 7-4.5 11.8-10.5 14.3C14 30.8 9.5 26 9.5 19v-8.7z" fill="#ffd34d"/><path d="M20 6.5V33.3C14 30.8 9.5 26 9.5 19v-8.7z" fill="#f2a33a"/><path d="M20 12l4 6-4 7-4-7z" fill="#ff4a8a" stroke="#7a1030" stroke-width="1.2"/><path d="M18.5 14.5l1.2-1.8" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></svg></button>
      <button class="sbtn dexb" id="btnDex" aria-label="Ngư Điển" title="Ngư Điển"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 9c6-2 12-1 17 3 5-4 11-5 17-3v23c-6-2-12-1-17 3-5-4-11-5-17-3z" fill="#fff6e0" stroke="#5a3a00" stroke-width="1.8" stroke-linejoin="round"/><path d="M20 12v23" stroke="#5a3a00" stroke-width="1.6"/><path d="M3 9v23" stroke="#c0392b" stroke-width="3"/><path d="M37 9v23" stroke="#c0392b" stroke-width="3"/><path d="M7 21c2-3.5 6-4 8.5-1-2.5 3-6.5 2.5-8.5 1zm8.5-1 2-1.6v3.2z" fill="#ff7a45" stroke="#7a2a00" stroke-width="1"/><path d="M23 18h10M23 22h8M23 26h10M7 27h8" stroke="#c9a76a" stroke-width="1.4" stroke-linecap="round"/><circle cx="9.5" cy="20.4" r=".8" fill="#2b1d17"/></svg><span class="badge" id="dexBadge"></span></button>
    </div>
    <div id="info" class="info hidden"></div>
    <div class="bottom">
      <div class="foods">
        <small>MỒI</small>
        <div class="row" id="foods"></div>
      </div>
      <div class="sep"></div>
      <div class="fishes"><small id="fishCount">CÁ</small><div class="fishlist" id="fishlist"></div></div>
    </div>
  </div>
  <div class="panel" id="breedPanel"></div>
  <div id="overlay"></div>
  <div id="toasts"></div>
  <div id="hint" class="hint">Chạm vào mặt nước để thả mồi · Chạm xu để nhặt</div>`),X(`#btnSettings`).onclick=()=>{Y(`click`),oh()},X(`#btnShopTop`).onclick=()=>{Y(`click`),km(`deco`)},X(`#btnArena`).onclick=()=>{Y(`click`),pm.openArena()},X(`#powChip`).onclick=()=>{Y(`click`),pm.openArena(`power`)},X(`#btnQuest`).onclick=()=>{Y(`click`),pm.openQuests()},X(`#btnCode`).onclick=()=>{Y(`click`),pm.openCode()},X(`#btnBreed`).onclick=()=>{Y(`click`),Zm()},X(`#btnBoss`).onclick=()=>{Y(`click`),pm.openBoss()},X(`#stamChip`).onclick=()=>{Y(`click`),pm.staminaInfo()},X(`#btnGear`).onclick=()=>{Y(`click`),Gm()},X(`#btnDex`).onclick=()=>{Y(`click`),pm.openDex()},X(`#ownerChip`).onclick=()=>Z(`Chủ hồ cấp ${cp(q.ownerXp)}. Cho ăn, nhặt xu và ấp trứng để lên cấp, mỗi cấp được 5 ngọc.`,{ms:3600}),setTimeout(()=>X(`#hint`)?.classList.add(`fade`),6e3),_m()}function gm(e,t){if(e.textContent===t)return;let n=e.textContent!==`0`&&e.textContent!==``;e.textContent=t,n&&(e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`))}function _m(){gm(X(`#coins`),am(q.coins)),gm(X(`#gems`),am(q.gems)),gm(X(`#teamPow`),am(Xf(q)));let e=cp(q.ownerXp);X(`#ownerLv`).textContent=e;let t=(e-1)**2*40,n=e**2*40;X(`#ownerXp`).style.width=Math.min(100,(q.ownerXp-t)/(n-t)*100)+`%`;let r=q.eggs.filter(e=>e.readyAt<=Date.now()).length;X(`#eggBadge`).textContent=r||``,X(`#eggBadge`).style.display=r?``:`none`,vm(),ym(),Sm(),X(`#breedPanel`).classList.contains(`open`)&&nh()}function vm(){X(`#foods`).innerHTML=Object.entries($f).filter(([e])=>q.food[e]>0||pm.food===e||e===`tep`).map(([e,t])=>`
    <button class="food ${pm.food===e?`on`:``}" data-k="${e}" aria-label="${t.name}">
      ${Gp(e,38)}<small class="cnt">${q.food[e]}</small>
    </button>`).join(``)+`<button class="food buy" id="btnShop" aria-label="Mua mồi" title="Mua mồi">+</button>`,X(`#foods`).querySelectorAll(`.food[data-k]`).forEach(e=>{e.onclick=()=>{Y(`click`),pm.food=e.dataset.k,vm()}}),X(`#btnShop`).onclick=()=>{Y(`click`),km(`food`)}}function ym(){X(`#fishCount`).textContent=`CÁ ${q.fish.length}/6`,X(`#fishlist`).innerHTML=q.fish.map(e=>{let t=e.hunger<25?`#ff6b57`:e.hunger<55?`#f2c14e`:`#3fbf8a`;return`<button class="fcard ${pm.selected===e.id?`on`:``}" data-id="${e.id}" style="--el:${K[e.el].color}">
      <img class="fthumb" src="${Qm(e)}" alt=""><b>${im(e.name)}</b><small>${K[e.el].name} · Lv ${tp(e.xp)}</small>${rp(e)===2?`<em class="ftag">Long</em>`:``}
      <span class="mini"><i style="width:${e.hunger}%;background:${t}"></i></span></button>`}).join(``),X(`#fishlist`).querySelectorAll(`.fcard`).forEach(e=>{e.onclick=()=>{Y(`click`),pm.select(e.dataset.id)}})}function bm(e,t,n){return`<div class="stat"><span>${e}</span><span class="mini big"><i style="width:${Math.max(0,Math.min(100,t))}%;background:${n}"></i></span></div>`}var xm=``;function Sm(){let e=X(`#info`),t=q.fish.find(e=>e.id===pm.selected);if(!t){e.classList.add(`hidden`),xm=``;return}let n=op[rp(t)+1],r=!!n&&tp(t.xp)>=n.lv&&q.coins>=n.coins&&q.gems>=n.gems,i=[t.id,t.name,Math.round(t.hunger),Math.round(t.happy),t.xp,t.form,r,JSON.stringify(t.equip)].join(`|`);if(i===xm&&!e.classList.contains(`hidden`))return;xm=i,e.classList.remove(`hidden`);let a=rp(t),o=tp(t.xp),s=Qf(t.stats),c=t.hunger<25?`Đói rồi! Chạm mặt nước để thả mồi.`:t.happy<40?`Hơi buồn, cho ăn Rong để vui lên.`:a===0?`Đang lớn, cho ăn thêm rồi tiến hóa để nhả xu.`:`Khỏe re, đang nhả xu cho bạn.`;e.innerHTML=`
    <div class="ihead"><img class="ithumb" src="${Qm(t)}" alt=""><div class="iname"><b>${im(t.name)} ${sm(t)}</b><p class="sub">${cm(t.el)} · Lv ${o} · <span style="color:${s.color}">${s.name}</span></p><p class="sub">${hf(t)} · ${ip[a]}</p></div><button class="x" id="infoClose" aria-label="Đóng">×</button></div>
    ${bm(`No`,t.hunger,t.hunger<25?`#e0533d`:`#f2a33a`)}
    ${bm(`Vui`,t.happy,`#3fbf8a`)}
    <p class="stats"><b class="ipow">⚔ Lực chiến ${am(Jf(t))}</b><br>${(({atk:e,def:t,hp:n})=>`Công ${e} · Thủ ${t} · Máu ${n}`)(Gf(t))}${Object.keys(t.equip||{}).length?` <span class="geq">+đồ</span>`:``}</p>
    <p class="mood">${c}</p>
    ${n?`<div class="evo"><span><b>Tiến hóa → ${ip[a+1]}</b><small>Cần Lv ${n.lv}</small><small class="cost">${om.coin}${n.coins}${n.gems?` `+om.gem+n.gems:``}</small></span><button class="btn btn-s btn-gold" id="infoEvo" ${r?``:`disabled`}>Tiến hóa</button></div>`:`<p class="evo max">Đã đạt dạng tối thượng</p>`}
    <div class="irow"><button class="btn btn-s btn-ghost" id="infoRename">Đổi tên</button><button class="btn btn-s btn-ghost" id="infoRelease">Thả về biển</button></div>`,X(`#infoClose`).onclick=()=>pm.select(null);let l=X(`#infoEvo`);l&&(l.onclick=()=>{Y(`click`),pm.evolve(t.id)}),X(`#infoRename`).onclick=()=>{let e=um(`<h2>Đổi tên cá</h2><label class="field">Tên mới<input id="nm" maxlength="18" value="${im(t.name)}"></label>`,[{label:`Hủy`,cls:`btn-ghost`},{label:`Lưu`,cls:`btn-gold`,fn:()=>{let n=X(`#nm`,e.el).value.trim();n&&(t.name=n,J(),_m())}}]);setTimeout(()=>X(`#nm`,e.el)?.focus(),50)},X(`#infoRelease`).onclick=()=>{let e=20+tp(t.xp)*10;um(`<h2>Thả ${im(t.name)} về biển?</h2><p>Con cá này sẽ rời hồ và không quay lại. Bạn nhận ${e} xu.</p>`,[{label:`Giữ lại`,cls:`btn-ghost`},{label:`Thả về biển`,cls:`btn-coral`,fn:()=>pm.release(t.id,e)}])}}var Cm=null,wm=(e,t)=>({...pp(Object.keys(K)[t%5]),sp:e,pattern:[`saddle`,`stripes`,`gradient`,`spots`,`plain`][t]}),Tm=e=>({el:e,genes:pp(e),sex:Math.random()<.5?`m`:`f`,price:ep[e]}),Em=e=>e.gems?om.gem+am(e.gems):om.coin+am(e.coins),Dm=(e,t=1)=>q.coins>=(e.coins||0)*t&&q.gems>=(e.gems||0)*t,Om=(e,t=!1)=>`<svg class="schest-svg" viewBox="0 0 64 56" width="60" height="52" aria-hidden="true">
  <rect x="6" y="22" width="52" height="28" rx="6" fill="#5b3415" stroke="#241205" stroke-width="2.5"/>
  <path d="M6 24C6 13 15 8 32 8s26 5 26 16z" fill="${e}" stroke="#241205" stroke-width="2.5"/>
  <rect x="6" y="21" width="52" height="6" fill="#ffd24a" stroke="#241205" stroke-width="2"/>
  <rect x="26" y="18" width="12" height="14" rx="3" fill="#ffe999" stroke="#241205" stroke-width="2"/>
  ${t?`<polygon points="32,20 36,25 32,30 28,25" fill="#ff3e9d"/>`:`<circle cx="32" cy="25" r="2.3" fill="#6b3d10"/>`}
  <path d="M15 13h14" stroke="rgba(255,255,255,.55)" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;function km(e=`deco`){Cm||=Object.keys(ep).map(Tm);let t=`all`,n=um(`
    <div class="shophead mainshophead">
      <h2>🛍 Cửa hàng</h2>
      <div class="tabs shoptabs">
        <button data-t="deco">Cá cảnh</button>
        <button data-t="food">Thức ăn</button>
        <button data-t="gear">Rương đồ</button>
        <button data-t="pet">Linh thú</button>
        <button data-t="bg">Phông nền</button>
        <button data-t="fish">Ngư chiến</button>
      </div>
      <div class="wallet2 shopwal"></div>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="shopbody2"></div>`,[],`shopm mainshopm`);X(`.mclose`,n.el).onclick=()=>{Y(`click`),n.close()};let r=X(`.shopbody2`,n.el),i=()=>{if(n.el.querySelectorAll(`.shoptabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.t===e)),X(`.shopwal`,n.el).innerHTML=`<span>${om.coin}${am(q.coins)}</span><span>${om.gem}${am(q.gems)}</span>`,e===`deco`){let e=(q.deco||[]).length,a=[[`all`,`Tất cả`,Xp.length],...[`thuong`,`hiem`,`suthi`].map(e=>[e,qp[e].name,Xp.filter(t=>Jp[t].rar===e).length])],o=Xp.filter(e=>t===`all`||Jp[e].rar===t);r.innerHTML=`
        <div class="sh-subbar">
          <div class="gtabs2">
            ${a.map(([e,n,r])=>`<button class="${t===e?`on`:``}" data-sdf="${e}">${n}<em>${r}</em></button>`).join(``)}
          </div>
          <div class="sh-subright">
            <span class="sh-pill">Hồ cá cảnh: <b>${e}/20</b></span>
            <button class="btn btn-s btn-purple" id="shGoBreed">🧬 Đi Lai Cá</button>
          </div>
        </div>
        <div class="sdeco-grid">
          ${o.map(t=>{let n=Jp[t],r=qp[n.rar],i=(q.deco||[]).filter(e=>e.k===t).length;return`<div class="scard deco" style="--el:${r.color}">
              <div class="scard-top">
                <span class="srar" style="background:${r.color}">${r.name}</span>
                ${i?`<span class="sown">Có ${i}</span>`:``}
              </div>
              <img class="sfish-img" src="${Qd(nm(t))}" alt="">
              <b>${n.name}</b>
              <small class="sdesc">${n.desc}</small>
              <span class="syield">${om.coin}+${r.coin} xu/đợt</span>
              <button class="btn btn-gold btn-s" data-d="${t}" ${Dm(n.price)&&e<20?``:`disabled`}>${e>=20?`Đầy hồ`:Em(n.price)}</button>
            </div>`}).join(``)}
        </div>`,r.querySelectorAll(`[data-sdf]`).forEach(e=>{e.onclick=()=>{Y(`click`),t=e.dataset.sdf,i()}}),X(`#shGoBreed`,r).onclick=()=>{Y(`click`),n.close(),Zm()},r.querySelectorAll(`[data-d]`).forEach(e=>{e.onclick=()=>{pm.buyDeco(e.dataset.d)&&i()}})}else if(e===`food`)r.innerHTML=`
        <div class="sh-subbar">
          <span class="muted">Chọn mồi ở thanh dưới hồ rồi chạm mặt nước để thả · Mồi cao cấp giúp cá vọt cấp & tiến hóa nhanh.</span>
        </div>
        <div class="sfood-grid">
          ${Object.entries($f).map(([e,t])=>{let n=t.cur===`gem`?{gems:t.price}:{coins:t.price};return`<div class="sfood-card" style="--fc:${t.color}">
              <div class="sfood-head">
                <div class="sfood-ico">${Gp(e,42)}</div>
                <div class="sfood-title">
                  <b>${t.name} <em>×${t.pack}</em></b>
                  <small>${t.desc}</small>
                </div>
                <span class="sown">Kho: <b>${am(q.food[e]||0)}</b></span>
              </div>
              <div class="sfood-stats">
                <span class="xp">⚡ +${t.xp} KN</span>
                <span>🍖 +${t.hunger} No</span>
                <span>😊 +${t.happy} Vui</span>
              </div>
              <button class="btn btn-gold btn-s" data-k="${e}" ${Dm(n)?``:`disabled`}>Mua · ${Em(n)}</button>
            </div>`}).join(``)}
        </div>`,r.querySelectorAll(`[data-k]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.k,n=$f[t],r=n.cur===`gem`?`gems`:`coins`;q[r]<n.price||(q[r]-=n.price,q.food[t]+=n.pack,pm.food=t,J(),Y(`buy`),_m(),Z(`Đã mua ${n.name} ×${n.pack}`),i())}});else if(e===`gear`)r.innerHTML=`
        <div class="sh-subbar">
          <span class="sh-tiers">Phẩm chất: ${gf.slice(0,6).map(e=>`<b style="color:${e.color}">${e.name}</b>`).join(` › `)}</span>
          <button class="btn btn-s btn-purple" id="shGoGear">🛡 Mở Trang Bị (${q.bag.length})</button>
        </div>
        <div class="schest-grid">
          ${Object.entries(bf).map(([e,t])=>{let n=!!t.price.gems,r=n?{gems:t.price.gems*5}:{coins:t.price.coins*5},i=n?3:1;return`<div class="schest-card ${n?`gem`:`wood`}" style="--cc:${t.color}">
              <div class="schest-top">
                <div class="schest-art">${Om(t.color,n)}</div>
                <div class="schest-info">
                  <h3>${t.name}</h3>
                  <small>Mở ngẫu nhiên 1 trong 5 món: Mũ, Giáp, Vũ khí, Bùa hoặc Cánh (ngẫu nhiên Ngũ hành).</small>
                  <div class="schest-previews">
                    ${Hm.map(e=>`<img src="${$d(e,i)}" width="26" height="26" alt="" title="${_f[e].name}">`).join(``)}
                  </div>
                </div>
              </div>
              <div class="schest-odds">
                ${t.odds.map(([e,t])=>`<span style="--tc:${gf[e].color}"><i></i>${gf[e].name} <b>${Math.round(t*100)}%</b></span>`).join(``)}
              </div>
              <div class="schest-acts">
                <button class="btn btn-s btn-gold" data-c="${e}" data-n="1" ${Dm(t.price,1)?``:`disabled`}>Mở 1 · ${Em(t.price)}</button>
                <button class="btn btn-s ${n?`btn-purple`:`btn-ghost`}" data-c="${e}" data-n="5" ${Dm(t.price,5)?``:`disabled`}>Mở ×5 · ${Em(r)}</button>
              </div>
            </div>`}).join(``)}
        </div>`,X(`#shGoGear`,r).onclick=()=>{Y(`click`),n.close(),Gm()},r.querySelectorAll(`[data-c]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.c,r=+e.dataset.n||1,a=bf[t];if(!Dm(a.price,r))return;q.coins-=(a.price.coins||0)*r,q.gems-=(a.price.gems||0)*r;let o=Array.from({length:r},()=>{let e=Hf(t);return q.bag.push(e),e});if(J(),Y(`hatch`),_m(),i(),r===1){let e=o[0];um(`<div class="reveal" style="--t:${gf[e.tier].color}">${jm(e,92)}<h2 style="color:${gf[e.tier].color}">${Sf(e)}</h2><p>Hệ <b style="color:${K[e.el].color}">${K[e.el].name}</b> · ${Nm(xf(e))}</p></div>`,[{label:`Mặc cho cá`,cls:`btn-ghost`,fn:()=>{n.close(),Gm(e.id)}},{label:`Cất vào túi`,cls:`btn-gold`}])}else{let e=[...o].sort((e,t)=>t.tier-e.tier)[0];um(`<div class="reveal" style="--t:${gf[e.tier].color}">
              <h2 style="color:${gf[e.tier].color}">Mở ${r} ${a.name}!</h2>
              <div class="sreveal-grid">${o.map(e=>`<div class="srv-item" style="--t:${gf[e.tier].color}">
                ${jm(e,48)}${Vm(e)}
                <b style="color:${gf[e.tier].color}">${_f[e.slot].name} ${gf[e.tier].name}</b>
                <small style="color:${K[e.el].color}">Hệ ${K[e.el].name}</small>
              </div>`).join(``)}</div>
            </div>`,[{label:`Mở Trang Bị`,cls:`btn-ghost`,fn:()=>{n.close(),Gm(e.id)}},{label:`Tuyệt vời!`,cls:`btn-gold`}])}}});else if(e===`pet`)r.innerHTML=`
        <div class="sh-subbar">
          <span class="muted">Linh thú bơi hộ vệ bên cạnh cá, tăng chỉ số phần trăm và tung kỹ năng phụ trợ trong chiến đấu.</span>
          <button class="btn btn-s btn-purple" id="shGoPet">🐾 Đeo Linh Thú</button>
        </div>
        <div class="spet-grid">
          ${Object.entries(zf).map(([e,t])=>{let n=(q.pets||[]).filter(t=>t===e).length;return`<div class="scard pet" style="--el:${t.color}">
              <div class="scard-top">
                <span class="spet-pwr">⚔ +${Kf[e]||150} LC</span>
                ${n?`<span class="sown">Có ${n}</span>`:``}
              </div>
              <img class="spet-img" src="${af(e)}" alt="">
              <b style="color:${t.color}">${t.name}</b>
              <span class="spet-bonus">${Bm(t.bonus)}</span>
              <small class="sdesc">${t.desc}</small>
              <button class="btn btn-gold btn-s" data-p="${e}" ${Dm(t.price)?``:`disabled`}>${Em(t.price)}</button>
            </div>`}).join(``)}
        </div>`,X(`#shGoPet`,r).onclick=()=>{Y(`click`),n.close(),Gm()},r.querySelectorAll(`[data-p]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.p,n=zf[t];Dm(n.price)&&(q.coins-=n.price.coins||0,q.gems-=n.price.gems||0,(q.pets||=[]).push(t),J(),Y(`buy`),_m(),i(),Z(`Đã sở hữu ${n.name}! Vào Trang bị → Linh thú để đeo cho cá.`,{ms:3400}))}});else if(e===`bg`)q.bgs||=[`tantich`],r.innerHTML=`
        <div class="sh-subbar">
          <span class="muted">Mở khóa một lần, đổi cảnh hồ thoải mái · Chạm vào hình thu nhỏ để <b>Xem thử</b> trực tiếp ngoài hồ.</span>
        </div>
        <div class="sbg-grid">
          ${Object.entries(rm).map(([e,t])=>{let n=q.bgs.includes(e),r=(q.bg||`tantich`)===e;return`<div class="bgc ${r?`on`:``} ${t.code?`zp`:``} ${e===`cantho`?`ct`:``}">
              <button type="button" class="bgprev bg-${e}" data-prev="${e}" title="Xem thử ${t.name}">
                <i></i><i></i><i></i>
                <span class="bgpeek">${r?`✓ Đang dùng`:`👁 Xem thử`}</span>
              </button>
              <b>${t.name}</b>
              <small>${t.desc}</small>
              ${r?`<button class="btn btn-s btn-ghost" disabled>✓ Đang dùng</button>`:n?`<button class="btn btn-s btn-purple" data-use="${e}">Sử dụng</button>`:t.code?`<button class="btn btn-s btn-ghost" data-code="1">🎁 Nhập code quà</button>`:`<button class="btn btn-s btn-gold" data-buy="${e}" ${Dm(t.price)?``:`disabled`}>${Em(t.price)}</button>`}
            </div>`}).join(``)}
        </div>`,r.querySelectorAll(`[data-use]`).forEach(e=>{e.onclick=()=>{Y(`click`),pm.setBg(e.dataset.use),i()}}),r.querySelectorAll(`[data-prev]`).forEach(e=>{e.onclick=()=>{Y(`click`),n.close(),pm.previewBg(e.dataset.prev)}}),r.querySelectorAll(`[data-code]`).forEach(e=>{e.onclick=()=>{Y(`click`),n.close(),pm.openCode()}}),r.querySelectorAll(`[data-buy]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.buy,n=rm[t].price;Dm(n)&&(q.coins-=n.coins||0,q.gems-=n.gems||0,q.bgs.push(t),Y(`buy`),pm.setBg(t),J(),_m(),Z(`Đã mở khóa phông nền ${rm[t].name}!`),i())}});else{let e=(e,t,n,r)=>`<div class="scard view ${r?`zpc`:``}" style="--el:${r?`#d4b06a`:n?K[n].color:`#6ec3ff`}">
        ${r?`<span class="drar zpt">ZELDA</span>`:``}
        <img class="sfish-img sm" src="${Qd({...e,zp:+!!r,form:1})}" alt="">
        <b>${t}</b>
        <small>${n?`Hệ `+K[n].name:`Đủ 5 hệ`}</small>
      </div>`;r.innerHTML=`
        <div class="sh-battlebanner">
          <div>
            <b>⚔ Ngư chiến không bán bằng xu · Đang nuôi ${q.fish.length}/6 con</b>
            <small>Ghép đôi <b>Cá cảnh</b> tại Lò Lai để ấp nở Ngư chiến chỉ số gốc cao (có cơ hội ra dòng <b>ZELDA PHONE</b> cực hiếm!).</small>
          </div>
          <div class="sh-bbtns">
            <button class="btn btn-s btn-gold" id="shFishToBreed">🧬 Đi Lai Cá</button>
            <button class="btn btn-s btn-ghost" id="shFishToDex">📖 Ngư Điển</button>
          </div>
        </div>
        <div class="sh-fishsec">
          <small class="sh-sec-t gold">★ 6 Siêu Ngư chiến ZELDA PHONE (+6% Lực chiến)</small>
          <div class="sfish-row6">${Object.values(mf).map(t=>e(t.genes,t.name,t.el,!0)).join(``)}</div>
        </div>
        <div class="sh-fishsec">
          <small class="sh-sec-t">5 Loài Ngư chiến Ngũ Hành (Lửa · Băng · Sấm · Mộc · Trăng)</small>
          <div class="sfish-row5">${Object.keys(ff).map((t,n)=>e(wm(t,n),ff[t],null,!1)).join(``)}</div>
        </div>`,X(`#shFishToBreed`,r).onclick=()=>{Y(`click`),n.close(),Zm()},X(`#shFishToDex`,r).onclick=()=>{Y(`click`),n.close(),pm.openDex()}}};n.el.querySelectorAll(`.shoptabs button`).forEach(t=>{t.onclick=()=>{Y(`click`),e=t.dataset.t,i()}}),i()}var Am={mu:`<path d="M4 16a8 8 0 0 1 16 0v3H4z"/><path d="M12 4v4" stroke-width="2.5"/><circle cx="12" cy="13" r="1.8" fill="#fff"/>`,giap:`<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M12 6v12M7 10h10" stroke="#fff" stroke-width="1.5" opacity=".55"/>`,vukhi:`<path d="M3 21L15 9" stroke-width="2.6"/><path d="M14 4v6h6" fill="none" stroke-width="2"/><path d="M13 3l8 8-4 1-5-5z"/>`,bua:`<circle cx="12" cy="5" r="3.2" fill="none" stroke-width="2"/><path d="M8 9h8l-1 12H9z"/><path d="M10 13h4M10 16h4" stroke="#fff" stroke-width="1.3" opacity=".6"/>`,canh:`<path d="M12 13C9 6 4 4 1 5c2 2 2 5 4 6-2 0-3 2-3 3 3 1 7 0 10-1z"/><path d="M12 13c3-7 8-9 11-8-2 2-2 5-4 6 2 0 3 2 3 3-3 1-7 0-10-1z"/>`,pet:`<circle cx="12" cy="13" r="4.5"/><circle cx="6.5" cy="8.5" r="2"/><circle cx="10.2" cy="6" r="2"/><circle cx="13.8" cy="6" r="2"/><circle cx="17.5" cy="8.5" r="2"/>`};function jm(e,t=40){let n=gf[e.tier].color,r=$d(e.slot,e.tier);return r?`<span class="gwrap"><img class="gi t${e.tier}" src="${r}" width="${t}" height="${t}" alt="" style="color:${n}">${e.plus?`<em class="plus">+${e.plus}</em>`:``}${e.set?`<em class="setd" style="background:${If[e.set].color}" title="${If[e.set].name}"></em>`:``}</span>`:`<svg class="gi t${e.tier}" viewBox="0 0 24 24" width="${t}" height="${t}" style="color:${n}" fill="currentColor" stroke="currentColor" aria-hidden="true">${Am[e.slot]}</svg>`}var Mm=(e,t=24)=>`<svg class="gghost" viewBox="0 0 24 24" width="${t}" height="${t}" fill="currentColor" stroke="currentColor" aria-hidden="true">${Am[e]||``}</svg>`,Nm=e=>Object.entries(e).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${t}`).join(` · `),Pm=e=>e.tier===6?`<span class="wnote">👑 +${Tf*100}% Công, Thủ, Máu · Còn ${Of(e)}</span>`:``,Fm=e=>40*(e.tier+1)**2+30*(e.plus||0)**2,Im=e=>(q.pets||[]).filter(t=>t===e).length-q.fish.filter(t=>t.pet===e).length,Lm=null;function Rm(e,t){let n=e.querySelector(`.ginsp-head`);n&&(n.style.setProperty(`--fl`,t),n.classList.remove(`flash`),n.offsetWidth,n.classList.add(`flash`))}function zm(e,t){let n={...e.equip||{},[t.slot]:t};return Jf({...e,equip:n})}var Bm=e=>Object.entries(e).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${Math.round(t*100)}%`).join(`, `),Vm=e=>e.el?`<em class="eld" style="background:${K[e.el].color}" title="Hệ ${K[e.el].name}"></em>`:``,Hm=Object.keys(_f);function Um(e){let t=[...new Set(q.pets||[])];return t.length?`<div class="gpet-box">
    <div class="gpet-top">
      <b>🐾 Chọn Linh thú đồng hành</b>
      ${e.pet?`<button class="btn btn-s btn-ghost" data-pk="none">Cất linh thú</button>`:`<small class="muted">Chạm vào Linh thú bên dưới để đeo</small>`}
    </div>
    <div class="petpick">${t.map(t=>{let n=Im(t)+ +(e.pet===t),r=e.pet===t;return`<button class="ppk ${r?`on`:``}" data-pk="${t}" ${n>0?``:`disabled`} style="--t:${zf[t].color}">
        <img src="${af(t)}" alt="">
        <b>${zf[t].name} ${r?`<em>Đang đeo</em>`:`<em class="cnt">Còn ${n}</em>`}</b>
        <small>${zf[t].desc}</small>
      </button>`}).join(``)}</div>
  </div>`:`<div class="ginsp-empty">
      <div><b>Chưa sở hữu Linh thú</b><small>Linh thú bơi theo hỗ trợ cá chiến đấu và tăng mạnh Lực chiến.</small></div>
      <button class="btn btn-s btn-gold" data-gshop="pet">Mua Linh thú →</button>
    </div>`}function Wm(e){return`<div class="gbonus-pills">${Ff(e).map(e=>{let t=[...e.tiers].reverse().find(t=>e.have>=t.need),n=e.tiers.find(t=>e.have<t.need),r=e.tiers.map(e=>`${e.need} món: ${Bm(e.b)}`).join(` | `),i=t?`✓ ${Bm(t.b)}`:n?`(${n.need} món: ${Bm(n.b)})`:``;return`<div class="gbpill ${t?`on`:``}" style="--c:${e.color}" title="${im(r)}">
      <span class="gbname"><i></i>${im(e.name.replace(`Cộng hưởng hệ `,`Hệ `))} <b>${e.have}/5</b></span>
      <small>${i}</small>
    </div>`}).join(``)}</div>`}function Gm(e){if(!q.fish.length)return;Lm=q.fish.find(e=>e.id===(pm.selected||Lm))?.id||q.fish[0].id;let t=e?{where:`bag`,id:e}:null,n=e&&q.bag.find(t=>t.id===e)?.slot||`all`,r=um(`
    <div class="shophead gearhead">
      <h2>🛡 Trang bị</h2>
      <div class="fpick"></div>
      <div class="wallet2 gearwal"></div>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="gearbody2"></div>`,[],`shopm gearm`);X(`.mclose`,r.el).onclick=()=>{Y(`click`),r.close()};let i=(e,r)=>{if(r===`pet`){let r=!!e.pet,i=t?.where===`pet`||n===`pet`;return`<button class="gslot2 pet ${r?`filled`:`empty`} ${i?`on`:``}" data-pet="1" style="--t:${r?zf[e.pet].color:`#3a788c`}">
        <span class="gsico">${r?`<img src="${af(e.pet)}" width="34" height="34" alt="">`:Mm(`pet`,22)+`<i>+</i>`}</span>
        <small>${r?zf[e.pet].name.split(` `)[0]:`Linh thú`}</small>
      </button>`}let i=_f[r],a=e.equip[r],o=!a&&q.bag.some(e=>e.slot===r),s=t?.where===`fish`&&t.id===r||!a&&n===r;return`<button class="gslot2 ${a?`t`+a.tier+` filled`:`empty`} ${s?`on`:``} ${o?`avail`:``}" data-s="${r}" style="--t:${a?gf[a.tier].color:`#3a788c`}">
      <span class="gsico">${a?jm(a,34)+Vm(a):Mm(r,22)+(o?`<i class="dot-av">!</i>`:`<i>+</i>`)}</span>
      <small>${i.name}</small>
    </button>`},a=()=>{let e=q.fish.find(e=>e.id===Lm)||q.fish[0];Lm=e.id,X(`.gearwal`,r.el).innerHTML=`<span>${om.coin}${am(q.coins)}</span><span>${om.gem}${am(q.gems)}</span>`,X(`.fpick`,r.el).innerHTML=q.fish.map(t=>{let n=Object.keys(t.equip||{}).length+ +!!t.pet;return`<button class="fpbtn ${t.id===e.id?`on`:``}" data-f="${t.id}" style="--el:${K[t.el].color}">
        <img src="${Qm(t)}" alt="">
        <span><b>${im(t.name)}</b><small>Lv${tp(t.xp)} · ${n}/6</small></span>
      </button>`}).join(``);let o=q.bag.filter(e=>n===`all`||e.slot===n).sort((t,n)=>(n.el===e.el)-(t.el===e.el)||zm(e,n)-zm(e,t)||n.tier-t.tier||(n.plus||0)-(t.plus||0)),s=t?.where===`bag`?q.bag.find(e=>e.id===t.id):t?.where===`fish`?e.equip[t.id]:null;if(!s&&t?.where!==`pet`){if(t=null,n===`pet`)t={where:`pet`};else if(n!==`all`&&e.equip[n])t={where:`fish`,id:n},s=e.equip[n];else if(o.length)t={where:`bag`,id:o[0].id},s=o[0];else{let n=Hm.find(t=>e.equip[t]);n&&(t={where:`fish`,id:n},s=e.equip[n])}}let c=Gf(e),l=sp(e),u=Jf(e),d=s&&yf[s.tier],f=d&&q.coins>=d.coins&&q.gems>=(d.gems||0),p=Object.keys(e.equip||{}).length>0||!!e.pet,m=[...new Set(q.pets||[])].reduce((e,t)=>e+Math.max(0,Im(t)),0),h=[[`all`,`Tất cả`,q.bag.length],...Hm.map(e=>[e,_f[e].name,q.bag.filter(t=>t.slot===e).length]),[`pet`,`Linh thú`,(q.pets||[]).length]],g;g=n===`pet`?Um(e):o.length?`<div class="gbag-grid">${o.map(n=>{let r=zm(e,n)-u;return`<button class="gitem2 t${n.tier} ${t?.where===`bag`&&t.id===n.id?`on`:``} ${n.el===e.el?`match`:``}" data-b="${n.id}" style="--t:${gf[n.tier].color}" title="${im(Sf(n))}">
          ${jm(n,42)}${Vm(n)}
          ${r>0?`<em class="gup">▲</em>`:``}
        </button>`}).join(``)}</div>`:`<div class="gbag-empty">
        <p class="muted">${n===`all`?`Túi trang bị đang trống. Mở rương hoặc đánh Boss để săn đồ mới!`:`Chưa có ${_f[n].name} nào trong túi đồ.`}</p>
        <button class="btn btn-s btn-gold" data-gshop="gear">Mở Rương Trang Bị →</button>
      </div>`;let _;if(n===`pet`||t?.where===`pet`)_=n===`pet`?`<div class="ginsp-tip"><span>💡 Linh thú mỗi con chỉ đi theo 1 cá cùng lúc (${m} con đang rảnh).</span><button class="btn btn-s btn-ghost" data-gshop="pet">Cửa hàng Linh thú</button></div>`:Um(e);else if(s){let n=s.el===e.el,r=xf(s),i=t.where===`bag`?zm(e,s)-u:0,a=Cf(s),o=wf(s),c=(s.plus||0)<10&&q.coins>=a&&q.gems>=o;_=`
        <div class="ginsp-head" style="--t:${gf[s.tier].color}">
          <div class="ginsp-ico">${jm(s,48)}${Vm(s)}</div>
          <div class="ginsp-meta">
            <div class="ginsp-title">
              <b style="color:${gf[s.tier].color}">${Sf(s)}</b>
              <span class="gloc ${t.where}">${t.where===`fish`?`Đang mặc`:`Trong túi`}</span>
              ${t.where===`bag`?`<span class="gdp ${i>0?`up`:i<0?`dn`:``}">${i>0?`▲ +${am(i)}`:i<0?`▼ ${am(i)}`:`= 0`} Lực chiến</span>`:``}
            </div>
            <div class="ginsp-sub">
              ${s.el?`<span class="gtag" style="--c:${K[s.el].color}">Hệ ${K[s.el].name}${n?` (+${Math.round(jf*100)}%)`:``}</span>`:``}
              ${s.set?`<span class="gtag" style="--c:${If[s.set].color}">${If[s.set].name}</span>`:``}
              <span class="gstats-line">${Object.entries(r).map(([e,t])=>{let r=n?Math.round(t*(1+jf)):t;return`<b>${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${r}</b>`}).join(` · `)}</span>
            </div>
            ${Pm(s)}
          </div>
        </div>
        <div class="ginsp-acts">
          ${t.where===`bag`?`<button class="btn btn-s btn-green" data-a="wear">${e.equip[s.slot]?`⇄ Thay vào`:`✓ Mặc vào`}</button>`:`<button class="btn btn-s btn-ghost" data-a="off">Tháo ra</button>`}
          ${(s.plus||0)<10?`<button class="btn btn-s btn-purple" data-a="enh" ${c?``:`disabled`}>Cường hóa +${(s.plus||0)+1} · ${om.coin}${am(a)}${o?` `+om.gem+o:``}</button>`:`<span class="gmax">★ Đã +10</span>`}
          ${d?`<button class="btn btn-s btn-gold" data-a="up" ${f?``:`disabled`}>Lên ${gf[s.tier+1].name} · ${om.coin}${am(d.coins)}${d.gems?` `+om.gem+d.gems:``}</button>`:s.tier<6?`<span class="gmax">★ Bậc tối đa</span>`:``}
          ${t.where===`bag`&&!s.exp?`<button class="btn btn-s btn-ghost gsell" data-a="sell" title="Bán món đồ này">Bán +${am(Fm(s))}</button>`:``}
        </div>`}else _=`<div class="ginsp-tip"><span>Chạm vào ô trang bị trên cá hoặc món đồ trong túi để xem chỉ số & cường hóa.</span></div>`;X(`.gearbody2`,r.el).innerHTML=`
      <div class="gdoll" style="--aura:${l.aura||K[e.el].color};--el:${K[e.el].color}">
        <div class="gdoll-stage">
          <div class="gdoll-col">
            ${[`mu`,`giap`,`vukhi`].map(t=>i(e,t)).join(``)}
          </div>
          <div class="gdoll-center">
            <div class="gdoll-portrait">
              <img src="${Qd(l,l.glow)}" alt="">
            </div>
            <b class="gdoll-name">${im(e.name)}</b>
            <small class="gdoll-sub"><span style="color:${K[e.el].color}">Hệ ${K[e.el].name}</span> · ${ip[rp(e)]}</small>
            <div class="gdpow">⚔ ${am(u)}</div>
            <div class="gdstats">
              <span><small>Công</small><b>${am(c.atk)}</b></span>
              <span><small>Thủ</small><b>${am(c.def)}</b></span>
              <span><small>Máu</small><b>${am(c.hp)}</b></span>
            </div>
          </div>
          <div class="gdoll-col">
            ${[`bua`,`canh`,`pet`].map(t=>i(e,t)).join(``)}
          </div>
        </div>
        ${Wm(e)}
        <div class="gdoll-acts">
          <button class="btn btn-s btn-gold" id="gAutoEquip">⚡ Mặc nhanh tối ưu</button>
          <button class="btn btn-s btn-ghost" id="gStripAll" ${p?``:`disabled`}>Tháo hết</button>
        </div>
      </div>

      <div class="gright">
        <div class="gtabs2">
          ${h.map(([e,t,r])=>`<button class="${n===e?`on`:``}" data-ft="${e}">${t}<em>${r}</em></button>`).join(``)}
        </div>
        <div class="gbag-wrap">
          ${g}
        </div>
        <div class="ginsp">
          ${_}
        </div>
      </div>`,r.el.querySelectorAll(`[data-f]`).forEach(e=>{e.onclick=()=>{Y(`click`),Lm=e.dataset.f,t=null,a()}}),r.el.querySelectorAll(`[data-ft]`).forEach(e=>{e.onclick=()=>{Y(`click`),n=e.dataset.ft,t=n===`pet`?{where:`pet`}:null,a()}}),r.el.querySelectorAll(`[data-s]`).forEach(r=>{r.onclick=()=>{Y(`click`);let i=r.dataset.s;n=i,t=e.equip[i]?{where:`fish`,id:i}:null,a()}}),r.el.querySelectorAll(`[data-b]`).forEach(e=>{e.onclick=()=>{Y(`click`),t={where:`bag`,id:e.dataset.b},a()}});let v=r.el.querySelector(`[data-pet]`);v&&(v.onclick=()=>{Y(`click`),n=`pet`,t={where:`pet`},a()}),r.el.querySelectorAll(`[data-gshop]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.gshop;Y(`click`),r.close(),km(t)}}),r.el.querySelectorAll(`[data-pk]`).forEach(t=>{t.onclick=()=>{let n=t.dataset.pk;e.pet=n===`none`?null:n,Y(n===`none`?`click`:`pet`),pm.restyle(e.id),J(),_m(),a()}}),X(`#gAutoEquip`,r.el).onclick=()=>{let n=0;for(let t of Hm){let r=q.bag.filter(e=>e.slot===t);if(!r.length)continue;let i=null,a=Jf(e);for(let t of r){let n=zm(e,t);n>a&&(a=n,i=t)}i&&(q.bag=q.bag.filter(e=>e!==i),e.equip[t]&&q.bag.push(e.equip[t]),e.equip[t]=i,n++)}if(!e.pet){let t=[...new Set(q.pets||[])].filter(e=>Im(e)>0),r=null,i=Jf(e);for(let n of t){let t=Jf({...e,pet:n});t>i&&(i=t,r=n)}r&&(e.pet=r,n++)}n>0?(Y(`equip`),pm.restyle(e.id),J(),_m(),t=null,a(),Z(`Đã mặc nhanh ${n} trang bị mạnh nhất cho ${e.name}!`)):(Y(`click`),Z(`${e.name} đang mặc bộ tối ưu nhất hiện có.`))},X(`#gStripAll`,r.el).onclick=()=>{if(p){for(let t of Hm)e.equip[t]&&(q.bag.push(e.equip[t]),delete e.equip[t]);e.pet=null,Y(`click`),pm.restyle(e.id),J(),_m(),t=null,a(),Z(`Đã tháo toàn bộ trang bị của ${e.name} vào túi.`)}},r.el.querySelectorAll(`[data-a]`).forEach(n=>{n.onclick=()=>{if(!s)return;let i=n.dataset.a;if(i===`wear`)q.bag=q.bag.filter(e=>e!==s),e.equip[s.slot]&&q.bag.push(e.equip[s.slot]),e.equip[s.slot]=s,t={where:`fish`,id:s.slot},Y(`equip`),pm.restyle(e.id);else if(i===`off`)delete e.equip[s.slot],q.bag.push(s),t={where:`bag`,id:s.id},Y(`click`),pm.restyle(e.id);else if(i===`up`){if(!f)return;q.coins-=d.coins,q.gems-=d.gems||0,s.tier++,Y(`levelup`),Z(`Nâng bậc thành công: ${Sf(s)}!`),Rm(r.el,gf[s.tier].color),t.where===`fish`&&pm.restyle(e.id)}else if(i===`enh`){let n=Cf(s),i=wf(s);if(q.coins<n||q.gems<i){Z(`Chưa đủ xu hoặc ngọc.`);return}q.coins-=n,q.gems-=i,Af(s),pm.track(`enh`),Y(`enhance`),Z(`Cường hóa thành công: +${s.plus}!`),Rm(r.el,`#ffe27a`),t.where===`fish`&&pm.restyle(e.id)}else i===`sell`&&(q.bag=q.bag.filter(e=>e!==s),q.coins+=Fm(s),t=null,Y(`coin`));J(),_m(),a()}})};a()}var Km=null,qm=null,Jm=`all`,Ym={thuong:0,hiem:1,suthi:2,huyen:3},Xm={thuong:`Thường`,hiem:`Hiếm`,suthi:`Sử thi`,huyen:`Huyền thoại`,fish:`Ngư chiến`};function Zm(){pm.select(null),X(`#breedPanel`).classList.add(`open`),nh()}var Qm=e=>{let t=sp(e);return Qd(t,t.glow)},$m=e=>Qd(nm(e.k)),eh={thuong:`#cfd8de`,hiem:`#6ec3ff`,suthi:`#c48bff`,huyen:`#ffcf3a`,fish:`#ff6a4a`};function th(e,t){let n=t===`dad`,r=n&&Jm===`m`||!n&&Jm===`f`;if(!e)return`<button type="button" class="br-pcard empty ${t} ${r?`focus`:``}" data-focus-sex="${n?`m`:`f`}">
      <span class="br-role ${n?`m`:`f`}">${n?om.male:om.female} ${n?`CÁ BỐ`:`CÁ MẸ`}</span>
      <div class="br-ghost">${n?`♂`:`♀`}</div>
      <small>Chạm chọn cá ${n?`đực`:`cái`}</small>
    </button>`;let i=Jp[e.k],a=qp[i.rar];return`<button type="button" class="br-pcard filled ${t}" data-clear="${t}" style="--el:${a.color}" title="Chạm để bỏ chọn ${i.name}">
    <span class="br-role ${n?`m`:`f`}">${n?om.male:om.female} ${n?`BỐ`:`MẸ`}</span>
    <span class="br-rar" style="background:${a.color}">${a.name}</span>
    <img src="${$m(e)}" alt="">
    <b>${i.name}</b>
    <small>${om.coin}+${a.coin}/đợt · Bỏ chọn ×</small>
  </button>`}function nh(){let e=X(`#breedPanel`),t=q.deco||[],n=t.filter(e=>e.sex===`m`),r=t.filter(e=>e.sex===`f`),i=n.find(e=>e.id===Km)||null,a=r.find(e=>e.id===qm)||null;Km&&!i&&(Km=null),qm&&!a&&(qm=null);let o=Vf(q),s=q.eggs.length>=o,c=q.coins<300,l=n.length>0&&r.length>0,u;if(i&&a){let e=em(i.k,a.k),t=Object.entries(e.deco).sort((e,t)=>t[1]-e[1]).map(([e,t])=>({k:e,p:t,D:Jp[e]})),n=e=>(e<.01?(e*100).toFixed(1):Math.round(e*100))+`%`;u=`
      <div class="br-odds">
        <div class="orow3 fishodd">
          <span class="oi">⚔</span>
          <div><b>Ngư chiến (có dòng ZELDA)</b><small>Chỉ số gốc cao · ấp ${$p.fish/60} giờ</small></div>
          <em>${n(e.fish)}</em>
        </div>
        <div class="br-olist">
          ${t.map(({k:e,p:t,D:r})=>{let i=q.decoDex?.[e],a=$p[r.rar]<60?$p[r.rar]+`p`:$p[r.rar]/60+`h`;return`<div class="orow3" style="--c:${qp[r.rar].color}">
              <img src="${Qd(nm(e))}" class="${i?``:`unk`}" alt="">
              <div><b>${i||!r.lai?r.name:`??? (Loài mới)`}</b><small>${qp[r.rar].name}${r.lai?` · Chỉ lai`:``} · ${a}</small></div>
              <em>${n(t)}</em>
            </div>`}).join(``)}
        </div>
      </div>`}else u=`
      <div class="br-guide">
        <div class="heart on" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3.2 1.7-2 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z"/></svg></div>
        <b>Ghép đôi 1 Đực + 1 Cái</b>
        <p>Ấp nở <b>11 loài cá cảnh bí ẩn</b> hoặc <b>Ngư chiến & Siêu cá ZELDA</b>. Bố mẹ càng hiếm, tỉ lệ ra Ngư chiến càng cao!</p>
      </div>`;let d=l?!i||!a?`Chọn đủ bố & mẹ hoặc bấm Ghép nhanh`:s?`Lò ấp đã đầy — mở trứng hoặc thêm ô`:c?`Cần 300 xu để lai`:`Sẵn sàng lai tạo trứng mới!`:t.length?`Cần có đủ cả cá đực (${n.length}) và cá cái (${r.length})`:`Chưa có cá cảnh để ghép đôi`,f=[...t].filter(e=>Jm===`all`||e.sex===Jm).sort((e,t)=>(Ym[Jp[t.k]?.rar]||0)-(Ym[Jp[e.k]?.rar]||0)||(e.sex>t.sex?1:-1)),p=f.length?`<div class="br-pgrid">${f.map(e=>{let t=e.id===Km||e.id===qm,n=Jp[e.k],r=qp[n.rar];return`<button type="button" class="br-pick ${t?`on`:``}" data-id="${e.id}" style="--el:${r.color}" aria-pressed="${t}">
        <span class="br-sex ${e.sex}">${e.sex===`m`?om.male:om.female}</span>
        <span class="br-pkrar" style="color:${r.color}">${r.name}</span>
        <img src="${$m(e)}" alt="">
        <b>${n.name}</b>
      </button>`}).join(``)}</div>`:`<div class="gbag-empty">
        <p class="muted">${t.length?`Chưa có cá cảnh ${Jm===`m`?`đực (♂)`:`cái (♀)`} trong hồ.`:`Hồ chưa có cá cảnh nào để lai giống.`}</p>
        <button type="button" class="btn btn-s btn-gold" id="brBuyDeco">🛍 Mua Cá Cảnh →</button>
      </div>`,m=q.eggs.map(e=>{let t=e.readyAt-Date.now(),n=t<=0,r=e.total||72e5,i=Math.max(0,Math.min(100,100-t/r*100)),a=e.ca||K[e.pa]?.color||`#fff`,o=e.cb||K[e.pb]?.color||`#fff`,s=eh[e.rar]||`#f6efff`;return`<button type="button" class="eggc eggc2 ${n?`ready`:``} r-${e.rar||`fish`}" data-e="${e.id}" style="--g:${s}">
      <svg viewBox="0 0 40 48" class="eggi" aria-hidden="true"><path d="M20 2C31 2 37 22 37 30c0 10-7.6 16-17 16S3 40 3 30C3 22 9 2 20 2Z" fill="#f6efff" stroke="${s}" stroke-width="3"/><circle cx="14" cy="24" r="5" fill="${a}"/><circle cx="26" cy="32" r="6" fill="${o}"/></svg>
      ${n?`<div class="egg-txt"><b>Nở ngay!</b><small>${Xm[e.rar]||`Trứng quý`}</small></div>`:`<div class="egg-txt"><b class="t" data-t="${e.readyAt}" data-tot="${r}">${rh(t)}</b><i><b style="width:${i}%"></b></i><small>⚡ Tăng tốc</small></div>`}
    </button>`}).join(``)+Array.from({length:Math.max(0,o-q.eggs.length)},()=>`<div class="eggc eggc2 empty"><span>Ô trống</span></div>`).join(``)+(Bf[o+1]?`<button type="button" class="eggc eggc2 lock" id="buySlot"><b>+ Ô ấp</b><small>${om.gem}${Bf[o+1]}</small></button>`:``);e.innerHTML=`
    <div class="modal shopm breedm">
      <div class="shophead breedhead">
        <h2>🧬 Lai cá cảnh</h2>
        <span class="sh-pill">Lò ấp: <b>${q.eggs.length}/${o}</b></span>
        <span class="sh-pill">Cá cảnh: <b>${t.length}/20</b></span>
        <div class="sp"></div>
        <button type="button" class="btn btn-s btn-ghost" id="brOpenShop">🛍 Mua cá cảnh</button>
        <div class="wallet2 shopwal">
          <span>${om.coin}${am(q.coins)}</span>
          <span>${om.gem}${am(q.gems)}</span>
        </div>
        <button type="button" class="x mclose" id="breedBack" aria-label="Đóng">×</button>
      </div>

      <div class="breedbody2">
        <div class="br-left">
          <div class="br-stage">
            <div class="br-couple">
              ${th(i,`dad`)}
              <div class="br-mid">${u}</div>
              ${th(a,`mom`)}
            </div>
            <div class="br-actions">
              <button type="button" class="btn btn-s btn-ghost" id="brAutoPair" ${l?``:`disabled`} title="Tự chọn 1 cá đực & 1 cá cái hiếm nhất">⚡ Ghép nhanh</button>
              <button type="button" class="btn btn-s btn-purple br-gobtn" id="doBreed" ${!i||!a||s||c?`disabled`:``}>🧬 Lai ngay · ${om.coin}300</button>
              <small class="br-why">${d}</small>
            </div>
          </div>

          <div class="br-incub">
            <div class="br-inchead"><b>🥚 Lò ấp trứng</b><small>${q.eggs.length}/${o} ô</small></div>
            <div class="br-egrid">${m}</div>
          </div>
        </div>

        <div class="br-right">
          <div class="gtabs2">
            <button type="button" class="${Jm===`all`?`on`:``}" data-bsf="all">Tất cả<em>${t.length}</em></button>
            <button type="button" class="${Jm===`m`?`on`:``}" data-bsf="m">♂ Đực<em>${n.length}</em></button>
            <button type="button" class="${Jm===`f`?`on`:``}" data-bsf="f">♀ Cái<em>${r.length}</em></button>
          </div>
          <div class="br-listwrap">
            ${p}
          </div>
        </div>
      </div>
    </div>`,e.onpointerdown=t=>{t.target===e&&(Y(`click`),e.classList.remove(`open`))},X(`#breedBack`,e).onclick=()=>{Y(`click`),e.classList.remove(`open`)};let h=()=>{Y(`click`),e.classList.remove(`open`),km(`deco`)};X(`#brOpenShop`,e).onclick=h;let g=X(`#brBuyDeco`,e);g&&(g.onclick=h),e.querySelectorAll(`[data-bsf]`).forEach(e=>{e.onclick=()=>{Y(`click`),Jm=e.dataset.bsf,nh()}}),e.querySelectorAll(`[data-focus-sex]`).forEach(e=>{e.onclick=()=>{Y(`click`),Jm=e.dataset.focusSex,nh()}}),X(`#brAutoPair`,e).onclick=()=>{if(!l)return;let e=[...n].sort((e,t)=>(Ym[Jp[t.k]?.rar]||0)-(Ym[Jp[e.k]?.rar]||0))[0],t=[...r].sort((e,t)=>(Ym[Jp[t.k]?.rar]||0)-(Ym[Jp[e.k]?.rar]||0))[0];Km=e.id,qm=t.id,Y(`click`),nh()},e.querySelectorAll(`.br-pick`).forEach(e=>{e.onclick=()=>{Y(`click`);let n=t.find(t=>t.id===e.dataset.id);n&&(n.sex===`m`?Km=Km===n.id?null:n.id:qm=qm===n.id?null:n.id,nh())}}),e.querySelectorAll(`[data-clear]`).forEach(e=>{e.onclick=()=>{Y(`click`),e.dataset.clear===`dad`?Km=null:qm=null,nh()}});let _=X(`#buySlot`,e);_&&(_.onclick=()=>{let e=Bf[o+1];um(`<h2>Mở thêm ô ấp?</h2><p>Ô ấp thứ ${o+1} giúp bạn ấp nhiều trứng cùng lúc.</p>`,[{label:`Thôi`,cls:`btn-ghost`},{label:`Mở · ${e} ngọc`,cls:`btn-purple`,fn:()=>{q.gems<e?Z(`Chưa đủ ngọc.`):(q.gems-=e,q.eggSlots=o+1,J(),Y(`levelup`),_m(),nh())}}])});let v=X(`#doBreed`,e);v&&(v.onclick=()=>{pm.breed(i,a)&&nh()}),e.querySelectorAll(`.eggc[data-e]`).forEach(e=>{e.onclick=()=>{let t=q.eggs.find(t=>t.id===e.dataset.e);if(!t)return;if(t.readyAt<=Date.now()){pm.hatch(t);return}let n=Math.max(5,Math.ceil((t.readyAt-Date.now())/18e5)*2);um(`<h2>Tăng tốc ấp trứng</h2><p>Còn ${rh(t.readyAt-Date.now())}. Chọn cách ấp nhanh:</p>`,[{label:`Thôi`,cls:`btn-ghost`},{label:`-30 phút · 150 xu`,cls:`btn-gold`,fn:()=>{q.coins<150?Z(`Chưa đủ xu.`):(q.coins-=150,t.readyAt-=18e5,J(),Y(`coin`),_m(),t.readyAt<=Date.now()?pm.hatch(t):nh())}},{label:`Nở ngay · ${n} ngọc`,cls:`btn-purple`,fn:()=>{q.gems<n?Z(`Chưa đủ ngọc. Lên cấp chủ hồ để nhận thêm ngọc.`):(q.gems-=n,t.readyAt=Date.now(),J(),pm.hatch(t))}}])}})}var rh=e=>{let t=Math.floor(e/36e5),n=Math.floor(e%36e5/6e4),r=Math.floor(e%6e4/1e3);return t+`:`+String(n).padStart(2,`0`)+`:`+String(r).padStart(2,`0`)};function ih(){let e=X(`#breedPanel`);if(!e.classList.contains(`open`))return;let t=!1;e.querySelectorAll(`.eggc .t`).forEach(e=>{let n=+e.dataset.t-Date.now();if(n<=0){t=!0;return}e.textContent=rh(n);let r=e.parentElement.querySelector(`i b`);r&&(r.style.width=Math.max(0,100-n/(+e.dataset.tot||72e5)*100)+`%`)}),t&&nh()}function ah(){Km=qm=null}function oh(){let e=um(`<h2>Cài đặt</h2>
    <label class="toggle"><input type="checkbox" id="optSound" ${q.settings.sound?`checked`:``}> Tiếng hiệu ứng</label>
    <label class="toggle"><input type="checkbox" id="optMusic" ${q.settings.music?`checked`:``}> Nhạc nền</label>
    <label class="toggle"><input type="checkbox" id="optLow" ${q.settings.low?`checked`:``}> Tiết kiệm pin (giảm hiệu ứng)</label>
    <p class="muted">Phiên bản ${Bp}${pm.appInfo.name?` · app `+pm.appInfo.name:``}</p>`,[{label:`Nhập code`,cls:`btn-ghost`,fn:()=>pm.openCode()},{label:`Kiểm tra cập nhật`,cls:`btn-ghost`,fn:()=>pm.checkUpdate(!0)},{label:`Xong`,cls:`btn-gold`}]);X(`#optSound`,e.el).onchange=e=>{q.settings.sound=e.target.checked,J()},X(`#optMusic`,e.el).onchange=e=>{q.settings.music=e.target.checked,J(),zp()},X(`#optLow`,e.el).onchange=e=>{q.settings.low=e.target.checked,J(),pm.applyQuality()}}function sh(e,t,n,r=`#ffd34d`){let i=document.createElement(`div`);i.className=`float`,i.style.left=e+`px`,i.style.top=t+`px`,i.style.color=r,i.textContent=n,document.body.appendChild(i),setTimeout(()=>i.remove(),1100)}var ch=`__capgo_keep_url_path_after_reload`,lh=`__capgo_history_stack__`,uh=100;if(typeof window<`u`&&typeof document<`u`&&typeof history<`u`){let e=window;if(!e.__capgoHistoryPatched){e.__capgoHistoryPatched=!0;let t=()=>{try{if(e.__capgoKeepUrlPathAfterReload)return!0}catch{}try{return window.localStorage.getItem(ch)===`1`}catch{return!1}},n=()=>{try{let e=window.sessionStorage.getItem(lh);if(!e)return{stack:[],index:-1};let t=JSON.parse(e);return!t||!Array.isArray(t.stack)||typeof t.index!=`number`?{stack:[],index:-1}:t}catch{return{stack:[],index:-1}}},r=(e,t)=>{try{window.sessionStorage.setItem(lh,JSON.stringify({stack:e,index:t}))}catch{}},i=()=>{try{window.sessionStorage.removeItem(lh)}catch{}},a=e=>{try{let t=e??window.location.href,n=new URL(t instanceof URL?t.toString():t,window.location.href);return`${n.pathname}${n.search}${n.hash}`}catch{return null}},o=(e,t)=>{if(e.length<=uh)return{stack:e,index:t};let n=e.length-uh;return{stack:e.slice(n),index:Math.max(0,t-n)}},s=e=>{document.readyState===`complete`||document.readyState===`interactive`?e():window.addEventListener(`DOMContentLoaded`,e,{once:!0})},c=!1,l=!1,u=!1,d=()=>{if(!c)return;let e=n(),t=a();t&&(e.stack.length===0?(e.stack.push(t),e.index=0,r(e.stack,e.index)):((e.index<0||e.index>=e.stack.length)&&(e.index=e.stack.length-1),e.stack[e.index]!==t&&(e.stack[e.index]=t,r(e.stack,e.index))))},f=(e,t)=>{if(!c||l)return;let i=a(e);if(!i)return;let{stack:s,index:u}=n();s.length===0?(s.push(i),u=s.length-1):t?((u<0||u>=s.length)&&(u=s.length-1),s[u]=i):u>=s.length-1?(s.push(i),u=s.length-1):(s=s.slice(0,u+1),s.push(i),u=s.length-1),{stack:s,index:u}=o(s,u),r(s,u)},p=()=>{if(!c||l)return;let e=n();if(e.stack.length===0){d();return}let t=e.index>=0&&e.index<e.stack.length?e.index:e.stack.length-1,r=a();if(e.stack.length===1&&r===e.stack[0])return;let i=e.stack[0];if(!i)return;l=!0;try{history.replaceState(history.state,document.title,i);for(let t=1;t<e.stack.length;t+=1)history.pushState(history.state,document.title,e.stack[t])}catch{l=!1;return}l=!1;let o=t-(e.stack.length-1);o===0?(history.replaceState(history.state,document.title,e.stack[t]),window.dispatchEvent(new PopStateEvent(`popstate`))):history.go(o)},m=()=>{c&&!u&&(u=!0,s(()=>{u=!1,p()}))},h=null,g=null,_=()=>{if(!c||l)return;let e=a();if(!e)return;let t=n(),i=t.stack.lastIndexOf(e);i>=0?t.index=i:(t.stack.push(e),t.index=t.stack.length-1);let s=o(t.stack,t.index);r(s.stack,s.index)},v=()=>{h&&g||(h=history.pushState,g=history.replaceState,history.pushState=function(e,t,n){let r=h?.call(history,e,t,n);return f(n,!1),r},history.replaceState=function(e,t,n){let r=g?.call(history,e,t,n);return f(n,!0),r},window.addEventListener(`popstate`,_))},y=()=>{h&&=(history.pushState=h,null),g&&=(history.replaceState=g,null),window.removeEventListener(`popstate`,_)},b=e=>{c===e?c&&(d(),m()):(c=e,c?(v(),d(),m()):(y(),i()))};window.addEventListener(`CapacitorUpdaterKeepUrlPathAfterReload`,t=>{let n=t?.detail?.enabled;typeof n==`boolean`?(e.__capgoKeepUrlPathAfterReload=n,b(n)):(e.__capgoKeepUrlPathAfterReload=!0,b(!0))}),b(t())}}var dh;(function(e){e[e.UNKNOWN=0]=`UNKNOWN`,e[e.UPDATE_NOT_AVAILABLE=1]=`UPDATE_NOT_AVAILABLE`,e[e.UPDATE_AVAILABLE=2]=`UPDATE_AVAILABLE`,e[e.UPDATE_IN_PROGRESS=3]=`UPDATE_IN_PROGRESS`})(dh||={});var fh;(function(e){e[e.UNKNOWN=0]=`UNKNOWN`,e[e.PENDING=1]=`PENDING`,e[e.DOWNLOADING=2]=`DOWNLOADING`,e[e.INSTALLING=3]=`INSTALLING`,e[e.INSTALLED=4]=`INSTALLED`,e[e.FAILED=5]=`FAILED`,e[e.CANCELED=6]=`CANCELED`,e[e.DOWNLOADED=11]=`DOWNLOADED`})(fh||={});var ph;(function(e){e[e.OK=0]=`OK`,e[e.CANCELED=1]=`CANCELED`,e[e.FAILED=2]=`FAILED`,e[e.NOT_AVAILABLE=3]=`NOT_AVAILABLE`,e[e.NOT_ALLOWED=4]=`NOT_ALLOWED`,e[e.INFO_MISSING=5]=`INFO_MISSING`})(ph||={});var mh=qu(`CapacitorUpdater`,{web:()=>fd(()=>import(`./web-Dc7DUPzo.js`).then(e=>new e.CapacitorUpdaterWeb),[],import.meta.url)}),hh=Ku.isNativePlatform(),gh=hh?qu(`ApkUpdater`):null,_h=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),vh=e=>(e/1048576).toFixed(1).replace(`.`,`,`),yh=(e,t)=>{let n=String(e).split(`.`).map(Number),r=String(t).split(`.`).map(Number);for(let e=0;e<3;e++){let t=(n[e]||0)-(r[e]||0);if(t)return t}return 0},bh=!1,xh=null,Sh=null,Ch=null,wh=null,Th=0,Eh={build:0,name:``};async function Dh(){if(hh){try{await mh.notifyAppReady()}catch{}try{let e=await pd.getInfo();Eh.build=+e.build||0,Eh.name=e.version}catch{}}let e=localStorage.getItem(`ngulong_seen_ver`);e&&e!==`1.8.0`&&Oh(Bp,Vp),localStorage.setItem(`ngulong_seen_ver`,Bp),hh&&(setTimeout(()=>kh(!1),4e3),setInterval(()=>kh(!1),18e5),pd.addListener(`resume`,async()=>{if(wh&&gh)try{let{allowed:e}=await gh.canInstall();if(e){let e=wh.info;wh.dlg?.close(),wh=null,await Ph(e);return}}catch{}!Sh&&!wh&&kh(!1)}))}function Oh(e,t){um(`<h2 class="notes-title">Có gì mới · bản ${_h(e)}</h2>
    <ul class="notes">${(t||[]).map(e=>`<li>${_h(e)}</li>`).join(``)}</ul>
    <p class="muted">Cá, đồ và xu của bạn được giữ nguyên.</p>`,[{label:`Vào chơi`,cls:`btn-coral`}],`light`)}async function kh(e){if(!hh){e&&Z(`Bản chơi trên web luôn là bản mới nhất.`);return}if(Sh){e&&Sh.showModal&&Sh.showModal();return}if(Ch){await Ph(Ch);return}if(bh)return;if(xh){jh();return}bh=!0;let t=`check`;try{let n=await fetch(`https://raw.githubusercontent.com/lcltaro999-byte/ngu-long-truyen-ky/main/version.json?t=`+Date.now(),{cache:`no-store`});if(!n.ok)throw Error(`http `+n.status);let r=await n.json();if(r.apk&&+r.apk.code>Eh.build){if(!e&&!r.apk.force&&Th===+r.apk.code)return;Mh(r.apk);return}if(r.web&&yh(r.web.version,`1.8.0`)>0&&(+r.web.minApk||0)<=Eh.build){t=`download`,await Ah(r.web);return}e&&Z(`Bạn đang dùng bản mới nhất (`+Bp+`).`)}catch(n){console.error(`[update]`,t,n?.message||n),e&&Z(t===`check`?`Chưa kiểm tra được, bạn xem lại mạng nhé.`:`Tải bản mới chưa được: `+(n?.message||n),{ms:5e3})}finally{bh=!1}}async function Ah(e){let t=((await mh.list().catch(()=>({bundles:[]}))).bundles||[]).find(t=>t.version===e.version&&t.status!==`error`);if(!t){let n=Z(`Đang tải bản ${e.version}…`,{sticky:!0,progress:0}),r=await mh.addListener(`updaterEvent`,e=>{e.type===`download`&&n.progress(e.data.percent||0)});try{t=await mh.download({url:e.url,version:e.version,checksum:e.checksum})}finally{r.remove(),n.close()}}xh=t,localStorage.setItem(`ngulong_pending_notes`,JSON.stringify(e.notes||[])),jh()}function jh(){let e=xh;um(`<h2>Bản ${_h(e.version)} đã sẵn sàng</h2><p>Khởi động lại game để dùng bản mới. Tiến trình được giữ nguyên.</p>`,[{label:`Để lần sau`,cls:`btn-ghost`,fn:()=>mh.next({id:e.id}).catch(()=>{})},{label:`Khởi động lại`,cls:`btn-green`,fn:()=>mh.set({id:e.id})}])}function Mh(e){let t=[{label:`Cập nhật ngay${e.size?` (`+e.size+`)`:``}`,cls:`btn-purple`,fn:()=>Nh(e)}];e.force||t.unshift({label:`Nhắc tôi sau`,cls:`btn-ghost`,fn:()=>{Th=+e.code}}),um(`<h2>Có phiên bản mới ${_h(e.name)}</h2>
    <p>${e.force?`Bản cập nhật này bắt buộc cài đặt để tiếp tục chơi.`:`Bản cập nhật sẽ tải trực tiếp trên nền game, không cần mở trình duyệt.`} Cá, trang bị và xu được giữ nguyên.</p>
    ${e.notes?.length?`<ul class="notes">${e.notes.map(e=>`<li>${_h(e)}</li>`).join(``)}</ul>`:``}`,t,`purple`,!e.force)}async function Nh(e){if(!gh||Sh)return;let t={info:e,pct:0,loaded:0,total:0,dlg:null,bgToast:null,showModal:null};Sh=t;let n=()=>t.total>0?`${vh(t.loaded)} / ${vh(t.total)} MB`:t.loaded>0?`${vh(t.loaded)} MB`:`Đang kết nối máy chủ…`,r=()=>{let r=t.pct>=0?t.pct:0;if(t.dlg){let e=X(`#updPct`,t.dlg.el),i=X(`#updMb`,t.dlg.el),a=X(`#updFill`,t.dlg.el);e&&(e.textContent=(t.pct>=0?r:`…`)+`%`),i&&(i.textContent=n()),a&&(a.style.width=r+`%`)}if(t.bgToast){let n=t.pct>=0?` ${r}%`:``,i=t.total>0?` (${vh(t.loaded)}/${vh(t.total)} MB)`:``;t.bgToast.text(`Đang tải bản ${e.name}…${n}${i}`),t.bgToast.progress(r)}},i=()=>{t.dlg&&=(t.dlg.close(),null),t.bgToast||(t.bgToast=Z(`Đang tải bản ${e.name}…`,{sticky:!0,progress:Math.max(0,t.pct)}),r())},a=()=>{if(t.bgToast&&=(t.bgToast.close(),null),t.dlg)return;let n=e.force?[]:[{label:`Hủy tải`,cls:`btn-ghost`,fn:()=>{gh.cancel().catch(()=>{})}},{label:`Chạy ngầm`,cls:`btn-gold`,keep:!0,fn:()=>i()}];t.dlg=um(`<h2>Đang tải bản ${_h(e.name)}</h2>
      <div class="upd-prog">
        <div class="upd-row"><b id="updPct">0%</b><span id="updMb">Đang kết nối máy chủ…</span></div>
        <div class="upd-bar"><i id="updFill"></i></div>
      </div>
      <p class="muted">${e.force?`Đang tải trực tiếp trong game, tải xong sẽ mở cài đặt ngay.`:`Bạn có thể bấm "Chạy ngầm" để vừa nuôi cá vừa tải bản mới.`}</p>`,n,`purple`,!1),r()};t.showModal=a,a();let o=null;try{o=await gh.addListener(`progress`,e=>{t.pct=typeof e.percent==`number`?e.percent:-1,t.loaded=e.loaded||0,t.total=e.total||0,r()});let n=e.url.includes(`?`)?`&`:`?`;await gh.download({url:`${e.url}${n}v=${e.code}`,tag:String(e.code)})}catch(n){if(o?.remove(),t.dlg?.close(),t.bgToast?.close(),Sh=null,n?.code===`CANCELLED`){Z(`Đã hủy tải bản cập nhật.`);return}let r=[{label:`Thử lại`,cls:`btn-purple`,fn:()=>Nh(e)}];e.force||r.unshift({label:`Đóng`,cls:`btn-ghost`}),um(`<h2>Chưa tải được bản ${_h(e.name)}</h2>
      <p>Kết nối mạng bị gián đoạn (${_h(n?.message||`lỗi mạng`)}). Bạn kiểm tra lại Wi-Fi / 4G rồi bấm Thử lại nhé.</p>`,r,`purple`,!e.force);return}o?.remove(),t.dlg?.close(),t.bgToast?.close(),Sh=null,Ch=e,await Ph(e)}async function Ph(e){if(!gh)return;let t=!0;try{t=(await gh.canInstall()).allowed}catch{}if(!t){let t=[{label:`Mở cài đặt quyền`,cls:`btn-purple`,keep:!0,fn:()=>gh.openInstallSettings().catch(()=>Z(`Không mở được cài đặt quyền.`))}];e.force||t.unshift({label:`Để sau`,cls:`btn-ghost`,fn:()=>{wh=null}}),wh={info:e,dlg:um(`<h2>Cho phép cài bản cập nhật</h2>
      <p>Đã tải xong bản <b>${_h(e.name)}</b> ngay trong game! Lần đầu tiên, Android cần bạn cho phép <b>Ngư Long</b> cài bản nâng cấp:</p>
      <p>Bấm <b>Mở cài đặt quyền</b> → gạt bật <b>Cho phép từ nguồn này</b> → quay lại game để tự động cài đặt.</p>`,t,`purple`,!e.force)};return}let n=[{label:`Cài đặt ngay`,cls:`btn-green`,keep:!0,fn:()=>gh.install().catch(e=>Z(`Không mở được trình cài đặt: `+(e?.message||e)))}];e.force||n.unshift({label:`Đóng`,cls:`btn-ghost`}),um(`<h2>Đã tải xong bản ${_h(e.name)}</h2>
    <p>Bấm <b>Cài đặt</b> trên hộp thoại Android vừa hiện để nâng cấp. Toàn bộ cá, trang bị và xu của bạn vẫn giữ nguyên.</p>`,n,`purple`,!e.force);try{await gh.install()}catch(e){Z(`Không mở được trình cài đặt: `+(e?.message||e))}}var Fh=[{name:`Rạn San Hô`,boss:`Lôi Ngư Vương`,bossEl:`thunder`,bossSp:`kiem`,pool:[`wood`,`thunder`,`fire`],sky:[`#9be3f0`,`#2a86b5`,`#123f6b`],floor:`#e9cf98`,fog:`#4fa6c8`,prop:`coral`,set:`sanho`,card:`linear-gradient(160deg,#4fc3dc,#1b5f8f)`},{name:`Hang Băng Tinh`,boss:`Băng Hà Long Ngư`,bossEl:`ice`,bossSp:`than`,pool:[`ice`,`moon`,`thunder`],sky:[`#3f8fb0`,`#173a5c`,`#08142a`],floor:`#9fc4d6`,fog:`#1d4a66`,prop:`crystal`,set:`bangtinh`,card:`linear-gradient(160deg,#3d7fa8,#0d2340)`},{name:`Vực Dung Nham`,boss:`Hỏa Diệm Ma Long`,bossEl:`fire`,bossSp:`noc`,pool:[`fire`,`moon`,`wood`],sky:[`#ff9a5a`,`#7a2230`,`#1a0710`],floor:`#3a2a2e`,fog:`#5a1f24`,prop:`lava`,set:`hoalong`,card:`linear-gradient(160deg,#e0643a,#3a0f1a)`},{name:`Rừng Rong Cổ`,boss:`Cổ Mộc Thủy Quái`,bossEl:`wood`,bossSp:`chep`,pool:[`wood`,`ice`,`moon`],sky:[`#9fe0a8`,`#2f7a5a`,`#0c2a22`],floor:`#6b8a4a`,fog:`#2f6a50`,prop:`kelp`,set:`rongco`,card:`linear-gradient(160deg,#5fbf7a,#123a2a)`},{name:`Cung Điện Long Vương`,boss:`Long Vương Hải Đế`,bossEl:`moon`,bossSp:`than`,pool:[`moon`,`fire`,`thunder`,`ice`],sky:[`#c9b3ff`,`#4a2f8a`,`#120a2a`],floor:`#d8c08a`,fog:`#3a2a6a`,prop:`palace`,set:`longvuong`,card:`linear-gradient(160deg,#9a7aff,#2a1450)`}],Ih={fire:{name:`Hỏa Cầu`,desc:`Cầu lửa lớn: 260% sát thương lên 1 địch`},ice:{name:`Băng Tiễn`,desc:`180% sát thương và đóng băng địch 1 lượt`},thunder:{name:`Lôi Kích`,desc:`Sét đánh tất cả địch: 120% sát thương`},wood:{name:`Mộc Linh`,desc:`Lá xanh hồi máu cả đội`},moon:{name:`Nguyệt Quang`,desc:`Ánh trăng đánh tất cả địch 100%, hút máu cho đồng đội`}},Lh={fire:`wood`,wood:`thunder`,thunder:`ice`,ice:`fire`},Rh=(e,t)=>Lh[e]===t?1.5:Lh[t]===e?.75:e===`moon`&&t!==`moon`?1.1:1,zh=(e,t)=>e+`-`+t,Bh=(e,t)=>6+e*3+t,Vh=10;function Hh(){let e=q.stamina??={v:60,t:Date.now()},t=24e4;if(e.v>=60)e.t=Date.now();else{let n=Math.floor((Date.now()-e.t)/t);n>0&&(e.v=Math.min(60,e.v+n),e.t+=n*t)}return e}function Uh(){let e=Hh(),t=document.getElementById(`stam`),n=document.getElementById(`stamT`);if(t){if(t.textContent=e.v+`/60`,e.v>=60)n.textContent=``;else{let t=Math.max(0,e.t+24e4-Date.now());n.textContent=Math.floor(t/6e4)+`:`+String(Math.floor(t/1e3)%60).padStart(2,`0`)}}}function Wh(){let e=Hh();um(`<h2>Thể lực ${e.v}/60</h2><p>Mỗi lần đánh boss tốn thể lực (map khó tốn nhiều hơn). Tự hồi 1 điểm mỗi 4 phút, kể cả khi tắt game.</p>`,[{label:`Đóng`,cls:`btn-ghost`},{label:`Hồi đầy · ${Vh} ngọc`,cls:`btn-gold`,fn:()=>{q.gems<Vh?Z(`Không đủ ngọc.`):e.v>=60?Z(`Thể lực đang đầy.`):(q.gems-=Vh,e.v=60,e.t=Date.now(),J(),_m(),Uh(),Y(`levelup`),Z(`Thể lực đã đầy!`))}}])}var Gh=(e,t)=>e===0&&t===0||!!q.boss.cleared[t===0?zh(e-1,2):zh(e,t-1)],Q=(e,t)=>e+Math.random()*(t-e),Kh=e=>e[Math.floor(Math.random()*e.length)],qh=(e,t=document)=>t.querySelector(e),Jh=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Yh=null,Xh=null;function Zh(e,t){Yh=e,Xh=t,q.team??=[],q.boss??={cleared:{}},setTimeout(Uh,0),document.body.insertAdjacentHTML(`beforeend`,`
  <div id="battle" class="hidden">
    <div class="btop"><b class="bmap"></b><div class="waves"></div><div class="sp"></div>
      <button class="bbtn" id="bAuto">Tự động</button><button class="bbtn" id="bSpeed">x1</button><button class="bbtn red" id="bQuit">Thoát</button></div>
    <div class="bbars"></div>
    <div class="banner"></div>
    <div class="bteam"></div>
  </div>`),qh(`#bAuto`).onclick=()=>{Y(`click`),$.auto=!$.auto,qh(`#bAuto`).classList.toggle(`on`,$.auto)},qh(`#bSpeed`).onclick=()=>{Y(`click`),$.speed=$.speed===1?2:1,qh(`#bSpeed`).textContent=`x`+$.speed},qh(`#bQuit`).onclick=()=>{Y(`click`),$.pvp?um(`<h2>Rút lui khỏi Đấu Trường?</h2><p>Rời trận giữa chừng sẽ tính là thua khiêu chiến.</p>`,[{label:`Đấu tiếp`,cls:`btn-ghost`},{label:`Rút lui`,cls:`btn-coral`,fn:()=>{let e=$.pvp.onDone;$.run++,e(!1,()=>e_(),!0)}}]):um(`<h2>Rời trận?</h2><p>Tiến độ ải này sẽ mất, xu đã nhặt vẫn giữ.</p>`,[{label:`Đánh tiếp`,cls:`btn-ghost`},{label:`Rời trận`,cls:`btn-coral`,fn:()=>e_()}])}}var $={active:!1,auto:!0,speed:1,units:[],fx:[],timers:[],time:0},Qh=()=>$.active;function $h(e){let t=new Bn;t.fog=new zn(e.fog,14,40);let[n,r,i]=e.sky.map(e=>new V(e));t.add(new H(new so(50,32,16),new yo({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:n},b:{value:r},c:{value:i}},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform vec3 a,b,c; void main(){ float h = normalize(vP).y;
      vec3 col = mix(b, a, smoothstep(0.0, 0.5, h)); col = mix(c, col, smoothstep(-0.35, 0.05, h)); gl_FragColor = vec4(col,1.0); }`}))),t.add(new Ko(`#ffffff`,e.fog,e.prop===`coral`?1.6:1.2));let a=new ss(e.prop===`lava`?`#ffcf9a`:`#ffffff`,2);a.position.set(2,10,8),t.add(a);let o=(e,t={})=>new So({color:e,gradientMap:gd,...t}),s=new H(new Fi(40,48),o(e.floor));s.rotation.x=-Math.PI/2,s.position.y=-2.6,t.add(s);for(let n of[-5,5]){let r=new H(new Ii(3.6,4,.5,6),o({lava:`#4a3438`,crystal:`#6f93a8`,kelp:`#5a6a3a`,palace:`#f0e2b8`,colosseum:`#e6dac0`}[e.prop]||`#c9b183`));if(r.position.set(n,-2.45,-.5),t.add(r),e.prop===`colosseum`){let e=new H(new co(3.85,.1,6,6),o(`#d4b06a`,{emissive:`#7a5812`,emissiveIntensity:.4}));e.rotation.x=Math.PI/2,e.rotation.z=Math.PI/6,e.position.set(n,-2.2,-.5),t.add(e)}}let c=[];if(e.prop===`coral`){let e=[`#ff7a8a`,`#ffb347`,`#c86bff`,`#ff5f6d`];for(let n=0;n<18;n++){let n=new An,r=o(Kh(e));for(let e=0;e<4;e++){let e=new H(new Ii(.08,.16,Q(.8,1.8),6),r);e.position.set(Q(-.3,.3),.5,Q(-.3,.3)),e.rotation.set(Q(-.5,.5),0,Q(-.5,.5)),n.add(e)}n.position.set(Q(-16,16),-2.6,Q(-14,-4)),n.scale.setScalar(Q(.8,2)),t.add(n)}for(let e=0;e<26;e++){let n=new H(new Li(.12,Q(1.5,3.5),5),o(`#3fae5a`));n.position.set(Q(-18,18),-1.6,Q(-12,-3)),t.add(n),c.push(t=>{n.rotation.z=Math.sin(t*1.4+e)*.15})}}else if(e.prop===`crystal`){for(let e=0;e<22;e++){let e=new H(new io(1,0),o(Kh([`#7fe7ff`,`#4fc3f7`,`#b3f0ff`]),{emissive:`#2fa7d8`,emissiveIntensity:.45,transparent:!0,opacity:.85}));e.scale.set(Q(.3,.6),Q(1,2.6),Q(.3,.6)),e.position.set(Q(-17,17),-2.2,Q(-13,-3)),e.rotation.z=Q(-.4,.4),t.add(e)}for(let e=0;e<12;e++){let e=new H(new so(.35,10,6,0,Math.PI*2,0,Math.PI/2),o(`#5ad1ff`,{emissive:`#3fb7ff`,emissiveIntensity:.8}));e.position.set(Q(-15,15),-2.2,Q(-9,-2)),t.add(e)}for(let e=0;e<10;e++){let e=new H(new zi(Q(1.5,3)),o(`#2b4a63`));e.position.set(Q(-20,20),-1.5,Q(-18,-10)),t.add(e)}}else if(e.prop===`kelp`){for(let e=0;e<34;e++){let e=Q(4,9),n=new An,r=new H(new Ii(.06,.12,e,6,6),o(Kh([`#3f9a4a`,`#5bbf5a`,`#2f7a3a`])));r.position.y=e/2,n.add(r);for(let t=0;t<5;t++){let r=new H(new so(.4,8,6),o(`#6fd06a`));r.scale.set(.35,1,.12),r.position.set(t%2?.25:-.25,e*(.25+t*.15),0),r.rotation.z=t%2?-.6:.6,n.add(r)}n.position.set(Q(-20,20),-2.6,Q(-16,-3)),t.add(n);let i=Q(0,6);c.push(e=>{n.rotation.z=Math.sin(e*.9+i)*.12,n.rotation.x=Math.sin(e*.7+i)*.05})}for(let e=0;e<6;e++){let e=new H(new Ii(.5,.6,Q(4,7),8),o(`#6a4a2a`));e.rotation.z=Math.PI/2,e.rotation.y=Q(-.6,.6),e.position.set(Q(-16,16),-2.2,Q(-12,-4)),t.add(e)}for(let e=0;e<14;e++){let e=new H(new so(.08,6,4),new Kr({color:`#c8ff7a`,fog:!1})),n=Q(0,6),r=Q(-14,14),i=Q(-8,2);t.add(e),c.push(t=>e.position.set(r+Math.sin(t*.5+n)*1.5,1+Math.sin(t*.8+n)*2,i))}}else if(e.prop===`colosseum`){for(let e=0;e<8;e++){let n=Math.PI*(.14+e/7*.72),r=Math.cos(n)*18,i=-Math.sin(n)*13-2,a=new H(new Ii(.68,.82,10.5,12),o(`#ebe4d0`));a.position.set(r,2.6,i),t.add(a);let s=new H(new Ii(1.05,1.15,.7,8),o(`#d4b06a`));s.position.set(r,-2.25,i),t.add(s);let l=new H(new Pi(1.9,.5,1.9),o(`#d4b06a`,{emissive:`#6a4e10`,emissiveIntensity:.35}));l.position.set(r,8,i),t.add(l);let u=new H(new io(.48,0),o(`#6ef3ff`,{emissive:`#3ad8ff`,emissiveIntensity:.85}));u.position.set(r,9,i),t.add(u),c.push(t=>{u.rotation.y=t*1.4+e,u.position.y=9+Math.sin(t*1.8+e)*.18})}let e=new H(new oo(6.8,7.35,48),new Kr({color:`#ffd86b`,transparent:!0,opacity:.45,side:2}));e.rotation.x=-Math.PI/2,e.position.set(0,-2.55,-.3),t.add(e);let n=new H(new co(7.5,.5,10,40,Math.PI),o(`#d4b06a`,{emissive:`#5a4210`,emissiveIntensity:.3}));n.position.set(0,-.5,-15.5),t.add(n);let r=new An,i=o(`#ffe27a`,{emissive:`#d49a1a`,emissiveIntensity:.75}),a=new H(new Ii(.14,.14,3.8,8),i);r.add(a);for(let e of[-.75,0,.75]){let t=new H(new Li(.22,e?1.2:1.6,6),i);t.position.set(e,2.1+(e?-.15:.1),0),r.add(t)}let s=new H(new Pi(1.7,.22,.22),i);s.position.set(0,1.45,0),r.add(s),r.position.set(0,8.8,-15.5),t.add(r),c.push(e=>{r.position.y=8.8+Math.sin(e*1.3)*.25})}else if(e.prop===`palace`){for(let e of[-15,-10,10,15])for(let n of[-12,-6]){let r=new H(new Ii(.7,.8,11,12),o(`#e8dcc0`));r.position.set(e,2.8,n),t.add(r);let i=new H(new Pi(2,.5,2),o(`#ffd23a`,{emissive:`#8a6a10`,emissiveIntensity:.3}));i.position.set(e,8.4,n),t.add(i);let a=new H(new co(.9,.18,8,24,Math.PI*1.6),o(`#d4a020`));a.position.set(e,4,n+.8),a.rotation.z=.5,t.add(a)}let e=new H(new co(9,.6,10,40,Math.PI),o(`#c23a3a`));e.position.set(0,0,-16),t.add(e);let n=new H(new so(1.4,24,16),o(`#fff4d0`,{emissive:`#ffd27a`,emissiveIntensity:.8}));n.position.set(0,9,-16),t.add(n),c.push(e=>{n.position.y=9+Math.sin(e)*.3});for(let e=0;e<10;e++){let e=new H(new so(.4,10,8),o(`#ff5a3a`,{emissive:`#ff3a1a`,emissiveIntensity:.7}));e.scale.y=1.3;let n=Q(-17,17),r=Q(3,7),i=Q(-10,-4),a=Q(0,6);t.add(e),c.push(t=>e.position.set(n,r+Math.sin(t*1.2+a)*.2,i))}}else{for(let e=0;e<14;e++){let e=new H(new zi(Q(1.2,2.8)),o(`#2a1c20`));e.position.set(Q(-20,20),-1.8,Q(-16,-5)),t.add(e)}for(let e=0;e<9;e++){let n=new H(new ao(Q(3,7),Q(.25,.6)),new Kr({color:`#ff6a1a`,fog:!1}));n.rotation.x=-Math.PI/2,n.rotation.z=Q(-.6,.6),n.position.set(Q(-16,16),-2.58,Q(-10,3)),t.add(n),c.push(t=>n.material.color.setHSL(.05+.03*Math.sin(t*2+e),1,.5+.08*Math.sin(t*3+e)))}}let l=new Pr,u=new Float32Array(360);for(let e=0;e<120;e++)u[e*3]=Q(-18,18),u[e*3+1]=Q(-3,8),u[e*3+2]=Q(-10,4);l.setAttribute(`position`,new yr(u,3));let d=new Di(l,new Si({color:e.prop===`lava`?`#ffb057`:`#ffffff`,size:.09,transparent:!0,opacity:.7,fog:!1}));t.add(d),c.push((t,n)=>{for(let t=0;t<120;t++){let r=u[t*3+1]+n*(e.prop===`lava`?.9:.5);r>8&&(r=-3),u[t*3+1]=r}l.attributes.position.needsUpdate=!0});let f=new is(42,innerWidth/innerHeight,.1,120);return f.position.set(0,1.6,17),f.lookAt(0,.4,0),{scene:t,camera:f,anim:c}}var eg=[[-4,2.9,.2],[-4,.9,.6],[-4,-1.1,1],[-7,2.3,-.6],[-7,.3,-.2],[-7,-1.6,.2]],tg=[[4,2.8,.2],[4,.8,.6],[4,-1.2,1],[7,1.6,-.4]],ng=[[4,2.9,.2],[4,.9,.6],[4,-1.1,1],[7,2.3,-.6],[7,.3,-.2],[7,-1.6,.2]],rg=1.65,ig={name:`Đấu Trường Đại Dương`,sky:[`#52d8e8`,`#144d7a`,`#07142b`],floor:`#d9cca8`,fog:`#1b557a`,prop:`colosseum`},ag=e=>e.f?.pet||e.petKey;function og(e){let t=zd(e.look),n=new An;n.add(t),n.position.set(...e.pos),n.rotation.y=e.side===`team`?0:Math.PI,n.scale.setScalar(e.scale),$.arena.scene.add(n);let r=new H(new oo(.75,.95,32),new Kr({color:e.side===`team`?K[e.el].color:`#ff4060`,transparent:!0,opacity:.55,side:2,blending:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.scale.setScalar(e.scale),$.arena.scene.add(r);let i=document.createElement(`div`);i.className=`ubar `+e.side+(e.boss?` boss`:``),i.innerHTML=`<small>${Jh(e.name)}</small><span class="hp"><i></i></span>${e.side,``}`,qh(`.bbars`).appendChild(i);let a={...e,g:n,mesh:t,ring:r,bar:i,uni:t.userData.uniforms,home:n.position.clone(),hp:e.max,energy:e.side===`team`||$.pvp?30:0,frozen:0,dead:!1,flash:0,ph:Math.random()*6};return $.units.push(a),a}function sg(e){$.arena.scene.remove(e.g,e.ring),e.mesh.userData.dispose(),e.pet?.userData.dispose(),e.bar.remove(),$.units.splice($.units.indexOf(e),1)}var cg=e=>$.units.filter(t=>t.side===e&&!t.dead);function lg(e=1){return q.team.map(e=>q.fish.find(t=>t.id===e)).filter(e=>e&&tp(e.xp)>=5).slice(0,6).map((t,n)=>{let r=Gf(t),i=og({side:`team`,f:t,name:t.name,el:t.el,look:sp(t),pos:eg[n],scale:.85,max:Math.round(r.hp*e),atk:r.atk,def:r.def,spd:50+tp(t.xp)+Q(0,10)});return t.pet&&zf[t.pet]&&(i.pet=rf(t.pet),i.pet.position.set(-1.1,.75,.4),i.pet.scale.setScalar(.9),i.g.add(i.pet)),i})}function ug(e){e.fish.slice(0,6).forEach((e,t)=>{let n=og({side:`enemy`,petKey:e.pet,name:e.name,el:e.el,look:e.look,pos:ng[t],scale:.85,max:Math.round(e.stats.hp*rg),atk:e.stats.atk,def:e.stats.def,spd:50+e.lv+Q(0,10)});e.pet&&zf[e.pet]&&(n.pet=rf(e.pet),n.pet.position.set(-1.1,.75,.4),n.pet.scale.setScalar(.9),n.g.add(n.pet))}),qh(`.waves`).innerHTML=`<i class="on">⚔</i>`,fg(`⚔ ${e.name}`,!1)}function dg(){let{m:e,l:t,wave:n}=$,r=Fh[e],i=e*3+t,a=$.tower?1+.3*($.tower-1)+.004*$.tower**2:(1+.7*i)*(1+.12*n);if(n<4){let e=Math.min(4,2+ +(n>=2)+ +(t===2)+($.tower?Math.min(2,Math.floor($.tower/12)):0));for(let t=0;t<e;t++){let e=Kh(r.pool),o=pp(e),s=i>=3&&Math.random()<.5?{mu:Math.min(5,Math.floor(i/2))}:{};og({side:`enemy`,name:`${ff[o.sp].replace(`Cá `,``)} ${K[e].name}`,el:e,look:{...o,form:+(n>=2),gear:s},pos:tg[t],scale:n>=2?.85:1,max:Math.round(650*a),atk:Math.round(105*a),def:Math.round(50*a),spd:Q(40,60)})}}else{let n=r.bossEl,i={...pp(n),sp:r.bossSp,fin:2,pattern:`saddle`,c1:new V(K[n].color).multiplyScalar(.7).getHexString()};i.c1=`#`+i.c1;let o=Math.min(5,2+e+ +(t===2));og({side:`enemy`,boss:!0,name:r.boss,el:n,look:{...i,form:2,glow:K[n].color,gear:{mu:o,giap:o,vukhi:o,canh:o},aura:`#ff3050`},pos:[5.2,.9,0],scale:2,max:Math.round(650*a*5),atk:Math.round(105*a*1.35),def:Math.round(50*a*1.25),spd:55})}$.tower?(qh(`.waves`).innerHTML=`<i class="on ${n===4?`skull`:``}">${$.tower}</i>`,fg(n===4?`Tầng ${$.tower} · BOSS ${r.boss}`:`Tháp · Tầng ${$.tower}`,n===4),n===4&&(Y(`boss`),$.shake=.6)):(qh(`.waves`).innerHTML=[0,1,2,3,4].map(e=>`<i class="${e<n?`done`:e===n?`on`:``} ${e===4?`skull`:``}">${e===4?`☠`:e+1}</i>`).join(``),fg(n<4?`Ải ${n+1} / 5`:`BOSS · ${r.boss}`,n===4),n===4&&(Y(`boss`),$.shake=.6))}function fg(e,t){let n=qh(`.banner`);n.className=`banner show`+(t?` boss`:``),n.textContent=e,clearTimeout(n._t),n._t=setTimeout(()=>{n.className=`banner`},1600)}var pg=new so(1,12,8);function mg(e,t=1){return new Kr({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1,fog:!1})}function hg(e,t,{vel:n=new B,size:r=.12,life:i=.8,grow:a=0,grav:o=0,geo:s=pg}={}){let c=new H(s,mg(t));return c.position.copy(e),c.scale.setScalar(r),$.arena.scene.add(c),$.fx.push({m:c,vel:n,life:i,max:i,size:r,grow:a,grav:o}),c}function gg(e,t,n=24,r=4,i=.12){for(let a=0;a<n;a++)hg(e,t,{vel:new B(Q(-1,1),Q(-1,1),Q(-1,1)).normalize().multiplyScalar(Q(r*.4,r)),size:Q(i*.6,i*1.4),life:Q(.4,.9)})}function _g(e,t,n=1.5){let r=new H(new co(1,.06,8,40),mg(t));r.position.copy(e),$.arena.scene.add(r),$.fx.push({m:r,vel:new B,life:.6,max:.6,size:.2,grow:n*3,dispose:!0})}function vg(e,t,n=`#fff59a`){let r=[];for(let n=0;n<=10;n++){let i=e.clone().lerp(t,n/10);n&&n<10&&i.add(new B(Q(-.4,.4),Q(-.3,.3),Q(-.3,.3))),r.push(i)}for(let e of[.09,.035]){let t=new H(new lo(new Yi(r,!1,`catmullrom`,0),30,e,5),mg(e>.05?n:`#ffffff`));$.arena.scene.add(t),$.fx.push({m:t,vel:new B,life:.35,max:.35,size:1,grow:0,dispose:!0,keep:!0})}}function yg(e,t,n,r,i,a=!0){return new Promise(o=>{let s=hg(e,n,{size:r,life:99}),c=hg(e,`#ffffff`,{size:r*.5,life:99});$.fx.push({proj:!0,m:s,core:c,from:e.clone(),to:t.clone(),t:0,dur:i,trail:a,color:n,res:o,size:r})})}function bg(e){return new Promise(t=>$.timers.push({t:e/1e3,res:t}))}var xg=e=>e.g.position.clone().add(new B(0,.1*e.scale,0));function Sg(e){let t=e.clone().project($.arena.camera);return{x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight}}function Cg(e,t,n,r){let i=Sg(e.g.position.clone().add(new B(Q(-.3,.3),.9*e.scale,0))),a=document.createElement(`div`);a.className=`dmg`+(r?` big`:``),a.textContent=t,a.style.color=n,a.style.left=i.x+`px`,a.style.top=i.y+`px`,qh(`#battle`).appendChild(a),setTimeout(()=>a.remove(),1e3)}function wg(e,t,n){if(t.dead)return 0;let r=Rh(e.el,t.el),i=Math.random()<.12+(ag(e)===`sao`?.12:0),a=ag(t)===`rua`?.82:1,o=Math.max(1,Math.round(e.atk*n*r*(i?1.6:1)*a*(100/(100+t.def))*Q(.92,1.08)));return t.hp-=o,t.flash=1,t.energy=Math.min(100,t.energy+12),t.knock=i?1.4:1,t.kdir=Math.sign(t.home.x-e.home.x)||1,$.hitstop=Math.max($.hitstop||0,i?.13:.06),$.punch=Math.max($.punch||0,i?1:.45),Mg(xg(t),i?`#fff2b0`:`#ffffff`,i?16:8,t.kdir),i&&(_g(xg(t),`#fff2b0`,1.6),Pg(`#fff6d0`,.35)),Cg(t,(i?`Chí mạng `:``)+o,r>1?`#ffdf5a`:r<1?`#c9d3dd`:`#ffffff`,i||r>1),Y(i?`crit`:`hit`),i&&($.shake=Math.max($.shake,.2)),t.boss&&!t.phase2&&t.hp>0&&t.hp<t.max/2&&Tg(t),t.hp<=0&&(t.hp=0,t.dead=!0,t.deadT=0,gg(xg(t),K[t.el].color,30,5)),o}function Tg(e){e.phase2=!0,e.atk=Math.round(e.atk*1.3),e.def=Math.round(e.def*1.15),e.scale*=1.2,e.ring.scale.setScalar(e.scale);let t={...e.look,aura:`#ffd23a`,glow:`#ffe27a`,gear:Object.fromEntries(Object.keys(e.look.gear).map(e=>[e,5]))};e.g.remove(e.mesh),e.mesh.userData.dispose(),e.mesh=zd(t),e.g.add(e.mesh),e.uni=e.mesh.userData.uniforms,e.look=t,fg(`BIẾN HÌNH!`,!0),Y(`boss`),$.shake=.8;for(let t=0;t<3;t++)_g(e.g.position.clone(),t%2?`#ff3050`:`#ffd23a`,2.5+t);gg(xg(e),`#ffd23a`,60,7,.16),Cg(e,`Công +30%`,`#ffd23a`,!0),e.bar.classList.add(`rage`)}function Eg(e,t){if(e.dead)return;let n=Math.round(Math.min(t,e.max-e.hp));e.hp+=n,Cg(e,`+`+n,`#7dff8a`);for(let t=0;t<8;t++)hg(e.g.position.clone().add(new B(Q(-.6,.6),Q(-.5,.2),Q(-.3,.3))),`#7dff8a`,{vel:new B(0,Q(1,2),0),size:.09,life:.9,geo:Dg})}var Dg=new io(1,0).scale(.6,1,.25);async function Og(e,t){let n=e.side===`team`?1:-1;e.wind=.001,e.windDir=n,Ng(e,K[e.el].color,8),await bg(170),e.wind=0,e.dashTo=t.g.position.clone().add(new B(-n*1.6*t.scale*.6,0,0)),e.dashT=0,await bg(220)}function kg(e,t){let n=xg(e);if(Fg(n,K[t].color),t===`fire`){gg(n,`#ff8a2a`,14,3,.12);for(let e=0;e<6;e++)hg(n.clone().add(new B(Q(-.3,.3),0,0)),`#ffcf5a`,{vel:new B(Q(-.4,.4),Q(1.5,2.5),0),size:.1,life:.6})}else if(t===`ice`)for(let e=0;e<8;e++)hg(n,`#c8f3ff`,{vel:new B(Q(-1,1),Q(-1,1),Q(-.5,.5)).normalize().multiplyScalar(3),size:.12,life:.5,geo:Ag});else if(t===`thunder`)vg(n.clone().add(new B(Q(-.6,.6),1.6,0)),n,`#fff59a`),gg(n,`#fff59a`,10,3,.08);else if(t===`wood`)for(let e=0;e<8;e++)hg(n,`#7ddc5a`,{vel:new B(Q(-1,1),Q(-.5,1.5),Q(-.5,.5)).multiplyScalar(2),size:.1,life:.7,geo:Dg,grav:2});else for(let e=0;e<10;e++)hg(n,e%2?`#e0d0ff`:`#b58cff`,{vel:new B(Q(-1,1),Q(-1,1),0).normalize().multiplyScalar(2.5),size:.09,life:.6,geo:jg})}var Ag=new io(1,0).scale(.35,1.2,.35),jg=new io(1,0).scale(1,1,.2);function Mg(e,t,n,r){for(let i=0;i<n;i++)hg(e,t,{vel:new B(r*Q(1.5,5),Q(-2.5,2.5),Q(-1,1)),size:Q(.04,.08),life:Q(.25,.45),geo:Ag,grav:3})}function Ng(e,t,n){let r=xg(e);for(let i=0;i<n;i++){let n=new B(Q(-1,1),Q(-1,1),Q(-.4,.4)).normalize().multiplyScalar(1.3*e.scale);hg(r.clone().add(n),t,{vel:n.clone().multiplyScalar(-4.5),size:.08,life:.22})}}function Pg(e,t=.5){let n=document.createElement(`div`);n.className=`bflash`,n.style.background=e,n.style.setProperty(`--op`,t),qh(`#battle`).appendChild(n),setTimeout(()=>n.remove(),420)}function Fg(e,t){let n=new H(new co(.75,.07,6,24,Math.PI*.9),mg(t));n.position.copy(e),n.rotation.z=Q(-1,1)+Math.PI/2,n.rotation.y=Q(-.4,.4),$.arena.scene.add(n),$.fx.push({m:n,vel:new B,life:.28,max:.28,size:1,grow:0,dispose:!0,keep:!0});let r=new H(new co(.75,.025,6,24,Math.PI*.9),mg(`#ffffff`));r.position.copy(e),r.rotation.copy(n.rotation),$.arena.scene.add(r),$.fx.push({m:r,vel:new B,life:.22,max:.22,size:1,grow:0,dispose:!0,keep:!0})}async function Ig(e,t){let n=Kh(t);Y(`swing`),await Og(e,n),kg(n,e.el),wg(e,n,1),e.energy=Math.min(100,e.energy+34),await bg(320),ag(e)===`cua`&&!n.dead&&(Cg(n,`Cua kẹp!`,`#ff8a6a`),Fg(xg(n),`#ff5a3a`),wg(e,n,.45),await bg(200))}async function Lg(e,t,n){let r=e.el,i=K[r].color;e.energy=0,Y({fire:`fire`,ice:`ice`,thunder:`thunder`,wood:`heal`,moon:`moon`}[r]),Cg(e,Ih[r].name+`!`,i,!0),_g(e.g.position.clone(),i,1.2*e.scale),e.cast=1,Pg(i,.28),$.punch=.8;for(let t=0;t<3;t++)Ng(e,t%2?`#ffffff`:i,10),await bg(100);if(r===`fire`){let n=t.reduce((e,t)=>t.hp<e.hp?t:e);await yg(xg(e),xg(n),`#ff7a2a`,.45,.55),gg(xg(n),`#ff9a3a`,40,6,.16),gg(xg(n),`#ffe07a`,20,3,.1),_g(xg(n),`#ff6a1a`,2),$.shake=.35,wg(e,n,2.6)}else if(r===`ice`){let n=Kh(t);for(let t=0;t<3;t++)yg(xg(e).add(new B(0,(t-1)*.4,0)),xg(n),`#9be8ff`,.16,.4+t*.06);await bg(520),gg(xg(n),`#d8f6ff`,30,4,.1),wg(e,n,1.8),n.dead||(n.frozen=1,Cg(n,`Đóng băng`,`#9be8ff`),n.ice=Rg(n))}else if(r===`thunder`){for(let e of t)vg(xg(e).add(new B(Q(-1,1),7,0)),xg(e)),gg(xg(e),`#fff59a`,16,4,.1);$.shake=.3,await bg(120);for(let n of t)wg(e,n,1.2)}else if(r===`wood`)for(let t of n)_g(t.g.position.clone(),`#7dff8a`,1.4),Eg(t,e.atk*1.1+t.max*.1);else{for(let e of t){let t=new H(new Ii(.6*e.scale,.6*e.scale,12,16,1,!0),mg(`#c9a8ff`,.6));t.position.copy(e.g.position).add(new B(0,5,0)),$.arena.scene.add(t),$.fx.push({m:t,vel:new B,life:.6,max:.6,size:1,grow:0,dispose:!0,keep:!0}),_g(e.g.position.clone(),`#e0d0ff`,1.6)}await bg(150);let r=0;for(let n of t)r+=wg(e,n,1);Eg(n.reduce((e,t)=>t.hp/t.max<e.hp/e.max?t:e),r*.3)}await bg(450)}function Rg(e){let t=new H(new ro(1.1*e.scale,0),new So({color:`#bff1ff`,gradientMap:gd,transparent:!0,opacity:.5}));return t.position.copy(e.g.position),$.arena.scene.add(t),t}async function zg(e,t){let n=K[e.el].color;e.energy=0,Cg(e,`Đại Hải Khiếu!`,`#ff5a6a`,!0),$.shake=.5,Y(`boss`);for(let t=0;t<3;t++)_g(e.g.position.clone(),n,2+t),await bg(120);for(let r of t)yg(xg(e),xg(r),n,.3,.45);await bg(480);for(let r of t)gg(xg(r),n,18,4,.12),wg(e,r,.95);await bg(450)}async function Bg(e){let t=cg(e.side===`team`?`enemy`:`team`),n=cg(e.side);t.length&&(ag(e)===`sua`&&e.hp<e.max&&Eg(e,e.max*.07),e.frozen?(e.frozen--,Cg(e,`Bị đóng băng`,`#9be8ff`),!e.frozen&&e.ice&&(gg(e.ice.position,`#d8f6ff`,20,3,.1),$.arena.scene.remove(e.ice),e.ice=null),await bg(450)):(e.side===`team`&&e.energy>=100&&($.auto||e.want)?(e.want=!1,await Lg(e,t,n)):e.side===`enemy`&&e.energy>=100?e.boss?await zg(e,t):await Lg(e,t,n):await Ig(e,t),e.side===`enemy`&&!e.boss&&!$.pvp&&(e.energy=Math.min(100,e.energy+8)),e.boss&&(e.energy=Math.min(100,e.energy+18))))}async function Vg(){let e=$.run;for(;$.active&&e===$.run;){$.queue.length||($.queue=$.units.filter(e=>!e.dead).sort((e,t)=>t.spd-e.spd));let t=$.queue.shift();if(t&&!t.dead){if(Xg(),await Bg(t),e!==$.run)return;if(Xg(),!cg(`enemy`).length){if(await Hg(),e!==$.run)return}else if(!cg(`team`).length){Yg();return}}}}async function Hg(){if($.pvp){$.run++;for(let e of cg(`team`))e.f.xp+=Wf(35);Y(`win`),fg(`CHIẾN THẮNG!`,!1),gg(new B(0,1.2,0),`#ffd23a`,65,6,.16),J(),_m();let e=$.pvp.onDone;setTimeout(()=>e(!0,()=>e_()),950);return}let e=$.tower?Math.floor($.tower/7):$.m*3+$.l,t=Math.round(25*(1+e)*($.wave===4?6:1));t=Wf(t),$.coins+=t,q.coins+=t;for(let t of cg(`team`))t.f.xp+=Wf(18*(1+e));if(Xh.track(`win`),J(),_m(),$.tower)await bg(900),Gg();else{await bg(900);for(let e of $.units.filter(e=>e.side===`enemy`))sg(e);if($.queue=[],$.wave<4){$.wave++;for(let e of cg(`team`))Eg(e,e.max*.2);dg(),await bg(900)}else Ug()}}function Ug(){$.run++;let{m:e,l:t}=$,n=e*3+t,r=zh(e,t),i=!q.boss.cleared[r];q.boss.cleared[r]=!0;let a=2+n+(i?8:0);q.gems+=a;let o=Math.min(5,Math.floor(n/2)+ +(Math.random()<.35)),s=Object.keys(_f);Wg({id:`g`+Date.now().toString(36),slot:Kh(s),tier:o,el:Nf(),set:Math.random()<.3+.2*t?Fh[e].set:void 0},n>=5&&Math.random()<.5?{id:`g`+Date.now().toString(36)+`x`,slot:Kh(s),tier:Math.max(0,o-1),el:Nf(),set:Math.random()<.4?Fh[e].set:void 0}:null,`Thưởng: ${$.coins} xu · ${a} ngọc${i?` (lần đầu qua cấp)`:``}`)}function Wg(e,t,n){let r=e.tier;J(),_m(),Y(`win`),fg(`CHIẾN THẮNG!`,!1);let i=document.createElement(`button`);i.className=`drop`,i.style.setProperty(`--t`,gf[r].color),i.innerHTML=`<span class="beam"></span><img src="${$d(e.slot,e.tier)}" alt=""><b>Nhặt đồ</b>`;let a=Sg(new B(4.6,-1.6,.5));i.style.left=a.x+`px`,i.style.top=a.y+`px`,qh(`#battle`).appendChild(i),gg(new B(4.6,-1.6,.5),gf[r].color,50,5,.14),i.onclick=()=>{Y(`coin`),q.bag.push(e),t&&q.bag.push(t),J(),_m(),i.remove(),um(`<div class="reveal" style="--t:${gf[r].color}"><img src="${$d(e.slot,e.tier)}" alt="" class="rv"><h2 style="color:${gf[r].color}">${Sf(e)}</h2>
      <p>${Object.entries(xf(e)).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${t}`).join(` · `)}</p>
      ${e.set?`<p style="color:${If[e.set].color}">${If[e.set].name} (gom 3 hoặc 5 món để nhận thưởng bộ)</p>`:``}${t?`<p>Thêm: <b style="color:${gf[t.tier].color}">${Sf(t)}</b></p>`:``}<p class="muted">${n}</p></div>`,$.tower&&$.tower<100?[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>e_()},{label:`Tầng ${$.tower+1} · 5 thể lực`,cls:`btn-gold`,fn:()=>Kg()}]:[{label:`Về hồ`,cls:`btn-gold`,fn:()=>e_()}],``,!1)}}function Gg(){$.run++;let e=$.tower,t=e%10==0;q.tower=Math.max(q.tower||0,e);let n=t?5+e/5:e%5==0?2:0;if(q.gems+=n,Xh.track(`tower`),J(),_m(),Y(`win`),fg(`Qua tầng ${e}!`,!1),t){let t=Math.min(5,1+Math.floor(e/20));Wg({id:`g`+Date.now().toString(36),slot:Kh(Object.keys(_f)),tier:t,set:Fh[Math.min(4,Math.floor((e-1)/20))].set},null,`Tầng ${e}: ${$.coins} xu · ${n} ngọc`);return}let r=e+1;um(`<h2>Qua tầng ${e}!</h2><p>Nhặt được ${$.coins} xu${n?` · ${n} ngọc`:``}.</p><p class="muted">Đội giữ nguyên máu khi lên tầng. Tầng boss: 10, 20, 30…</p>`,e>=100?[{label:`Về hồ`,cls:`btn-gold`,fn:()=>e_()}]:[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>e_()},{label:`Tầng ${r} · 5 thể lực`,cls:`btn-gold`,fn:()=>Kg()}],``,!1)}function Kg(){let e=Hh();if(e.v<5){Z(`Hết thể lực.`),e_(),Wh();return}e.v>=60&&(e.t=Date.now()),e.v-=5,J(),Uh(),$.tower++,$.coins=0,$.queue=[],$.run++,qg();for(let e of $.units.filter(e=>e.side===`enemy`||e.dead))sg(e);for(let e of cg(`team`))Eg(e,e.max*.15);$.wave=$.tower%10==0?4:0,dg(),Xg();let t=$.run;bg(1e3).then(()=>{t===$.run&&Vg()})}function qg(){$.m=Math.min(4,Math.floor(($.tower-1)/20)),$.l=0,qh(`.bmap`).textContent=`Tháp Thủy Thần · Tầng ${$.tower}`}function Jg(){Zg(0,0,Math.min(100,(q.tower||0)+1))}function Yg(){if($.run++,Y(`lose`),$.pvp){fg(`THẤT BẠI`,!0);let e=$.pvp.onDone;setTimeout(()=>e(!1,()=>e_()),850)}else $.tower?um(`<h2>Dừng ở tầng ${$.tower}</h2><p>Kỷ lục: tầng ${q.tower||0}. Nhặt được ${$.coins} xu.</p><p class="muted">Lên cấp, cường hóa trang bị rồi leo tiếp.</p>`,[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>e_()}],``,!1):um(`<h2>Đội đã thua</h2><p>Ải ${$.wave+1}/5 của ${Fh[$.m].name}. Nhặt được ${$.coins} xu.</p><p class="muted">Gợi ý: cho cá lên cấp, tiến hóa, mặc trang bị tốt hơn hoặc chọn cá khắc hệ (Lửa > Mộc > Sấm > Băng > Lửa).</p>`,[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>e_()},{label:`Đánh lại`,cls:`btn-gold`,fn:()=>Zg($.m,$.l)}],``,!1)}function Xg(){let e=qh(`.bteam`),t=$.units.filter(e=>e.side===`team`);e.childElementCount!==t.length&&(e.innerHTML=t.map((e,t)=>`<div class="tcard" data-i="${t}" style="--el:${K[e.el].color}">
      <img src="${Qd(e.look,e.look.glow)}" alt=""><div class="tinfo"><b>${Jh(e.name)}</b><span class="hp"><i></i></span><span class="en"><i></i></span></div>
      <button class="sk" aria-label="${Ih[e.el].name}">${Ih[e.el].name}</button></div>`).join(``),e.querySelectorAll(`.tcard`).forEach(e=>{let n=t[+e.dataset.i];e.querySelector(`.sk`).onclick=()=>{n.energy>=100&&!n.dead&&(n.want=!0,Y(`click`),$.queue=[n,...$.queue.filter(e=>e!==n)],e.classList.add(`queued`))}})),t.forEach((t,n)=>{let r=e.children[n];r.querySelector(`.hp i`).style.width=t.hp/t.max*100+`%`,r.querySelector(`.en i`).style.width=t.energy+`%`,r.classList.toggle(`ready`,t.energy>=100&&!t.dead),r.classList.toggle(`dead`,t.dead),t.want||r.classList.remove(`queued`)})}function Zg(e,t,n=0){if(dm(),$.active&&$g(),!q.team.map(e=>q.fish.find(t=>t.id===e)).filter(e=>e&&tp(e.xp)>=5).length){Z(`Đội chưa có cá. Chọn cá Lv 5 trở lên vào đội.`),f_();return}let r=Hh(),i=n?5:Bh(e,t);n&&(e=Math.min(4,Math.floor((n-1)/20)),t=0),r.v<i?(Z(`Cần ${i} thể lực, bạn còn ${r.v}.`),Wh()):(r.v>=60&&(r.t=Date.now()),r.v-=i,J(),Uh(),$.arena=$h(Fh[e]),Object.assign($,{active:!0,pvp:null,m:e,l:t,tower:n,wave:n&&n%10==0?4:0,coins:0,queue:[],units:[],fx:[],timers:[],run:($.run||0)+1,shake:0}),document.body.classList.add(`inbattle`),zp(),qh(`#battle`).classList.remove(`hidden`),qh(`.bmap`).textContent=n?`Tháp Thủy Thần · Tầng ${n}`:`${Fh[e].name} · Cấp ${t+1}`,qh(`#bAuto`).classList.toggle(`on`,$.auto),qh(`.bteam`).innerHTML=``,lg(),dg(),Xg(),t_(),bg(1200).then(()=>Vg()))}function Qg(e,t){return dm(),$.active&&$g(),q.team.map(e=>q.fish.find(t=>t.id===e)).filter(e=>e&&tp(e.xp)>=5).length?($.arena=$h(ig),Object.assign($,{active:!0,pvp:{rival:e,onDone:t},m:0,l:0,tower:0,wave:0,coins:0,queue:[],units:[],fx:[],timers:[],run:($.run||0)+1,shake:0}),document.body.classList.add(`inbattle`),zp(),qh(`#battle`).classList.remove(`hidden`),qh(`.bmap`).textContent=`Đấu Trường · ⚔ ${e.name} (${e.pts}đ)`,qh(`#bAuto`).classList.toggle(`on`,$.auto),qh(`.bteam`).innerHTML=``,lg(rg),ug(e),Xg(),t_(),bg(1200).then(()=>Vg()),!0):(Z(`Đội chưa có cá. Chọn cá Lv 5 trở lên vào đội.`),f_(()=>Xh.openArena?.()),!1)}function $g(){for(let e of[...$.units])sg(e);for(let e of $.fx)e.m&&($.arena.scene.remove(e.m),e.m.material.dispose(),e.dispose&&e.m.geometry.dispose()),e.core&&$.arena.scene.remove(e.core);$.fx=[],$.timers=[],qh(`#battle`).querySelectorAll(`.drop,.dmg`).forEach(e=>e.remove())}function e_(){$.run++,$g(),$.active=!1,$.pvp=null,document.body.classList.remove(`inbattle`),zp(),qh(`#battle`).classList.add(`hidden`),_m()}function t_(){$.arena&&($.arena.camera.aspect=innerWidth/innerHeight,$.arena.camera.updateProjectionMatrix())}function n_(e){if(!$.active)return;$.hitstop>0&&($.hitstop-=e);let t=e*$.speed*($.hitstop>0?.06:1);$.time+=t;let n=$.time;for(let e of $.arena.anim)e(n,t);for(let e of[...$.timers])e.t-=t,e.t<=0&&($.timers.splice($.timers.indexOf(e),1),e.res());for(let e of $.units){e.uni.uTime.value+=t,e.uni.uAmp.value=e.dead?.02:.12;let r=e.home.clone();if(r.y+=Math.sin(n*2+e.ph)*.12,e.wind>0&&(e.wind=Math.min(1,e.wind+t*7),r.x-=e.windDir*.55*Math.sin(e.wind*Math.PI/2)),e.dashTo){e.dashT+=t/.5,e.dashT<.5&&Math.random()<.85&&hg(e.g.position.clone().add(new B(Q(-.2,.2),Q(-.2,.2),0)),K[e.el].color,{size:.14*e.scale,life:.28});let n=e.dashT<.5?e.dashT*2:2-e.dashT*2;r.lerp(e.dashTo,Math.max(0,Math.sin(Math.min(1,n)*Math.PI/2))),e.dashT>=1&&(e.dashTo=null)}if(e.flash>0&&(e.flash-=t*3,r.x+=Math.sin(n*60)*.08*e.flash),e.knock>0&&(e.knock=Math.max(0,e.knock-t*4),r.x+=e.kdir*.6*e.knock*e.knock),e.cast>0?(e.cast-=t*1.5,e.g.scale.setScalar(e.scale*(1+.12*Math.sin(e.cast*Math.PI)))):e.dead||e.g.scale.setScalar(e.scale),!e.dead){let n=e.dashTo&&e.dashT<.5?Math.sin(e.dashT*2*Math.PI)*.35:e.wind>0?-.18*e.wind:0;e.g.rotation.z+=((e.side===`team`?-n:n)-e.g.rotation.z)*Math.min(1,t*14),e.knock>0&&(e.g.scale.x*=1-.18*e.knock,e.g.scale.y*=1+.14*e.knock)}e.dead&&(e.deadT+=t,e.g.rotation.z=Math.min(Math.PI,e.deadT*4)*(e.side===`team`?1:-1),r.y=e.home.y-e.deadT*1.2,e.g.scale.setScalar(e.scale*Math.max(.01,1-e.deadT*.6)),e.ring.visible=!1,e.bar.style.display=`none`),e.g.position.copy(r),e.ring.position.set(r.x,r.y-.7*e.scale,r.z),e.ring.material.opacity=.35+.25*Math.sin(n*3+e.ph),e.ice&&e.ice.position.copy(r);let i=e.mesh.children[1];if(i?.material&&(i.material.emissiveIntensity=e.flash>0?e.flash*.8:e.look.glow?.4:0),i?.material&&e.flash>0?i.material.emissive.set(`#ffffff`):i?.material&&i.material.emissive.set(e.look.glow||`#000000`),!e.dead){let t=Sg(e.home.clone().add(new B(0,.95*e.scale+.25,0)));e.bar.style.transform=`translate(${t.x}px, ${t.y}px)`,e.bar.querySelector(`.hp i`).style.width=e.hp/e.max*100+`%`}}for(let e of[...$.fx]){if(e.proj){e.t+=t/e.dur;let n=e.from.clone().lerp(e.to,Math.min(1,e.t));n.y+=Math.sin(Math.min(1,e.t)*Math.PI)*.8,e.m.position.copy(n),e.core.position.copy(n),e.trail&&Math.random()<.9&&hg(n,e.color,{size:e.size*.6,life:.35,vel:new B(Q(-.5,.5),Q(-.5,.5),0)}),e.t>=1&&($.arena.scene.remove(e.m,e.core),e.m.material.dispose(),e.core.material.dispose(),$.fx.splice($.fx.indexOf(e),1),e.res());continue}e.life-=t;let n=Math.max(0,e.life/e.max);e.m.position.addScaledVector(e.vel,t),e.vel.multiplyScalar(.94),e.vel.y-=e.grav*t,e.keep||e.m.scale.setScalar(e.size*(e.grow?1+(1-n)*e.grow:.4+n*.6)),e.grow&&e.dispose&&(e.m.rotation.x=Math.PI/2),e.m.material.opacity=n,e.life<=0&&($.arena.scene.remove(e.m),e.m.material.dispose(),e.dispose&&e.m.geometry.dispose(),$.fx.splice($.fx.indexOf(e),1))}let r=$.arena.camera;$.punch>0&&($.punch=Math.max(0,$.punch-e*4));let i=17-($.punch||0)*.7;$.shake>0?($.shake-=e,r.position.set(Q(-1,1)*$.shake*.5,1.6+Q(-1,1)*$.shake*.4,i)):r.position.set(Math.sin(n*.2)*.3,1.6,i),r.lookAt(0,.4,0)}function r_(){Yh.render($.arena.scene,$.arena.camera)}var i_=e=>({...pp(Fh[e].bossEl),sp:Fh[e].bossSp,fin:2,form:2,gear:{mu:2+e,giap:2+e,canh:2+e},aura:`#ff3050`,glow:K[Fh[e].bossEl].color}),a_=Fh.map((e,t)=>i_(t));function o_(){let e=q.team.map(e=>q.fish.find(t=>t.id===e)).filter(Boolean),t=um(`<div class="shophead"><h2>Đánh boss</h2><span class="stbadge"><span class="i-bolt"></span>${Hh().v}/60</span><button class="btn btn-s btn-arena-go" id="goArenaMap">🏆 Đấu Trường</button><div class="teamrow">${e.map(e=>`<img src="${Qd(sp(e),sp(e).glow)}" alt="${Jh(e.name)}">`).join(``)}${`<i></i>`.repeat(Math.max(0,6-e.length))}<button class="btn btn-s btn-gold" id="editTeam">Đội hình ${e.length}/6</button></div></div>
    <div class="sea">${l_()}${Fh.map((e,t)=>c_(e,t)).join(``)}</div>
    <p class="muted hint2">Chạm vào một đảo để chọn cấp. Mỗi cấp có 5 ải, ải cuối là boss.</p>`,[{label:`Đóng`,cls:`btn-ghost`}],`shopm bossm`);qh(`#editTeam`,t.el).onclick=()=>{Y(`click`),t.close(),f_()},qh(`#goArenaMap`,t.el).onclick=()=>{Y(`click`),t.close(),Xh.openArena?.()},t.el.querySelectorAll(`.isl[data-m]`).forEach(e=>{e.onclick=()=>{Y(`click`),u_(+e.dataset.m)}}),qh(`#islTower`,t.el).onclick=()=>{Y(`click`),d_()}}var s_=e=>[0,1,2].filter(t=>q.boss.cleared[zh(e,t)]).length;function c_(e,t){let n=Gh(t,0),r=s_(t);return`<button class="isl ${n?``:`lock`}" data-m="${t}" style="--land:${e.card}" aria-label="${Jh(e.name)}">
    <span class="iboss"><img src="${Qd(a_[t],a_[t].glow)}" alt="">${n?``:`<i class="ilock">🔒</i>`}</span>
    <span class="land"></span>
    <b>${e.name}</b><span class="istars">${`★`.repeat(r)}<em>${`★`.repeat(3-r)}</em></span></button>`}function l_(){let e=q.tower||0;return`<button class="isl tower" id="islTower" style="--land:linear-gradient(160deg,#ffcf5a,#b86a1c)" aria-label="Tháp Thủy Thần">
    <span class="iboss"><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M12 46V18h16v28z" fill="#e9d2a0" stroke="#3a1f10" stroke-width="1.6"/><path d="M9 18l11-14 11 14z" fill="#d9573a" stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 46v-8a3 3 0 0 1 6 0v8z" fill="#5a3518"/><rect x="17.5" y="24" width="5" height="6" rx="2.5" fill="#6ec3ff" stroke="#3a1f10" stroke-width="1.2"/></svg></span>
    <span class="land"></span>
    <b>Tháp Thủy Thần</b><span class="istars tw">${e>=100?`Hoàn thành`:`Tầng `+(e+1)}</span></button>`}function u_(e){let t=Fh[e];if(!Gh(e,0)){Y(`error`),Z(`Thắng boss cấp 3 của đảo ${e} để mở đảo này.`);return}let n=um(`<div class="idet" style="--land:${t.card}"><div class="idhead"><img src="${Qd(a_[e],a_[e].glow)}" alt=""><div><h2>${e+1}. ${t.name}</h2><p class="muted">Boss: <b>${t.boss}</b> · hệ ${K[Fh[e].bossEl].name}</p></div></div>
    <div class="idlv">${[0,1,2].map(t=>{let n=Gh(e,t),r=q.boss.cleared[zh(e,t)];return`<button class="lvb2 ${r?`done`:``}" data-l="${t}" ${n?``:`disabled`}><b>${r?`★`:n?`☆`:`🔒`} Cấp ${t+1}</b><small><span class="i-bolt"></span>${Bh(e,t)}</small><small>Rớt đồ ${gf[Math.min(5,Math.floor((e*3+t)/2))].name}+</small></button>`}).join(``)}</div></div>`,[{label:`← Bản đồ`,cls:`btn-ghost`}],`idetm`);n.el.querySelectorAll(`.lvb2`).forEach(t=>{t.onclick=()=>{Y(`click`),n.close(),Zg(e,+t.dataset.l)}})}function d_(){let e=q.tower||0,t=um(`<div class="idet"><div class="idhead"><div class="twbig">${e>=100?`★`:e+1}</div><div><h2>Tháp Thủy Thần</h2><p class="muted">Kỷ lục: ${e}/100 tầng · boss mỗi 10 tầng</p></div></div>
    <div class="idlv"><button class="lvb2" id="goTower" ${e>=100?`disabled`:``}><b>Leo tầng ${Math.min(100,e+1)}</b><small><span class="i-bolt"></span>5 mỗi tầng</small><small>Càng cao quà càng lớn</small></button></div></div>`,[{label:`← Bản đồ`,cls:`btn-ghost`}],`idetm`);qh(`#goTower`,t.el).onclick=()=>{Y(`click`),t.close(),Jg()}}function f_(e=o_){let t=um(`<div class="shophead"><h2>Đội hình</h2><b class="tpow"></b><small class="muted">Chọn tối đa 6 cá, Lv 5 trở lên. Mỗi hệ có kỹ năng riêng.</small></div><div class="tgrid"></div>`,[{label:`Xong`,cls:`btn-gold`,fn:()=>e?.()}],`shopm teamm`),n=()=>{q.team=q.team.filter(e=>q.fish.some(t=>t.id===e&&tp(t.xp)>=5)),qh(`.tpow`,t.el).textContent=`⚔ Lực chiến đội `+Xf(q).toLocaleString(`vi-VN`),qh(`.tgrid`,t.el).innerHTML=q.fish.map(e=>{let t=tp(e.xp)>=5,n=q.team.indexOf(e.id);Gf(e);let r=sp(e);return`<button class="tpick ${n>=0?`on`:``}" data-id="${e.id}" ${t?``:`disabled`} style="--el:${K[e.el].color}">
        ${n>=0?`<span class="ord">${n+1}</span>`:``}<img src="${Qd(r,r.glow)}" alt="">
        <b>${Jh(e.name)}</b><small>${K[e.el].name} · Lv ${tp(e.xp)}</small>
        <small class="skn">${t?Ih[e.el].name:`Cần Lv 5`}</small><small class="pw">⚔ ${Jf(e).toLocaleString(`vi-VN`)}</small></button>`}).join(``),t.el.querySelectorAll(`.tpick`).forEach(e=>{e.onclick=()=>{Y(`click`);let t=e.dataset.id,r=q.team.indexOf(t);r>=0?q.team.splice(r,1):q.team.length<6?q.team.push(t):Z(`Đội đã đủ 6 cá.`),J(),n()}})};n()}var p_=(e,t=document)=>t.querySelector(e),m_=()=>{let e=new Date;return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`},h_=()=>{let e=new Date(Date.now()-864e5);return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`};function g_(e){let t=[];if(e.coins&&(q.coins+=e.coins,t.push(`<span class="i-coin"></span>${e.coins}`)),e.gems&&(q.gems+=e.gems,t.push(`<span class="i-gem"></span>${e.gems}`)),e.stamina){let n=Hh();n.v+=e.stamina,t.push(`<span class="i-bolt"></span>${e.stamina}`)}if(e.food)for(let[n,r]of Object.entries(e.food))$f[n]&&(q.food[n]=(q.food[n]||0)+r,t.push(`<span class="fi">${Gp(n,20)}</span>${$f[n].name} x${r}`));if(e.pets)for(let n of e.pets)zf[n]&&((q.pets||=[]).push(n),t.push(`<b style="color:${zf[n].color}">${zf[n].name}</b>`));if(e.chest){let n=Hf(e.chest);q.bag.push(n),t.push(`<b style="color:${gf[n.tier].color}">${Sf(n)}</b>`)}if(e.canh)for(let n=0;n<e.canh;n++)q.bag.push(Ef()),t.push(`<b style="color:#d4b06a">Cánh Hải Vương (7 ngày)</b>`);if(e.bg&&rm[e.bg]&&(q.bgs||=[`tantich`],q.bgs.includes(e.bg)||q.bgs.push(e.bg),mm()?.setBg(e.bg),t.push(`<b style="color:#d4b06a">Phông nền ${rm[e.bg].name}</b>`)),e.zp)for(let n=0;n<e.zp;n++){let e={id:gp(),kind:`fish`,rar:`fish`,ca:`#d4b06a`,cb:`#121316`,total:1e3,readyAt:Date.now(),gift:!0,child:yp(q.fish.map(e=>e.name),!0)};(q.eggs||=[]).push(e),t.push(`<b style="color:#d4b06a">Ngư chiến ZELDA ${mf[e.child.zp].name}</b>`),q.fish.length<6?setTimeout(()=>mm()?.hatch(e),1600):t.push(`<small>(hồ đã đủ 6 ngư chiến: trứng chờ ở mục Lai giống)</small>`)}return J(),_m(),Uh(),t.join(` · `)}var __=e=>[e.coins&&`<span class="i-coin"></span>${e.coins}`,e.gems&&`<span class="i-gem"></span>${e.gems}`,e.stamina&&`<span class="i-bolt"></span>${e.stamina}`,...Object.entries(e.food||{}).filter(([e])=>$f[e]).map(([e,t])=>`<span class="fi">${Gp(e,20)}</span>${$f[e].name} x${t}`),e.chest&&bf[e.chest].name,...(e.pets||[]).filter(e=>zf[e]).map(e=>zf[e].name),e.bg&&rm[e.bg]&&`Phông nền `+rm[e.bg].name,e.zp&&`Ngư chiến ZELDA PHONE x`+e.zp,e.canh&&`Cánh Hải Vương 7 ngày`].filter(Boolean).join(` · `),v_=[{k:`feed`,name:`Cho cá ăn`,n:10,r:{coins:100}},{k:`coin`,name:`Nhặt xu trong hồ`,n:20,r:{coins:150}},{k:`win`,name:`Thắng ải đánh boss`,n:3,r:{gems:5,stamina:10}},{k:`breed`,name:`Lai giống 1 lần`,n:1,r:{gems:3}},{k:`enh`,name:`Cường hóa trang bị`,n:2,r:{coins:200}},{k:`tower`,name:`Qua 1 tầng Tháp Thử Thách`,n:1,r:{gems:3}},{k:`arena`,name:`Đấu 2 trận Đấu Trường`,n:2,r:{coins:180,gems:3}}],y_={gems:5,chest:`go`};function b_(){return q.daily&&q.daily.day===m_()||(q.daily={day:m_(),p:{},got:{}}),q.daily}function x_(e,t=1){let n=b_(),r=v_.find(t=>t.k===e);if(!r)return;let i=n.p[e]||0;n.p[e]=Math.min(r.n,i+t),i<r.n&&n.p[e]>=r.n&&Z(`Hoàn thành nhiệm vụ: ${r.name}! Vào Nhiệm vụ để nhận thưởng.`),J(),C_()}function S_(){let e=b_(),t=v_.filter(t=>(e.p[t.k]||0)>=t.n&&!e.got[t.k]).length;return v_.every(t=>e.got[t.k])&&!e.got.all&&t++,E_()&&t++,t}function C_(){let e=document.getElementById(`questBadge`);if(!e)return;let t=S_();e.textContent=t||``,e.style.display=t?``:`none`}var w_=[{coins:200},{gems:5},{food:{trun:10}},{stamina:30},{gems:10},{food:{dan:2}},{gems:10,chest:`ngoc`}],T_=()=>q.login??={streak:0,last:``},E_=()=>T_().last!==m_();function D_(){let e=T_();return e.last===h_()?e.streak%7:0}function O_(e){if(e.chest)return`<span class="lico"><span class="chest" style="--c:${bf[e.chest].color}"></span></span><b>+${e.gems||0} Ngọc</b><em class="lsub">${bf[e.chest].name}</em>`;if(e.coins)return`<span class="lico"><span class="i-coin"></span></span><b>+${e.coins}</b>`;if(e.gems)return`<span class="lico"><span class="i-gem"></span></span><b>+${e.gems}</b>`;if(e.stamina)return`<span class="lico"><span class="i-bolt"></span></span><b>+${e.stamina}</b>`;if(e.food){let[t,n]=Object.entries(e.food)[0],r=$f[t]?.name.replace(`Trùn đỏ`,`Trùn`).replace(`Linh đan`,`Đan`)||t;return`<span class="lico">${Gp(t,26)}</span><b>${r} x${n}</b>`}return`<b>${__(e)}</b>`}function k_(e=E_()?`login`:`daily`){let t=um(`<div class="shophead"><h2>Nhiệm vụ</h2><div class="tabs"><button data-t="daily">Hằng ngày</button><button data-t="login">Điểm danh 7 ngày</button></div><button class="x qclose" aria-label="Đóng">×</button></div><div class="qbody"></div>`,[],`shopm questm`);p_(`.qclose`,t.el).onclick=()=>{Y(`click`),t.close()};let n=p_(`.modal`,t.el),r=p_(`.qbody`,t.el),i=()=>{if(n.classList.toggle(`is-login`,e===`login`),t.el.querySelectorAll(`.tabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.t===e)),e===`daily`){let e=b_(),t=v_.every(t=>e.got[t.k]),n=v_.filter(t=>e.got[t.k]).length,a=t=>{let n=(e.p[t.k]||0)>=t.n;return e.got[t.k]?2:+!n};r.innerHTML=`<div class="qtop ${e.got.all?`got`:t?`ok`:``}"><div class="qtopi">${q_.all}</div><div class="qtopt"><b>Hoàn thành tất cả ${n}/${v_.length}</b><span class="qbar"><i style="width:${n/v_.length*100}%"></i></span><small>${__(y_)}</small></div>
          <button class="qget" data-q="all" ${t&&!e.got.all?``:`disabled`}>${e.got.all?`✓`:`Nhận`}</button></div>
        <div class="qlist2">${[...v_].sort((e,t)=>a(e)-a(t)).map(t=>{let n=Math.min(t.n,e.p[t.k]||0),r=n>=t.n,i=e.got[t.k];return`<div class="qcard ${i?`got`:r?`ok`:``}"><div class="qi">${q_[t.k]||``}</div><div class="qt"><b>${t.name}</b><span class="qbar"><i style="width:${n/t.n*100}%"></i><em>${n}/${t.n}</em></span><small>${__(t.r)}</small></div>
          <button class="qget" data-q="${t.k}" ${r&&!i?``:`disabled`}>${i?`✓`:r?`Nhận`:`…`}</button></div>`}).join(``)}</div>
        <p class="muted hint2">Nhiệm vụ làm mới lúc 0 giờ mỗi ngày.</p>`,r.querySelectorAll(`[data-q]`).forEach(t=>{t.onclick=()=>{let n=t.dataset.q,r=n===`all`?y_:v_.find(e=>e.k===n).r;e.got[n]=!0,Y(`coin`),Z(`Nhận: `+g_(r)),C_(),i()}})}else{let e=T_(),t=D_(),n=E_(),a=n?t:(e.streak-1)%7;r.innerHTML=`<div class="lgrid">${w_.map((e,t)=>{let r=t<a||!n&&t===a?`got`:t===a&&n?`now`:``;return`<div class="lday ${r} ${t===6?`big`:``}"><small>Ngày ${t+1}</small>${O_(e)}${r===`got`?`<span class="tick">✓</span>`:``}</div>`}).join(``)}</div>
        <div class="lfoot"><p class="muted hint2">Liên tục mỗi ngày nhận quà lớn · Bỏ 1 ngày về Ngày 1</p>
          ${n?`<button class="btn btn-s btn-gold" id="doLogin">Điểm danh hôm nay</button>`:`<span class="ldone">✓ Đã điểm danh hôm nay</span>`}</div>`;let o=p_(`#doLogin`,r);o&&(o.onclick=()=>{let t=D_();e.streak=t+1,e.last=m_(),Y(`levelup`),Z(`Điểm danh Ngày `+(t+1)+`: `+g_(w_[t])),C_(),i()})}};t.el.querySelectorAll(`.tabs button`).forEach(t=>{t.onclick=()=>{Y(`click`),e=t.dataset.t,i()}}),i()}function A_(){E_()&&setTimeout(()=>k_(`login`),1500)}var j_=Object.keys(ff),M_=Object.keys(K);function N_(e,t){let n=K[e],r=(n.hues[0]+n.hues[1])/2,i=(n.accent[0]+n.accent[1])/2;return{c1:P_(r,82,56),c2:P_(i,85,64),pattern:[`saddle`,`stripes`,`gradient`,`spots`,`plain`][j_.indexOf(t)],fin:j_.indexOf(t)%3,fat:1,sp:t,form:1}}function P_(e,t,n){t/=100,n/=100;let r=r=>{let i=(r+e/30)%12,a=t*Math.min(n,1-n);return n-a*Math.max(-1,Math.min(i-3,9-i,1))};return`#`+[r(0),r(8),r(4)].map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)}var F_=(e,t)=>Qd(N_(e,t),``),I_={gems:15},L_={chest:`ngoc`},R_=[[5,{coins:500}],[10,{gems:10}],[15,{coins:2e3}],[20,{gems:25}],[25,{gems:50,chest:`ngoc`}]],z_=(e,t)=>!!q.dex[e+`:`+t];function B_(){let e=q.dexGot??={},t=0;for(let n of M_)j_.every(e=>z_(n,e))&&!e[`r`+n]&&t++;for(let n of j_)M_.every(e=>z_(e,n))&&!e[`c`+n]&&t++;let n=M_.reduce((e,t)=>e+j_.filter(e=>z_(t,e)).length,0);for(let[r]of R_)n>=r&&!e[`m`+r]&&t++;return t}function V_(e=`battle`){let t=e,n=`all`,r=q.dexGot??={},i=Object.keys(mf),a=M_.length*j_.length,o=a+i.length+Yp.length,s=um(`
    <div class="shophead dexhead">
      <h2>📖 Ngư Điển</h2>
      <div class="tabs dextabs">
        <button data-dt="battle">Ngư chiến <em id="dtBattle"></em><i class="tdot" id="dtDot"></i></button>
        <button data-dt="zelda">Dòng ZELDA <em id="dtZelda"></em></button>
        <button data-dt="deco">Cá cảnh <em id="dtDeco"></em></button>
      </div>
      <span class="dex-progpill" id="dexAllPill"></span>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="dexbody2"></div>`,[],`shopm dexm`);p_(`.mclose`,s.el).onclick=()=>{Y(`click`),s.close()};let c=p_(`.dexbody2`,s.el),l=e=>e[0]===`r`?I_:e[0]===`c`?L_:R_.find(([t])=>`m`+t===e)?.[1],u=e=>{let t=[];for(let e of M_)j_.every(t=>z_(e,t))&&!r[`r`+e]&&t.push(`r`+e);for(let e of j_)M_.every(t=>z_(t,e))&&!r[`c`+e]&&t.push(`c`+e);for(let[n]of R_)e>=n&&!r[`m`+n]&&t.push(`m`+n);return t},d=()=>{let e=M_.reduce((e,t)=>e+j_.filter(e=>z_(t,e)).length,0),f=i.filter(e=>q.dex[`zp:`+e]).length,p=Yp.filter(e=>q.decoDex?.[e]).length,m=e+f+p,h=u(e);p_(`#dtBattle`,s.el).textContent=`${e}/${a}`,p_(`#dtZelda`,s.el).textContent=`${f}/${i.length}`,p_(`#dtDeco`,s.el).textContent=`${p}/${Yp.length}`,p_(`#dtDot`,s.el).style.display=h.length?``:`none`,p_(`#dexAllPill`,s.el).textContent=`Tổng ${m}/${o} (${Math.round(m/o*100)}%)`,s.el.querySelectorAll(`.dextabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.dt===t));let g=(e,t,n,i=`🎁`)=>{let a=!!r[e];return`<button class="dex-rbtn ${a?`got`:t?`ok`:``}" data-k="${e}" ${t&&!a?``:`disabled`} title="${__(n).replace(/<[^>]+>/g,``)}">${a?`✓`:t?`Nhận`:i}</button>`};if(t===`battle`){c.innerHTML=`
        <div class="dex-split">
          <div class="dex-matrix-card">
            <div class="dexgrid3">
              <span class="dcorner">Hệ \\ Loài</span>
              ${j_.map(e=>`<small class="dcolh">${ff[e].replace(`Cá `,``)}</small>`).join(``)}
              <small class="dcolh gold">Đủ hệ</small>
              ${M_.map(e=>{let t=j_.filter(t=>z_(e,t)).length,n=t===j_.length;return`<div class="drowh" style="--el:${K[e].color}"><b>${K[e].name}</b><small>${t}/5</small></div>
                  ${j_.map(t=>{let n=z_(e,t);return`<button type="button" class="dcell ${n?`got`:``}" data-cell="${e}:${t}" style="--el:${K[e].color}">
                      <img src="${F_(e,t)}" alt="">
                      ${n?``:`<em>?</em>`}
                    </button>`}).join(``)}
                  ${g(`r`+e,n,I_,`💎15`)}`}).join(``)}
              <small class="dcolh gold">Đủ loài</small>
              ${j_.map(e=>g(`c`+e,M_.every(t=>z_(t,e)),L_,`🎁`)).join(``)}
              <span></span>
            </div>
          </div>

          <div class="dex-side">
            <div class="dex-progcard">
              <div class="dex-progrow">
                <b>Tiến độ Ngư chiến</b>
                <span>${e} / ${a} loài</span>
              </div>
              <div class="dex-pbar"><i style="width:${e/a*100}%"></i></div>
              ${h.length?`<button class="btn btn-s btn-gold glowbtn dex-claimall" id="dexClaimAll">🎁 Nhận tất cả thưởng (${h.length})</button>`:`<small class="muted">Đủ hàng ngang: +15 Ngọc · Đủ cột dọc: Rương ngọc</small>`}
            </div>

            <div class="dex-miles2">
              ${R_.map(([t,n])=>{let i=e>=t;return`<div class="dmile ${r[`m`+t]?`got`:i?`ok`:``}">
                  <div class="dmile-l">
                    <b>Mốc ${t} loài</b>
                    <small>${__(n)}</small>
                  </div>
                  ${g(`m`+t,i,n,`${e}/${t}`)}
                </div>`}).join(``)}
            </div>
          </div>
        </div>`,c.querySelectorAll(`[data-cell]`).forEach(e=>{e.onclick=()=>{Y(`click`);let[t,n]=e.dataset.cell.split(`:`);Z(z_(t,n)?`${ff[n]} hệ ${K[t].name} · Đã mở khóa trong Ngư Điển!`:`${ff[n]} hệ ${K[t].name} · Chưa sở hữu (lai cá cảnh để ấp ra Ngư chiến mới).`)}});let t=p_(`#dexClaimAll`,c);t&&(t.onclick=()=>{let e=[];for(let t of h){let n=l(t);n&&!r[t]&&(r[t]=!0,e.push(g_(n)))}Y(`levelup`),Z(`Đã nhận thưởng Ngư Điển: `+e.join(` · `),{ms:3600}),d()})}else if(t===`zelda`)c.innerHTML=`
        <div class="dex-zbanner">
          <span><b>6 Siêu Ngư Chiến Độc Quyền ZELDA PHONE</b> · Sở hữu chỉ số gốc vượt trội (+6% Lực chiến). Ấp ra từ lai cá cảnh hiếm, mốc Lực chiến 60.000 hoặc đổi tại Cửa hàng Đấu Trường.</span>
          <b>${f} / ${i.length}</b>
        </div>
        <div class="dex-zpgrid">
          ${Object.entries(mf).map(([e,t])=>{let n=!!q.dex[`zp:`+e];return`<button type="button" class="dzpcard ${n?`got`:``}" data-zp="${e}" style="--el:${K[t.el].color}">
              <span class="zptag">ZELDA PHONE</span>
              <span class="dzpel" style="color:${K[t.el].color}">Hệ ${K[t.el].name}</span>
              <img src="${Qd({...t.genes,form:1})}" alt="">
              <b>${n?t.name:`??? · Bí ẩn`}</b>
              <small>${n?`✓ Đã thu phục`:`Chưa mở khóa`}</small>
            </button>`}).join(``)}
        </div>`,c.querySelectorAll(`[data-zp]`).forEach(e=>{e.onclick=()=>{Y(`click`);let t=e.dataset.zp,n=mf[t];Z(q.dex[`zp:`+t]?`Siêu Ngư chiến ZELDA ${n.name} (Hệ ${K[n.el].name}) · Đã thu phục!`:`Siêu Ngư chiến hệ ${K[n.el].name} · Ấp từ lai cá cảnh bậc cao hoặc đổi 360 Huy chương Đấu Trường.`)}});else{let e=e=>Yp.filter(t=>Jp[t].rar===e).length,t=e=>Yp.filter(t=>Jp[t].rar===e&&q.decoDex?.[t]).length,r=Yp.filter(e=>Jp[e].lai).length,i=Yp.filter(e=>Jp[e].lai&&q.decoDex?.[e]).length,a=[[`all`,`Tất cả`,`${p}/${Yp.length}`],...Object.entries(qp).map(([n,r])=>[n,r.name,`${t(n)}/${e(n)}`]),[`lai`,`🧬 Chỉ lai`,`${i}/${r}`]],o=Yp.filter(e=>n===`all`?!0:n===`lai`?!!Jp[e].lai:Jp[e].rar===n);c.innerHTML=`
        <div class="gtabs2 dex-decofilt">
          ${a.map(([e,t,r])=>`<button class="${n===e?`on`:``}" data-df="${e}">${t}<em>${r}</em></button>`).join(``)}
        </div>
        <div class="dex-decogrid">
          ${o.map(e=>{let t=Jp[e],n=qp[t.rar],r=!!q.decoDex?.[e];return`<button type="button" class="ddeco ${r?`got`:``}" data-dc="${e}" style="--el:${n.color}">
              <span class="ddeco-rar" style="background:${n.color}">${n.name}</span>
              ${t.lai?`<span class="ddeco-lai">Chỉ lai</span>`:``}
              <img src="${Qd(nm(e))}" alt="">
              <b>${r?t.name:`???`}</b>
              <small><span class="i-coin"></span>+${n.coin}/lần ${r?`· ✓`:``}</small>
            </button>`}).join(``)}
        </div>`,c.querySelectorAll(`[data-df]`).forEach(e=>{e.onclick=()=>{Y(`click`),n=e.dataset.df,d()}}),c.querySelectorAll(`[data-dc]`).forEach(e=>{e.onclick=()=>{Y(`click`);let t=e.dataset.dc,n=Jp[t],r=qp[n.rar];Z(q.decoDex?.[t]?`${n.name} (${r.name}) · ${n.desc}. Nhả ${r.coin} xu mỗi đợt.`:n.lai?`Loài cá cảnh ${r.name} bí ẩn · Chỉ xuất hiện khi lai giống cá cảnh!`:`Loài cá cảnh ${r.name} · Mua ở Cửa hàng → Cá cảnh hoặc lai giống.`)}})}c.querySelectorAll(`.dex-rbtn[data-k]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.k,n=l(t);n&&!r[t]&&(r[t]=!0,Y(`levelup`),Z(`Nhận: `+g_(n)),d())}})};s.el.querySelectorAll(`.dextabs button`).forEach(e=>{e.onclick=()=>{Y(`click`),t=e.dataset.dt,d()}}),d()}var H_=e=>String(e).toUpperCase().replace(/[^A-Z0-9]/g,``);async function U_(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(`ngulong:`+e));return[...new Uint8Array(t)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}var W_=()=>{let e=new Date;return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)};function G_(){let e=um(`<div class="codebox"><div class="codeart">${K_}</div><h2>Nhập code quà</h2>
    <p class="muted">Nhập code từ fanpage hoặc sự kiện để nhận quà. Mỗi code dùng được 1 lần.</p>
    <input id="codeIn" class="codein" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="VD: NGULONG2027"></div>`,[{label:`Đóng`,cls:`btn-ghost`},{label:`Nhận quà`,cls:`btn-gold`,keep:!0,fn:()=>r()}],`codem`),t=p_(`#codeIn`,e.el);setTimeout(()=>t.focus(),200),t.onkeydown=e=>{e.key===`Enter`&&r()};let n=!1;async function r(){let r=H_(t.value);if(r.length<4)Y(`error`),Z(`Bạn nhập code trước nhé.`);else if(!n){n=!0;try{let n=await U_(r),i=q.codes??={};if(i[n]){Y(`error`),Z(`Code này bạn đã dùng rồi.`);return}let a;try{let e=await fetch(`https://raw.githubusercontent.com/lcltaro999-byte/ngu-long-truyen-ky/main/codes.json?t=`+Date.now(),{cache:`no-store`});if(!e.ok)throw 0;a=(await e.json()).codes||{}}catch{Y(`error`),Z(`Chưa kết nối được, bạn kiểm tra mạng rồi thử lại.`);return}let o=a[n];if(!o){Y(`error`),Z(`Code không đúng.`),t.select();return}if(o.from&&W_()<o.from){Y(`error`),Z(`Code này chưa tới ngày dùng.`);return}if(o.exp&&W_()>o.exp){Y(`error`),Z(`Code này đã hết hạn.`);return}i[n]=Date.now();let s=g_(o.r||{});e.close(),Y(`reward`),um(`<div class="reveal" style="--t:#ffd23a"><div class="codeart big">${K_}</div><h2 style="color:#ffd23a">Nhận quà thành công!</h2>${o.msg?`<p>${o.msg.replace(/[<>]/g,``)}</p>`:``}<p class="gotr">${s}</p></div>`,[{label:`Tuyệt!`,cls:`btn-gold`}])}finally{n=!1}}}}var K_=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 17h26v18H7z" fill="#ff5f8f" stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 12h30v6H5z" fill="#ff7aa3" stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round"/><path d="M17.5 12h5v23h-5z" fill="#ffcf3a" stroke="#3a1f10" stroke-width="1.6"/><path d="M20 12c-3-6-10-7-9-2 1 3 9 2 9 2zM20 12c3-6 10-7 9-2-1 3-9 2-9 2z" fill="#ffcf3a" stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round"/></svg>`,q_={feed:`<svg viewBox="0 0 40 40"><path d="M6 22c4-8 14-10 22-4l6-5v14l-6-5c-8 6-18 4-22-0z" fill="#ff9a4a" stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round"/><circle cx="13" cy="19" r="2" fill="#3a1f10"/><circle cx="30" cy="8" r="2.5" fill="#c86b3c"/><circle cx="25" cy="5" r="2" fill="#c86b3c"/></svg>`,coin:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#ffd23a" stroke="#3a1f10" stroke-width="1.6"/><circle cx="20" cy="20" r="9" fill="none" stroke="#d99a1a" stroke-width="2"/><path d="M15 20c3-4 7-4 10 0-3 4-7 4-10 0z" fill="#d99a1a"/></svg>`,win:`<svg viewBox="0 0 40 40"><path d="M8 32 30 10M10 10l22 22" stroke="#cfe6f0" stroke-width="4" stroke-linecap="round"/><path d="M8 32 30 10M10 10l22 22" stroke="#3a1f10" stroke-width="1.2" stroke-linecap="round"/><circle cx="20" cy="21" r="7" fill="#fff" stroke="#3a1f10" stroke-width="1.6"/><circle cx="17.5" cy="20" r="1.8" fill="#e0533d"/><circle cx="22.5" cy="20" r="1.8" fill="#e0533d"/></svg>`,breed:`<svg viewBox="0 0 40 40"><path d="M20 34s-12-7-12-16a6.5 6.5 0 0 1 12-3 6.5 6.5 0 0 1 12 3c0 9-12 16-12 16z" fill="#ff6f9d" stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round"/></svg>`,enh:`<svg viewBox="0 0 40 40"><path d="M10 30 26 14" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><rect x="20" y="5" width="16" height="10" rx="2" transform="rotate(45 28 10)" fill="#b8c6d0" stroke="#3a1f10" stroke-width="1.6"/><path d="M8 10l2-4 2 4 4 2-4 2-2 4-2-4-4-2z" fill="#ffd23a"/></svg>`,tower:`<svg viewBox="0 0 40 40"><path d="M13 36V16h14v20z" fill="#e9d2a0" stroke="#3a1f10" stroke-width="1.6"/><path d="M10 16 20 4l10 12z" fill="#d9573a" stroke="#3a1f10" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 36v-6a2 2 0 0 1 4 0v6z" fill="#5a3518"/></svg>`,arena:`<svg viewBox="0 0 40 40"><path d="M11 7h18v10c0 6.5-4 10.5-9 11-5-.5-9-4.5-9-11z" fill="#ffd23a" stroke="#3a1f10" stroke-width="1.6"/><path d="M17 28h6v4h-6z" fill="#e89a24" stroke="#3a1f10" stroke-width="1.6"/><path d="M13 32h14l1 3.5H12z" fill="#ffd23a" stroke="#3a1f10" stroke-width="1.6"/><path d="M20 11l1.5 3 3.3.5-2.4 2.3.6 3.2-3-1.6-3 1.6.6-3.2-2.4-2.3 3.3-.5z" fill="#fff"/></svg>`,all:`<svg viewBox="0 0 40 40"><path d="M7 17h26v17H7z" fill="#ff5f8f" stroke="#3a1f10" stroke-width="1.6"/><path d="M5 12h30v6H5z" fill="#ff7aa3" stroke="#3a1f10" stroke-width="1.6"/><path d="M17.5 12h5v22h-5z" fill="#ffcf3a" stroke="#3a1f10" stroke-width="1.4"/><path d="M20 12c-3-6-10-7-9-2 1 3 9 2 9 2zM20 12c3-6 10-7 9-2-1 3-9 2-9 2z" fill="#ffcf3a" stroke="#3a1f10" stroke-width="1.4"/></svg>`};function J_(e){let t=Jp[e.k],n=qp[t.rar],r={thuong:100,hiem:300,suthi:800,huyen:2e3}[t.rar];return um(`<div class="decoinfo" style="--el:${n.color}"><img src="${Qd(nm(e.k))}" alt=""><div><h2>${t.name} ${e.sex===`f`?`♀`:`♂`}</h2><span class="drar">${n.name}</span>${t.lai?` <span class="drar" style="background:#ff7ad1">Chỉ lai</span>`:``}<p>${t.desc}.</p><p class="muted">Nhả ${n.coin} xu mỗi lần, cả khi tắt game. Không cần cho ăn. Dùng để lai giống ở nút Lai giống.</p></div></div>`,[{label:`Thả về biển · +${r} xu`,cls:`btn-ghost`,fn:()=>{um(`<h2>Thả ${t.name} về biển?</h2><p>Bạn nhận lại ${r} xu.</p>`,[{label:`Thôi`,cls:`btn-ghost`},{label:`Thả`,cls:`btn-gold`,fn:()=>window.__game?.sellDeco(e.id)}])}},{label:`Đóng`,cls:`btn-gold`}])}var Y_=(e,t=document)=>t.querySelector(e),X_=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Z_=e=>Math.floor(e).toLocaleString(`vi-VN`),Q_=()=>{let e=new Date;return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`},$_=[{key:`sanho`,name:`San Hô`,min:0,color:`#ff8a7a`,bg:`linear-gradient(150deg,#5a2230,#24101c)`,daily:{coins:250,gems:3},promo:null},{key:`ngoctrai`,name:`Ngọc Trai`,min:1100,color:`#8fe3ff`,bg:`linear-gradient(150deg,#1c5472,#0c2638)`,daily:{coins:450,gems:5},promo:{coins:600,gems:10}},{key:`hophach`,name:`Hổ Phách`,min:1300,color:`#ffb84d`,bg:`linear-gradient(150deg,#6e4214,#2c1908)`,daily:{coins:700,gems:8,chest:`go`},promo:{coins:1200,gems:15,chest:`go`}},{key:`lamngoc`,name:`Lam Ngọc`,min:1550,color:`#4da6ff`,bg:`linear-gradient(150deg,#163e82,#0a1b3d)`,daily:{coins:1e3,gems:12,chest:`go`},promo:{coins:2e3,gems:20,chest:`ngoc`}},{key:`tutinh`,name:`Tử Tinh`,min:1850,color:`#c98aff`,bg:`linear-gradient(150deg,#4d227a,#1d0c36)`,daily:{coins:1400,gems:16,chest:`ngoc`},promo:{coins:3e3,gems:30,chest:`ngoc`}},{key:`hoangkim`,name:`Hoàng Kim`,min:2200,color:`#ffd23a`,bg:`linear-gradient(150deg,#7a5610,#2e1e05)`,daily:{coins:2e3,gems:22,chest:`ngoc`},promo:{coins:5e3,gems:45,food:{dan:2},canh:1}},{key:`haivuong`,name:`Hải Vương ZELDA`,min:2600,color:`#d4b06a`,zp:!0,bg:`linear-gradient(150deg,#2a261e,#0b0b0d)`,daily:{coins:3e3,gems:30,chest:`ngoc`,food:{dan:1}},promo:{gems:80,zp:1,canh:1}}];function e1(e){let t=0;for(let n=0;n<$_.length;n++)e>=$_[n].min&&(t=n);return t}function t1(e,t=44){let n=($_[e]||$_[0]).color;return`<svg class="acrest" viewBox="0 0 40 40" width="${t}" height="${t}" aria-hidden="true">${e===6?`<polygon points="20,4 35,12 35,28 20,36 5,28 5,12" fill="#121216" stroke="${n}" stroke-width="2.4"/>
       <polygon points="20,7.5 31.5,14 31.5,26 20,32.5 8.5,26 8.5,14" fill="none" stroke="${n}" stroke-width="1" opacity=".6"/>
       <path d="M14 14h12l-11 12h12" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M20 3v4M16 5l4-3 4 3" fill="none" stroke="#ffe7a8" stroke-width="1.6" stroke-linecap="round"/>`:e>=4?`<path d="M20 4l13 6v10c0 9-5.5 14-13 17C12.5 34 7 29 7 20V10z" fill="${n}" stroke="#2b1608" stroke-width="1.8"/>
         <path d="M20 8l9 4.2V20c0 6.5-3.8 10.2-9 12.6C14.8 30.2 11 26.5 11 20v-7.8z" fill="rgba(0,0,0,.28)"/>
         <path d="M13 18l3-5 4 4 4-4 3 5-2 6H15z" fill="#fff6d6" stroke="#2b1608" stroke-width="1.2" stroke-linejoin="round"/>`:e>=2?`<polygon points="20,4 34,14 29,33 11,33 6,14" fill="${n}" stroke="#2b1608" stroke-width="1.8" stroke-linejoin="round"/>
           <polygon points="20,9 29,16 25.5,29 14.5,29 11,16" fill="rgba(255,255,255,.22)"/>
           <path d="M20 12l2.4 5 5.4.7-4 3.8 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.8 5.4-.7z" fill="#fff"/>`:`<circle cx="20" cy="20" r="15" fill="${n}" stroke="#2b1608" stroke-width="1.8"/>
           <circle cx="20" cy="20" r="10.5" fill="rgba(0,0,0,.2)"/>
           <circle cx="20" cy="20" r="5.5" fill="#fff8e8"/>
           <circle cx="18" cy="18" r="1.8" fill="#fff"/>`}</svg>`}var n1=(e=18)=>`<svg class="i-medal" viewBox="0 0 24 24" width="${e}" height="${e}" aria-hidden="true"><path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z" fill="#e04848"/><circle cx="12" cy="14.5" r="7.5" fill="#d4951a" stroke="#5a3500" stroke-width="1.4"/><circle cx="12" cy="14.5" r="5.5" fill="#ffe066"/><path d="M12 10.5l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#c97a08"/></svg>`,r1=(e=18)=>`<svg class="i-medal" viewBox="0 0 24 24" width="${e}" height="${e}" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5z" fill="#ff9f43" stroke="#5a2d00" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 6v12" stroke="#5a2d00" stroke-width="1.4" stroke-dasharray="2.2 2.2"/><path d="M14.5 9l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" fill="#fff4c2"/></svg>`,i1=(e=15)=>`<svg class="i-sw" viewBox="0 0 24 24" width="${e}" height="${e}" aria-hidden="true"><path d="M4 20l4.5-1.5L20 7V4h-3L5.5 15.5z" fill="#e8f1f8" stroke="#2b1d17" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 4l3 0 11.5 11.5L20 20l-4.5-1.5L4 7z" fill="#cfe0ec" stroke="#2b1d17" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 14l5 5M19 14l-5 5" stroke="#ffcf3a" stroke-width="2.4" stroke-linecap="round"/></svg>`,a1=e=>qf(e.stats,e),o1=[{p:3e3,r:{coins:1e3,gems:5}},{p:6e3,r:{coins:2e3,gems:10}},{p:1e4,r:{gems:15,chest:`ngoc`}},{p:16e3,r:{gems:25,food:{dan:2}}},{p:25e3,r:{gems:40,canh:1}},{p:4e4,r:{gems:60,canh:1}},{p:6e4,r:{gems:100,zp:1}}];function s1(e){let t=l1();return t>(e.bestPow||0)&&(e.bestPow=t),t}function c1(){if(q.team=(q.team||[]).filter(e=>q.fish.some(t=>t.id===e&&tp(t.xp)>=5)),!q.team.length){let e=q.fish.filter(e=>tp(e.xp)>=5).sort((e,t)=>Jf(t)-Jf(e)).slice(0,6);e.length&&(q.team=e.map(e=>e.id),J())}return q.team.map(e=>q.fish.find(t=>t.id===e)).filter(Boolean)}function l1(){return c1().reduce((e,t)=>e+Jf(t),0)}function u1(){let e=Q_(),t=q.arena??={pts:1e3,medals:15,bestPts:1e3,bestTier:0,day:e,free:5,refreshes:3,dailyGot:!1,tierGot:{},wins:0,losses:0,streak:0,playerName:``,rivals:null,log:[]};t.day!==e&&(t.day=e,t.free=5,t.refreshes=3,t.dailyGot=!1,t.rivals=null),t.tierGot??={},t.powGot??={},t.log??=[];let n=e1(t.pts);return n>(t.bestTier||0)&&(t.bestTier=n),t.pts>(t.bestPts||0)&&(t.bestPts=t.pts),t}function d1(){let e=u1(),t=0;e.dailyGot||t++;let n=e1(e.pts);for(let r=1;r<=Math.max(n,e.bestTier||0);r++)$_[r].promo&&!e.tierGot[$_[r].key]&&t++;return s1(e),t+=o1.filter(t=>(e.bestPow||0)>=t.p&&!e.powGot[t.p]).length,t}function f1(){let e=u1(),t=d1();return t>0?t:q.fish.some(e=>tp(e.xp)>=5)&&e.free>0?e.free:0}function p1(){let e=document.getElementById(`arenaBadge`);if(!e)return;let t=f1();e.textContent=t||``,e.style.display=t?``:`none`,e.classList.toggle(`gift`,d1()>0)}function m1(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function h1(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}var g1=(e,t,n)=>{e=(e%360+360)%360/360,t/=100,n/=100;let r=r=>{let i=(r+e*12)%12,a=t*Math.min(n,1-n);return n-a*Math.max(-1,Math.min(i-3,9-i,1))};return`#`+[r(0),r(8),r(4)].map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)},_1=Object.keys(K),v1=Object.keys(ff),y1=Object.keys(mf),b1=Object.keys(If),x1=Object.keys(zf),S1={fire:[`Hỏa`,`Viêm`,`Xích`,`Diễm`],ice:[`Băng`,`Sương`,`Lam`,`Tuyết`],thunder:[`Lôi`,`Điện`,`Kim`,`Quang`],wood:[`Lục`,`Diệp`,`Thanh`,`Trúc`],moon:[`Nguyệt`,`Tử`,`Ngân`,`Huyền`]},C1=[`Long`,`Lân`,`Vân`,`Phong`,`Ngư`,`Châu`,`Kỳ`,`Vương`,`Kiếm`,`Đế`];function w1(e,t,n=0){let r=m1(t),i=e=>e[Math.floor(r()*e.length)],a=(e,t)=>e+Math.floor(r()*(t-e+1)),o=e<1060?2:e<1220?3:e<1480?4:e<1800?5:6,s=Math.max(5,Math.min(55,Math.round(6+(e-950)/38))),c=Math.min(5,Math.max(0,Math.floor((e-980)/310))),l=e>=2550?.55:e>=2100?.28:e>=1750?.12:0,u=e>=2200?.85:e>=1650?.55:e>=1300?.25:0,d=e>=1600?i(b1):null,f=[];for(let t=0;t<o;t++){let n=Math.max(5,s+a(-2,2)),o=r()<l,p,m,h,g=null;if(o){g=y1[(t+Math.floor(r()*y1.length))%y1.length];let e=mf[g];p=e.el,m={...e.genes},h=e.name}else{p=_1[Math.floor(r()*_1.length)];let e=K[p];m={c1:g1(e.hues[0]+r()*(e.hues[1]-e.hues[0]),78+r()*14,52+r()*10),c2:g1(e.accent[0]+r()*(e.accent[1]-e.accent[0]),78+r()*16,58+r()*12),pattern:i(df),fin:Math.floor(r()*3),fat:+(.94+r()*.14).toFixed(2),sp:i(v1)},h=i(S1[p])+` `+i(C1)}let _=n>=16?2:+(n>=6),v={},y=Object.keys(_f),b=e<1080?1:e<1350?2:e<1700?4:5;for(let e=0;e<b;e++)v[y[e]]=Math.max(0,Math.min(5,c+ +(r()<.35)-+(r()<.2)));let x=b>=5&&d?If[d].color:c>=3?gf[c].color:``,S={...m,form:_,glow:_===2?K[p].color:``,gear:v,aura:x},C=(1+.05*(n-1))*(o?1.24:1)*(1+c*.22),w={atk:Math.round((78+r()*26)*C),def:Math.round((74+r()*24)*C),hp:Math.round((780+r()*220)*C)},T=r()<u?i(x1):null;f.push({name:h,el:p,lv:n,form:_,zp:g,pet:T,look:S,stats:w})}if(n>0){let e=f.reduce((e,t)=>e+a1(t),0)||1,t=Math.max(.45,Math.min(2.6,n/e));for(let e of f)e.stats.atk=Math.max(35,Math.round(e.stats.atk*t)),e.stats.def=Math.max(30,Math.round(e.stats.def*t)),e.stats.hp=Math.max(360,Math.round(e.stats.hp*t))}return f}var T1=[[`Long Vương ZELDA`,`Bá Chủ Đại Dương`,2790],[`Ông Chủ Tí`,`Trùm Ngư Chiến Sài Gòn`,2680],[`Minh Trí Sài Gòn`,`Cao Thủ Hắc Kim Long`,2625],[`Anh Cả Hà Nội`,`Đầu Mối Thủy Cung`,2510],[`Bảo Yến Thủy Cung`,`Nữ Hoàng Ngọc Trai`,2415],[`Ngư Ông Phú Quốc`,`Săn Cá Huyền Thoại`,2310],[`Hải Đăng Vũng Tàu`,`Thuyền Trưởng Hoàng Kim`,2220],[`Long Nhi Đà Nẵng`,`Bậc Thầy Lôi Ngư`,2115],[`Cô Bảy San Hô`,`Chủ Hồ Hiếu Khách`,2020],[`Minh Khôi Nha Trang`,`Kỵ Sĩ Băng Hà`,1935],[`Thảo Ngọc Hạ Long`,`Tinh Linh Ánh Trăng`,1865],[`Hoàng Cá Koi`,`Sưu Tập Ngư Điển`,1780],[`Tuấn Săn Thủy Quái`,`Thợ Lặn Biển Sâu`,1705],[`Khánh Linh Cần Thơ`,`Chủ Hồ Miền Tây`,1630],[`Đức Anh Hải Phòng`,`Chiến Thần Sóng Cả`,1565],[`Chú Tư Đại Dương`,`Lão Ngư Vui Tính`,1495],[`Phương Nam Quy Nhơn`,`Người Gác Đảo Xa`,1435],[`Ngọc Hân Phan Thiết`,`Mỹ Nhân Rạn Đá`,1375],[`Gia Huy Đà Lạt`,`Hồ Sương Tuyết Lạnh`,1315],[`Thanh Tùng Cà Mau`,`Mũi Tàu Cực Nam`,1265],[`Bích Trâm Mỹ Tho`,`Tiểu Thư Sứa Trăng`,1215],[`Quốc Bảo Biên Hòa`,`Thợ Rèn Giáp Vàng`,1170],[`Hữu Phúc Bến Tre`,`Đảo Dừa Xanh Mát`,1125],[`Mai Anh Huế`,`Cung Đình Ngư Các`,1085],[`Văn Khoa Bình Dương`,`Tân Binh Nhiệt Huyết`,1050],[`Kim Ngân Rạch Giá`,`Vịnh Ngọc Bình Minh`,1020],[`Trọng Nghĩa Vinh`,`Sóng Biển Cửa Lò`,995],[`Thu Hà Tuy Hòa`,`Ghềnh Đá Đĩa Xanh`,970],[`Nhật Minh Thủ Đức`,`Chủ Hồ Tập Sự`,945],[`Bé Mướp Nghịch Nước`,`Mèo Canh Hồ Cá`,920]],E1=``,D1=null;function O1(){let e=u1();if(E1!==e.day||!D1){let t=h1(e.day);E1=e.day,D1=T1.map(([n,r,i],a)=>{let o=h1(n+e.day)%31-15,s=Math.max(900,i+o),c=w1(s,h1(n)^t&65535),l=c.reduce((e,t)=>e+a1(t),0);return{id:`bot_`+a,name:n,title:r,pts:s,fish:c,power:l,isMe:!1}})}let t=D1.map(e=>({...e})),n=c1().map(e=>({name:e.name,el:e.el,lv:tp(e.xp),form:rp(e),zp:e.zp,pet:e.pet,look:sp(e),stats:Gf(e),power:Jf(e)})),r=n.reduce((e,t)=>e+t.power,0);return t.push({id:`me`,name:e.playerName||`Bạn (Chủ Hồ)`,title:$_[e1(e.pts)].name,pts:e.pts,fish:n,power:r,isMe:!0}),t.sort((e,t)=>t.pts-e.pts||t.power-e.power),t.forEach((e,t)=>{e.rank=t+1}),t}var k1=`data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`;function A1(e,t,n){return n?`<div class="ar-lbthumbs">${e.fish.slice(0,4).map((e,n)=>{let r=Xd(e.look,e.look.glow,!0);return r?`<img src="${r}" alt="">`:`<img src="${k1}" data-ei="${t}" data-fi="${n}" alt="">`}).join(``)}${e.fish.length>4?`<small>+${e.fish.length-4}</small>`:``}</div>`:``}var j1=null;function M1(e,t){j1&&=(j1(),null);let n=e.querySelector(`.ar-lb`);if(!n||![...n.querySelectorAll(`img[data-ei]`)].length)return;let r=[],i=0,a=()=>{if(i=0,!n.isConnected)return;let e=0;for(;r.length&&e<2;){let n=r.shift();if(!n.isConnected||!n.dataset.ei)continue;let i=t[+n.dataset.ei]?.fish?.[+n.dataset.fi];delete n.dataset.ei,i&&(n.src=Zd(i.look,i.look.glow),e++)}r.length&&(i=requestAnimationFrame(a))},o=e=>{e.querySelectorAll(`img[data-ei]`).forEach(e=>{e.dataset.q||(e.dataset.q=`1`,r.push(e))}),r.length&&!i&&(i=requestAnimationFrame(a))},s=null;typeof IntersectionObserver<`u`?(s=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(s.unobserve(t.target),o(t.target))},{root:n,rootMargin:`140px 0px`}),n.querySelectorAll(`.ar-lbrow`).forEach(e=>{e.querySelector(`img[data-ei]`)&&s.observe(e)})):n.querySelectorAll(`.ar-lbrow`).forEach(o),j1=()=>{i&&cancelAnimationFrame(i),s?.disconnect(),r.length=0}}var N1=[`Hải Phong`,`Tiểu Ngư`,`Bảo Long`,`Thanh Hà`,`Minh Nhật`,`Ngọc Bích`,`Hoàng Sơn`,`Phương Thảo`,`Quang Huy`,`Kim Châu`,`Tuấn Kiệt`,`Lan Anh`,`Đình Vũ`,`Mỹ Tiên`,`Khắc Việt`,`Trúc Lam`,`Vĩnh Phát`,`Thiên Ân`,`Hồng Phúc`,`Nhật Hạ`];function P1(e=!1){let t=u1();if(t.rivals&&t.rivals.length===3&&!e)return t.rivals;let n=Math.max(900,l1()),r=900+Math.max(0,t.pts-960)*4.8+Math.max(0,t.pts-1600)**1.28*1.4,i=Math.min(.82,Math.max(.22,(t.pts-980)/1400)),a=Math.round(n*(1-i)+r*i),o=[{tag:`Vừa sức`,tagCls:`r-easy`,pMult:.84,dPts:[-65,-20],winPts:18,losePts:8,medals:12,coins:140},{tag:`Ngang tài`,tagCls:`r-even`,pMult:1,dPts:[-15,25],winPts:26,losePts:10,medals:18,coins:210},{tag:`Cao thủ`,tagCls:`r-hard`,pMult:1.17,dPts:[30,95],winPts:36,losePts:11,medals:26,coins:300}],s=new Set,c=Date.now()^h1(t.day+`:`+t.pts);return t.rivals=o.map((e,n)=>{let r=m1(c+n*9973),i=Math.floor(r()*N1.length);for(;s.has(N1[i]);)i=(i+1)%N1.length;let o=N1[i];s.add(o);let l=Math.max(900,Math.round(t.pts+e.dPts[0]+r()*(e.dPts[1]-e.dPts[0]))),u=Math.round(a*e.pMult),d=w1(l,c+n*31337>>>0,u),f=d.reduce((e,t)=>e+a1(t),0);return{id:`rv_`+Date.now().toString(36)+`_`+n,name:`Chủ hồ `+o,pts:l,tag:e.tag,tagCls:e.tagCls,winPts:e.winPts,losePts:e.losePts,medals:e.medals,coins:e.coins+e1(t.pts)*35,fish:d,power:f}}),J(),t.rivals}var F1=[{key:`ngoc5`,name:`Ngọc trai x5`,desc:`Mồi giàu kinh nghiệm cho cá lớn nhanh`,cost:18,kind:`grant`,r:{food:{ngoc:5}},color:`#8fe3ff`},{key:`stam30`,name:`Thể lực +30`,desc:`Thêm sức cày ải đánh Boss & leo Tháp`,cost:20,kind:`grant`,r:{stamina:30},color:`#ffd23a`},{key:`dan2`,name:`Linh đan x2`,desc:`Tăng 640 KN giúp cá vọt cấp thần tốc`,cost:25,kind:`grant`,r:{food:{dan:2}},color:`#c98aff`},{key:`suthi`,name:`Rương Sử Thi`,desc:`Chắc chắn mở ra trang bị Sử thi (50% có Bộ)`,cost:45,kind:`gear`,tier:3,setOdds:.5,color:gf[3].color},{key:`truyen`,name:`Rương Truyền Thuyết`,desc:`Chắc chắn ra đồ Truyền thuyết (75% có Bộ)`,cost:110,kind:`gear`,tier:4,setOdds:.75,color:gf[4].color},{key:`thanthoai`,name:`Rương Thần Thoại`,desc:`Trang bị Thần thoại tối thượng + 100% có Bộ!`,cost:240,kind:`gear`,tier:5,setOdds:1,color:gf[5].color},{key:`canh7`,name:`Cánh Hải Vương (7 ngày)`,desc:`Cánh hiếm nhất đại dương: +${Tf*100}% Công, Thủ, Máu. Hết hạn sau 7 ngày`,cost:150,kind:`grant`,r:{canh:1},color:`#d4b06a`,zp:!0,tag:`CÁNH HIẾM`},{key:`zp_egg`,name:`Trứng Ngư Chiến ZELDA`,desc:`Nở ngay 1 trong 6 siêu Ngư chiến ZELDA PHONE`,cost:360,kind:`grant`,r:{zp:1},color:`#d4b06a`,zp:!0}];function I1(e,t){let n=Object.keys(_f),r=Object.keys(If),i=Object.keys(K),a=n[Math.floor(Math.random()*n.length)],o=i[Math.floor(Math.random()*i.length)],s=Math.random()<t?r[Math.floor(Math.random()*r.length)]:void 0;return{id:`ag`+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),slot:a,tier:e,el:o,set:s}}function L1(e){return e.key===`ngoc5`?Gp(`ngoc`,38):e.key===`dan2`?Gp(`dan`,38):e.key===`stam30`?`<svg viewBox="0 0 36 36" width="38" height="38" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="rgba(255,210,58,.18)" stroke="#ffd23a" stroke-width="1.5"/><path d="M20.5 5L9 19.5h7.5L14 31 27 15.5h-7.8z" fill="#ffd23a" stroke="#8a4e00" stroke-width="1.4" stroke-linejoin="round"/></svg>`:e.key===`canh7`?`<img src="${$d(`canh`,6)}" width="44" height="44" alt="">`:e.key===`zp_egg`?`<svg viewBox="0 0 40 48" width="36" height="42" aria-hidden="true"><defs><radialGradient id="zpe" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="#4a463e"/><stop offset="65%" stop-color="#18181d"/><stop offset="100%" stop-color="#0b0b0d"/></radialGradient></defs><path d="M20 3C30.5 3 36.5 22 36.5 30c0 9.6-7.4 15.5-16.5 15.5S3.5 39.6 3.5 30C3.5 22 9.5 3 20 3Z" fill="url(#zpe)" stroke="#d4b06a" stroke-width="2.6"/><path d="M14 19h12L15 31h12" fill="none" stroke="#d4b06a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:e.kind===`gear`?`<img src="${$d(e.tier===5?`vukhi`:e.tier===4?`giap`:`mu`,e.tier)}" width="42" height="42" alt="">`:n1(36)}function R1(e,t=!1,n=null){let r=e1(e.pts),i=$_[r],a=um(`
    <div class="shophead aihead2" style="--tc:${i.color}">
      ${t1(r,44)}
      <div class="ai-meta">
        <h2>${X_(e.name)}</h2>
        <small><b style="color:${i.color}">${i.name}</b> · ${Z_(e.pts)} điểm · Lực chiến <b class="aipow">${i1(13)} ${Z_(e.power)}</b></small>
      </div>
      ${t&&n?`<button class="btn btn-s btn-gold" id="aiFightBtn">${i1(14)} Khiêu chiến (+${e.winPts}đ)</button>`:``}
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="ainspect">
      <div class="aifish2">${e.fish.length?e.fish.map(e=>`
        <div class="aifcard2 ${e.zp?`zpf`:``}" style="--el:${e.zp?`#d4b06a`:K[e.el].color}">
          ${e.zp?`<span class="zptag">ZELDA</span>`:``}
          <div class="aif-top">
            <img src="${Qd(e.look,e.look.glow)}" alt="">
            <div class="aif-txt">
              <b>${X_(e.name)}</b>
              <small style="color:${K[e.el].color}">Hệ ${K[e.el].name} · Lv ${e.lv}</small>
              <small class="muted">${ip[e.form]||`Chiến Ngư`} · ${Ih[e.el].name}</small>
            </div>
          </div>
          <div class="aif-bot">
            <span class="aist">Công ${e.stats.atk} · Thủ ${e.stats.def} · Máu ${e.stats.hp}</span>
            <b class="aipow">${i1(12)}${Z_(e.power??a1(e))}</b>
          </div>
          ${e.pet&&zf[e.pet]?`<span class="aipet" title="${zf[e.pet].name}"><img src="${af(e.pet)}" alt="">${zf[e.pet].name}</span>`:``}
        </div>`).join(``):`<p class="muted">Chưa xếp cá vào đội hình.</p>`}
      </div>
      <p class="muted hint2">Khắc hệ (+50% sát thương): <b style="color:#ff7a4d">Lửa</b> → <b style="color:#8fd16a">Mộc</b> → <b style="color:#ffd84d">Sấm</b> → <b style="color:#7cc8ff">Băng</b> → <b style="color:#ff7a4d">Lửa</b> · <b style="color:#c9a8ff">Trăng</b> +10% lên mọi hệ.</p>
    </div>`,[],`shopm ainspectm`);Y_(`.mclose`,a.el).onclick=()=>{Y(`click`),a.close()};let o=Y_(`#aiFightBtn`,a.el);o&&(o.onclick=()=>{Y(`click`),a.close(),n()})}function z1(e,t){let n=u1();if(!c1().length){Y(`error`),Z(`Cần ít nhất 1 cá Lv 5 trở lên để tham chiến!`);return}let r=(r=0)=>{if(r>0){if(q.gems<r){Y(`error`),Z(`Không đủ ngọc để mua thêm vé đấu.`);return}q.gems-=r}else n.free=Math.max(0,n.free-1);J(),_m(),p1(),t?.close(),x_(`arena`),Qg(e,(t,r)=>{let i=n.pts;e1(i);let a=0,o=0,s=0,c=0;t?(n.wins=(n.wins||0)+1,n.streak=(n.streak||0)+1,c=n.streak>=3?Math.min(10,(n.streak-2)*2):0,a=e.winPts+c,n.pts+=a,n.pts>(n.bestPts||0)&&(n.bestPts=n.pts),o=Wf(e.coins),s=e.medals+(n.streak>=3?3:0),q.coins+=o,n.medals=(n.medals||0)+s,P1(!0)):(n.losses=(n.losses||0)+1,n.streak=0,a=-Math.min(e.losePts,Math.max(0,n.pts-900)),n.pts=Math.max(900,n.pts+a),o=Wf(Math.round(e.coins*.25)),s=4,q.coins+=o,n.medals=(n.medals||0)+s);let l=e1(n.pts),u=l>(n.bestTier||0);l>(n.bestTier||0)&&(n.bestTier=l),n.log.unshift({t:Date.now(),foe:e.name,won:t,dPts:a,pts:n.pts,medals:s}),n.log.length>12&&(n.log.length=12),J(),_m(),p1();let d=$_[l],f=O1().find(e=>e.isMe)?.rank||`-`;um(`<div class="ares ${t?`win`:`lose`}" style="--tc:${d.color}">
        <div class="ares-crest">${t1(l,72)}</div>
        <h2 style="color:${t?`#ffe27a`:`#ff8a7a`}">${t?`CHIẾN THẮNG VẺ VANG!`:`TIẾC QUÁ, THUA SÁT NÚT!`}</h2>
        <p class="ares-vs">Đối thủ: <b>${X_(e.name)}</b></p>
        <div class="ares-pts">
          <span class="ap-tier" style="color:${d.color}">${d.name} · Hạng #${f}</span>
          <b>${Z_(i)} → ${Z_(n.pts)} điểm <em class="${a>=0?`up`:`dn`}">(${a>=0?`+`+a:a})</em></b>
          ${c?`<small class="astreak">🔥 Chuỗi thắng ${n.streak} trận: +${c} điểm thưởng!</small>`:``}
        </div>
        ${u?`<div class="apromo">🎉 THĂNG BẬC MỚI: <b style="color:${d.color}">${d.name}</b>! Vào nhận quà đột phá bậc hạng ngay!</div>`:``}
        <div class="ares-loot">
          <span><span class="i-coin"></span>+${Z_(o)} xu</span>
          <span>${n1(20)} +${s} Huy chương</span>
        </div>
      </div>`,[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>r()},{label:`Về Đấu Trường`,cls:`btn-gold`,fn:()=>{r(),B1(u?`tiers`:`fight`)}}],`aresm`,!1)})};n.free>0?r(0):um(`<h2>Hết vé miễn phí hôm nay</h2><p>Mỗi ngày bạn có 5 vé Đấu Trường miễn phí. Bạn muốn dùng <b>5 ngọc</b> để khiêu chiến thêm trận này không?</p>`,[{label:`Để mai`,cls:`btn-ghost`},{label:`Đấu ngay · 5 ngọc`,cls:`btn-gold`,fn:()=>r(5)}])}function B1(e=`fight`){let t=e,n=u1();c1(),P1(!1),p1();let r=um(`
    <div class="shophead arenahead">
      <h2>🏆 Đấu Trường</h2>
      <div class="tabs artabs">
        <button data-t="fight">Khiêu chiến<i class="tdot" id="arDotFight"></i></button>
        <button data-t="rank">Xếp hạng</button>
        <button data-t="power">Lực chiến<i class="tdot" id="arDotPow"></i></button>
        <button data-t="shop">Đổi quà</button>
        <button data-t="tiers">Bậc hạng<i class="tdot" id="arDotTier"></i></button>
      </div>
      <div class="wallet2">
        <span title="Vé đấu miễn phí hôm nay">${r1(18)}<b id="arFree">0</b>/5</span>
        <span title="Huy chương Hải Vương">${n1(18)}<b id="arMedals">0</b></span>
      </div>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="arenabody"></div>`,[],`shopm arenam`);Y_(`.mclose`,r.el).onclick=()=>{Y(`click`),r.close()};let i=Y_(`.arenabody`,r.el),a=e=>{Y(`click`);let t=um(`<h2>Biệt danh Chủ hồ</h2><label class="field">Tên hiển thị trên Bảng xếp hạng<input id="arNameIn" maxlength="20" value="${X_(n.playerName||`Chủ Hồ ZELDA`)}"></label>`,[{label:`Hủy`,cls:`btn-ghost`},{label:`Lưu tên`,cls:`btn-gold`,fn:()=>{let r=Y_(`#arNameIn`,t.el).value.trim();r&&(n.playerName=r,J(),Z(`Đã cập nhật biệt danh Chủ hồ!`),e())}}]);setTimeout(()=>Y_(`#arNameIn`,t.el)?.focus(),60)},o=()=>{r.el.querySelectorAll(`.artabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===t)),Y_(`#arFree`,r.el).textContent=n.free,Y_(`#arMedals`,r.el).textContent=Z_(n.medals||0);let e=e1(n.pts),s=$_[e],c=$_[e+1],l=O1(),u=l.find(e=>e.isMe),d=s1(n),f=c?Math.max(0,Math.min(100,(n.pts-s.min)/(c.min-s.min)*100)):100,p=$_.findIndex((t,r)=>r>0&&r<=Math.max(e,n.bestTier||0)&&t.promo&&!n.tierGot[t.key]),m=o1.filter(e=>(n.bestPow||0)>=e.p&&!n.powGot[e.p]).length;if(Y_(`#arDotFight`,r.el).style.display=!n.dailyGot||p>0?``:`none`,Y_(`#arDotPow`,r.el).style.display=m>0?``:`none`,Y_(`#arDotTier`,r.el).style.display=p>0?``:`none`,t===`fight`){let t=P1(!1),l=c1();i.innerHTML=`
        <div class="ar-hero2" style="background:${s.bg};--tc:${s.color}">
          <div class="ar-hleft">
            ${t1(e,46)}
            <div class="ar-hinfo">
              <div class="ar-hname">
                <b style="color:${s.color}">${s.name}</b>
                <span class="ar-rankpill">Hạng #${u?.rank||`-`}</span>
                <span class="ar-wl">Thắng ${n.wins||0} · Thua ${n.losses||0}</span>
                ${n.streak>=2?`<span class="ar-streak">🔥 Chuỗi ${n.streak}</span>`:``}
                <button class="ar-editname" id="arRename" title="Đổi biệt danh Chủ hồ">✎ ${X_(n.playerName||`Đặt tên`)}</button>
              </div>
              <div class="ar-pbar2">
                <i style="width:${f}%;background:${s.color}"></i>
                <em>${Z_(n.pts)}đ ${c?`· còn ${Z_(c.min-n.pts)}đ lên ${c.name}`:`· Bậc Tối Thượng!`} · Thưởng ngày: ${__(s.daily).replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim()}</em>
              </div>
            </div>
          </div>
          <div class="ar-hbtns">
            ${p>0?`<button class="btn btn-s btn-gold glowbtn" id="arPromoBtn">🎁 Quà bậc ${$_[p].name}</button>`:`<button class="btn btn-s ${n.dailyGot?`btn-ghost`:`btn-gold glowbtn`}" id="arDailyBtn" ${n.dailyGot?`disabled`:``}>${n.dailyGot?`✓ Quà ngày`:`🎁 Quà ngày`}</button>`}
            <button class="btn btn-s btn-purple" id="arTeamBtn">${i1(14)} Đội (${l.length}/6) · ${Z_(u?.power||0)}</button>
            <button class="btn btn-s btn-ghost" id="arRefresh" title="Tìm 3 đối thủ khác">↻ Đổi (${n.refreshes>0?n.refreshes+` MP`:`40 xu`})</button>
          </div>
        </div>

        <div class="ar-rivals2">
          ${t.map((e,t)=>{let r=$_[e1(e.pts)],i=d>0?e.power/d:1,a=i<=.92?`easy`:i<=1.08?`even`:`hard`;return`<div class="ar-rcard2" style="--rc:${r.color}">
              <div class="ar-rtop">
                <span class="ar-rtag ${e.tagCls}">${e.tag}</span>
                <small style="color:${r.color}">${r.name} · ${Z_(e.pts)}đ</small>
              </div>
              <div class="ar-rmid">
                <b class="ar-rname">${X_(e.name)}</b>
                <span class="ar-rpow ${a}">${i1(13)}${Z_(e.power)}</span>
              </div>
              <button type="button" class="ar-rfish2" data-view="${t}" title="Chạm để xem chi tiết đội hình">
                ${e.fish.map(e=>`<span class="ar-fmini ${e.zp?`zpm`:``}" style="--el:${K[e.el].color}">
                  <img src="${Qd(e.look,e.look.glow)}" alt="">
                  <i>Lv${e.lv}</i>
                </span>`).join(``)}
              </button>
              <div class="ar-rbot">
                <div class="ar-rloot2"><b>+${e.winPts}đ</b><span>${n1(14)}+${e.medals}</span><span><span class="i-coin"></span>${e.coins}</span></div>
                <div class="ar-racts2">
                  <button class="btn btn-s btn-ghost ar-eye" data-view="${t}" title="Xem chi tiết đội hình">👁</button>
                  <button class="btn btn-s btn-gold ar-fightbtn" data-fight="${t}">${i1(14)} Đấu${n.free>0?``:` (5💎)`}</button>
                </div>
              </div>
            </div>`}).join(``)}
        </div>`,Y_(`#arRename`,i).onclick=()=>a(o);let m=Y_(`#arDailyBtn`,i);m&&(m.onclick=()=>{n.dailyGot||(n.dailyGot=!0,Y(`levelup`),Z(`Thưởng hạng ${s.name}: `+g_(s.daily),{ms:3400}),J(),p1(),o())});let h=Y_(`#arPromoBtn`,i);h&&(h.onclick=()=>{let e=$_[p];if(!e||n.tierGot[e.key])return;n.tierGot[e.key]=!0,Y(`levelup`);let t=g_(e.promo);J(),p1(),o(),um(`<div class="reveal" style="--t:${e.color}">${t1(p,84)}<h2 style="color:${e.color}">Đột Phá Bậc ${e.name}!</h2><p class="gotr">${t}</p></div>`,[{label:`Tuyệt vời!`,cls:`btn-gold`}])}),Y_(`#arTeamBtn`,i).onclick=()=>{Y(`click`),r.close(),f_(()=>B1(`fight`))},Y_(`#arRefresh`,i).onclick=()=>{if(n.refreshes>0)n.refreshes--;else{if(q.coins<40){Y(`error`),Z(`Không đủ xu để đổi đối thủ.`);return}q.coins-=40}Y(`click`),P1(!0),J(),_m(),o(),Z(`Đã tìm 3 đối thủ mới!`)},i.querySelectorAll(`[data-view]`).forEach(e=>{e.onclick=()=>{Y(`click`);let n=t[+e.dataset.view];R1(n,!0,()=>z1(n,r))}}),i.querySelectorAll(`[data-fight]`).forEach(e=>{e.onclick=()=>{Y(`click`),z1(t[+e.dataset.fight],r)}})}else if(t===`rank`){let t=!window.matchMedia(`(max-width: 660px)`).matches,r=u&&u.rank>1?l[u.rank-2]:null;i.innerHTML=`
        <div class="ar-myrank2" style="--tc:${s.color}">
          ${t1(e,36)}
          <div class="ar-myinfo">
            <b>Hạng của bạn: <span style="color:${s.color}">#${u?.rank||`-`}</span> / ${l.length} · ${X_(n.playerName||`Bạn (Chủ Hồ)`)}</b>
            <small>${Z_(n.pts)} điểm · Lực chiến ⚔ ${Z_(u?.power||0)} ${r?`· Cần <b>+${Z_(Math.max(1,r.pts-n.pts+1))}đ</b> để vượt #${r.rank} ${X_(r.name)}`:`· Độc chiếm NGÔI VƯƠNG ĐẠI DƯƠNG!`}</small>
          </div>
          <button class="btn btn-s btn-ghost" id="arRankRename">✎ Đổi tên</button>
        </div>
        <div class="ar-lb">
          ${l.map((e,n)=>{let r=e1(e.pts),i=$_[r],a=e.rank===1?`🥇`:e.rank===2?`🥈`:e.rank===3?`🥉`:`#`+e.rank;return`<button class="ar-lbrow ${e.isMe?`me`:``} ${e.rank<=3?`top`+e.rank:``}" data-lb="${n}" style="--tc:${i.color}">
              <span class="ar-rk">${a}</span>
              ${t1(r,32)}
              <div class="ar-lbname">
                <b>${X_(e.name)} ${e.isMe?`<em>(Bạn)</em>`:``}</b>
                <small><span style="color:${i.color}">${i.name}</span> · ${X_(e.title)} · ⚔ ${Z_(e.power)}</small>
              </div>
              ${A1(e,n,t)}
              <b class="ar-lbpts">${Z_(e.pts)}<small>điểm</small></b>
            </button>`}).join(``)}
        </div>`,M1(i,l),Y_(`#arRankRename`,i).onclick=()=>a(o),i.querySelectorAll(`[data-lb]`).forEach(e=>{e.onclick=()=>{Y(`click`),R1(l[+e.dataset.lb],!1)}})}else if(t===`power`){let e=!window.matchMedia(`(max-width: 820px)`).matches,t=[...l].sort((e,t)=>t.power-e.power);t.forEach((e,t)=>{e.prank=t+1});let a=t.find(e=>e.isMe),s=a&&a.prank>1?t[a.prank-2]:null,c=c1(),u=[...o1].sort((e,t)=>(n.powGot[e.p]?2:(n.bestPow||0)>=e.p?0:1)-(n.powGot[t.p]?2:(n.bestPow||0)>=t.p?0:1)||e.p-t.p);i.innerHTML=`
        <div class="ar-pow2">
          <div class="ar-pow-left">
            <div class="ar-powhero">
              <div class="ar-phtop">
                <div>
                  <span class="ar-powlbl">Lực chiến đội · Hạng #${a?.prank||`-`}</span>
                  <b class="ar-pownum2">${i1(22)}${Z_(d)}</b>
                  <small>${s?`Thiếu <b>${Z_(s.power-d+1)}</b> để vượt #${s.prank} ${X_(s.name)}`:`Mạnh nhất đại dương!`}</small>
                </div>
                <button class="btn btn-s btn-purple" id="arTeamBtn2">${i1(14)} Sửa đội</button>
              </div>
              <div class="ar-powteam2">${c.map(e=>{let t=sp(e);return`<span style="--el:${K[e.el].color}" title="${X_(e.name)}"><img src="${Qd(t,t.glow)}" alt=""><i>${Z_(Jf(e))}</i></span>`}).join(``)||`<small class="muted">Chưa có cá Lv 5 để xếp đội.</small>`}</div>
            </div>
            <div class="ar-goals2">
              <div class="ar-ghead"><b>Mốc thưởng Lực chiến</b><small>Kỷ lục: ${Z_(n.bestPow||0)}</small></div>
              <div class="ar-glist">
                ${u.map(e=>{let t=!!n.powGot[e.p],r=(n.bestPow||0)>=e.p;return`<div class="ar-goal ${t?`got`:r?`ok`:``}">
                    <b>${i1(13)}${Z_(e.p)}</b>
                    <span class="ar-gbar"><i style="width:${Math.min(100,(n.bestPow||0)/e.p*100)}%"></i></span>
                    <small>${__(e.r)}</small>
                    <button class="qget" data-pg="${e.p}" ${r&&!t?``:`disabled`}>${t?`✓`:r?`Nhận`:`🔒`}</button>
                  </div>`}).join(``)}
              </div>
            </div>
          </div>

          <div class="ar-pow-right">
            <div class="ar-ghead"><b>BXH Lực chiến đội (${t.length} Chủ hồ)</b><small>Chạm để xem đội</small></div>
            <div class="ar-lb ar-powlb">
              ${t.map((t,n)=>{let r=e1(t.pts),i=$_[r],a=t.prank===1?`🥇`:t.prank===2?`🥈`:t.prank===3?`🥉`:`#`+t.prank;return`<button class="ar-lbrow ${t.isMe?`me`:``} ${t.prank<=3?`top`+t.prank:``}" data-pl="${n}" style="--tc:${i.color}">
                  <span class="ar-rk">${a}</span>
                  ${t1(r,30)}
                  <div class="ar-lbname">
                    <b>${X_(t.name)} ${t.isMe?`<em>(Bạn)</em>`:``}</b>
                    <small><span style="color:${i.color}">${i.name}</span> · ${t.fish.length} cá · ${Z_(t.pts)}đ</small>
                  </div>
                  ${A1(t,n,e)}
                  <b class="ar-lbpts pow">${Z_(t.power)}<small>lực chiến</small></b>
                </button>`}).join(``)}
            </div>
          </div>
        </div>`,M1(i,t),Y_(`#arTeamBtn2`,i).onclick=()=>{Y(`click`),r.close(),f_(()=>B1(`power`))},i.querySelectorAll(`[data-pg]`).forEach(e=>{e.onclick=()=>{let t=o1.find(t=>t.p===+e.dataset.pg);!t||n.powGot[t.p]||(n.bestPow||0)<t.p||(n.powGot[t.p]=!0,Y(`levelup`),Z(`Mốc Lực chiến ${Z_(t.p)}: `+g_(t.r),{ms:3600}),J(),p1(),o())}}),i.querySelectorAll(`[data-pl]`).forEach(e=>{e.onclick=()=>{Y(`click`),R1(t[+e.dataset.pl],!1)}})}else if(t===`shop`)i.innerHTML=`
        <div class="ar-sgrid2">
          ${F1.map(e=>{let t=(n.medals||0)>=e.cost;return`<div class="ar-sitem2 ${e.zp?`zps`:``}" style="--sc:${e.color}">
              ${e.zp?`<span class="drar zpt">${e.tag||`ZELDA PHONE`}</span>`:``}
              <div class="ar-sart">${L1(e)}</div>
              <b style="color:${e.color}">${e.name}</b>
              <small>${e.desc}</small>
              <button class="btn btn-s ${t?`btn-gold`:`btn-ghost`}" data-buy="${e.key}" ${t?``:`disabled`}>${n1(15)} ${e.cost}</button>
            </div>`}).join(``)}
        </div>`,i.querySelectorAll(`[data-buy]`).forEach(e=>{e.onclick=()=>{let t=F1.find(t=>t.key===e.dataset.buy);if(!(!t||(n.medals||0)<t.cost)){if(n.medals-=t.cost,t.kind===`gear`){let e=I1(t.tier,t.setOdds);q.bag.push(e),J(),Y(`hatch`),_m(),o(),um(`<div class="reveal" style="--t:${gf[e.tier].color}">
              <img class="rv" src="${$d(e.slot,e.tier)}" alt="">
              <h2 style="color:${gf[e.tier].color}">${Sf(e)}</h2>
              <p>Hệ <b style="color:${K[e.el].color}">${K[e.el].name}</b> · ${Object.entries(xf(e)).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${t}`).join(` · `)}</p>
              ${e.set?`<p style="color:${If[e.set].color}">${If[e.set].name}</p>`:``}
            </div>`,[{label:`Cất vào túi`,cls:`btn-gold`}])}else{Y(`buy`);let e=g_(t.r);J(),_m(),o(),Z(`Đã đổi: `+e,{ms:3400})}}}});else{let t=(n.wins||0)+(n.losses||0),r=t?Math.round((n.wins||0)/t*100):0;i.innerHTML=`
        <div class="ar-tcols2">
          <div class="ar-tpanel">
            <div class="ar-ghead"><b>7 Bậc Hạng Đại Dương</b><small>Đỉnh cao: ${Z_(n.bestPts||n.pts)}đ</small></div>
            <div class="ar-tlist">
              ${[...$_].reverse().map((t,r)=>{let i=$_.length-1-r,a=Math.max(e,n.bestTier||0)>=i,o=e===i,s=!t.promo||!!n.tierGot[t.key];return`<div class="ar-trow ${o?`cur`:``} ${t.zp?`zpr`:``}" style="--tc:${t.color}">
                  ${t1(i,34)}
                  <div class="ar-tinfo">
                    <b><span style="color:${t.color}">${t.name}</span> <small>(${Z_(t.min)}+đ)</small> ${o?`<em>Hiện tại</em>`:``}</b>
                    <small>Mỗi ngày: ${__(t.daily)}</small>
                    ${t.promo?`<small class="ar-tpromo">Đột phá: ${__(t.promo)}</small>`:``}
                  </div>
                  ${t.promo?`<button class="qget" data-tp="${i}" ${a&&!s?``:`disabled`}>${s?`✓`:a?`Nhận`:`🔒`}</button>`:``}
                </div>`}).join(``)}
            </div>
          </div>
          <div class="ar-tpanel">
            <div class="ar-ghead"><b>Thành tích & Nhật ký</b><small>Tỉ lệ thắng ${r}%</small></div>
            <div class="ar-statstrip">
              <span><small>Thắng</small><b class="up">${n.wins||0}</b></span>
              <span><small>Thua</small><b class="dn">${n.losses||0}</b></span>
              <span><small>Chuỗi</small><b>🔥 ${n.streak||0}</b></span>
            </div>
            <div class="ar-logbox">
              ${n.log.length?`<div class="ar-logs">${n.log.map(e=>`
                <div class="ar-lrow ${e.won?`w`:`l`}">
                  <b>${e.won?`⚔ Thắng`:`🛡 Thua`} ${X_(e.foe)}</b>
                  <span><em class="${e.dPts>=0?`up`:`dn`}">${e.dPts>=0?`+`+e.dPts:e.dPts}đ</em> · ${n1(13)}+${e.medals}</span>
                </div>`).join(``)}</div>`:`<p class="muted">Chưa có trận đấu nào. Vào tab Khiêu chiến để so tài ngay!</p>`}
            </div>
          </div>
        </div>`,i.querySelectorAll(`[data-tp]`).forEach(e=>{e.onclick=()=>{let t=$_[+e.dataset.tp];t?.promo&&!n.tierGot[t.key]&&(n.tierGot[t.key]=!0,Y(`levelup`),Z(`Quà đột phá ${t.name}: `+g_(t.promo),{ms:3400}),J(),p1(),o())}})}};r.el.querySelectorAll(`.artabs button`).forEach(e=>{e.onclick=()=>{Y(`click`),t=e.dataset.t,o()}}),o()}var V1=document.getElementById(`c`),H1=lf(V1),{scene:U1,camera:W1,renderer:G1}=H1;Jd(G1);var K1=Sp(),q1={food:`tep`,selected:null,appInfo:Eh,select(e){q1.selected=e,_m()},checkUpdate:e=>kh(e),applyQuality:q0,release:S0,breed:E0,hatch:D0,evolve:C0,buyFish:T0,restyle:w0,openBoss:()=>o_(),staminaInfo:()=>Wh(),openArena:e=>B1(e),buyDeco:i0,sellDeco:a0,setBg:s0,previewBg:c0,openQuests:()=>k_(),openDex:()=>V_(),openCode:()=>G_(),track:(e,t)=>x_(e,t)},J1=new Map;window.__game=q1;var Y1=(e,t)=>e+Math.random()*(t-e),X1=()=>new B(Y1(-sf.x,sf.x),Y1(sf.yMin,sf.yMax),Y1(-sf.z,sf.z));function Z1(e,t){let n=zd(sp(e)),r=new An;r.add(n),r.position.copy(t||X1()),U1.add(r);let i={f:e,g:r,mesh:n,u:n.userData.uniforms,vel:new B(Y1(-1,1),0,0),target:X1(),yaw:0,pitch:0,scale:ap[rp(e)],pulse:0,shadow:H1.makeShadow(),stage:rp(e),idle:Y1(0,3)};i.yaw=i.vel.x>0?0:Math.PI,r.scale.setScalar(i.scale),e.pet&&(i.pet=rf(e.pet),i.pet.position.copy(r.position),i.pet.scale.setScalar(.8),U1.add(i.pet),i.petPh=Y1(0,6));let a=sp(e);return i.trail=a.aura&&(Math.max(-1,...Object.values(a.gear))>=4||Rf(e))?new Kr({color:a.aura,transparent:!0,depthWrite:!1,blending:2}):null,i.trailT=0,J1.set(e.id,i),i}function Q1(e){let t=J1.get(e);t&&(U1.remove(t.g),U1.remove(t.shadow),t.mesh.userData.dispose(),t.pet&&(U1.remove(t.pet),t.pet.userData.dispose()),J1.delete(e))}function $1(e){let t=e.g.position.clone();return Q1(e.f.id),Z1(e.f,t)}var e0=new Map;function t0(e,t){let n=Jp[e.k];if(!n)return null;let r=new An,i=[],a=n.school||1;for(let t=0;t<a;t++){let n=zd(nm(e.k));t&&n.position.set(-1.2*t+Y1(-.3,.3),(t%2?.7:-.7)+Y1(-.2,.2),Y1(-.6,.6)),r.add(n),i.push(n)}r.position.copy(t||X1()),U1.add(r);let o={d:e,g:r,meshes:i,vel:new B(Y1(-1,1),0,0),target:X1(),yaw:0,pitch:0,scale:n.s,idle:Y1(0,3),shadow:H1.makeShadow(),next:Date.now()+Y1(2e4,5e4),ngua:n.g.sp===`ngua`,pulse:0};return o.yaw=o.vel.x>0?0:Math.PI,r.scale.setScalar(o.scale),e0.set(e.id,o),o}function n0(e){let t=e0.get(e);t&&(U1.remove(t.g),U1.remove(t.shadow),t.meshes.forEach(e=>e.userData.dispose()),e0.delete(e))}function r0(e,t){let n=e.g.position,r=e.ngua?.45:.9;n.distanceTo(e.target)<.8&&(e.idle-=t,e.idle<=0&&(e.target.copy(X1()),e.ngua&&(e.target.y=Math.min(e.target.y,.5)),e.idle=Y1(1,4)),r=.25),W0.subVectors(e.target,n),W0.normalize().multiplyScalar(Math.min(r,W0.length()*1.5+.15)),e.vel.lerp(W0,Math.min(1,t*1.1)),n.addScaledVector(e.vel,t),n.x=At.clamp(n.x,-sf.x,sf.x),n.y=At.clamp(n.y,sf.yMin,sf.yMax),n.z=At.clamp(n.z,-sf.z,sf.z);let i=e.vel.length();if(i>.06){let n=Math.atan2(-e.vel.z,e.vel.x)-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),e.yaw+=n*Math.min(1,t*2.6);let r=e.ngua?0:Math.asin(At.clamp(e.vel.y/i,-1,1))*.6;e.pitch+=(r-e.pitch)*Math.min(1,t*3)}e.g.rotation.set(0,e.yaw,e.pitch+(e.ngua?Math.sin(R0*1.5+e.idle)*.08:0),`YZX`);for(let n of e.meshes){let r=n.userData.uniforms;r.uTime.value+=t*(.8+i),r.uAmp.value=e.ngua?.02:.07+Math.min(i,2)*.05,r.uFreq.value=e.ngua?4:8}let a=e.g.scale.x,o=e.scale*(1+e.pulse*.15);e.g.scale.setScalar(a+(o-a)*Math.min(1,t*4)),e.pulse=Math.max(0,e.pulse-t*2.5),e.shadow.position.set(n.x,cf+.25,n.z),e.shadow.scale.set(2.2*e.scale,1,+e.scale);let s=Date.now();s>e.next&&(m0.filter(e=>!e.fly).length<25&&v0(n.clone(),qp[Jp[e.d.k].rar].coin),e.next=s+Y1(5e4,9e4))}function i0(e){let t=Jp[e],n=t.price;if((q.deco||=[]).length>=20)return Z(`Hồ cá cảnh đã đủ 20 con. Thả bớt một con để có chỗ.`,{ms:3200}),!1;if(q.coins<(n.coins||0)||q.gems<(n.gems||0))return!1;q.coins-=n.coins||0,q.gems-=n.gems||0;let r={id:gp(),k:e,sex:Math.random()<.5?`m`:`f`};q.deco.push(r),(q.decoDex||={})[e]=1;let i=t0(r,new B(0,sf.yMax,1));return i.g.scale.setScalar(.01),k0(i.g.position.clone(),qp[t.rar].color),Y(`buy`),J(),_m(),Z(`${t.name} đã vào hồ!`),!0}function a0(e){let t=(q.deco||[]).find(t=>t.id===e);if(!t)return;let n={thuong:100,hiem:300,suthi:800,huyen:2e3}[Jp[t.k].rar];q.deco=q.deco.filter(t=>t.id!==e),n0(e),q.coins+=n,Y(`coin`),J(),_m(),Z(`${Jp[t.k].name} đã bơi về biển. +${n} xu`)}var o0=null;function s0(e){rm[e]&&(clearTimeout(o0),o0=null,q.bg=e,H1.setTheme(e),Uf.v=rm[e].buff||0,J())}function c0(e){rm[e]&&(clearTimeout(o0),H1.setTheme(e),Z(`Đang xem thử phông nền ${rm[e].name} (12 giây)…`,{ms:3600}),o0=setTimeout(()=>{o0=null,H1.setTheme(q.bg||`tantich`)},12e3))}var l0=[],u0=new so(.09,10,8),d0=Object.fromEntries(Object.entries($f).map(([e,t])=>[e,new xo({color:t.color,roughness:.5,emissive:t.color,emissiveIntensity:.35})]));function f0(e){let t=q1.food;if(q.food[t]<=0){Y(`error`),Z(`Hết ${$f[t].name}. Bấm + để mua thêm.`);return}q.food[t]--,x_(`feed`);let n=t===`ngoc`?1:3;for(let r=0;r<n;r++){let r=new H(u0,d0[t]);t===`ngoc`&&r.scale.setScalar(1.6),r.position.set(e+Y1(-.35,.35),sf.yMax+.6+Y1(0,.4),Y1(-1.2,1.2)),U1.add(r),l0.push({m:r,k:t,part:1/n,life:25,ph:Y1(0,6)})}Y(`splash`),J(),_m()}function p0(e){U1.remove(e.m),l0.splice(l0.indexOf(e),1)}var m0=[],h0=new Ii(.27,.27,.06,28).rotateX(Math.PI/2),g0=new So({color:`#ffd34d`,gradientMap:gd,emissive:`#c98a10`,emissiveIntensity:.45}),_0=Id(null,`#7a4a00`,.03);function v0(e,t,n=!1){let r=new H(h0,g0);r.add(new H(h0,_0)),r.position.copy(e),r.position.z=Math.min(e.z,-.4),n&&(r.position.y=cf+.35+Y1(0,.15)),U1.add(r),m0.push({m:r,value:t,vy:0,landed:n,ph:Y1(0,6),fly:0})}function y0(){for(let e=0;e<(q.floorCoins||0);e++)v0(new B(Y1(-7,6),0,Y1(-2.4,-.6)),5,!0);q.floorCoins=0}y0();function b0(e,t,n){let r=cp(q.ownerXp);q.ownerXp+=e;let i=cp(q.ownerXp);i>r&&(q.gems+=5*(i-r),Y(`levelup`),Z(`Chủ hồ lên cấp ${i}! Nhận ${5*(i-r)} ngọc.`,{ms:3200}))}function x0(e,t){let n=$f[t.k],r=e.f,i=tp(r.xp);r.hunger=Math.min(100,r.hunger+n.hunger*t.part),r.happy=Math.min(100,r.happy+n.happy*t.part),r.xp+=Wf(n.xp*t.part*(r.happy>70?1.2:1)),e.pulse=1,Y(`feed`),b0(1);let a=j0(e.g.position);(t.k===`ngoc`||Math.random()<.5)&&sh(a.x,a.y-30,`+${Math.round(n.xp*t.part)} KN`,`#8fe3ff`),tp(r.xp)>i&&(Y(`levelup`),sh(a.x,a.y-60,`Lên cấp ${tp(r.xp)}!`,`#ffd34d`));let o=op[rp(r)+1];o&&tp(r.xp)>=o.lv&&i<o.lv&&(Y(`levelup`),Z(`${r.name} đủ cấp tiến hóa thành ${ip[rp(r)+1]}! Chạm vào cá rồi bấm Tiến hóa.`,{ms:4e3})),J()}function S0(e,t){let n=q.fish.find(t=>t.id===e);if(!n)return;let r=J1.get(e);r&&(r.leaving=!0,r.target.set(r.g.position.x>0?16:-16,sf.yMax,0)),q.fish=q.fish.filter(t=>t.id!==e),q.coins+=t,q1.selected=null,J(),_m(),Z(`${n.name} đã bơi về biển. +${t} xu`)}function C0(e){let t=q.fish.find(t=>t.id===e),n=J1.get(e),r=op[rp(t)+1];if(!t||!r||tp(t.xp)<r.lv||q.coins<r.coins||q.gems<r.gems)return!1;q.coins-=r.coins,q.gems-=r.gems,t.form=rp(t)+1;for(let e of[`atk`,`def`,`hp`])t.stats[e]=Math.round(t.stats[e]*1.15);if(b0(30),n){let e=$1(n);e.g.scale.setScalar(.01),k0(e.g.position.clone(),K[t.el].color)}return Y(`hatch`),Y(`levelup`),J(),_m(),um(`<h2>Tiến hóa thành công!</h2><p><b>${t.name}</b> đã thành <b style="color:${K[t.el].color}">${ip[t.form]}</b>.${t.form===2?` Mọc sừng rồng, râu dài, thân phát sáng và nhả nhiều xu hơn.`:` Thân to hơn, vây dài hơn, giờ đã nhả xu và lai giống được.`}</p>
    <p class="muted">Công, Thủ, Máu đều tăng 15%.</p>`,[{label:`Tuyệt!`,cls:`btn-gold`}]),!0}function w0(e){let t=J1.get(e);if(!t)return;let n=$1(t);k0(n.g.position.clone(),sp(n.f).aura||`#ffffff`)}function T0(e){if(q.fish.length>=6)return Z(`Hồ đã đầy. Thả bớt một con về biển để có chỗ.`,{ms:3200}),!1;let t=e.price;if(q.coins<(t.coins||0)||q.gems<(t.gems||0))return!1;q.coins-=t.coins||0,q.gems-=t.gems||0;let n=_p({el:e.el,sex:e.sex,genes:e.genes,taken:q.fish.map(e=>e.name)});n.hunger=80,n.happy=90,n.nextCoin=Date.now()+3e4,q.fish.push(n),q.dex[vp(n)]=1;let r=Z1(n,new B(0,sf.yMax,1));return r.g.scale.setScalar(.01),k0(r.g.position.clone(),K[n.el].color),Y(`buy`),q1.selected=n.id,J(),_m(),Z(`${n.name} đã vào hồ!`),!0}function E0(e,t){if(q.coins<300||q.eggs.length>=Vf(q))return!1;x_(`breed`),q.coins-=300;let n=tm(e.k,t.k),r=n.kind===`fish`?`fish`:Jp[n.k].rar,i=$p[r]*6e4,a={id:gp(),kind:n.kind,rar:r,ca:Jp[e.k].g.c1,cb:Jp[t.k].g.c1,total:i,readyAt:Date.now()+i};return n.kind===`fish`?a.child=yp(q.fish.map(e=>e.name)):a.k=n.k,q.eggs.push(a),Y(`breed`),J(),_m(),Z(r===`fish`||r===`huyen`||r===`suthi`?`Trứng phát sáng lạ thường! Ấp lâu hơn một chút.`:`Đã có trứng mới trong lò ấp!`,{ms:3e3}),ah(),!0}function D0(e){if(e.kind===`deco`){if((q.deco||=[]).length>=20){Z(`Hồ cá cảnh đã đủ 20 con. Thả bớt một con để có chỗ.`,{ms:3200});return}q.eggs=q.eggs.filter(t=>t.id!==e.id);let t=Jp[e.k],n={id:gp(),k:e.k,sex:Math.random()<.5?`m`:`f`},r=!q.decoDex?.[e.k];q.deco.push(n),(q.decoDex||={})[e.k]=1,b0(10),t0(n,new B(0,0,1)).g.scale.setScalar(.01),k0(new B(0,0,1),qp[t.rar].color),Y(`hatch`),J(),document.getElementById(`breedPanel`).classList.remove(`open`),_m(),um(`<div class="hatchm"><img src="${Qd(nm(e.k))}" alt=""><h2>Trứng nở!</h2><p><b>${t.name}</b> <span style="color:${qp[t.rar].color}">${qp[t.rar].name}</span> ${n.sex===`m`?`♂`:`♀`} vừa ra đời.${r?` Loài mới, đã ghi vào Ngư Điển!`:``}</p></div>`,[{label:`Tuyệt!`,cls:`btn-gold`}]);return}if(q.fish.length>=6){Z(`Hồ đã đủ 6 ngư chiến. Thả bớt một con về biển để trứng nở.`,{ms:3400});return}q.eggs=q.eggs.filter(t=>t.id!==e.id);let t=e.child;t.hunger=70,t.happy=90,t.born=Date.now(),t.nextCoin=Date.now()+3e4,q.fish.push(t);let n=!q.dex[vp(t)];q.dex[vp(t)]=1,b0(30),Z1(t,new B(0,0,1)).g.scale.setScalar(.01),k0(new B(0,0,1),t.zp?`#d4b06a`:K[t.el].color),Y(`hatch`),Y(`levelup`),J(),document.getElementById(`breedPanel`).classList.remove(`open`),q1.selected=t.id,_m(),um(`<div class="hatchm ${t.zp?`zp`:``}"><img src="${Qd({...t.genes,form:1})}" alt=""><h2>${t.zp?`Ngư chiến ZELDA PHONE!`:`Ngư chiến xuất hiện!`}</h2><p><b>${t.name}</b> · hệ <span style="color:${K[t.el].color}">${K[t.el].name}</span> nở ra từ trứng cá cảnh.${n?` Đã ghi vào Ngư Điển!`:``}</p>
    <p class="muted">Chỉ số gốc: Công ${t.stats.atk} · Thủ ${t.stats.def} · Máu ${t.stats.hp}</p></div>`,[{label:`Tuyệt!`,cls:`btn-gold`}])}var O0=[];function k0(e,t){let n=new Kr({color:t,transparent:!0});for(let t=0;t<40;t++){let t=new H(u0,n);t.position.copy(e);let r=new B(Y1(-1,1),Y1(-1,1),Y1(-1,1)).normalize().multiplyScalar(Y1(2,5));U1.add(t),O0.push({m:t,v:r,life:1})}}var A0=new B;function j0(e){A0.copy(e).project(W1);let t=V1.getBoundingClientRect();return{x:(A0.x*.5+.5)*t.width+t.left,y:(-A0.y*.5+.5)*t.height+t.top}}var M0=new Ts,N0=new z,P0=new Rr(new B(0,0,1),0),F0=new B;V1.addEventListener(`pointerdown`,e=>{if(Qh())return;let t=V1.getBoundingClientRect(),n=e.clientX,r=e.clientY,i=null,a=46;for(let e of m0){if(e.fly)continue;let t=j0(e.m.position),o=Math.hypot(t.x-n,t.y-r);o<a&&(a=o,i=e)}if(i){I0(i,n,r);return}let o=null,s=1e9;for(let e of J1.values()){if(e.leaving)continue;let t=j0(e.g.position),i=Math.hypot(t.x-n,t.y-r);i<70*e.scale&&i<s&&(s=i,o=e)}if(o){Y(`click`),q1.select(o.f.id),o.pulse=.6;return}let c=null,l=1e9;for(let e of e0.values()){let t=j0(e.g.position),i=Math.hypot(t.x-n,t.y-r);i<60*Math.max(.6,e.scale)&&i<l&&(l=i,c=e)}c?(Y(`click`),c.pulse=.8,J_(c.d)):(N0.set((n-t.left)/t.width*2-1,-((r-t.top)/t.height)*2+1),M0.setFromCamera(N0,W1),M0.ray.intersectPlane(P0,F0)&&f0(At.clamp(F0.x,-sf.x,sf.x)),document.getElementById(`hint`)?.classList.add(`fade`))});function I0(e,t,n){e.fly=1,x_(`coin`),q.coins+=Wf(e.value),b0(1),sh(t,n-20,`+`+e.value,`#ffd34d`),Y(`coin`);for(let t of m0)!t.fly&&t.m.position.distanceTo(e.m.position)<1.2&&(t.fly=1,q.coins+=Wf(t.value));J(),_m()}var L0=new Os,R0=0,z0=0,B0=0,V0=0,H0=1,U0=new B,W0=new B;function G0(e,t){let n=e.f,r=e.g.position,i=null,a=1e9;if(!e.leaving&&n.hunger<96)for(let e of l0){let t=e.m.position.distanceToSquared(r);t<a&&(a=t,i=e)}let o=1.1+(e.stage===0?.4:0);i?(e.target.copy(i.m.position),o=2.6,Math.sqrt(a)<.5*e.scale+.15&&(x0(e,i),p0(i))):!e.leaving&&r.distanceTo(e.target)<.8&&(e.idle-=t,e.idle<=0&&(e.target.copy(X1()),e.idle=Y1(.5,3)),o=.35),n.hunger<20&&!i&&(o*=.6),W0.subVectors(e.target,r);let s=W0.length();if(W0.normalize().multiplyScalar(Math.min(o,s*1.5+.2)),e.vel.lerp(W0,Math.min(1,t*(i?2.6:1.2))),r.addScaledVector(e.vel,t),!e.leaving)r.x=At.clamp(r.x,-sf.x,sf.x),r.y=At.clamp(r.y,sf.yMin+(e.scale-1)*.4,sf.yMax),r.z=At.clamp(r.z,-sf.z,sf.z);else if(Math.abs(r.x)>15){Q1(n.id);return}let c=e.vel.length();if(c>.08){let n=Math.atan2(-e.vel.z,e.vel.x)-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n));let r=n*Math.min(1,t*3.2);e.yaw+=r,e.u.uBend.value=At.lerp(e.u.uBend.value,At.clamp(-r/Math.max(t,.001)*.12,-.6,.6),t*4);let i=Math.asin(At.clamp(e.vel.y/c,-1,1))*.7;e.pitch+=(i-e.pitch)*Math.min(1,t*3)}else e.u.uBend.value*=.95;e.g.rotation.set(0,e.yaw,e.pitch,`YZX`),e.u.uTime.value+=t*(.7+c*.9),e.u.uAmp.value=At.lerp(e.u.uAmp.value,.06+Math.min(c,3)*.05,t*3),e.u.uFreq.value=7;let l=e.g.scale.x,u=e.scale*(1+e.pulse*.12);e.g.scale.setScalar(l+(u-l)*Math.min(1,t*4)),e.pulse=Math.max(0,e.pulse-t*2.5);let d=r.y-cf;if(e.shadow.position.set(r.x,cf+.25,r.z),e.shadow.scale.set(2.4*e.scale*(1+d*.05),1,1.1*e.scale),e.shadow.material.opacity=1,e.pet&&(e.petPh+=t,U0.set(-Math.cos(e.yaw)*1.6*e.scale,.75*e.scale+Math.sin(e.petPh*2)*.15,Math.sin(e.yaw)*1.6*e.scale+.5).add(r),e.pet.position.lerp(U0,Math.min(1,t*2.5)),e.pet.rotation.y=e.yaw+(n.pet===`sao`?e.petPh*2:0),e.pet.rotation.z=Math.sin(e.petPh*3)*.15),e.trail&&!e.leaving&&(e.trailT-=t,e.trailT<=0&&O0.length<160)){e.trailT=.12;let t=new H(u0,e.trail);t.scale.setScalar(Y1(.4,.8)),t.position.copy(r).add(U0.set(-Math.cos(e.yaw)*.7*e.scale+Y1(-.15,.15),Y1(-.2,.2),Math.sin(e.yaw)*.7*e.scale)),U1.add(t),O0.push({m:t,v:new B(0,.3,0),life:.8,shared:!0})}let f=Date.now();if(!e.leaving&&e.stage>0&&n.hunger>15&&f>n.nextCoin){let t=e.stage===2?20:5+Math.floor(tp(n.xp)/3);m0.filter(e=>!e.fly).length<25&&v0(r.clone().add(U0.set(-.6*e.scale,-.2,0)),n.happy>70?Math.round(t*1.5):t),n.nextCoin=f+Y1(35e3,65e3)*(e.stage===2?.7:1)}}function K0(){requestAnimationFrame(K0);let e=Math.min(.05,L0.getDelta());R0+=e,H1.update(R0,e);for(let t of q.fish)t.hunger=Math.max(0,t.hunger-wp/60*e),t.happy=Math.max(10,t.happy-(t.hunger<=0?.4:.1)/60*e);for(let t of[...J1.values()])G0(t,e);for(let t of e0.values())r0(t,e);for(let t of[...l0]){let n=t.m;n.position.y>-3.6?(n.position.y-=e*.75,n.position.x+=Math.sin(R0*2+t.ph)*e*.15):(t.life-=e,t.life<=0&&p0(t))}for(let t of[...m0]){let n=t.m;t.fly?(t.fly+=e*2.2,n.position.y+=e*6,n.scale.setScalar(Math.max(.01,1-(t.fly-1))),t.fly>2&&(U1.remove(n),m0.splice(m0.indexOf(t),1))):(t.landed||(n.position.y-=e*1.1,n.position.x+=Math.sin(R0*3+t.ph)*e*.2,n.position.y<=-3.55&&(t.landed=!0)),n.rotation.y=R0*1.5+t.ph,t.landed&&(n.position.y=cf+.38+Math.sin(R0*2+t.ph)*.04))}for(let t of[...O0])t.life-=e*1.2,t.m.position.addScaledVector(t.v,e),t.v.multiplyScalar(.96),t.shared?t.m.scale.multiplyScalar(.97):t.m.material.opacity=Math.max(0,t.life),t.life<=0&&(U1.remove(t.m),O0.splice(O0.indexOf(t),1));for(let t of J1.values())t.g.scale.x<t.scale*.95&&t.f.born>Date.now()-3e3&&t.g.scale.multiplyScalar(1+e*3);if(Qh()?(n_(e),r_()):G1.render(U1,W1),B0+=e,V0++,R0-z0>1){z0=R0;let e=V0/B0;B0=0,V0=0,e<38&&H0>1&&(H0=Math.max(1,H0-.25),J0()),Sm(),ih(),Uh(),C_(),p1();let t=kf(q);t.n&&(t.fishIds.forEach(w0),J(),_m(),Z(`Cánh Hải Vương đã hết hạn 7 ngày. Lên Đấu Trường để nhận cánh mới!`,{ms:4e3}));let n=document.getElementById(`dexBadge`),r=B_();n.textContent=r||``,n.style.display=r?``:`none`;let i=q.eggs.filter(e=>e.readyAt<=Date.now()).length,a=document.getElementById(`eggBadge`);a.textContent=i||``,a.style.display=i?``:`none`}}function q0(){H0=q.settings.low?1:Math.min(window.devicePixelRatio||1,1.5),J0()}function J0(){H1.resize(window.innerWidth,window.innerHeight,H0),t_()}window.addEventListener(`resize`,J0),V1.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),X0(),setTimeout(()=>location.reload(),300)});var Y0=()=>m0.filter(e=>!e.fly).length,X0=()=>{q.floorCoins=Y0(),J(!0)};document.addEventListener(`visibilitychange`,()=>{document.hidden?X0():(Tp(),q.floorCoins=Math.max(0,q.floorCoins-Y0()),y0(),_m()),zp()}),window.addEventListener(`pagehide`,X0),setInterval(X0,15e3),Ku.isNativePlatform()&&pd.addListener(`backButton`,()=>{fm()||(Qh()?document.getElementById(`bQuit`).click():pd.minimizeApp().catch(()=>pd.exitApp()))}),window.addEventListener(`pointerdown`,()=>zp(),{once:!0}),q.fish.forEach(e=>Z1(e)),(q.deco||[]).forEach(e=>t0(e)),H1.setTheme(q.bg||`tantich`),Uf.v=rm[q.bg]?.buff||0,Zh(G1,q1),C_(),A_(),hm(q1),p1(),q0(),K0(),Dh();{let e=document.getElementById(`loading`),t=[`Đang thả cá vào hồ…`,`Mẹo: vào Đấu Trường Đại Dương leo bậc nhận thưởng mỗi ngày`,`Mẹo: cá vui sẽ nhả nhiều xu hơn`,`Mẹo: chạm hộp quà để nhập code`],n=0,r=setInterval(()=>{let e=document.getElementById(`ltip`);e&&(e.textContent=t[++n%t.length])},900);setTimeout(()=>{clearInterval(r),e?.classList.add(`out`),setTimeout(()=>e?.remove(),600)},3e3)}K1&&setTimeout(()=>um(`<h2>Chào mừng tới Ngư Long Truyền Kỳ!</h2>
  <p>Bạn được tặng 3 chú cá. Chạm vào mặt nước để thả mồi, chạm vào xu để nhặt. Cá trưởng thành nhả xu cả khi bạn tắt game.</p>
  <p>Đủ xu thì bấm <b>Lai giống</b> để ghép một con đực với một con cái, ra giống cá mới.</p>`,[{label:`Bắt đầu`,cls:`btn-gold`}]),3400);export{Ju as n,dh as t};