(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function $e(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,L(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function lt(e,t,n){return Math.max(t,Math.min(n,e))}function ut(e,t){return(e%t+t)%t}function dt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ft(e,t,n){return e===t?0:(n-e)/(t-e)}function pt(e,t,n){return(1-n)*e+n*t}function mt(e,t,n,r){return pt(e,t,1-Math.exp(-n*r))}function ht(e,t=1){return t-Math.abs(ut(e,t*2)-t)}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function vt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function yt(e,t){return e+Math.random()*(t-e)}function bt(e){return e*(.5-Math.random())}function xt(e){e!==void 0&&(at=e);let t=at+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function St(e){return e*ot}function Ct(e){return e*st}function wt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Tt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Et(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Dt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ot(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kt(e,t){if(t.constructor===Float32Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function At(e,t){if(t.constructor===Float32Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var jt={DEG2RAD:ot,RAD2DEG:st,generateUUID:ct,clamp:lt,euclideanModulo:ut,mapLinear:dt,inverseLerp:ft,lerp:pt,damp:mt,pingpong:ht,smoothstep:gt,smootherstep:_t,randInt:vt,randFloat:yt,randFloatSpread:bt,seededRandom:xt,degToRad:St,radToDeg:Ct,isPowerOfTwo:wt,ceilPowerOfTwo:Tt,floorPowerOfTwo:Et,setQuaternionFromProperEuler:Dt,normalize:At,denormalize:kt},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nt.copy(this).projectOnVector(e),this.sub(Nt)}reflect(e){return this.sub(Nt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nt=new z,Pt=new Mt,Ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(It.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(It.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(It.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},It=new Ft,Lt=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rt=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ht(e.r),e.g=Ht(e.g),e.b=Ht(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Bt=zt();function Vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ht(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ut,Wt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ut===void 0&&(Ut=Je(`canvas`)),Ut.width=e.width,Ut.height=e.height;let t=Ut.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ut}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Vt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Vt(t[e]/255)*255):t[e]=Vt(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Gt=0,Kt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qt(r[t].image)):e.push(qt(r[t]))}else e=qt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Jt=0,Yt=new z,Xt=class r extends rt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=ct(),this.name=``,this.source=new Kt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yt).x}get height(){return this.source.getSize(Yt).y}get depth(){return this.source.getSize(Yt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=300,Xt.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Xt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Kt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},$t=class extends Qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},en=class extends Xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tn=class extends Xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rn.setFromMatrixColumn(e,0).length(),i=1/rn.setFromMatrixColumn(e,1).length(),a=1/rn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(on,e,sn)}lookAt(e,t,n){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),cn.crossVectors(n,un),cn.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),cn.crossVectors(n,un)),cn.normalize(),ln.crossVectors(un,cn),r[0]=cn.x,r[4]=ln.x,r[8]=un.x,r[1]=cn.y,r[5]=ln.y,r[9]=un.y,r[2]=cn.z,r[6]=ln.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rn.set(r[0],r[1],r[2]).length(),o=rn.set(r[4],r[5],r[6]).length(),s=rn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),an.copy(this);let c=1/a,l=1/o,u=1/s;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=l,an.elements[5]*=l,an.elements[6]*=l,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rn=new z,an=new nn,on=new z(0,0,0),sn=new z(1,1,1),cn=new z,ln=new z,un=new z,dn=new nn,fn=new Mt,pn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fn.setFromEuler(this),this.setFromQuaternion(fn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER=`XYZ`;var mn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hn=0,gn=new z,_n=new Mt,vn=new nn,yn=new z,bn=new z,xn=new z,Sn=new Mt,Cn=new z(1,0,0),wn=new z(0,1,0),Tn=new z(0,0,1),En={type:`added`},Dn={type:`removed`},On={type:`childadded`,child:null},kn={type:`childremoved`,child:null},An=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new pn,r=new Mt,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nn},normalMatrix:{value:new Ft}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.multiply(_n),this}rotateOnWorldAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.premultiply(_n),this}rotateX(e){return this.rotateOnAxis(Cn,e)}rotateY(e){return this.rotateOnAxis(wn,e)}rotateZ(e){return this.rotateOnAxis(Tn,e)}translateOnAxis(e,t){return gn.copy(e).applyQuaternion(this.quaternion),this.position.add(gn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cn,e)}translateY(e){return this.translateOnAxis(wn,e)}translateZ(e){return this.translateOnAxis(Tn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yn.copy(e):yn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(bn,yn,this.up):vn.lookAt(yn,bn,this.up),this.quaternion.setFromRotationMatrix(vn),r&&(vn.extractRotation(r.matrixWorld),_n.setFromRotationMatrix(vn),this.quaternion.premultiply(_n.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?($e(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null):$e(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,e,xn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,Sn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};An.DEFAULT_UP=new z(0,1,0),An.DEFAULT_MATRIX_AUTO_UPDATE=!0,An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=class extends An{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Mn={type:`move`},Nn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Fn={h:0,s:0,l:0},In={h:0,s:0,l:0};function Ln(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Bt.workingColorSpace){if(e=ut(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ln(i,r,e+1/3),this.g=Ln(i,r,e),this.b=Ln(i,r,e-1/3)}return Bt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=Pn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}copyLinearToSRGB(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Bt.workingToColorSpace(Rn.copy(this),e),Math.round(lt(Rn.r*255,0,255))*65536+Math.round(lt(Rn.g*255,0,255))*256+Math.round(lt(Rn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,r=Rn.g,i=Rn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ze){Bt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,r=Rn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(In);let n=pt(Fn.h,In.h,t),r=pt(Fn.s,In.s,t),i=pt(Fn.l,In.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new B;B.NAMES=Pn;var zn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new B(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Bn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends An{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new z,Un=new z,Wn=new z,Gn=new z,Kn=new z,qn=new z,Jn=new z,Yn=new z,Xn=new z,Zn=new z,Qn=new Zt,$n=new Zt,er=new Zt,tr=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hn.subVectors(r,t),Un.subVectors(n,t),Wn.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Un),s=Hn.dot(Wn),c=Un.dot(Un),l=Un.dot(Wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gn.x),s.addScaledVector(a,Gn.y),s.addScaledVector(o,Gn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qn.setScalar(0),$n.setScalar(0),er.setScalar(0),Qn.fromBufferAttribute(e,t),$n.fromBufferAttribute(e,n),er.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qn,i.x),a.addScaledVector($n,i.y),a.addScaledVector(er,i.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),Un.subVectors(e,t),Hn.cross(Un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Hn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kn.subVectors(r,n),qn.subVectors(i,n),Yn.subVectors(e,n);let s=Kn.dot(Yn),c=qn.dot(Yn);if(s<=0&&c<=0)return t.copy(n);Xn.subVectors(e,r);let l=Kn.dot(Xn),u=qn.dot(Xn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Kn,a);Zn.subVectors(e,i);let f=Kn.dot(Zn),p=qn.dot(Zn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kn,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ir):ir.fromBufferAttribute(r,t),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),pr.subVectors(this.max,fr),or.subVectors(e.a,fr),sr.subVectors(e.b,fr),cr.subVectors(e.c,fr),lr.subVectors(sr,or),ur.subVectors(cr,sr),dr.subVectors(or,cr);let t=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-dr.z,dr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,dr.z,0,-dr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-dr.y,dr.x,0];return!gr(t,or,sr,cr,pr)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,or,sr,cr,pr))?!1:(mr.crossVectors(lr,ur),t=[mr.x,mr.y,mr.z],gr(t,or,sr,cr,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new z,new z,new z,new z,new z,new z,new z,new z],ir=new z,ar=new nr,or=new z,sr=new z,cr=new z,lr=new z,ur=new z,dr=new z,fr=new z,pr=new z,mr=new z,hr=new z;function gr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hr.fromArray(e,a);let o=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),s=t.dot(hr),c=n.dot(hr),l=r.dot(hr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _r=new z,vr=new R,yr=0,br=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Ot(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix4(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyNormalMatrix(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.transformDirection(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.array):Math.round(e*t)}},xr=class extends br{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sr=class extends br{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Cr=class extends br{constructor(e,t,n){super(new Float32Array(e),t,n)}},wr=new nr,Tr=new z,Er=new z,Dr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Er)),this.expandByPoint(Tr.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Or=0,kr=new nn,Ar=new An,jr=new z,Mr=new nr,Nr=new nr,Pr=new z,Fr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?Sr:xr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ft().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kr.makeRotationFromQuaternion(e),this.applyMatrix4(kr),this}rotateX(e){return kr.makeRotationX(e),this.applyMatrix4(kr),this}rotateY(e){return kr.makeRotationY(e),this.applyMatrix4(kr),this}rotateZ(e){return kr.makeRotationZ(e),this.applyMatrix4(kr),this}translate(e,t,n){return kr.makeTranslation(e,t,n),this.applyMatrix4(kr),this}scale(e,t,n){return kr.makeScale(e,t,n),this.applyMatrix4(kr),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Cr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,Mr.min),this.boundingBox.expandByPoint(Pr),Pr.addVectors(this.boundingBox.max,Mr.max),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(Mr.min),this.boundingBox.expandByPoint(Mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(Mr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Nr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(Mr.min,Nr.min),Mr.expandByPoint(Pr),Pr.addVectors(Mr.max,Nr.max),Mr.expandByPoint(Pr)):(Mr.expandByPoint(Nr.min),Mr.expandByPoint(Nr.max))}Mr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pr.fromBufferAttribute(a,t),o&&(jr.fromBufferAttribute(e,t),Pr.add(jr)),r=Math.max(r,n.distanceToSquared(Pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new br(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new br(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pr.fromBufferAttribute(e,t),Pr.normalize(),e.setXYZ(t,Pr.x,Pr.y,Pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new br(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ir=new z,Lr=new z,Rr=new Ft,zr=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ir),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Br=0,Vr=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hr=new z,Ur=new z,Wr=new z,Gr=new z,Kr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new nn,Yr=new Kr,Xr=new Dr,Zr=new z,Qr=new z,$r=new z,ei=new z,ti=new z,ni=new z,ri=new z,ii=new z,V=class extends An{constructor(e=new Fr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=oi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=oi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=oi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=oi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function oi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=ai(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new z;tr.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=tr.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=tr.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=tr.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};tr.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var si=class extends Xt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=class extends br{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},li=new nn,ui=new nn,di=[],fi=new nr,pi=new nn,mi=new V,hi=new Dr,gi=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),fi.copy(e.boundingBox).applyMatrix4(li),this.boundingBox.union(fi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),hi.copy(e.boundingSphere).applyMatrix4(li),this.boundingSphere.union(hi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mi.geometry=this.geometry,mi.material=this.material,mi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hi.copy(this.boundingSphere),hi.applyMatrix4(n),e.ray.intersectsSphere(hi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,li),ui.multiplyMatrices(n,li),mi.matrixWorld=ui,mi.raycast(e,di);for(let e=0,n=di.length;e<n;e++){let n=di[e];n.instanceId=i,n.object=this,t.push(n)}di.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_i=new Dr,vi=new R(.5,.5),yi=new z,bi=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476+vi.distanceTo(e.center),_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yi.x=r.normal.x>0?e.max.x:e.min.x,yi.y=r.normal.y>0?e.max.y:e.min.y,yi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xi=new nn,Si=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bi),n[e].setFromProjectionMatrix(xi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ci=class extends Vr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wi=new nn,Ti=new Kr,Ei=new Dr,Di=new z,Oi=class extends An{constructor(e=new Fr,t=new Ci){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ei.copy(n.boundingSphere),Ei.applyMatrix4(r),Ei.radius+=i,e.ray.intersectsSphere(Ei)===!1)return;wi.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(wi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Di.fromBufferAttribute(l,n),ki(Di,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Di.fromBufferAttribute(l,a),ki(Di,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ki(e,t,n,r,i,a,o){let s=Ti.distanceSqToPoint(e);if(s<n){let n=new z;Ti.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ai=class extends Xt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ji=class extends Xt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class extends Xt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ni=class extends Mi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pi=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fi=class e extends Fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ii=class e extends Fr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Cr(a,3)),this.setAttribute(`normal`,new Cr(o,3)),this.setAttribute(`uv`,new Cr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Li=class e extends Fr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Cr(u,3)),this.setAttribute(`normal`,new Cr(d,3)),this.setAttribute(`uv`,new Cr(f,2));function _(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class e extends Li{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class e extends Fr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Cr(i,3)),this.setAttribute(`normal`,new Cr(i.slice(),3)),this.setAttribute(`uv`,new Cr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Bi=class e extends zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Vi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new nn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(lt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(lt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hi=class extends Vi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ui=class extends Hi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Wi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Gi=new z,Ki=new z,qi=new Wi,Ji=new Wi,Yi=new Wi,Xi=class extends Vi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ki.subVectors(r[0],r[1]).add(r[0]),c=Ki);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Gi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Gi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),qi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ji.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Yi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(qi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ji.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Yi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(qi.calc(s),Ji.calc(s),Yi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Qi(e,t){let n=1-e;return n*n*t}function $i(e,t){return 2*(1-e)*e*t}function ea(e,t){return e*e*t}function ta(e,t,n,r){return Qi(e,t)+$i(e,n)+ea(e,r)}function na(e,t){let n=1-e;return n*n*n*t}function ra(e,t){let n=1-e;return 3*n*n*e*t}function ia(e,t){return 3*(1-e)*e*e*t}function aa(e,t){return e*e*e*t}function oa(e,t,n,r,i){return na(e,t)+ra(e,n)+ia(e,r)+aa(e,i)}var sa=class extends Vi{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,r.x,i.x,a.x,o.x),oa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Vi{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,r.x,i.x,a.x,o.x),oa(e,r.y,i.y,a.y,o.y),oa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Vi{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Vi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Vi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ta(e,r.x,i.x,a.x),ta(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Vi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ta(e,r.x,i.x,a.x),ta(e,r.y,i.y,a.y),ta(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Zi(o,s.x,c.x,l.x,u.x),Zi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:Ui,CatmullRomCurve3:Xi,CubicBezierCurve:sa,CubicBezierCurve3:ca,EllipseCurve:Hi,LineCurve:la,LineCurve3:ua,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:pa}),ha=class extends Vi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ma[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ga=class extends ha{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new da(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sa(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Hi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_a=class extends ga{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ga().fromJSON(n))}return this}};function va(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ya(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ea(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xa(a,o,n,s,c,l,0),o}function ya(e,t,n,r,i){let a;if(i===Xa(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=qa(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=qa(i/r|0,e[i],e[i+1],a);return a&&za(a,a.next)&&(Ja(a),a=a.next),a}function ba(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(za(n,n.next)||Ra(n.prev,n,n.next)===0)){if(Ja(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ja(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ca(e,r,i,a):Sa(e))t.push(c.i,e.i,l.i),Ja(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=wa(ba(e),t),xa(e,t,n,r,i,a,2)):o===2&&Ta(e,t,n,r,i,a):xa(ba(e),t,n,r,i,a,1);break}}}function Sa(e){let t=e.prev,n=e,r=e.next;if(Ra(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ia(i,s,a,c,o,l,m.x,m.y)&&Ra(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ca(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ra(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Na(p,m,t,n,r),v=Na(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ia(s,u,c,d,l,f,y.x,y.y)&&Ra(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ia(s,u,c,d,l,f,b.x,b.y)&&Ra(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ia(s,u,c,d,l,f,y.x,y.y)&&Ra(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ia(s,u,c,d,l,f,b.x,b.y)&&Ra(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!za(r,i)&&Ba(r,n,n.next,i)&&Wa(r,i)&&Wa(i,r)&&(t.push(r.i,n.i,i.i),Ja(n),Ja(n.next),n=e=i),n=n.next}while(n!==e);return ba(n)}function Ta(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&La(o,e)){let s=Ka(o,e);o=ba(o,o.next),s=ba(s,s.next),xa(o,t,n,r,i,a,0),xa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ea(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ya(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Pa(o))}i.sort(Da);for(let e=0;e<i.length;e++)n=Oa(i[e],n);return n}function Da(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Oa(e,t){let n=ka(e,t);if(!n)return t;let r=Ka(n,e);return ba(r,r.next),ba(n,n.next)}function ka(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(za(e,n))return n;do{if(za(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Fa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Wa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Aa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Aa(e,t){return Ra(e.prev,e,t.prev)<0&&Ra(t.next,e,e.next)<0}function ja(e,t,n,r){let i=e;do i.z===0&&(i.z=Na(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ma(i)}function Ma(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Na(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Pa(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Fa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ia(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Fa(e,t,n,r,i,a,o,s)}function La(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ua(e,t)&&(Wa(e,t)&&Wa(t,e)&&Ga(e,t)&&(Ra(e.prev,e,t.prev)||Ra(e,t.prev,t))||za(e,t)&&Ra(e.prev,e,e.next)>0&&Ra(t.prev,t,t.next)>0)}function Ra(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function za(e,t){return e.x===t.x&&e.y===t.y}function Ba(e,t,n,r){let i=Ha(Ra(e,t,n)),a=Ha(Ra(e,t,r)),o=Ha(Ra(n,r,e)),s=Ha(Ra(n,r,t));return!!(i!==a&&o!==s||i===0&&Va(e,n,t)||a===0&&Va(e,r,t)||o===0&&Va(n,e,r)||s===0&&Va(n,t,r))}function Va(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ha(e){return e>0?1:e<0?-1:0}function Ua(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ba(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Wa(e,t){return Ra(e.prev,e,e.next)<0?Ra(e,t,e.next)>=0&&Ra(e,e.prev,t)>=0:Ra(e,t,e.prev)<0||Ra(e,e.next,t)<0}function Ga(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ka(e,t){let n=Ya(e.i,e.x,e.y),r=Ya(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function qa(e,t,n,r){let i=Ya(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ja(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ya(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xa(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Za=class{static triangulate(e,t,n=2){return va(e,t,n)}},Qa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];$a(e),eo(n,e);let a=e.length;t.forEach($a);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,eo(n,t[e]);let o=Za.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function $a(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function eo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var to=class e extends Fr{constructor(e=new _a([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Cr(r,3)),this.setAttribute(`uv`,new Cr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?no:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Qa.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Qa.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||$e(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=Qa.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Qa.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ro(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ma[i.type]().fromJSON(i)),new e(r,t.options)}},no={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function ro(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var io=class e extends zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ao=class e extends zi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},oo=class e extends Fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},so=class e extends Fr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Cr(s,3)),this.setAttribute(`normal`,new Cr(c,3)),this.setAttribute(`uv`,new Cr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},co=class e extends Fr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},lo=class e extends Fr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},uo=class e extends Fr{constructor(e=new fa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Cr(u,3)),this.setAttribute(`normal`,new Cr(d,3)),this.setAttribute(`uv`,new Cr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mo(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function po(e){let t={};for(let n=0;n<e.length;n++){let r=fo(e[n]);for(let e in r)t[e]=r[e]}return t}function mo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ho(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function go(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}var _o={clone:fo,merge:po},vo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bo=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vo,this.fragmentShader=yo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=ho(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ft().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new nn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends bo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},So=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Co=class extends Vr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new B(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wo=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Do(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Oo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ko=class extends Oo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ao=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},jo=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Oo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Fo(n,t,g,y,r);i[p]=No(x,o,_,b,m)}return i}};function No(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Po(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Fo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=No(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Po(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Io=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Do(e.settings)&&(n.settings={inTangents:Eo(e.settings.inTangents,Array),outTangents:Eo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Do(this.settings)&&(Lo(this.settings.inTangents,e),Lo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Do(this.settings)&&(Ro(this.settings.inTangents,e),Ro(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&($e(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){$e(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){$e(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){$e(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Do(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Lo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ro(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Io.prototype.ValueTypeName=``,Io.prototype.TimeBufferType=Float32Array,Io.prototype.ValueBufferType=Float32Array,Io.prototype.DefaultInterpolation=Pe;var zo=class extends Io{constructor(e,t,n){super(e,t,n)}};zo.prototype.ValueTypeName=`bool`,zo.prototype.ValueBufferType=Array,zo.prototype.DefaultInterpolation=Ne,zo.prototype.InterpolantFactoryMethodLinear=void 0,zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName=`color`;var Vo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Vo.prototype.ValueTypeName=`number`;var Ho=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Uo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName=`quaternion`,Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Io{constructor(e,t,n){super(e,t,n)}};Wo.prototype.ValueTypeName=`string`,Wo.prototype.ValueBufferType=Array,Wo.prototype.DefaultInterpolation=Ne,Wo.prototype.InterpolantFactoryMethodLinear=void 0,Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName=`vector`;var Ko=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends Ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jo=new nn,Yo=new z,Xo=new z,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yo),Xo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new z,$o=new Mt,es=new z,ts=class extends An{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,$o,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,$o,es.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qo,$o,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,$o,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new z,rs=new R,is=new R,as=class extends ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,rs,is),t.subVectors(is,rs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},os=class extends ts{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ss=class extends Zo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new ss}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ls=-90,us=1,ds=class extends An{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new as(ls,us,e,t);r.layers=this.layers,this.add(r);let i=new as(ls,us,e,t);i.layers=this.layers,this.add(i);let a=new as(ls,us,e,t);a.layers=this.layers,this.add(a);let o=new as(ls,us,e,t);o.layers=this.layers,this.add(o);let s=new as(ls,us,e,t);s.layers=this.layers,this.add(s);let c=new as(ls,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fs=class extends as{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ps=`\\[\\]\\.:\\/`,ms=RegExp(`[\\[\\]\\.:\\/]`,`g`),hs=`[^\\[\\]\\.:\\/]`,gs=`[^`+ps.replace(`\\.`,``)+`]`,_s=`((?:WC+[\\/:])*)`.replace(`WC`,hs),vs=`(WCOD+)?`.replace(`WCOD`,gs),ys=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hs),bs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hs),xs=RegExp(`^`+_s+vs+ys+bs+`$`),Ss=[`material`,`materials`,`bones`,`map`],Cs=class{constructor(e,t,n){let r=n||ws.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ws=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ms,``)}static parseTrackName(e){let t=xs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ss.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){$e(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){$e(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){$e(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){$e(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){$e(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){$e(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ws.Composite=Cs,ws.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ws.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ws.prototype.GetterByBindingType=[ws.prototype._getValue_direct,ws.prototype._getValue_array,ws.prototype._getValue_arrayElement,ws.prototype._getValue_toArray],ws.prototype.SetterByBindingTypeAndVersioning=[[ws.prototype._setValue_direct,ws.prototype._setValue_direct_setNeedsUpdate,ws.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ws.prototype._setValue_array,ws.prototype._setValue_array_setNeedsUpdate,ws.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ws.prototype._setValue_arrayElement,ws.prototype._setValue_arrayElement_setNeedsUpdate,ws.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ws.prototype._setValue_fromArray,ws.prototype._setValue_fromArray_setNeedsUpdate,ws.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ts=new nn,Es=class{constructor(e,t,n=0,r=1/0){this.ray=new Kr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ts.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ts),this}intersectObject(e,t=!0,n=[]){return Os(e,this,n,t),n.sort(Ds),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Os(e[r],this,n,t);return n.sort(Ds),n}};function Ds(e,t){return e.distance-t.distance}function Os(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Os(r[e],t,n,!0)}}var ks=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,L(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function As(e,t,n,r){let i=js(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function js(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ms(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ns(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ps={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},H={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Fs={basic:{uniforms:po([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:Ps.meshbasic_vert,fragmentShader:Ps.meshbasic_frag},lambert:{uniforms:po([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:Ps.meshlambert_vert,fragmentShader:Ps.meshlambert_frag},phong:{uniforms:po([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ps.meshphong_vert,fragmentShader:Ps.meshphong_frag},standard:{uniforms:po([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ps.meshphysical_vert,fragmentShader:Ps.meshphysical_frag},toon:{uniforms:po([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new B(0)}}]),vertexShader:Ps.meshtoon_vert,fragmentShader:Ps.meshtoon_frag},matcap:{uniforms:po([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:Ps.meshmatcap_vert,fragmentShader:Ps.meshmatcap_frag},points:{uniforms:po([H.points,H.fog]),vertexShader:Ps.points_vert,fragmentShader:Ps.points_frag},dashed:{uniforms:po([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ps.linedashed_vert,fragmentShader:Ps.linedashed_frag},depth:{uniforms:po([H.common,H.displacementmap]),vertexShader:Ps.depth_vert,fragmentShader:Ps.depth_frag},normal:{uniforms:po([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:Ps.meshnormal_vert,fragmentShader:Ps.meshnormal_frag},sprite:{uniforms:po([H.sprite,H.fog]),vertexShader:Ps.sprite_vert,fragmentShader:Ps.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ps.background_vert,fragmentShader:Ps.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ps.backgroundCube_vert,fragmentShader:Ps.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ps.cube_vert,fragmentShader:Ps.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ps.equirect_vert,fragmentShader:Ps.equirect_frag},distance:{uniforms:po([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ps.distance_vert,fragmentShader:Ps.distance_frag},shadow:{uniforms:po([H.lights,H.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:Ps.shadow_vert,fragmentShader:Ps.shadow_frag}};Fs.physical={uniforms:po([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ps.meshphysical_vert,fragmentShader:Ps.meshphysical_frag};var Is={r:0,b:0,g:0},Ls=new nn,Rs=new Ft;Rs.set(-1,0,0,0,1,0,0,0,1);function zs(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new Fi(1,1,1),new bo({name:`BackgroundCubeMaterial`,uniforms:fo(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ls.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rs),l.material.toneMapped=Bt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new oo(2,2),new bo({name:`BackgroundMaterial`,uniforms:fo(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Is,go(e)),n.buffers.color.setClear(Is.r,Is.g,Is.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Bs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Vs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Hs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Us(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ws=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ai(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fi(5,5,5),i=new bo({name:`CubemapFromEquirect`,uniforms:fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ds(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Gs=256,Ks=3,qs=20,Js=256,Ys=16,Xs=3,Zs=new z,Qs=new B,$s=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ds(1,10,null),this._boxMesh=new V(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Zs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Qs));let h=new ds(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gs,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Gs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ec(e,!1,!1),n=Math.log2(e)-Ks;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ec(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=oc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ac()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nc(),this._integrationMaterial=rc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ys);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Xs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Js*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ic());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ec(e,t,n){return new Ws(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Be,depthBuffer:n})}function tc(e,t,n){return new bo({name:e,uniforms:t,vertexShader:Ps.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function nc(){return tc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Js}u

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
	`)}function rc(){return tc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ys}},`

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
	`)}function ic(){return tc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qs}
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
	`)}function ac(){return tc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function oc(){return tc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ws(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new $s(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new $s(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function cc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Sr:xr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function uc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function dc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:$e(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function fc(e,t,n){let r=new WeakMap,i=new Zt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new en(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function pc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var mc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hc(e,t,n,r,i,a){let o=new $t(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Fr;u.setAttribute(`position`,new Cr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Cr([0,2,0,0,2,0],2));let d=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new os(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new $t(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new $t(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Mi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Bt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=mc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var gc=new Xt,_c=new Mi(1,1),vc=new Ni(1),yc=new en,bc=new tn,xc=new Ai,Sc=[],Cc=[],wc=new Float32Array(16),Tc=new Float32Array(9),Ec=new Float32Array(4);function Dc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Sc[i];if(a===void 0&&(a=new Float32Array(i),Sc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Oc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function kc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ac(e,t){let n=Cc[t];n===void 0&&(n=new Int32Array(t),Cc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function jc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oc(n,t))return;e.uniform2fv(this.addr,t),kc(n,t)}}function Nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Oc(n,t))return;e.uniform3fv(this.addr,t),kc(n,t)}}function Pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oc(n,t))return;e.uniform4fv(this.addr,t),kc(n,t)}}function Fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),kc(n,t)}else{if(Oc(n,r))return;Ec.set(r),e.uniformMatrix2fv(this.addr,!1,Ec),kc(n,r)}}function Ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),kc(n,t)}else{if(Oc(n,r))return;Tc.set(r),e.uniformMatrix3fv(this.addr,!1,Tc),kc(n,r)}}function Lc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),kc(n,t)}else{if(Oc(n,r))return;wc.set(r),e.uniformMatrix4fv(this.addr,!1,wc),kc(n,r)}}function Rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oc(n,t))return;e.uniform2iv(this.addr,t),kc(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oc(n,t))return;e.uniform3iv(this.addr,t),kc(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oc(n,t))return;e.uniform4iv(this.addr,t),kc(n,t)}}function Hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oc(n,t))return;e.uniform2uiv(this.addr,t),kc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oc(n,t))return;e.uniform3uiv(this.addr,t),kc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oc(n,t))return;e.uniform4uiv(this.addr,t),kc(n,t)}}function Kc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Kc(_c):gc,n.setTexture2D(t||a,i)}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bc,i)}function Yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Kc(vc):xc,n.setTextureCube(t||a,i)}function Xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||yc,i)}function Zc(e){switch(e){case 5126:return jc;case 35664:return Mc;case 35665:return Nc;case 35666:return Pc;case 35674:return Fc;case 35675:return Ic;case 35676:return Lc;case 5124:case 35670:return Rc;case 35667:case 35671:return zc;case 35668:case 35672:return Bc;case 35669:case 35673:return Vc;case 5125:return Hc;case 36294:return Uc;case 36295:return Wc;case 36296:return Gc;case 35678:case 36198:case 36298:case 36306:case 35682:return qc;case 35679:case 36299:case 36307:return Jc;case 35680:case 36300:case 36308:case 36293:return Yc;case 36289:case 36303:case 36311:case 36292:return Xc}}function Qc(e,t){e.uniform1fv(this.addr,t)}function $c(e,t){let n=Dc(t,this.size,2);e.uniform2fv(this.addr,n)}function el(e,t){let n=Dc(t,this.size,3);e.uniform3fv(this.addr,n)}function tl(e,t){let n=Dc(t,this.size,4);e.uniform4fv(this.addr,n)}function nl(e,t){let n=Dc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rl(e,t){let n=Dc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function il(e,t){let n=Dc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function al(e,t){e.uniform1iv(this.addr,t)}function ol(e,t){e.uniform2iv(this.addr,t)}function sl(e,t){e.uniform3iv(this.addr,t)}function cl(e,t){e.uniform4iv(this.addr,t)}function ll(e,t){e.uniform1uiv(this.addr,t)}function ul(e,t){e.uniform2uiv(this.addr,t)}function dl(e,t){e.uniform3uiv(this.addr,t)}function fl(e,t){e.uniform4uiv(this.addr,t)}function pl(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Kc(_c):gc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bc,a[e])}function hl(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Kc(vc):xc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gl(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||yc,a[e])}function _l(e){switch(e){case 5126:return Qc;case 35664:return $c;case 35665:return el;case 35666:return tl;case 35674:return nl;case 35675:return rl;case 35676:return il;case 5124:case 35670:return al;case 35667:case 35671:return ol;case 35668:case 35672:return sl;case 35669:case 35673:return cl;case 5125:return ll;case 36294:return ul;case 36295:return dl;case 36296:return fl;case 35678:case 36198:case 36298:case 36306:case 35682:return pl;case 35679:case 36299:case 36307:return ml;case 35680:case 36300:case 36308:case 36293:return hl;case 36289:case 36303:case 36311:case 36292:return gl}}var vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zc(t.type)}},yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_l(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Sl(e,t){e.seq.push(t),e.map[t.id]=t}function Cl(e,t,n){let r=e.name,i=r.length;for(xl.lastIndex=0;;){let a=xl.exec(r),o=xl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sl(n,l===void 0?new vl(s,e,t):new yl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bl(s),Sl(n,e)),n=e}}}var wl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var El=37297,Dl=0;function Ol(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var kl=new Ft;function Al(e){Bt._getMatrix(kl,Bt.workingColorSpace,e);let t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(Bt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function jl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ol(e.getShaderSource(t),r)}return i}function Ml(e,t){let n=Al(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Nl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Pl(e,t){let n=Nl[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Fl=new z;function Il(){return Bt.getLuminanceCoefficients(Fl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Fl.x.toFixed(4)}, ${Fl.y.toFixed(4)}, ${Fl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ll(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Bl).join(`
`)}function Rl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function zl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Bl(e){return e!==``}function Vl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ul=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(e){return e.replace(Ul,Gl)}function Gl(e,t){let n=Ps[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Wl(n)}var Kl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ql(e){return e.replace(Kl,Jl)}function Jl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Yl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Xl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Zl(e){return Xl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ql={302:`ENVMAP_MODE_REFRACTION`};function $l(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ql[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var eu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:eu[e.combine]||`ENVMAP_BLENDING_NONE`}function nu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Zl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=$l(n),d=tu(n),f=Ll(n),p=Rl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Bl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Bl).join(`
`),g.length>0&&(g+=`
`)):(h=[Yl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Bl).join(`
`),g=[Yl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ps.tonemapping_pars_fragment,n.toneMapping===0?``:Pl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ps.colorspace_pars_fragment,Ml(`linearToOutputTexel`,n.outputColorSpace),Il(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Bl).join(`
`)),o=Wl(o),o=Vl(o,n),o=Hl(o,n),s=Wl(s),s=Vl(s,n),s=Hl(s,n),o=ql(o),s=ql(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tl(i,i.VERTEX_SHADER,v),x=Tl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=jl(i,b,`vertex`),n=jl(i,x,`fragment`);$e(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wl(i,m),w=zl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,El)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Dl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ru=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new au(e),t.set(e,n)),n}},au=class{constructor(e){this.id=ru++,this.code=e,this.usedTimes=0}};function ou(e){return e===1030||e===37490||e===36285}function su(e,t,n,r,i,a){let o=new mn,s=new iu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Fs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&ou(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Bt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Fs[t];n=_o.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new nu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function cu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function lu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function du(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||lu),r.length>1&&r.sort(t||uu),i.length>1&&i.sort(t||uu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function fu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new du,e.set(t,[i])):n>=r.length?(i=new du,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function pu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function mu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var hu=0;function gu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _u(e){let t=new pu,n=mu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new nn,o=new nn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(gu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=hu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function vu(e){let t=new _u(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function yu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vu(e),t.set(n,[a])):r>=i.length?(a=new vu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var bu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xu=`uniform sampler2D shadow_pass;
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
}`,Su=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Cu=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],wu=new nn,Tu=new z,Eu=new z;function Du(e,t,n){let i=new bi,a=new R,s=new R,c=new Zt,l=new wo,u=new To,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new bo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:bu,fragmentShader:xu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Fr;y.setAttribute(`position`,new br(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new V(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new $t(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Mi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Ws(a.x),p.map.depthTexture=new Ni(a.x,m)):(p.map=new $t(a.x,a.y),p.map.depthTexture=new Mi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Tu),Eu.copy(e.position),Eu.add(Su[t]),e.up.copy(Cu[t]),e.lookAt(Eu),e.updateMatrixWorld(),n.makeTranslation(-Tu.x,-Tu.y,-Tu.z),wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new $t(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ou(e,t){function n(){let t=!1,n=new Zt,r=null,i=new Zt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Zt().fromArray(ie),se=new Zt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:$e(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:$e(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:$e(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:Be}}function ku(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:Bt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Bt.getPrimaries(Bt.workingColorSpace),n=t.colorSpace===``?null:Bt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ae(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=As(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=As(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=je(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=je(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Bt.getPrimaries(Bt.workingColorSpace),o=t.colorSpace===``?null:Bt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ae(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=je(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,De(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=De(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Bt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):$e(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Oe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=De(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function Au(e,t){function n(n,r=``){let i,a=Bt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ju=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mu=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bo({vertexShader:ju,fragmentShader:Mu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new oo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Nu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,k=null,A=null,ee=new as;ee.viewport=new Zt;let j=new as;j.viewport=new Zt;let te=[ee,j],M=new fs,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Nn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Nn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Nn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $t(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Mi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new $t(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new as,o.layers.enable(n),o.viewport=new Zt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Pi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new Ms;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Fu=new nn,Iu=new Ft;Iu.set(-1,0,0,0,1,0,0,0,1);function Lu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,go(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Fu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Iu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ru(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var zu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bu=null;function Vu(){return Bu===null&&(Bu=new si(zu,16,16,k,g),Bu.name=`DFG_LUT`,Bu.minFilter=o,Bu.magFilter=o,Bu.wrapS=t,Bu.wrapT=t,Bu.generateMipmaps=!1,Bu.needsUpdate=!0),Bu}var Hu=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Zt,pe=new Zt,me=null,he=new B(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Zt(0,0,_e,ve),Ce=new Zt(0,0,_e,ve),we=!1,Te=new bi,Ee=new Si,De=!1,Oe=!1,ke=new nn,Ae=new z,je=new Zt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,et,nt,rt,it,at,ot,st,ct,lt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,mt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),$e(`WebGLRenderer: `+e.message),e}function ut(){Ie=new cc(F),Ie.init(),st=new Au(F,Ie),Le=new Hs(F,Ie,e,st),I=new Ou(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new dc(F),Be=new cu,Ve=new ku(F,Ie,I,Be,Le,st,Re),He=new sc(N),Ue=new Ns(F),ct=new Bs(F,Ue),We=new lc(F,Ue,Re,ct),Ke=new pc(F,We,Ue,ct,Re),it=new fc(F,Le,Ve),et=new Us(Be),qe=new su(N,He,Ie,Le,ct,et),Je=new Lu(N,Be),Xe=new fu,Qe=new yu(Ie),rt=new zs(N,He,I,Ke,x,s),nt=new Du(N,Ke,Le),lt=new Ru(F,Re,Le,I),at=new Vs(F,Ie,Re),ot=new uc(F,Ie,Re),Re.programs=qe.programs,N.capabilities=Le,N.extensions=Ie,N.properties=Be,N.renderLists=Xe,N.shadowMap=nt,N.state=I,N.info=Re}S!==1009&&(ne=new hc(S,t.width,t.height,o,r,i));let dt=new Pu(N,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){dt.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)$e(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),rt.dispose(),Xe.dispose(),Qe.dispose(),Ve.dispose(),Be.dispose(),He.dispose(),Ke.dispose(),We.dispose(),ct.dispose(),lt.dispose(),qe.dispose(),dt.dispose(),dt.removeEventListener(`sessionstart`,xt),dt.removeEventListener(`sessionend`,St),Ct.stop()};function ft(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function pt(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;ut(),Re.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function mt(e){$e(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ht(e){let t=e.target;t.removeEventListener(`dispose`,ht),gt(t)}function gt(e){_t(e),Be.remove(e)}function _t(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ct.setup(i,r,s,n,c);let h,g=at;if(c!==null&&(h=Ue.get(c),g=ot,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Qe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=et.init(this.clippingPlanes,Oe),De===!0&&et.setGlobalState(this.clippingPlanes,t),ie!==null&&nt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(e){yt&&yt(e)}function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new Ms;Ct.setAnimationLoop(bt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){yt=e,dt.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},dt.addEventListener(`sessionstart`,xt),dt.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){$e(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=dt.enabled===!0&&dt.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(t),t=dt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Qe.get(e,M.length),j.init(t),j.state.textureUnits=Ve.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ge,t.reversedDepth),Oe=this.localClippingEnabled,De=et.init(this.clippingPlanes,Oe),k=Xe.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,N.sortObjects)}wt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ne&&rt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&et.beginShadows();let i=j.state.shadowsArray;if(nt.render(i,e,t),De===!0&&et.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Ne&&rt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(k,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Ne&&rt.render(e),Tt(k,e,t)}P!==null&&le===0&&(Ve.updateMultisampleRenderTarget(P),Ve.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ct.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Ve.setTextureUnits(j.state.textureUnits),De===!0&&et.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ke.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&et.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new $t(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&rt.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&et.setGlobalState(N.clippingPlanes,r),Dt(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=Me);let r=Be.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ht),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=qe.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),Mt(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function R(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Bt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):At(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Ve));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&it.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Vu()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Pt(O,T),a&&r.fog===!0&&Je.refreshFogUniforms(O,a),Je.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}wl.upload(F,R(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wl.upload(F,R(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lt.update(n,S),lt.bind(n,S)}}return S}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function It(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,st.convert(c),st.convert(l),a)}finally{let e=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,st.convert(l),st.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tt(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}},Uu;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(Uu||={});var Wu=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},Gu=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,Ku=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?Gu(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new Wu(`"${e}" plugin is not implemented on ${c}`,Uu.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new Wu(`"${e}.${t}()" is not implemented on ${c}`,Uu.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=Wu,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},qu=(e=>e.Capacitor=Ku(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),Ju=qu.registerPlugin,Yu=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new qu.Exception(e,Uu.Unimplemented)}unavailable(e=`not available`){return new qu.Exception(e,Uu.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},Xu=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Zu=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Qu=class extends Yu{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=Zu(n).trim(),r=Zu(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=Xu(e.key),n=Xu(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};Ju(`CapacitorCookies`,{web:()=>new Qu});var $u=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),ed=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},td=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,nd=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=ed(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},rd=class extends Yu{async request(e){let t=nd(e,e.webFetchExtra),n=td(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await $u(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};Ju(`CapacitorHttp`,{web:()=>new rd});var id;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(id||={});var ad;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(ad||={});var od=class extends Yu{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};Ju(`SystemBars`,{web:()=>new od});var sd=`modulepreload`,cd=function(e,t){return new URL(e,t).href},ld={},ud={},dd=function(e){return e.pathname.endsWith(`.css`)},fd=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},pd=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=cd(t,n);let r=s(t),i=dd(r);return fd(ld,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ud[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:sd,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ud[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ud[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},md=Ju(`App`,{web:()=>pd(()=>import(`./web-CiuNnMXP.js`).then(e=>new e.AppWeb),[],import.meta.url)});function hd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Fr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=gd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=gd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function gd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new br(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var U=new B,_d=(()=>{let e=new si(new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),3,1);return e.minFilter=e.magFilter=r,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function W(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));r[e*3]=i.r,r[e*3+1]=i.g,r[e*3+2]=i.b}return e.setAttribute(`color`,new br(r,3)),e}var vd=e=>{if(e>=.5)return Math.sqrt(Math.max(0,1-((e-.5)/.5)**2));let t=e/.5;return .2+.8*(t*t*(3-2*t))**.55},yd=e=>(e>=.52?Math.max(0,1-((e-.52)/.48)**2.15)**.46:.25+.75*(e/.52*(e/.52)*(3-e/.52*2))**.48)*(1+.14*Math.exp(-(((e-.62)/.18)**2)));function bd(e,t,n,r,i,a,o){let s=!e.deco&&!e.icon,c=e.form??1,l=(e.fat||1)*(c===0?1.06:1),u=(s?.82:.78)*l*o,d=(s?.62:.56)*l*o,f=[],p=[],m=s?yd:vd;for(let e=0;e<=8;e++){let o=n+(r-n)*(e/8),c=m(o),l=t+(.95-t)*o;for(let e=0;e<=18;e++){let t=i+(a-i)*(e/18),n=s?1+.05*Math.cos(t*2):1;f.push(l,Math.cos(t)*c*u*n-.03*c,Math.sin(t)*c*d*(s?1.04:1))}}for(let e=0;e<8;e++)for(let t=0;t<18;t++){let n=e*19+t,r=n+18+1;p.push(n,n+1,r,r,n+1,r+1)}let h=new Fr;return h.setAttribute(`position`,new Cr(f,3)),h.setIndex(p),h.computeVertexNormals(),h}function xd(e){let t=!e.deco,n=e.form??1,r=n===0?-.76:n===2?t?-1.34:-1.25:t?-1.04:-.95,i=t?.98:.95,a=(e.fat||1)*(n===0?1.04:1),o=(t?.82:.78)*a,s=(t?.62:.56)*a,c=[],l=[],u=t?yd:vd;for(let e=0;e<=40;e++){let n=e/40,a=e===0?0:u(n),l=r+(i-r)*n,d=t&&n<.35?1+(.35-n)*.45:1;for(let e=0;e<=30;e++){let r=e/30*Math.PI*2,i=Math.cos(r),u=Math.sin(r),f=t?1+.05*Math.cos(r*2)+(i>0&&n>.45&&n<.82?.06*i:0):1;c.push(l,i*a*o*f-.03*a,u*a*s*(t?d:1))}}for(let e=0;e<40;e++)for(let t=0;t<30;t++){let n=e*31+t,r=n+30+1;l.push(n,n+1,r,r,n+1,r+1)}let d=new Fr;return d.setAttribute(`position`,new Cr(c,3)),d.setIndex(l),d.computeVertexNormals(),d}function Sd(e,t=.05,n=.018){let r=new _a;r.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)r.lineTo(e[t][0],e[t][1]);r.closePath();let i=new to(r,{depth:t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelSegments:1});return i.translate(0,0,-t/2),i}function Cd(e,t=.05){let n=new _a;n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t+=2){let r=e[t],i=e[t+1]||e[0];n.quadraticCurveTo(r[0],r[1],i[0],i[1])}let r=new to(n,{depth:t,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:10});return r.translate(0,0,-t/2),r}var wd=(e,t,n,r,i,a=1,o=1,s=1)=>{let c=new co(e,20,14);return c.scale(a,o,s),c.translate(t,n,r),W(c,()=>U.set(i))},Td={bong:[1,1,1],chep:[1.22,.82,.9],than:[.88,1.15,.68],noc:[.9,1.02,1.3],kiem:[1.22,.78,.85],round:[.95,1.06,1.05],betta:[1.1,.78,.72],koi:[1.34,.74,.86],disc:[.78,1.25,.55],slim:[1.35,.55,.6],small:[1,.85,.85]},Ed=[`#d9dde3`,`#5fd35a`,`#3fa9ff`,`#b06bff`,`#ff4a4a`,`#ffcf3a`,`#d4b06a`];function Dd(e,t=!1){let n=e===6,r=new B(t?`#00f0ff`:Ed[e]),i=new B(t?`#0d1826`:n?`#15161b`:`#1d2532`),a=new B(t?`#e8f4ff`:n?`#d4b06a`:`#4a5b70`),o=t?new B(`#ff2e6e`):n?new B(`#fff5d6`):r.clone().lerp(new B(`#ffffff`),.72),s=[];(n||t?[[84,2.38,.3],[101,2.3,.33],[118,2.15,.34],[135,1.94,.32],[152,1.7,.29],[169,1.42,.26],[186,1.12,.22]]:[[94,1.98,.3],[115,1.86,.32],[136,1.66,.3],[157,1.42,.27],[178,1.14,.24]]).forEach(([e,t,n],c)=>{let l=(c%2?-1:1)*.016,u=Sd([[.12,-n*.16],[t*.36,n*.48],[t*.82,n*.34],[t*1.04,0],[t*.68,-n*.44]],.022,.01);u.translate(0,0,l),u.rotateZ(e*Math.PI/180),s.push(W(u,(e,n)=>{let i=Math.hypot(e,n)/t;return U.copy(r).lerp(o,jt.clamp((i-.35)*1.65,0,1)),Math.abs(Math.sin(i*26))>.9&&U.lerp(o,.6),U}));let d=t*.48,f=n*.56,p=Sd([[0,-f*.35],[d*.45,f*.62],[d,f*.18],[d*.82,-f*.48]],.044,.012);p.translate(0,0,l),p.rotateZ(e*Math.PI/180),s.push(W(p,(e,t)=>Math.hypot(e,t)>d*.78?U.copy(a):U.copy(i).lerp(a,.28)))});let c=new Li(.22,.25,.14,8);c.rotateX(Math.PI/2),s.push(W(c,(e,t)=>Math.hypot(e,t)<.11?U.copy(o):Math.hypot(e,t)<.16?U.copy(r):U.copy(i)));let l=Sd([[-.18,-.14],[.22,.24],[-.14,.48],[-.42,.12]],.11,.018);s.push(W(l,(e,t)=>U.copy(a).lerp(r,jt.clamp(t+.2,0,.65))));let u=new Li(.08,.13,.3,8);if(u.rotateZ(.65),u.translate(-.24,-.14,0),s.push(W(u,(e,t)=>t<-.22?U.copy(o):U.copy(i))),n||t)for(let[e,n,r]of[[-.28,1.02,.085],[-.88,.8,.075],[-1.26,.34,.065]]){let i=new ao(r);i.translate(e,n,.06),s.push(W(i,()=>U.set(t?`#00f5ff`:`#fff4c8`)))}if(e>=2){let e=new ao(n?.16:.12);e.translate(0,.02,.08),s.push(W(e,()=>U.copy(o)))}return s}var Od=new Map;function kd(e,t=!1){let n=e+(t?`:rb`:``);if(!Od.has(n)){let r=Dd(e,t).map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t});Od.set(n,hd(r))}return Od.get(n)}function Ad(e,t,n){let r=e.gear.canh,i=!!e.rgear?.canh,a=Td[Td[e.sp]?e.sp:`bong`],o=e.form===0?.75:1,s=r===6||i,c=kd(r,i),l=new B(i?`#00f0ff`:r===6?`#ffd77a`:Ed[r]),u=new Co({vertexColors:!0,gradientMap:_d,side:2,transparent:!0,opacity:.95,emissive:l,emissiveIntensity:s?.35:.25}),d=new qr({color:l,transparent:!0,opacity:s?.45:.35,blending:2,depthWrite:!1,side:2}),f=new qr({color:`#1d2a3a`,side:1});n.push(u,d,f);let p=new jn,m=[1,-1].map(e=>{let t=new jn;t.position.set(.05*a[0],.5*a[1],e*.2*a[2]);let n=new V(c,u),r=new V(c,f),i=new V(c,d);for(let e of[n,r,i])e.scale.setScalar((s?1.32:1.2)*o);return r.scale.multiplyScalar(1.04),i.scale.multiplyScalar(s?1.2:1.12),i.renderOrder=-1,t.add(r,n,i),p.add(t),{piv:t,sd:e}});return p.userData.tick=()=>{let e=t.uTime.value+t.uPhase.value,n=Math.sin(e*5.5),r=n*n*n;for(let{piv:e,sd:t}of m)e.rotation.x=t*(.55+.42*r),e.rotation.z=-.08*n;d.opacity=(s?.36:.28)+(s?.24:.16)*Math.sin(e*3.1)},p}function jd(e,t){let n=[],r=e.gear||{},i=e.rgear||{},a=new B(`#1b232e`),o=new B(`#47586c`),s=new B(`#ffffff`),c=new B(`#eef7ff`),l=new B(`#00f5ff`),u=new B(`#ff2a6d`),d=e=>{let t=new B(e);return(e,n,r)=>U.copy(t).lerp(s,jt.clamp(n*.28+r*.16+.12,0,.48))},f=(e,t,n=!1)=>n?`#00f5ff`:e>=4?`#ffffff`:new B(t).lerp(s,.58).getStyle();if(r.mu!=null){let e=r.mu,t=!!i.mu,p=t?`#e6f4ff`:Ed[e],m=new B(p),h=f(e,p,t),g=new Li(.32,.5,.32,8);g.scale(1.18,1,1.05),g.rotateZ(-.18),g.translate(.36,.58,0),n.push(W(g,(e,t,n)=>t<.48?U.copy(a):U.copy(m).lerp(s,jt.clamp((t-.5)*1.1,0,.42))));let _=Sd([[-.32,.62],[-.08,.92+(t?.1:0)],[.46,.88+(t?.08:0)],[.68,.64],[.35,.58]],.14,.02);_.translate(.14,.08,0),n.push(W(_,(e,n)=>n>.9?U.set(t?`#ff2a6d`:h):U.copy(t?l:a).lerp(m,.68)));let v=new Li(.49,.52,.13,14,1,!1,-Math.PI*.38,Math.PI*.76);v.rotateY(Math.PI/2),v.rotateZ(-.22),v.translate(.43,.44,0),n.push(W(v,()=>U.set(t?`#00f5ff`:e>=3?`#62f6ff`:h)));let y=new ao(t?.125:.1);y.scale(.7,1.1,1.1),y.translate(.78,.62,0),n.push(W(y,()=>U.set(t?`#ff2a6d`:h)));for(let r of[1,-1]){let i=new Li(.13,.15,.1,6);i.rotateX(Math.PI/2),i.translate(.34,.48,r*.5),n.push(W(i,()=>U.copy(t?l:a).lerp(o,.45)));let f=Sd([[0,-.05],[.14,.05],[-.28,.56+(e>=3||t?.2:0)],[-.36,.46+(e>=3||t?.18:0)]],.04,.01);if(f.rotateX(r*-.46),f.translate(.56,.64,r*.22),n.push(W(f,(e,n)=>t?U.copy(c).lerp(l,jt.clamp((n-.65)*1.4,0,.9)):U.copy(m).lerp(s,jt.clamp((n-.65)*1.3,0,.75)))),e>=2||t){let e=Sd([[0,0],[.1,.04],[-.38,.28+(t?.1:0)],[-.42,.18]],.035,.008);e.rotateX(r*-.62),e.translate(.32,.52,r*.44),n.push(W(e,t?()=>U.copy(u):d(p)))}}}if(r.giap!=null){let p=r.giap,m=!!i.giap,h=m?`#e8f4ff`:Ed[p],g=new B(h),_=new B(f(p,h,m));if(e.icon){let e=new Li(.46,.54,1.15,10);e.rotateZ(Math.PI/2),e.scale(1,1.05,.78),e.translate(-.08,-.02,0),n.push(W(e,e=>U.copy(a).lerp(m?l:o,Math.abs(Math.sin(e*12))>.75?.6:.18)))}for(let[r,i]of[[.2,.36],[.38,.54],[.56,.68]]){let c=t+(.95-t)*r,l=t+(.95-t)*i;n.push(W(bd(e,t,r,i,-2.15,2.15,m?1.15:1.13),(e,t,n)=>{let r=(e-c)/(l-c),i=Math.abs(Math.atan2(n/.6,t/.8));return r<.14||r>.86?U.copy(a):r>.14&&r<.23||r>.77&&r<.86?U.copy(_):i>1.92?U.copy(m?u:o):Math.abs(n)<.08?U.copy(p>=3||m?_:o):U.copy(g).lerp(a,m?.08:.22).lerp(s,jt.clamp(t*.45,0,.35))}))}for(let[r,i]of[[.3,.3],[.46,.38],[.61,.32]]){if(p<1&&!m&&r<.4)continue;let o=t+(.95-t)*r,s=(e.deco?vd(r):yd(r))*.82*1.08*(e.fat||1),c=Sd([[-.12,-.04],[.1,-.04],[-.04,i+(m?.08:0)],[-.22,i*.78]],.06,.012);c.translate(o,s-.02,0),n.push(W(c,(e,t)=>t-s>i*.58?U.copy(m?u:_):U.copy(a).lerp(g,.7)))}for(let e of[1,-1]){let t=Sd([[-.34,-.18],[.28,-.12],[.36,.18],[-.18,.26],[-.42,.06]],.14,.022);t.rotateX(e*.32),t.translate(.06,.06,e*.58),n.push(W(t,(e,t)=>Math.abs(t-.06)>.17?U.copy(m?l:o):U.copy(g).lerp(a,m?.08:.18)));let r=new Li(.085,.125,.34,8);r.rotateZ(Math.PI/2-.15),r.translate(-.32,.06,e*.58),n.push(W(r,e=>e<-.44?U.copy(_):U.copy(a).lerp(o,.35)));let i=new Li(.08,.08,.06,6);if(i.rotateX(Math.PI/2),i.translate(.08,.07,e*.67),n.push(W(i,()=>U.copy(m?u:_))),m){let t=new Li(.055,.07,.56,8);t.rotateZ(Math.PI/2+.08),t.translate(.24,.28,e*.54),n.push(W(t,e=>e>.44?U.copy(l):U.copy(a).lerp(c,.55)))}if(p>=3||m){let t=Sd([[0,-.04],[.16,.04],[-.26,.24],[-.34,.12]],.04,.01);t.rotateX(e*-.55),t.translate(-.04,.2,e*.64),n.push(W(t,m?()=>U.copy(l):d(h)))}}}if(r.vukhi!=null){let e=r.vukhi,t=!!i.vukhi,s=t?`#00f5ff`:Ed[e],u=new B(s),d=new B(t?`#ff2a6d`:f(e,s)),p=.42,m=2.95,h=(e,t,n,r=0)=>(e.rotateZ(p),e.translate(.35+t*Math.cos(p)-n*Math.sin(p),-.52+t*Math.sin(p)+n*Math.cos(p),.74+r),e),g=new Li(.048,.052,m,8);g.rotateZ(Math.PI/2),n.push(h(W(g,e=>Math.abs(Math.sin(e*11))>.86?U.copy(t?l:d):Math.abs(Math.sin(e*5.5))>.7?U.copy(t?c:o):U.copy(a)),0,0));let _=new Fi(t?.56:.46,t?.28:.24,.18);n.push(h(W(_,(e,n)=>Math.abs(n)<.05?U.copy(t?l:d):U.copy(t?c:a).lerp(o,.35)),m*.36,0));let v=new ao(.125);if(n.push(h(W(v,()=>U.copy(d)),m*.38,0,.09)),t)for(let e of[.11,-.11]){let t=new Fi(.86,.06,.09);n.push(h(W(t,e=>e>.22?U.copy(l):U.copy(c)),m*.56,e))}let y=Sd([[0,-.11],[.22,-.16],[t?1.04:.92,0],[.22,.16],[0,.11]],.046,.012);n.push(h(W(y,(e,n)=>Math.abs(n)>.08||e>.55?U.copy(t?c:d):U.copy(u)),m*.46,0));let b=Sd([[-.18,.1],[.26,.12],[.42,.44],[.02,.52],[-.26,.3]],.042,.012);n.push(h(W(b,(e,n)=>n>.34?U.copy(d):U.copy(t?c:u).lerp(a,.2)),m*.36,0));let x=Sd([[-.12,-.1],[.18,-.12],[.08,-.38],[-.18,-.26]],.04,.01);n.push(h(W(x,(e,t)=>t<-.26?U.copy(d):U.copy(o).lerp(u,.5)),m*.34,0));let S=new Li(.09,.065,.24,8);S.rotateZ(Math.PI/2),n.push(h(W(S,e=>e<-.08?U.copy(t?l:d):U.copy(a)),-1.475,0))}if(r.bua!=null){let t=r.bua,p=!!i.bua,m=p?`#00f5ff`:Ed[t],h=new B(m),g=new B(p?`#ff2a6d`:f(t,m));if(!e.icon){let e=new lo(.98,.036,6,28);e.rotateY(Math.PI/2),e.scale(1,.8,.62),e.translate(.3,-.02,0),n.push(W(e,()=>U.copy(p?c:a).lerp(o,.45)))}let _=[],v=new lo(.24,.044,6,8);v.rotateY(Math.PI/2),_.push(W(v,()=>U.copy(p?c:a).lerp(o,.3)));let y=new lo(.165,.028,6,16);y.rotateY(Math.PI/2),_.push(W(y,()=>U.copy(h).lerp(s,.35)));for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,n=new Fi(.075,.085,.055);n.rotateX(t),n.translate(0,Math.cos(t)*.24,Math.sin(t)*.24),_.push(W(n,p?()=>U.copy(u):d(m)))}for(let e of[1,-1]){let t=Sd([[0,-.04],[p?.28:.22,.08],[p?.24:.18,.2],[-.04,.05]],.04,.008);t.rotateY(Math.PI/2),t.scale(1,1,e),t.translate(0,.02,e*.22),_.push(W(t,(e,t)=>U.copy(p?c:h).lerp(p?l:g,jt.clamp(t*3,0,.85))))}let b=new ao(p?.13:.115);_.push(W(b,()=>U.copy(g)));for(let t of _)e.icon||t.scale(.85,.85,.85),t.translate(.46,-.88,0),n.push(t)}if(r.canh!=null&&e.icon)for(let e of[1,-1])for(let t of Dd(r.canh,!!i.canh))t.scale(1.1,1.1,1),t.rotateX(e*.48),t.translate(.05,.5,e*.22),n.push(t);return n}function Md(e){if(e.sp===`ngua`)return sf(e);let t=!e.deco,n=Td[e.sp]?e.sp:`bong`,r=Td[n],i=new B(e.c1),a=new B(e.c2),o=t?i.clone().lerp(new B(`#18202c`),.25).lerp(new B(`#eef4f8`),.32):i.clone().lerp(new B(`#fff8e8`),.55),s=e.pattern,c=W(xd(e),(n,r,c)=>{let l=jt.smoothstep(r,-.42,.08);U.copy(o).lerp(i,l);let u=0;if(s===`stripes`?u=+(Math.sin(n*8+.6)>.55&&n<.45):s===`spots`?u=+(Math.sin(n*12+1)*Math.sin(r*11)*Math.sin(c*15+2)>.32&&l>.4):s===`gradient`?u=jt.smoothstep(-n,-.3,.8):s===`saddle`?u=+(Math.abs(n+.05)<.24&&r>-.15):s===`koi`?u=+(Math.sin(n*4.6+1.2)*Math.sin(r*3.4+2.1)+Math.sin(c*5+n*2)*.35>.3&&r>-.45):s===`wavy`?(U.copy(i).lerp(new B(`#ffb08a`),.15*(1-l)),u=+(Math.sin(r*10+Math.sin(n*5)*1.3)>.62)):s===`vstripes`&&(u=+(Math.sin(n*9+.4)>.55)),s===`bands`)for(let e of[.5,-.02,-.62]){let t=Math.abs(n-e);if(t<.1){U.copy(a);break}if(t<.14){U.set(`#1a1214`);break}}else s===`neon`?Math.abs(r-.12+n*.04)<.09&&n<.75?U.copy(a):r<-.08&&n<.15&&U.set(e.c3||`#ff3a4a`):s===`flower`?Math.abs(r+.02)<.2&&Math.sin(n*10+1)>.45&&n<.4?U.lerp(new B(`#2a1420`),.85):Math.sin(n*23)*Math.sin(r*21)*Math.sin(c*19)>.7&&U.lerp(new B(`#fff2a0`),.8):U.lerp(a,u*(s===`koi`||s===`wavy`||s===`vstripes`?1:.45+.55*l));if(t){Math.abs(r-.04+n*.08)<.042&&n>-.95&&n<.32&&Math.abs(c)>.24?U.copy(a).lerp(new B(`#ffffff`),.45):r>.25&&n<.45&&Math.sin(n*16-Math.abs(r)*6)>.84&&U.multiplyScalar(.72);for(let e of[.34,.25,.16])Math.abs(n-e-r*.22)<.024&&r>-.26&&r<.12&&Math.abs(c)>.36&&U.copy(a).lerp(new B(`#ffffff`),.5)}else Math.hypot(n-.55,r+.12)<.13&&Math.abs(c)>.3&&U.lerp(new B(`#ff8fa3`),.75);return U}),l=new B(e.fc||e.c2),u=e.fc2?new B(e.fc2):null,d=(n,r)=>{let i=Math.hypot(n+.2,r);return u?U.copy(l).lerp(u,jt.clamp((i-.7)/1.6,0,1)):U.copy(l).lerp(new B(`#ffffff`),Math.min(.4,i*.16)),e.fspots&&i>1&&Math.sin(n*9+1)*Math.sin(r*9)>.55&&U.lerp(new B(`#2a1420`),.55),e.fspots&&i>1&&Math.sin(n*7+3)*Math.sin(r*8+2)>.7&&U.set(`#4dd6ff`),(e.frays||t)&&i>.75&&Math.sin(Math.atan2(r,n+.85)*(t?28:22))>.82&&U.multiplyScalar(t?.68:.75),U},f=e.fin||0,p=e.form??1,m=(e,t,n,r,i=0)=>(e.translate(-n,-r,0),e.scale(t,t,1),e.translate(n+i,r,0),e),h,g,_;t?(h=W(Sd(f===4?[[-.9,.24],[-1.5,1.32],[-2.55,1.52],[-2.05,.58],[-2.75,0],[-2.05,-.58],[-2.55,-1.52],[-1.5,-1.32],[-.9,-.24]]:f===3||f===2?[[-.9,.18],[-1.45,.98],[-2.35,1.18],[-1.72,.24],[-2.18,0],[-1.72,-.24],[-2.35,-1.18],[-1.45,-.98],[-.9,-.18]]:[[-.9,.16],[-1.38,.82],[-2.15,.96],[-1.62,.18],[-1.95,0],[-1.62,-.18],[-2.15,-.96],[-1.38,-.82],[-.9,-.16]],.055,.015),d),g=W(Sd([[.42,.64],[.22,1.14],[.1,.86],[-.08,1.28],[-.22,.88],[-.46,1.22],[-.58,.58]],.055,.014),d),_=W(Sd([[-.04,-.6],[-.22,-1.04],[-.34,-.8],[-.62,-1.12],[-.58,-.52]],.045,.012),d)):(h=W(Cd(f===3?[[-.85,.12],[-1.45,1.25],[-2.3,1.05],[-1.75,.1],[-2.3,-1.05],[-1.45,-1.25],[-.85,-.12]]:f===4?[[-.8,.3],[-1.6,1.7],[-2.6,.85],[-2.75,0],[-2.6,-.85],[-1.6,-1.7],[-.8,-.3]]:f===5?[[-.85,.1],[-1.7,1.25],[-2.5,1.2],[-2.65,0],[-2.5,-1.2],[-1.7,-1.25],[-.85,-.1]]:f===1?[[-.85,.1],[-1.25,.75],[-1.7,.7],[-1.45,0],[-1.7,-.7],[-1.25,-.75],[-.85,-.1]]:f===2?[[-.85,.12],[-1.3,1],[-1.95,.75],[-1.65,0],[-1.95,-.75],[-1.3,-1],[-.85,-.12]]:[[-.85,.1],[-1.2,.55],[-1.6,.62],[-1.75,0],[-1.6,-.62],[-1.2,-.55],[-.85,-.1]],.05),d),g=W(Cd(f===4?[[-.55,.6],[-.75,1.65],[.05,1.55],[.3,1],[.32,.66],[0,.76]]:f===2?[[-.45,.62],[-.35,1.35],[.15,1.15],[.3,.9],[.35,.66],[0,.78]]:[[-.35,.65],[-.2,1.12],[.1,1.08],[.25,.9],[.35,.66],[0,.78]],.05),d),_=W(Cd(f===4?[[-.7,-.45],[-1.25,-1.75],[-.15,-1.65],[.15,-1],[.15,-.6],[-.25,-.62]]:[[-.45,-.55],[-.6,-.95],[-.25,-.88],[-.1,-.75],[-.05,-.62],[-.25,-.68]],.04),d)),p===0&&m(h,.74,-.85,0,.12),p===2&&m(h,1.38,-.85,0,-.34),p===0&&(m(g,.72,0,.66),m(_,.72,-.25,-.6)),(n===`than`||n===`disc`)&&(g.translate(0,-.66,0),g.scale(1,1.45,1),g.translate(0,.66,0),_.translate(0,.6,0),_.scale(1.15,1.6,1),_.translate(0,-.6,0)),p===2&&m(_,1.28,-.25,-.6,-.15);let v=[1,-1].map(e=>{let n=W(t?Sd([[.06,-.02],[-.26,.02],[-.72,-.32],[-.36,-.48],[-.04,-.2]],.045,.012):Cd([[0,0],[-.25,-.05],[-.5,-.3],[-.22,-.4],[0,-.18],[.05,-.05]],.04),d);return p===2&&n.scale(1.42,1.42,1),p===0&&n.scale(.82,.82,1),n.rotateX(e*(t?.78:.85)),n.rotateY(e*-.45),n.translate(.26,-.22,e*(t?.46:.42)),n}),y=[c,h,_,...v];if(t&&p===1)for(let t of[1,-1]){let n=Sd([[0,-.04],[.12,.04],[-.24,.3],[-.3,.16]],.04,.01);n.rotateX(t*-.48),n.translate(.52,.5,t*.24),y.push(W(n,(t,n)=>U.set(e.zp?`#d4b06a`:`#ffd86b`).lerp(new B(`#ffffff`),jt.clamp((n-.55)*2,0,.7))))}if(t&&e.zp){let e=Sd([[.32,.62],[.58,1.04],[.64,.78],[.82,.94],[.74,.54]],.05,.014);y.push(W(e,(e,t)=>U.set(`#d4b06a`).lerp(new B(`#fff5d0`),jt.clamp((t-.7)*2.2,0,.85))))}if(p===2){let t=new _a,n=[];for(let e=0;e<=8;e++){let t=.48-e*.21;n.push([t,.64-Math.max(0,-t-.3)*.34])}t.moveTo(n[0][0],n[0][1]-.05),n.forEach(([e,r],i)=>{i<n.length-1&&(t.lineTo(e-.06,r+.52-i*.032),t.lineTo(n[i+1][0],n[i+1][1]))}),t.lineTo(n[8][0],n[8][1]-.12),t.lineTo(n[0][0],n[0][1]-.12);let r=new to(t,{depth:.055,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:1});r.translate(0,0,-.027),y.push(W(r,d));let i=e.zp?`#d4b06a`:`#ffd86b`;for(let t of[1,-1]){let n=Sd([[0,-.08],[.14,.04],[-.42,.88],[-.52,.62],[-.18,.14]],.065,.016);n.rotateX(t*-.52),n.translate(.56,.56,t*.24),y.push(W(n,(e,t)=>U.set(`#262830`).lerp(new B(i),jt.clamp((t-.5)*2.2,0,1)).lerp(new B(`#fff8df`),jt.clamp((t-.95)*2.2,0,1))));let r=Sd([[0,0],[.14,-.04],[-.22,-.22],[-.26,-.08]],.04,.01);r.rotateY(t*-.55),r.translate(.46,-.14,t*.44),y.push(W(r,()=>U.set(i)));let a=new Xi([new z(.92,-.08,t*.22),new z(1.34,-.1,t*.44),new z(1.52,-.46,t*.56),new z(1.3,-.88,t*.5)]);y.push(W(new uo(a,20,.03,6),()=>U.set(e.c2)))}}else y.push(g);let b=p===0?-.76:p===2?t?-1.34:-1.25:t?-1.04:-.95;if(y.push(...jd(e,b)),e.hump&&y.push(wd(.5,.42,.66,0,e.hump,1.05,.95,.95)),n===`noc`)for(let e=0;e<26;e++){let t=e*2.399%(Math.PI*2),n=1-(e+.5)/13;if(Math.abs(n)>.92)continue;let r=Math.sqrt(1-n*n),i=-.15+n*.62,o=new z(n*.6,Math.cos(t)*r,Math.sin(t)*r).normalize();if(i>.35&&Math.abs(o.z)>.5)continue;let s=new Ri(.045,.22,6);s.translate(0,.11,0),s.applyQuaternion(new Mt().setFromUnitVectors(new z(0,1,0),o)),s.translate(i,Math.cos(t)*r*.72,Math.sin(t)*r*.54),y.push(W(s,()=>U.copy(a).lerp(new B(`#ffffff`),.3)))}if(t){let e=new Fi(.46,.16,.46);e.rotateZ(.14),e.translate(.74,-.24,0),y.push(W(e,(e,t)=>U.copy(i).lerp(new B(`#1a2230`),t<-.26?.38:.12)));for(let e of[1,-1]){let t=new Ri(.036,.15,6);t.rotateZ(-.18),t.translate(.89,-.13,e*.17),y.push(W(t,()=>U.set(`#fff9ea`)))}}for(let e of y)e.scale(r[0],r[1],r[2]);if(n===`kiem`){let e=t?Sd([[0,-.09],[1.05,0],[0,.09]],.06,.015):new Ri(.07,.9,10);t||e.rotateZ(-Math.PI/2),e.translate((t?.94:.95)*r[0]+(t?0:.4),-.05,0),y.push(W(e,e=>U.copy(a).lerp(new B(`#ffffff`),jt.clamp((e-1.1)*.85,0,.7))))}if((n===`chep`||n===`koi`)&&p!==2)for(let e of[1,-1]){let t=new Xi([new z(1.08,-.16,e*.1),new z(1.2,-.3,e*.2),new z(1.15,-.48,e*.24)]);y.push(W(new uo(t,10,.022,5),()=>U.copy(a)))}let x=[];if(t){let t=p===0?1.12:1,n=e.eye||(e.zp?`#ffd46a`:a.clone().lerp(new B(`#ffcf4a`),.45).getStyle()),r=i.clone().lerp(new B(`#141a24`),.42).getStyle();for(let e of[1,-1]){x.push(wd(.21*t,.53,.19,e*.36,`#eef6ff`,1.12,.88,.72),wd(.15*t,.62,.18,e*.47,n,1.05,.95,.6),wd(.085*t,.66,.18,e*.52,`#090b10`,.58,1.12,.58),wd(.045*t,.68,.24,e*.56,`#ffffff`));let i=new Fi(.36*t,.085*t,.22*t);i.rotateZ(-.34),i.rotateY(e*.22),i.translate(.58,.33,e*.45),x.push(W(i,()=>U.set(r)))}}else{let t=p===0?1.22:1;for(let n of[1,-1])x.push(wd(.24*t,.5,.2,n*.33,`#ffffff`,1,1.05,.75),wd(.15*t,.6,.2,n*.45,e.eye||`#2b1d17`,1,1.1,.6),wd(.09*t,.64,.2,n*.51,`#0b0b10`,1,1.1,.6),wd(.055*t,.66,.28,n*.55,`#ffffff`),wd(.026,.6,.12,n*.55,`#ffffff`));x.push(wd(.07,.92,-.14,0,`#7a2b35`,.6,.55,1.4))}let S=new nr,C=new z;for(let e of x)S.setFromBufferAttribute(e.attributes.position).getCenter(C),e.translate(C.x*(r[0]-1),C.y*(r[1]-1),C.z*(r[2]-1)),y.push(e);let w=hd(y.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));return w.computeBoundingSphere(),w}var Nd=`
  float tl = clamp((0.7 - position.x) / 2.6, 0.0, 1.0);
  float wv = 0.1 + tl * tl * 1.7;
  transformed.z += sin(uTime * uFreq - position.x * 2.4 + uPhase) * uAmp * wv;
  float dx = 0.7 - position.x;
  transformed.z += uBend * dx * dx * 0.24;`,Pd=`#include <common>
uniform float uTime,uAmp,uFreq,uBend,uPhase;`;function Fd(){return{uTime:{value:0},uAmp:{value:.12},uFreq:{value:7},uBend:{value:0},uPhase:{value:Math.random()*6.28}}}function Id(e,t){let n=new Co({vertexColors:!0,gradientMap:_d,emissive:new B(e.glow||`#000000`),emissiveIntensity:e.glow?.4:0});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,Pd).replace(`#include <begin_vertex>`,`#include <begin_vertex>`+Nd)},n}function Ld(e,t=`#1d2a3a`,n=.035){let r=new qr({color:t,side:1});return r.onBeforeCompile=t=>{Object.assign(t.uniforms,e||Fd()),t.vertexShader=t.vertexShader.replace(`#include <common>`,Pd).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        ${e?Nd:``}
        transformed += normalize(normal) * ${n.toFixed(3)};`)},r}function Rd(e,t){let n=new qr({color:t,side:1,transparent:!0,opacity:.7,blending:2,depthWrite:!1});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,Pd).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        ${Nd}
        transformed += normalize(normal) * (0.1 + 0.04 * sin(uTime * 4.0));`)},n}var zd=new Map;function Bd(e,t=!1){let n=JSON.stringify([e.c1,e.c2,e.c3,e.fc,e.fc2,e.fspots,e.frays,e.hump,e.pattern,e.fin,e.fat,e.eye,e.form??1,e.sp,e.gear,e.rgear,+!!e.deco,+!!e.zp]),r=zd.get(n),i=!1;r||(r=Md(e),t?i=!0:zd.set(n,r));let a=Fd(),o=new jn,s=new V(r,Id(e,a)),c=new V(r,Ld(a,e.aura||`#1d2a3a`,e.aura?.045:.035));o.add(c,s);let l=null;e.aura&&(l=new V(r,Rd(a,e.aura)),l.renderOrder=-1,o.add(l));let u=[];if(e.gear?.canh!=null){let t=Ad(e,a,u);o.add(t),s.onBeforeRender=t.userData.tick}return o.userData.uniforms=a,o.userData.dispose=()=>{i&&r.dispose(),s.material.dispose(),c.material.dispose(),l?.material.dispose(),u.forEach(e=>e.dispose())},o}var Vd=null,Hd,Ud,Wd,Gd,Kd,qd=new Map,Jd=new Map;function Yd(e){Vd=e}function Xd(e=240,t=160){if(!Wd){Wd=new $t(e,t),Wd.texture.colorSpace=ze,Hd=new Vn,Hd.add(new qo(`#ffffff`,`#4a627a`,2.4));let n=new cs(`#ffffff`,2.6);n.position.set(1.5,3.2,4.2),Hd.add(n);let r=new cs(`#a8e8ff`,1.2);r.position.set(-3,1.5,-2),Hd.add(r),Ud=new as(30,e/t,.1,50),Ud.position.set(.1,.6,7.4),Ud.lookAt(-.25,.3,0),Gd=document.createElement(`canvas`),Gd.width=e,Gd.height=t,Kd=Gd.getContext(`2d`)}}function Zd(e,t=``,n=!1){let r=JSON.stringify(e)+t;return qd.has(r)?qd.get(r):n&&Jd.has(r)?Jd.get(r):``}function Qd(e,t=``){let n=JSON.stringify(e)+t;if(qd.has(n))return qd.get(n);if(Jd.has(n))return Jd.get(n);if(!Vd)return``;Xd(108,72);let r=Bd({...e,glow:t},!0);r.rotation.y=-.35;let i=tf(r,108,72,`image/webp`,.84);return r.userData.dispose(),Jd.set(n,i),i}function $d(e,t=``){let n=JSON.stringify(e)+t;if(qd.has(n))return qd.get(n);if(!Vd)return``;Xd(240,160);let r=Bd({...e,glow:t});r.rotation.y=-.35;let i=tf(r,240,160);return r.userData.dispose(),qd.set(n,i),i}function ef(e,t,n=!1){let r=`g:`+e+t+(n?`:rb`:``);if(qd.has(r))return qd.get(r);if(!Vd)return``;Xd(192,192);let i=hd(jd({gear:{[e]:t},rgear:n?{[e]:1}:{},form:1,fat:1,icon:!0},-.95).map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));i.computeBoundingBox();let a=i.boundingBox.getCenter(new z),o=i.boundingBox.getSize(new z);i.translate(-a.x,-a.y,-a.z);let s=e===`vukhi`?Math.max(o.x*.72,o.y*.9):e===`bua`?Math.max(o.y,o.z)*1.15:Math.max(o.x,o.y*1.15,o.z*.85),c=(e===`vukhi`?3.55:e===`canh`?3.35:3.15)/Math.max(.25,s),l=new Co({vertexColors:!0,gradientMap:_d,emissive:new B(n?`#00f0ff`:Ed[t]),emissiveIntensity:n?.34:t>=4?.28:.14}),u=new jn;u.add(new V(i,new qr({color:`#111924`,side:1})),new V(i,l)),u.children[0].scale.setScalar(1.045),u.scale.setScalar(c),e===`vukhi`?u.rotation.set(.18,.22,.34):e===`bua`?u.rotation.set(.18,-1.18,.06):e===`canh`?u.rotation.set(.2,.92,-.05):e===`mu`?u.rotation.set(.26,-.68,.05):u.rotation.set(.28,-.58,.04),u.position.set(-.24,.3,0);let d=tf(u,192,192);return i.dispose(),l.dispose(),u.children[0].material.dispose(),qd.set(r,d),d}function tf(e,t,n,r=`image/png`,i){Ud.aspect=t/n,Ud.updateProjectionMatrix(),(Wd.width!==t||Wd.height!==n)&&Wd.setSize(t,n),(Gd.width!==t||Gd.height!==n)&&(Gd.width=t,Gd.height=n),Hd.add(e);let a=Vd.getRenderTarget(),o=Vd.getClearAlpha();Vd.setRenderTarget(Wd),Vd.setClearColor(0,0),Vd.clear(),Vd.render(Hd,Ud);let s=new Uint8Array(t*n*4);Vd.readRenderTargetPixels(Wd,0,0,t,n,s),Vd.setRenderTarget(a),Vd.setClearAlpha(o),Hd.remove(e);let c=Kd.createImageData(t,n);for(let e=0;e<n;e++)c.data.set(s.subarray((n-1-e)*t*4,(n-e)*t*4),e*t*4);return Kd.putImageData(c,0,0),Gd.toDataURL(r,i)}function nf(e){let t=[],n=(e,n,r,i=.09)=>{for(let a of[1,-1])t.push(wd(i,e,n,a*r,`#ffffff`),wd(i*.6,e+i*.45,n+.01,a*(r+i*.1),`#141018`),wd(i*.25,e+i*.7,n+i*.35,a*(r+i*.2),`#ffffff`))};if(e===`cua`){let e=new co(.42,20,12);e.scale(1,.55,.8),t.push(W(e,(e,t)=>U.set(`#ff5a3a`).lerp(new B(`#ffd0a0`),t<-.05?.6:0)));for(let e of[1,-1]){let n=new Li(.03,.03,.22,6);n.translate(.22,.3,e*.12),t.push(W(n,()=>U.set(`#ff5a3a`)));let r=new Li(.05,.06,.35,8);r.rotateZ(-1.1),r.rotateY(e*.6),r.translate(.38,.02,e*.34),t.push(W(r,()=>U.set(`#e8452a`))),t.push(wd(.14,.56,.1,e*.46,`#ff6a45`,1.3,.9,.8));let i=new Ri(.06,.2,8);i.rotateZ(-Math.PI/2-.4),i.translate(.72,.18,e*.46),t.push(W(i,()=>U.set(`#ff6a45`)));for(let n=0;n<3;n++){let r=new Li(.025,.02,.32,5);r.rotateX(+e),r.translate(-.1+n*.13-.1,-.15,e*.38),t.push(W(r,()=>U.set(`#d83a22`)))}}n(.22,.43,.12,.07)}else if(e===`rua`){let e=new co(.45,22,12,0,Math.PI*2,0,Math.PI/2);e.scale(1.15,.75,1),t.push(W(e,(e,t,n)=>{let r=Math.atan2(n,e),i=Math.hypot(e,n);return U.set(`#3fbf8a`).lerp(new B(`#1f7a55`),Math.sin(r*6)*Math.sin(i*14)>.3?.6:0).lerp(new B(`#ffe27a`),t<.04?.7:0)}));let r=new Li(.5,.48,.08,24);r.scale(1.1,1,.95),t.push(W(r,()=>U.set(`#ffe9a8`))),t.push(wd(.2,.62,.08,0,`#8fe0a8`,1.2,1,1));for(let[e,n]of[[.35,.42],[-.35,.42],[.35,-.42],[-.35,-.42]])t.push(wd(.13,e,-.02,n,`#8fe0a8`,1.6,.5,.9));n(.74,.16,.1,.06)}else if(e===`sua`){let e=new co(.45,22,12,0,Math.PI*2,0,Math.PI/2);e.scale(1,1.1,1),t.push(W(e,(e,t)=>U.set(`#c9a8ff`).lerp(new B(`#ffe8ff`),jt.clamp(t*1.6,0,.7))));let r=new lo(.44,.05,6,30);r.rotateX(Math.PI/2),t.push(W(r,()=>U.set(`#a77bff`)));for(let e=0;e<7;e++){let n=e/7*Math.PI*2,r=.28,i=new Xi([new z(Math.cos(n)*r,0,Math.sin(n)*r),new z(Math.cos(n)*r*1.1,-.3,Math.sin(n)*r*1.1+.05),new z(Math.cos(n)*r*.9,-.6,Math.sin(n)*r*.9-.05),new z(Math.cos(n)*r,-.85,Math.sin(n)*r)]);t.push(W(new uo(i,12,.03,5),()=>U.set(e%2?`#e0c8ff`:`#b58cff`)))}n(.36,.2,.15,.07)}else{let e=new _a;for(let t=0;t<10;t++){let n=t/10*Math.PI*2+Math.PI/2,r=t%2?.2:.5,i=Math.cos(n)*r,a=Math.sin(n)*r;t?e.lineTo(i,a):e.moveTo(i,a)}let r=new to(e,{depth:.12,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:3});r.translate(0,0,-.06),r.rotateY(Math.PI/2),t.push(W(r,(e,t,n)=>U.set(`#ffb23a`).lerp(new B(`#fff0a0`),Math.hypot(t,n)<.18?.6:Math.sin(t*30)*Math.sin(n*30)>.6?.5:0))),n(.12,.08,.1,.07)}let r=hd(t.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));return r.computeBoundingSphere(),r}var rf={};function af(e){let t=rf[e]||=nf(e),n=new jn,r=new Co({vertexColors:!0,gradientMap:_d,transparent:e===`sua`,opacity:e===`sua`?.88:1,emissive:new B(e===`sua`?`#6a3aaa`:`#000000`),emissiveIntensity:e===`sua`?.35:0}),i=new V(t,new qr({color:`#1d2a3a`,side:1}));return i.scale.setScalar(1.06),n.add(i,new V(t,r)),n.userData.dispose=()=>{r.dispose(),i.material.dispose()},n}function of(e){let t=`p:`+e;if(qd.has(t))return qd.get(t);if(!Vd)return``;$d({c1:`#888888`,c2:`#888888`,pattern:`plain`,fin:0,fat:1},``);let n=af(e);n.scale.setScalar(2.6),n.rotation.set(.3,-.6,0),n.position.set(-.25,e===`sua`?.9:.2,0);let r=tf(n,160,160);return n.userData.dispose(),qd.set(t,r),r}function sf(e){let t=new B(e.c1),n=new B(e.c2),r=[],i=new Xi([new z(.1,1.05,0),new z(-.15,.6,0),new z(-.2,.05,0),new z(-.05,-.45,0),new z(-.1,-.85,0),new z(-.4,-1.1,0),new z(-.62,-.92,0),new z(-.5,-.7,0),new z(-.36,-.82,0)]);for(let e=0;e<=34;e++){let a=e/34,o=i.getPointAt(a),s=a<.12?.28:a<.45?.3+Math.sin((a-.12)/.33*Math.PI)*.12:Math.max(.05,.3*(1-(a-.45)/.6)),c=Math.sin(a*60)>.6;r.push(wd(s,o.x,o.y,o.z,(c?n.clone().lerp(t,.3):t.clone().lerp(n,a*.6)).getStyle(),1,1,.85))}r.push(wd(.34,.2,1.2,0,t.getStyle(),1.1,1,.85));let a=new Li(.07,.1,.62,10);a.rotateZ(-Math.PI/2+.15),a.translate(.66,1.1,0),r.push(W(a,()=>U.copy(t))),r.push(wd(.1,.98,1.06,0,n.getStyle(),.8,1,1));for(let e=0;e<4;e++){let t=new Ri(.06,.24,6);t.translate(.05+e*.09-.12,1.52+Math.sin(e*1.7)*.03,0),r.push(W(t,()=>U.copy(n)))}let o=W(Cd([[-.3,.2],[-.72,.35],[-.75,0],[-.7,-.25],[-.3,-.15],[-.25,0]],.03),()=>U.copy(n).lerp(new B(`#ffffff`),.35));r.push(o);for(let e of[1,-1])r.push(wd(.13,.28,1.26,e*.24,`#ffffff`,1,1.05,.7),wd(.08,.33,1.26,e*.3,`#0b0b10`,1,1.1,.6),wd(.03,.36,1.3,e*.34,`#ffffff`),wd(.06,.4,1.06,e*.24,`#ff8fa3`,1,.6,.4));let s=hd(r.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t}));return s.rotateY(0),s.computeBoundingSphere(),s}var cf={x:8.2,yMin:-3,yMax:3.4,z:2.4},lf=-3.9;function uf(e){let t=new Hu({canvas:e,antialias:!0,powerPreference:`high-performance`});t.toneMapping=7,t.toneMappingExposure=1,t.outputColorSpace=ze;let n=new Vn,r=new as(42,16/9,.1,120);r.position.set(0,.6,15.5);let i={value:0};n.fog=new zn(`#3f8cc0`,.02);let a=(e,t={})=>new Co({color:e,gradientMap:_d,...t}),o=Ld(null,`#1d2a3a`,.04),s=(e,t)=>{let n=new V(e.geometry,t?Ld(null,`#1d2a3a`,t):o);return e.add(n),e},c=new V(new co(60,32,16),new bo({side:1,depthWrite:!1,fog:!1,uniforms:{uTime:i,uTop:{value:new B},uMid:{value:new B},uDeep:{value:new B}},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform float uTime; uniform vec3 uTop, uMid, uDeep;
      void main(){ float h = normalize(vP).y;
        vec3 top = uTop, mid = uMid, deep = uDeep;
        vec3 c = mix(mid, top, smoothstep(0.0, 0.55, h)); c = mix(deep, c, smoothstep(-0.45, 0.05, h));
        float sh = smoothstep(0.55,0.95,h) * (0.5+0.5*sin(vP.x*0.4+uTime*0.6)*sin(vP.z*0.35-uTime*0.5));
        gl_FragColor = vec4(c + sh*0.12, 1.0); }`}));n.add(c);let l=new qo(`#ffffff`,`#5a78a8`,1.5);n.add(l);let u={value:.42},d={value:new B(`#bff2ff`)},f=new cs(`#fff6e0`,1.9);f.position.set(3,12,6),n.add(f);let p=new oo(70,34,140,68);p.rotateX(-Math.PI/2);let m=p.attributes.position;for(let e=0;e<m.count;e++){let t=m.getX(e),n=m.getZ(e);m.setY(e,Math.sin(t*.45)*.18+Math.sin(n*.6+t*.2)*.14+Math.max(0,-n-6)*.25)}p.computeVertexNormals();let h=a(`#f1d79b`);h.onBeforeCompile=e=>{e.uniforms.uTime=i,e.uniforms.uCaus=u,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        diffuseColor.rgb *= 0.9 + 0.1 * sin(vW.x * 3.1) * sin(vW.z * 2.7);`)};let g=new V(p,h);g.position.y=lf,n.add(g);let _=new bo({transparent:!0,depthWrite:!1,blending:2,fog:!1,side:2,uniforms:{uTime:i,uCol:d},vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec2 vU; uniform float uTime; uniform vec3 uCol;
      void main(){ float e = smoothstep(0.0,0.5,vU.x) * smoothstep(1.0,0.5,vU.x);
        float a = e * pow(vU.y, 1.6) * (0.65 + 0.35*sin(uTime*0.7 + vU.y*3.0));
        gl_FragColor = vec4(uCol, a * 0.16); }`}),v=[];[[-7,2.2,-4],[-3.5,1.4,-2],[.5,2.8,-5],[4,1.8,-3],[8,2.4,-6],[11,1.6,-4]].forEach(([e,t,r],i)=>{let a=new V(new oo(t,20),_);a.position.set(e,2,r),a.rotation.z=.32,a.userData.base=.32,a.userData.ph=i*1.7,n.add(a),v.push(a)});let y=new nn,b=new Mt,x=new z,S=new jn;n.add(S);let C=a(`#8d9ccc`),w=e=>{let t=new io(1,3),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=new z().fromBufferAttribute(n,t),i=1+.18*Math.sin(r.x*3+e)*Math.sin(r.y*4+e*2)+.1*Math.sin(r.z*7+e);r.multiplyScalar(i),n.setXYZ(t,r.x,r.y,r.z)}return t.computeVertexNormals(),t},T=(e,t,n,r,i,a,o,c=C)=>{let l=s(new V(w(o),c),.035);return l.position.set(e,t,n),l.scale.set(r,i,a),S.add(l),l},E=(e,t,n,r,i=1,o=.15,c=!0)=>{let l=[],u=(e,t,n,i,a)=>{let o=e.clone().add(t.clone().multiplyScalar(n)),s=e.clone().lerp(o,.5).add(new z(Math.sin(r+a)*.12,0,Math.cos(r*2+a)*.12));l.push(new uo(new Xi([e,s,o]),8,i,8,!1));let c=new co(i*1.05,8,6);if(c.translate(o.x,o.y,o.z),l.push(c),a<3)for(let e=0;e<2;e++){let s=(e?1:-1)*(.45+.2*Math.sin(r*3+a*5))+Math.sin(r+e)*.2,c=t.clone().applyAxisAngle(new z(0,0,1),s).applyAxisAngle(new z(0,1,0),r+e*2+a).normalize();u(o,c,n*.72,i*.72,a+1)}};u(new z(0,0,0),new z(0,1,0),.9,.13,0);let d=new V(hd(l.map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e))),a(n,{emissive:n,emissiveIntensity:o})),f=c?s(d,.025):d;return f.position.set(e,-4,t),f.scale.setScalar(i),S.add(f),f},D=a(`#9aa6d8`),O=a(`#7884b8`),k=(e,t,n,r)=>{let i=new jn,a=s(new V(new Li(.55,.62,n,16),D));a.position.y=n/2+.4,i.add(a);let o=s(new V(new Fi(1.6,.4,1.6),O));if(o.position.y=.2,i.add(o),r){let e=s(new V(new Li(.55,.55,.9,16),D));e.position.set(1.2,.45,.6),e.rotation.z=Math.PI/2.2,i.add(e)}else{let e=s(new V(new Fi(1.6,.35,1.6),O));e.position.y=n+.58,i.add(e)}for(let e=1;e<4;e++){let t=new V(new lo(.6,.04,6,24),O);t.rotation.x=Math.PI/2,t.position.y=.4+n*e/4,i.add(t)}return i.position.set(e,-3.9499999999999997,t),S.add(i),i},A=new oo(.32,3.2,1,16);A.translate(0,1.6,0);let ee=(e,t=`#1d6a3a`,n=.25)=>{let r=a(e,{side:2,emissive:t,emissiveIntensity:n});return r.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          float ph = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z;
        #else
          float ph = 0.0;
        #endif
        float k = position.y / 3.2;
        transformed.x += sin(uTime * 1.3 + ph + position.y * 1.2) * 0.35 * k * k;
        transformed.z += cos(uTime * 1.0 + ph + position.y) * 0.18 * k * k;
        transformed.x += sin(position.y * 4.0 + ph) * 0.06;`)},r},j=(e,t,n=1,r=1,i,a)=>{let o=new gi(A,ee(t,i,a),e.length);return e.forEach(([e,t],i)=>{b.setFromAxisAngle(new z(0,1,0),i*1.3+e),x.set(r,n*(.7+i*37%10/14),1),y.compose(new z(e,-4,t),b,x),o.setMatrixAt(i,y)}),S.add(o),o},te={tantich:{top:[.5,.9,.98],mid:[.16,.58,.83],deep:[.12,.24,.52],fog:`#3f8cc0`,floor:`#f1d79b`,ground:`#5a78a8`,hemi:1.5,sun:1.9,caus:.42,ray:`#bff2ff`},thuysinh:{top:[.7,.96,.84],mid:[.22,.64,.58],deep:[.07,.28,.3],fog:`#3c9a88`,floor:`#c2a878`,ground:`#4a7a60`,hemi:1.45,sun:1.8,caus:.36,ray:`#d8ffe8`},sanho:{top:[.56,.96,1],mid:[.08,.7,.86],deep:[.04,.3,.56],fog:`#2aa4cc`,floor:`#ffe8b8`,ground:`#4a8ab8`,hemi:1.6,sun:2,caus:.5,ray:`#c8fbff`},hosen:{top:[.92,.96,.7],mid:[.4,.68,.52],deep:[.15,.32,.28],fog:`#6c9c72`,floor:`#c4ae86`,ground:`#5a7a50`,hemi:1.45,sun:2,caus:.32,ray:`#fff0b8`},cantho:{top:[.98,.82,.54],mid:[.19,.58,.55],deep:[.07,.24,.3],fog:`#2d7b76`,floor:`#d6b27c`,ground:`#4e7366`,hemi:1.5,sun:1.95,caus:.38,ray:`#ffe29a`},zelda:{top:[.2,.2,.24],mid:[.08,.085,.1],deep:[.02,.02,.03],fog:`#15161b`,floor:`#1c1a17`,ground:`#1e1c18`,hemi:1,sun:1.05,caus:.12,ray:`#ffe0a0`},demsau:{top:[.2,.3,.6],mid:[.06,.12,.34],deep:[.02,.03,.12],fog:`#0e1c40`,floor:`#5a6888`,ground:`#1a2448`,hemi:.75,sun:.7,caus:.18,ray:`#9ab8ff`}},M=[],ne=[],N=e=>e.traverse(e=>{e.geometry?.dispose?.(),e.material&&e.material!==C&&e.material!==o&&(e.material.map?.dispose?.(),e.material.dispose?.())}),re=(e,t,n,r,i,o,c,l=1)=>{let u=new co(1,18,12),d=u.attributes.position;for(let e=0;e<d.count;e++){let t=new z().fromBufferAttribute(d,e);t.multiplyScalar(1+.06*Math.sin(t.x*3+l)*Math.sin(t.z*2+l)),d.setXYZ(e,t.x,t.y,t.z)}u.computeVertexNormals();let f=s(new V(u,a(c)),.03);return f.position.set(e,t,n),f.scale.set(r,i,o),S.add(f),f},ie=(e,t,n,r,i,o,s=1)=>{let c=new io(1,1);t.forEach((t,l)=>{let u=new gi(c,a(t),e);for(let t=0;t<e;t++){let e=e=>{let n=Math.sin((t+1)*12.9898*(e+1)+s*78.233+l*3.1)*43758.5453;return n-Math.floor(n)};b.setFromEuler(new pn(e(1)*3,e(2)*3,0)),x.set(.12+e(3)*.16,.08+e(4)*.08,.12+e(5)*.14),y.compose(new z(n+e(6)*(r-n),-3.78,i+e(7)*(o-i)),b,x),u.setMatrixAt(t,y)}S.add(u)})},ae=(e,t,n,r,i)=>{let o=[],c=(e,t,n,r,a)=>{let s=e.clone().add(t.clone().multiplyScalar(n)),l=e.clone().lerp(s,.5).add(new z(Math.sin(i+a*2)*.3,Math.cos(i+a)*.2,0));o.push(new uo(new Xi([e,l,s]),10,r,7,!1));let u=new co(r,7,5);if(u.translate(s.x,s.y,s.z),o.push(u),a<2)for(let e=0;e<2;e++)c(s,t.clone().applyAxisAngle(new z(0,0,1),(e?.7:-.5)+Math.sin(i+e)*.2).normalize(),n*.65,r*.6,a+1)};c(new z(0,0,0),new z(1,.6,0).normalize(),2.6,.24,0);let l=hd(o.map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e))),u=s(new V(l,a(`#7a5236`)),.03);u.position.set(e,-3.85,t),u.rotation.y=n,u.scale.setScalar(r),S.add(u)},oe=(e,t,n,r)=>{let i=s(new V(new io(n,2),a(r,{flatShading:!0})),.025);i.position.set(e,lf+n*.7,t),S.add(i)},se=(e,t,n,r)=>{let i=new co(.45,20,8,0,Math.PI,0,Math.PI/2),o=i.attributes.position;for(let e=0;e<o.count;e++){let t=Math.atan2(o.getZ(e),o.getX(e));o.setY(e,o.getY(e)*.45+Math.abs(Math.sin(t*7))*.04)}i.computeVertexNormals();let c=s(new V(i,a(r,{side:2})),.02);c.position.set(e,-3.75,t),c.rotation.set(-.5,n,0),S.add(c)},ce=(e,t,n,r)=>{let i=new _a;for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=e%2?.16:.42;e?i.lineTo(Math.cos(t)*n,Math.sin(t)*n):i.moveTo(Math.cos(t)*n,Math.sin(t)*n)}let o=new to(i,{depth:.06,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});o.rotateX(-Math.PI/2);let c=s(new V(o,a(r)),.02);c.position.set(e,-3.78,t),c.rotation.y=n,S.add(c)},le=(e,t,n,r,i=18,o=.9)=>{let s=[];for(let e=0;e<i;e++){let t=e*2.399,n=.12+e%5*.06,r=new uo(new Xi([new z(Math.cos(t)*n*.5,0,Math.sin(t)*n*.5),new z(Math.cos(t)*n,o*.5,Math.sin(t)*n),new z(Math.cos(t)*n*1.4,o*(.8+e%3*.12),Math.sin(t)*n*1.4)]),6,.05,5);r.deleteAttribute(`uv`),s.push(r.toNonIndexed())}let c=hd(s),l=c.attributes.position,u=new Float32Array(l.count*3),d=new B(n),f=new B(r),p=new B;for(let e=0;e<l.count;e++)p.copy(d).lerp(f,jt.clamp(l.getY(e)/o,0,1)),u.set([p.r,p.g,p.b],e*3);c.setAttribute(`color`,new br(u,3));let m=a(`#ffffff`,{vertexColors:!0,emissive:n,emissiveIntensity:.2}),h=new V(new Li(.3,.38,.3,14),a(n)),g=new V(c,m);g.add(h),h.position.y=.05,g.position.set(e,lf,t),S.add(g),ne.push({m:g,ph:e+t})},P=(e,t,n,r)=>{let i=new co(n,28,16,0,Math.PI*2,0,Math.PI/2),o=i.attributes.position;for(let e=0;e<o.count;e++){let t=new z().fromBufferAttribute(o,e);t.multiplyScalar(1+.05*Math.sin(t.x*18/n+Math.sin(t.z*9/n)*2)),o.setXYZ(e,t.x,t.y,t.z)}i.computeVertexNormals();let c=s(new V(i,a(r)),.025);c.position.set(e,-3.9499999999999997,t),c.scale.y=.8,S.add(c)},ue=(e,t,n,r,i=.16)=>{let a=new V(new co(i,12,8),new qr({color:r,fog:!1})),o=new V(new co(i*2.6,12,8),new qr({color:r,transparent:!0,opacity:.22,blending:2,depthWrite:!1,fog:!1}));a.add(o),a.position.set(e,t,n),S.add(a),M.push({m:a,h:o,y:t,ph:e*1.7+n})},de={tantich(){[[-1.2,-4,-2.6,2.4,1.6,1.6,1],[.9,-4.2,-2.2,1.5,1.1,1.2,2],[6.3,-4.1,-1.6,1.3,.9,1.1,3],[-9.5,-3.8,-3.5,2.8,2.2,2,4],[10.5,-3.9,-4.5,3,2.6,2,5]].forEach(e=>T(...e)),E(-6.8,-1.2,`#ff6f7d`,1.3,1.25),E(-5.6,-2.4,`#ff9a4c`,2.1,1),E(7.6,-1.4,`#ff8a5c`,3.7,1.3),E(3.2,-3.2,`#c78bff`,4.4,1.1),E(-3.1,-3.5,`#ffb04c`,5.2,.9),k(-4.6,-6.5,6.5),k(.8,-6.5,6.5);let e=s(new V(new lo(2.7,.45,12,32,Math.PI),D));e.position.set(-1.9,3.3000000000000003,-6.5),S.add(e);let t=s(new V(new Fi(.8,1,1),O));t.position.set(-1.9,6,-6.5),S.add(t),k(-12,-8,4,!0),k(7.5,-7.5,3.2,!0);for(let e=0;e<5;e++){let t=s(new V(new Fi(5-e*.7,.55,1.4),e%2?D:O));t.position.set(12.5+e*.35,-3.62+e*.55,-6-e*1.1),S.add(t)}let n=s(new V(new Li(1.6,1.8,.5,24),O));n.position.set(-1.9,-3.6999999999999997,-6.5),S.add(n),j([[-8.4,-1],[-8,-.6],[-7.7,-1.3],[-2.2,-1.8],[-1.9,-2],[4.6,-.8],[4.9,-1.1],[5.2,-.7],[9.2,-2],[9.5,-1.6],[1.8,-3.4],[-4.4,-.6],[-4.1,-.9]],`#4fcf78`)},thuysinh(){let e=[],t=[],n=[],r=[];for(let t=0;t<46;t++)e.push([-13+t*.58+Math.sin(t*3.1)*.25,-6.5-Math.abs(Math.sin(t*1.7))*2]);for(let e=0;e<18;e++)t.push([-11+e*1.3+Math.sin(e)*.4,-3.6-Math.abs(Math.sin(e*2.3))]);for(let e=0;e<9;e++)n.push([-9+Math.sin(e*7.3)*1.2+(e<5?0:15),-4.2+Math.cos(e*3)*.6]);for(let e=0;e<12;e++)r.push([-2.5+e*.4,-5.2+Math.sin(e*2)*.4]);j(e,`#2f9a50`,2.6,1.2,`#0f4a2a`,.3),j(t,`#5fd36a`,1.5,1.1),j(n,`#e8603a`,1.4,1,`#7a2010`,.3),j(r,`#a8e85a`,1.1,1,`#3a7a10`,.3),ae(-6.5,-2.6,.3,1.1,2),ae(4.5,-3.2,Math.PI-.4,1.25,5),re(-1.5,-3.65,-2.4,1.6,.7,1.1,`#9a9488`,1),re(.6,-3.6999999999999997,-2,.9,.5,.8,`#b0a898`,2),re(7.8,-3.6,-1.6,1.3,.8,1,`#8c8a80`,3),re(-9.6,-3.55,-2.2,1.5,.9,1.2,`#a49c8c`,4),oe(-3.6,-1.4,.45,`#3f9a4a`),oe(-2.9,-1.9,.32,`#4fae5a`),oe(6,-.9,.4,`#3f9a4a`),oe(2.6,-2.6,.3,`#5abf5a`),ie(70,[`#d8c8a8`,`#8c7a60`,`#efe4cc`],-12,12,-4,1.5,3)},sanho(){let e=[`#ff5f7d`,`#ff9a3c`,`#c78bff`,`#ffd24c`,`#ff6fd0`,`#4fd8c8`,`#ff8a5c`];for(let t=0;t<14;t++)E(-11+t*1.7+Math.sin(t*3)*.5,-2.2-Math.abs(Math.sin(t*1.9))*3,e[t%e.length],t*1.37+.5,.9+t%3*.25);P(-3.2,-2.2,1,`#ffb0c4`),P(5.4,-3.4,1.3,`#ffcf7a`),P(9.6,-1.8,.8,`#b8f0a0`),le(-7.8,-1.1,`#ff5fa0`,`#ffd0f0`,20,1),le(1.4,-1.6,`#8a5cff`,`#e0c8ff`,18,.9),le(7.6,-.8,`#ff7a3a`,`#fff0a0`,16,.8),T(-10,-3.9,-4.2,2.6,2.2,2,4),T(11,-3.9,-4.8,3,2.4,2,5),T(0,-4.2,-5.2,2.2,1.4,1.4,1),se(-5,-.4,.4,`#ffd8c0`),se(3.6,-.3,-.6,`#ffe8f0`),ce(-1.2,-.2,.3,`#ff7a3a`),ce(9.8,-.4,1.2,`#ffb23a`),j([[-9,-1.6],[-8.6,-2],[4,-2.6],[4.3,-2.2],[10.5,-2.6]],`#4fcf78`,.8),ie(40,[`#fff2d8`,`#ffd8b8`],-12,12,-3,1.5,7)},hosen(){let e=a(`#4f9a3a`,{side:2,emissive:`#1f4a10`,emissiveIntensity:.25}),t=a(`#6aa848`);[[-9.5,.5,2.2],[-6,-2,1.7],[-2.4,.8,2.4],[1.5,-1.6,1.6],[4.8,.4,2.1],[8.6,-1.2,2.5],[11,1,1.5],[-12,-1,1.8]].forEach(([n,r,i],a)=>{let o=new Ii(i,28,.25,Math.PI*2-.5);o.rotateX(Math.PI/2);let c=s(new V(o,e),.03);c.position.set(n,cf.yMax+1.1+a%3*.2,r-2),c.rotation.set(.45,a*1.3,0,`YXZ`),S.add(c);let l=new V(new uo(new Xi([new z(n+.3,lf,r-2.6),new z(n-.2,0,r-2.3),new z(n,cf.yMax+1.1,r-2)]),16,.07,6),t);S.add(l)});for(let[e,n]of[[-6,-4.5],[6.5,-5]]){let r=new V(new Li(.06,.08,6.5,6),t);r.position.set(e,-.6499999999999999,n),S.add(r);let i=new jn;for(let e=0;e<6;e++){let t=new co(.42,10,8);t.scale(.55,1.2,.35),t.translate(0,.45,.12);let n=s(new V(t,a(e%2?`#ff8fb8`:`#ffb8d0`)),.02);n.rotation.set(.35,e*Math.PI/3,0),i.add(n)}i.position.set(e,2.6999999999999997,n),S.add(i)}let n=[];for(let e=0;e<26;e++)n.push([-13+e*1.05,-7+Math.sin(e*2.7)*.8]);j(n,`#7a9a3a`,2.4,.45,`#2a3a10`,.25),j([[-4,-1.5],[-3.7,-1.8],[3,-1.2],[3.3,-1.5],[9.5,-1.8]],`#5aa848`,1.1),re(-8,-3.6,-2.2,1.4,.7,1.1,`#a89c86`,1),re(-.5,-3.65,-3.4,2,.8,1.3,`#8c8474`,2),re(6.2,-3.65,-2,1.2,.6,.9,`#b4aa94`,3),re(10.8,-3.5,-3.6,1.8,1,1.4,`#988e7a`,4),ie(60,[`#d0c4a8`,`#9a8c70`,`#e8dcc0`],-12,12,-4,1.5,5)},demsau(){[[-1.2,-4,-2.6,2.4,1.6,1.6,1],[6.3,-4.1,-1.6,1.3,.9,1.1,3],[-9.5,-3.8,-3.5,2.8,2.2,2,4],[10.5,-3.9,-4.5,3,2.6,2,5],[3,-4.2,-6,2.6,2,1.6,6]].forEach(e=>T(...e,a(`#3a4468`)));let e=[`#3ff0ff`,`#b06bff`,`#4fffa0`,`#ff6fd0`];for(let t=0;t<8;t++)E(-10+t*2.8+Math.sin(t)*.6,-2.4-Math.abs(Math.sin(t*2.1))*2.4,e[t%4],t*2.1+1,.9+t%2*.3,.9,!1);let t=[];for(let e=0;e<16;e++)t.push([-11+e*1.45,-4.8+Math.sin(e*3.3)*1.2]);j(t,`#1f8a8a`,1.8,1,`#2affd8`,.7);for(let t=0;t<22;t++)ue(-12+t*1.15+Math.sin(t*5)*.5,-3.3+Math.abs(Math.sin(t*2.3))*6,-1.5-Math.abs(Math.cos(t*1.7))*5,e[t%4],.07+t%3*.04);ie(40,[`#6a78a0`,`#4a5478`],-12,12,-3,1.5,9)},cantho(){let e=a(`#e6ebf2`),t=a(`#9aa8bc`),n=a(`#e0563c`),r=a(`#8a5229`),i=a(`#4f2c14`),o=a(`#cfa15a`),c=a(`#f4c44e`,{emissive:`#e09a1e`,emissiveIntensity:.38}),l=new qr({color:`#fff5dc`}),u=new qr({color:`#ffe08a`,fog:!1}),d=new qr({color:`#ff4d3a`,fog:!1}),f=(e,t,n,r,i=!1)=>{let a=new z().subVectors(t,e),o=new V(new Li(n,n,a.length(),8),r);return o.position.copy(e).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new z(0,1,0),a.normalize()),i?s(o,.022):o},p=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=new ji(r);i.colorSpace=ze;let a=()=>{let a=r.getContext(`2d`);a.clearRect(0,0,e,t),n(a,e,t),i.needsUpdate=!0};return a(),document.fonts?.ready.then(a),i},m=-10.2,h=.65,g=new jn,_=s(new V(new Fi(38,.34,1.15),e),.025);_.position.set(0,h,m),g.add(_);let v=new V(new Fi(38,.1,1.22),n);v.position.set(0,.8500000000000001,m),g.add(v);let b=new V(new Fi(38,.14,.96),t);b.position.set(0,.43000000000000005,m),g.add(b);let x=new gi(new co(.085,8,6),u,29);for(let e=0;e<29;e++)y.makeTranslation(-15.4+e*1.1,.97,-9.58),x.setMatrixAt(e,y);g.add(x);for(let e of[-13.6,13.6]){let n=s(new V(new Fi(.75,4.55,.9),t),.02);n.position.set(e,-1.625,m),g.add(n)}for(let r of[-5.5,5.5]){let i=new jn,a=s(new V(new Fi(2.3,.75,1.65),t),.025);a.position.y=-3.55,i.add(a);let o=s(new V(new Fi(1.9,.35,1.35),e),.02);o.position.y=-3.05,i.add(o);for(let t of[-1,1])i.add(f(new z(t*.58,-2.95,0),new z(t*.98,h,0),.22,e,!0)),i.add(f(new z(t*.98,h,0),new z(t*.16,3.65,0),.2,e,!0));let c=s(new V(new Fi(2.15,.26,.7),t),.02);c.position.y=.47000000000000003,i.add(c);let u=s(new V(new Fi(1.18,.22,.55),t),.018);u.position.y=2.25,i.add(u);let p=s(new V(new Fi(.54,1.85,.58),e),.022);p.position.y=4.45,i.add(p);let _=new V(new Ri(.32,.5,4),n);_.rotation.y=Math.PI/4,_.position.y=5.58,i.add(_);let v=new V(new co(.12,10,8),d);v.position.y=5.88,i.add(v);let y=new V(new co(.42,10,8),new qr({color:`#ff5a3a`,transparent:!0,opacity:.28,blending:2,depthWrite:!1,fog:!1}));v.add(y),M.push({m:new An,h:y,y:0,ph:r});for(let e=1;e<=8;e++){let t=3.55+e*.21,n=.85+e*.56;i.add(f(new z(-.14,t,0),new z(-n,.81,0),.026,l)),i.add(f(new z(.14,t,0),new z(n,.81,0),.026,l))}i.position.set(r,0,m),g.add(i)}S.add(g);let C=new jn,w=s(new V(new Fi(5.6,.95,1.8),a(`#7b8798`)),.025);w.position.set(0,.45,0),C.add(w);let T=s(new V(new Fi(5.8,.18,1.95),e),.02);T.position.set(0,.98,0),C.add(T);let E=new Xi([new z(-2.7,1.05,.1),new z(0,1.65,.35),new z(2.7,1.05,.1)]),D=s(new V(new uo(E,20,.18,8,!1),e),.02);C.add(D);let O=new V(new uo(E,20,.06,6,!1),new qr({color:`#ffcf6a`,fog:!1}));O.position.set(0,-.14,.15),C.add(O);let k=(e,t,n,r)=>{let i=new jn,o=new V(new Li(.06,.08,1,8),a(`#3f8f54`));o.position.y=-.45,i.add(o);for(let e=0;e<2;e++){let t=e?6:8;for(let n=0;n<t;n++){let r=new co(.36,10,8);r.scale(.52,1.25,.26),r.translate(0,.36,.12);let o=s(new V(r,a(e?`#ffb5da`:`#ff5ea3`,{emissive:`#ff3d8a`,emissiveIntensity:.32})),.018);o.rotation.set(e?.38:.72,n/t*Math.PI*2+e*.4,0,`YXZ`),i.add(o)}}let c=new V(new co(.22,10,8),u);c.position.y=.26,i.add(c);let l=new V(new co(.85,12,8),new qr({color:`#ff7ac6`,transparent:!0,opacity:.22,blending:2,depthWrite:!1,fog:!1}));return l.position.y=.35,i.add(l),M.push({m:new An,h:l,y:0,ph:e*1.3}),i.position.set(e,t,n),i.scale.setScalar(r),i};C.add(k(-.95,2.35,.25,1.05)),C.add(k(.95,2.55,.2,1.2));for(let e of[-2.2,2.2]){let t=new V(new Li(.045,.06,1.35,8),a(`#2c3a44`));t.position.set(e,1.68,.55),C.add(t);let n=new V(new co(.14,10,8),u);n.position.set(e,2.4,.55),C.add(n)}let A=s(new V(new Fi(2.7,.72,.14),i),.02);A.position.set(0,.55,.96),C.add(A);let ee=new V(new oo(2.54,.58),new qr({transparent:!0,fog:!1,map:p(512,128,(e,t,n)=>{e.fillStyle=`#24150c`,e.fillRect(0,0,t,n),e.strokeStyle=`#f4c44e`,e.lineWidth=6,e.strokeRect(6,6,t-12,n-12),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 44px Nunito, sans-serif`,e.fillStyle=`#ffe58f`,e.fillText(`CẦN THƠ`,t/2,n*.4),e.font=`800 24px Nunito, sans-serif`,e.fillStyle=`#9ef0e0`,e.fillText(`BẾN NINH KIỀU`,t/2,n*.76)})}));ee.position.set(0,.55,1.05),C.add(ee),C.position.set(7.6,-3.9499999999999997,-5.6),C.rotation.y=-.24,S.add(C);let te=(e,t,c,l,d,p)=>{let m=new jn,h=new jn,g=new _a;g.moveTo(-2.1,.42),g.quadraticCurveTo(-1.8,-.18,-1.1,-.22),g.lineTo(1.1,-.22),g.quadraticCurveTo(1.85,-.16,2.25,.52),g.lineTo(1.75,.48),g.lineTo(-1.75,.42);let _=new to(g,{depth:.92,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});_.translate(0,0,-.46),h.add(s(new V(_,r),.025));let v=new V(new Fi(3.5,.08,1.02),n);v.position.set(0,.43,0),h.add(v);for(let e of[-.51,.51]){let t=new V(new co(.11,10,8),new qr({color:`#fff8ee`}));t.scale.set(1.5,.75,.3),t.position.set(1.62,.25,e),h.add(t);let n=new V(new co(.055,8,6),new qr({color:`#141414`}));n.position.set(1.66,.25,e+Math.sign(e)*.03),h.add(n)}let y=s(new V(new Li(.56,.56,1.55,14,1,!1,0,Math.PI),o),.022);y.rotation.set(0,0,Math.PI/2),y.scale.set(.82,1,.95),y.position.set(-.25,.44,0),h.add(y);let b=[`#2f8f46`,`#ff9a24`,`#f2c938`,`#e84855`];for(let e=0;e<6;e++){let t=s(new V(new co(.16+e%2*.04,10,8),a(b[e%b.length])),.015);t.position.set(.75+e%3*.26,.5+Math.floor(e/3)*.16,(e%2-.5)*.34),h.add(t)}let x=new z(2.55,2.35,0);h.add(f(new z(1.35,.35,0),x,.04,o,!0));let C=f(new z(2.15,2.05,-.45),new z(2.65,2.25,.45),.028,o);h.add(C),p.forEach(([e,t,n],r)=>{let o=new z(1.35,.35,0).lerp(x,e);o.z+=(r-1)*.26,h.add(f(o,new z(o.x,o.y-.34,o.z),.012,i));let c=s(new V(new co(.17,10,8),a(t)),.015);if(c.scale.y=n?1.3:1.05,c.position.set(o.x,o.y-.46,o.z),h.add(c),n){let e=new V(new Ri(.11,.2,6),a(`#3ca84a`));e.position.set(o.x,o.y-.26,o.z),h.add(e)}});let w=new V(new co(.1,8,6),u);w.position.set(1.95,.72,0),h.add(w),h.rotation.y=l,h.scale.setScalar(d),m.add(h),m.position.set(e,t,c),S.add(m),ne.push({m,ph:e}),M.push({m,h:new An,y:t,ph:e*.7})};te(-7.2,1.95,-5.4,.18,.95,[[.65,`#2b8a3e`,!1],[.82,`#f4b428`,!0],[.95,`#ff7a2a`,!1]]),te(-2.3,2.35,-6.4,-.14,.78,[[.7,`#f4b428`,!0],[.9,`#2b8a3e`,!1]]);let N=new jn,oe=s(new V(new Fi(3.4,1.35,1.6),a(`#f2d59b`)),.022);oe.position.y=.68,N.add(oe);for(let e of[-1.35,-.45,.45,1.35]){let t=new V(new Li(.08,.09,1.35,8),i);t.position.set(e,.68,.84),N.add(t)}let se=s(new V(new Ri(2.55,1.05,4),a(`#c84628`)),.025);se.rotation.y=Math.PI/4,se.scale.set(1.08,1,.68),se.position.y=1.82,N.add(se);let ce=new V(new Fi(2.2,.14,.16),c);ce.position.y=2.28,N.add(ce);for(let e of[-.9,.9]){let t=new V(new co(.15,10,8),new qr({color:`#ff4838`,fog:!1}));t.scale.y=1.25,t.position.set(e,1.2,.96),N.add(t)}N.position.set(-11.4,-3.9499999999999997,-7.8),N.rotation.y=.28,S.add(N),[[-9.4,-1.2],[-3.8,-1.8],[2.2,-1.6],[8.8,-1.4]].forEach(([e,t],n)=>{let r=new jn;for(let e=0;e<6;e++){let t=e/6*Math.PI*2+n*.7,i=s(new V(new co(.3,10,8),a(e%2?`#58b84c`:`#3f993c`)),.016);i.scale.set(1.1,.55,.85),i.position.set(Math.cos(t)*.3,e%2*.06,Math.sin(t)*.24),i.rotation.set(Math.sin(t)*.35,t,Math.cos(t)*.35),r.add(i)}for(let e=0;e<5;e++){let t=s(new V(new co(.13,8,6),a(e%2?`#d296ff`:`#a85ef4`,{emissive:`#8f44d8`,emissiveIntensity:.28})),.013);t.position.set(Math.sin(e*1.9)*.1,.2+e*.11,Math.cos(e*1.9)*.08),r.add(t)}r.position.set(e,cf.yMax+1.32+n%2*.15,t-1.5),S.add(r),ne.push({m:r,ph:e*1.1})});let le=new jn,P=s(new V(new Li(.36,.52,1.45,12,1,!0),a(`#c6934b`,{side:2})),.02);P.rotation.z=Math.PI/2,le.add(P);for(let e of[-.55,0,.55]){let t=new V(new lo(.45-e*.08,.035,6,16),i);t.rotation.y=Math.PI/2,t.position.x=e,le.add(t)}le.position.set(-4.3,-3.52,-2),le.rotation.set(.08,.42,-.12),S.add(le);let de=new jn,fe=s(new V(new co(.56,14,10),a(`#a65233`)),.022);fe.scale.set(.95,1.15,.95),de.add(fe);let pe=s(new V(new lo(.34,.07,8,16),a(`#7d3820`)),.018);pe.rotation.x=Math.PI/2,pe.position.y=.54,de.add(pe),de.position.set(2.2,-3.54,-2.5),de.rotation.set(.35,-.3,.48),S.add(de),j([[-12.8,-6.5],[-12.1,-7],[-11.4,-6.2],[-10.5,-6.8],[-9.6,-6.4],[11,-6.4],[11.8,-6.9],[12.5,-6.3]],`#5d9e44`,1.9,.55,`#224a18`,.25),j([[-8.9,-1.5],[-8.5,-1.9],[-2.8,-2.6],[.6,-2.8],[11.2,-2.2]],`#4ebd68`,.95),ae(-8.2,-2.8,.35,.95,3),re(-9.6,-3.6,-2.2,1.4,.7,1.1,`#a89274`,1),re(-1.5,-3.66,-3.1,1.7,.7,1.2,`#968166`,2),re(3.7,-3.66,-2.6,1.05,.55,.85,`#b59e7e`,3);for(let e=0;e<16;e++)ue(-11+e*1.45,-3.2+Math.abs(Math.sin(e*2.1))*4.8,-1.8-Math.abs(Math.cos(e*1.6))*4.5,e%3?`#ffd97a`:`#ff9ad0`,.055+e%3*.025);ie(55,[`#d8be94`,`#9e8462`,`#ecd7b4`],-12,12,-4,1.5,13)},zelda(){let e=a(`#262a33`),t=a(`#a8a292`),n=a(`#b08a4a`),r=a(`#121316`),i=a(`#5a3a20`),o=a(`#d4b06a`,{emissive:`#d4b06a`,emissiveIntensity:.45}),c=new qr({color:`#ffd98a`,fog:!1}),l=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=new ji(r);i.colorSpace=ze;let a=()=>{let a=r.getContext(`2d`);a.clearRect(0,0,e,t),n(a,e,t),i.needsUpdate=!0};return a(),document.fonts?.ready.then(a),i},u=(e,t,n,r,i)=>{e.font=`900 ${i}px Nunito, Montserrat, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.shadowColor=`#ffcf6a`,e.shadowBlur=i*.35;let a=e.createLinearGradient(0,r*.2,0,r*.8);a.addColorStop(0,`#fff1c4`),a.addColorStop(.5,`#d4b06a`),a.addColorStop(1,`#9a7a3a`),e.fillStyle=a,e.fillText(t,n/2,r/2)},d=(a,l,u,d,f)=>{let p=new jn,m=new _a;m.moveTo(0,l*.25),m.lineTo(0,l),m.lineTo(a*.9,l),m.lineTo(a,l*1.12),m.quadraticCurveTo(a*.96,l*.25,a*.78,0),m.lineTo(a*.12,0),m.quadraticCurveTo(a*.02,l*.04,0,l*.25);let h=new to(m,{depth:u,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2,steps:1});h.translate(0,0,-u/2),p.add(s(new V(h,e),.03));for(let e of[u/2+.09,-u/2-.09]){let t=new V(new Fi(a*.86,.08,.04),o);t.position.set(a*.47,l*.9,e),p.add(t);let n=new gi(new Ii(.07,10),c,18);for(let t=0;t<18;t++)f&&t<3?(y.makeScale(0,0,0),n.setMatrixAt(t,y)):(y.makeTranslation(a*(.1+t*.042),l*(t%2?.72:.58),e+Math.sign(e)*.01),e<0&&y.multiply(new nn().makeRotationY(Math.PI)),n.setMatrixAt(t,y));p.add(n)}let g=s(new V(new Fi(a*.5,l*.38,u*.8),t),.025);g.position.set(a*(f?.32:.45),l+l*.19,0),p.add(g);let _=s(new V(new Fi(a*.36,l*.22,u*.6),t),.02);_.position.set(a*(f?.3:.47),l*1.48,0),p.add(_),d.forEach((e,t)=>{let i=new jn,o=s(new V(new Li(.32,.36,1.5,16),n),.025);o.position.y=.75,i.add(o);let c=new V(new Li(.335,.33,.35,16),r);c.position.y=1.4,i.add(c),i.position.set(a*e,l*1.58,0),i.rotation.z=.16+(t===d.length-1&&f?.7:0),i.scale.y=t===0&&f?.55:1,p.add(i)});let v=s(new V(new Li(.05,.07,3.2,6),i),.015);return v.position.set(a*.88,l+1.4,0),v.rotation.z=-.35,p.add(v),p},f=d(10,2.3,2.2,[.36,.52,.68],!1);f.rotation.set(.05,Math.PI+.25,.09),f.position.set(-.6,-4.6,-7.8),f.scale.setScalar(1.3),S.add(f);let p=new V(new oo(3.4,.6),new qr({map:l(512,96,(e,t,n)=>u(e,`ZELDA PHONE`,t,n,62)),transparent:!0,depthWrite:!1,fog:!1}));p.position.set(7.7,1.55,-1.22),p.rotation.y=Math.PI,f.add(p);let m=d(6.5,2.1,2,[.4,.75],!0);m.rotation.set(-.08,-.35,-.2),m.position.set(7.4,-4.5,-9.2),m.scale.setScalar(1.3),S.add(m);for(let n=0;n<7;n++){let r=s(new V(new Fi(.5+n%3*.3,.12,.4+n%2*.3),n%3?e:t),.015);r.position.set(3.2+n*.7,-3.82,-6.5+Math.sin(n*2.3)*.9),r.rotation.set(Math.sin(n)*.3,n*1.1,Math.cos(n*1.7)*.25),S.add(r)}let h=new jn,g=s(new V(new Fi(1.3,.75,.85),i),.025);g.position.y=.37,h.add(g);for(let e of[-.45,.45]){let t=new V(new Fi(.1,.78,.88),o);t.position.set(e,.37,0),h.add(t)}let _=s(new V(new Li(.43,.43,1.3,16,1,!1,0,Math.PI),i),.025);_.rotation.set(-1.15,0,Math.PI/2),_.position.set(0,.78,-.42),h.add(_);let v=new V(new co(.55,16,8,0,Math.PI*2,0,Math.PI/2),o);v.scale.set(1.05,.45,.7),v.position.y=.72,h.add(v);let C=new V(new co(1.1,16,10),new qr({color:`#ffcf6a`,transparent:!0,opacity:.18,blending:2,depthWrite:!1,fog:!1}));C.position.y=.9,h.add(C),h.position.set(3.4,-3.88,-2.6),h.rotation.y=-.35,S.add(h),M.push({m:new An,h:C,y:0,ph:1});let w=new gi(new Li(.13,.13,.04,14),o,26);for(let e=0;e<26;e++){let t=e*2.4,n=.7+e%5*.28;b.setFromEuler(new pn(Math.sin(e)*.6,e,Math.cos(e*3)*.6)),x.set(1,1,1),y.compose(new z(3.4+Math.cos(t)*n,-3.84+e%4*.03,-2.4+Math.sin(t)*n*.5),b,x),w.setMatrixAt(e,y)}S.add(w);let D=new jn,O=new _a,k=1.7,A=3.4,ee=.28;O.moveTo(-.57,-1.7),O.lineTo(k/2-ee,-1.7),O.quadraticCurveTo(k/2,-1.7,k/2,-1.42),O.lineTo(k/2,A/2-ee),O.quadraticCurveTo(k/2,A/2,k/2-ee,A/2),O.lineTo(-.57,A/2),O.quadraticCurveTo(-.85,A/2,-.85,A/2-ee),O.lineTo(-.85,-1.42),O.quadraticCurveTo(-.85,-1.7,-.57,-1.7);let te=new to(O,{depth:.22,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:3});te.translate(0,0,-.11);let ne=new V(te,r);ne.add(new V(te,Ld(null,`#d4b06a`,.04))),D.add(ne);let N=new V(new oo(1.48,3.1),new qr({fog:!1,map:l(256,512,(e,t,n)=>{let r=e.createRadialGradient(t/2,n*.42,10,t/2,n/2,n*.6);r.addColorStop(0,`#3a3428`),r.addColorStop(1,`#0b0b0d`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(212,176,106,.18)`,e.lineWidth=1;for(let r=0;r<t;r+=24)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=0;r<n;r+=24)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();u(e,`Z`,t,n*.8,190),u(e,`ZELDA`,t,n*1.3,44),u(e,`PHONE`,t,n*1.5,34)})}));N.position.z=.17,D.add(N);let re=new V(new oo(k*2.2,A*1.6),new qr({color:`#d4b06a`,transparent:!0,opacity:.12,blending:2,depthWrite:!1,fog:!1}));re.position.z=-.2,D.add(re),D.position.set(10.2,-2.55,-4.2),D.rotation.set(-.05,-.45,-.12),S.add(D),M.push({m:new An,h:re,y:0,ph:2});let ae=a(`#2c2f38`);[[-9.8,-3.9,-3.2,2.4,1.6,1.6,4],[-4.6,-4.1,-2.4,1.4,.9,1.1,2],[6.2,-4.1,-2,1.2,.8,1,3],[12,-3.8,-5,2.4,2.2,1.8,5]].forEach(e=>T(...e,ae)),E(-8.6,-1.2,`#d4b06a`,1.3,1.15,.6,!1),E(-10.6,-1.8,`#f2efe6`,2.2,.85,.35,!1),E(7.6,-1.6,`#d4b06a`,3.1,1.1,.6,!1),E(-1.6,-3.4,`#c9a25a`,4.4,.8,.5,!1),le(1.2,-2.2,`#3a3428`,`#ffd98a`,18,.8),le(-3.2,-1.6,`#2a2c34`,`#f2efe6`,16,.7);let oe=[];for(let e=0;e<14;e++)oe.push([-11+e*1.7,-5+Math.sin(e*3.3)*1.1]);j(oe,`#2f4a44`,1.7,1,`#d4b06a`,.18);for(let e=0;e<18;e++)ue(-12+e*1.4+Math.sin(e*5)*.5,-3.0999999999999996+Math.abs(Math.sin(e*2.3))*6,-2-Math.abs(Math.cos(e*1.7))*5,e%3?`#ffd98a`:`#f2efe6`,.06+e%3*.035);ie(55,[`#3a3a42`,`#56524a`,`#8a7448`],-12,12,-4,1.5,11)}},fe=null;function pe(e){if(de[e]||(e=`tantich`),e===fe)return;fe=e,n.remove(S),N(S),S=new jn,n.add(S),M=[],ne=[];let t=te[e];c.material.uniforms.uTop.value.setRGB(...t.top),c.material.uniforms.uMid.value.setRGB(...t.mid),c.material.uniforms.uDeep.value.setRGB(...t.deep),n.fog.color.set(t.fog),h.color.set(t.floor),l.groundColor.set(t.ground),l.intensity=t.hemi,f.intensity=t.sun,u.value=t.caus,d.value.set(t.ray),de[e]()}function me(e){for(let t of M){let n=1+Math.sin(e*2+t.ph)*.25;t.h.scale.setScalar(n),t.m.position.y=t.y+Math.sin(e*.6+t.ph)*.25}for(let t of ne)t.m.rotation.z=Math.sin(e*1.2+t.ph)*.08,t.m.rotation.x=Math.cos(e*.9+t.ph)*.05}let he=new gi(new co(1,12,8),new So({color:`#dff8ff`,transparent:!0,opacity:.42,roughness:.05,metalness:.2,emissive:`#9fe8ff`,emissiveIntensity:.25,depthWrite:!1}),70),ge=Array.from({length:70},(e,t)=>{let n=[[-1,-2.4],[6.3,-1.4],[-6.8,-1.2]][t%3];return{x:n[0],z:n[1],y:lf+Math.random()*9,s:.03+Math.random()*.07,sp:.6+Math.random()*.8,ph:Math.random()*6,vx:n[0],vz:n[1]}});n.add(he);function _e(e,t){ge.forEach((n,r)=>{n.y+=n.sp*t,n.y>cf.yMax+1.5&&(n.y=-3.6,n.ph=Math.random()*6);let i=n.vx+Math.sin(e*2+n.ph)*.15*(n.y-lf)*.15,a=n.vz+Math.cos(e*1.7+n.ph)*.1;y.compose(new z(i,n.y,a),b.identity(),x.setScalar(n.s*(1+(n.y-lf)*.04))),he.setMatrixAt(r,y)}),he.instanceMatrix.needsUpdate=!0}let ve=new Fr,ye=new Float32Array(900);for(let e=0;e<300;e++)ye[e*3]=(Math.random()-.5)*30,ye[e*3+1]=lf+Math.random()*10,ye[e*3+2]=(Math.random()-.5)*14-2;ve.setAttribute(`position`,new br(ye,3));let be=new Oi(ve,new Ci({color:`#cff6ff`,size:.05,transparent:!0,opacity:.55,depthWrite:!1}));n.add(be);let xe=new qr({map:(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(0,20,30,0.55)`),n.addColorStop(1,`rgba(0,20,30,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new ji(e)})(),transparent:!0,depthWrite:!1}),Se=new oo(1,1).rotateX(-Math.PI/2),Ce=()=>{let e=new V(Se,xe);return n.add(e),e};function we(e,n,i){t.setPixelRatio(i),t.setSize(e,n,!1),r.aspect=e/n,r.position.z=Math.max(15.5,15.5*(1.9/r.aspect)),r.updateProjectionMatrix()}function Te(e,t){i.value=e,v.forEach(t=>{t.rotation.z=t.userData.base+Math.sin(e*.25+t.userData.ph)*.05}),_e(e,t),me(e),be.position.y=Math.sin(e*.2)*.2,be.position.x=Math.sin(e*.13)*.4,r.position.x=Math.sin(e*.07)*.6,r.position.y=.6+Math.sin(e*.11)*.2,r.lookAt(0,-.3,0)}return pe(`tantich`),{renderer:t,scene:n,camera:r,resize:we,update:Te,makeShadow:Ce,time:i,setTheme:pe}}var G={fire:{name:`Lửa`,color:`#ff7a4d`,hues:[0,28],accent:[40,55],prefix:[`Hỏa`,`Viêm`,`Xích`,`Diễm`]},ice:{name:`Băng`,color:`#7cc8ff`,hues:[188,212],accent:[175,230],prefix:[`Băng`,`Sương`,`Lam`,`Tuyết`]},thunder:{name:`Sấm`,color:`#ffd84d`,hues:[44,58],accent:[265,285],prefix:[`Lôi`,`Điện`,`Kim`,`Quang`]},wood:{name:`Mộc`,color:`#8fd16a`,hues:[88,140],accent:[55,75],prefix:[`Lục`,`Diệp`,`Thanh`,`Trúc`]},moon:{name:`Trăng`,color:`#c9a8ff`,hues:[258,290],accent:[200,320],prefix:[`Nguyệt`,`Tử`,`Ngân`,`Huyền`]}},df=[`Lân`,`Tử`,`Vân`,`Phong`,`Long`,`Ngư`,`Châu`,`Linh`,`Kỳ`,`Hà`,`Sa`,`Khê`],ff=[`plain`,`stripes`,`spots`,`gradient`,`saddle`],pf={bong:`Cá Bống`,chep:`Cá Chép`,than:`Cá Thần Tiên`,noc:`Cá Nóc`,kiem:`Cá Kiếm`},mf=e=>pf[e.sp]?e.sp:`bong`,hf={hackim:{name:`Hắc Kim Long`,el:`thunder`,genes:{zp:1,sp:`koi`,c1:`#1c1c22`,c2:`#d4b06a`,fc:`#d4b06a`,fc2:`#1c1c22`,pattern:`saddle`,fin:3,fat:1.04}},ngaphuong:{name:`Ngà Phượng`,el:`fire`,genes:{zp:1,sp:`betta`,c1:`#f2efe6`,c2:`#d4b06a`,fc:`#f2efe6`,fc2:`#d4b06a`,frays:1,pattern:`gradient`,fin:4,fat:1}},kimkiem:{name:`Kim Kiếm`,el:`ice`,genes:{zp:1,sp:`kiem`,c1:`#2a2a30`,c2:`#d4b06a`,fc:`#d4b06a`,fc2:`#2a2a30`,pattern:`stripes`,fin:1,fat:1.04}},thanchi:{name:`Than Chì Tiên`,el:`moon`,genes:{zp:1,sp:`than`,c1:`#25252b`,c2:`#f2efe6`,fc:`#3a3a42`,fc2:`#d4b06a`,pattern:`vstripes`,fin:2,fat:1}},hoangkim:{name:`Hoàng Kim Lân`,el:`wood`,genes:{zp:1,sp:`round`,c1:`#d4b06a`,c2:`#1c1c22`,fc:`#f2e2b0`,fc2:`#1c1c22`,pattern:`spots`,fin:5,fat:1.12}},ngocdia:{name:`Ngọc Đĩa Đen`,el:`ice`,genes:{zp:1,sp:`disc`,c1:`#1c1c22`,c2:`#d4b06a`,fc:`#2a2a30`,fc2:`#d4b06a`,pattern:`wavy`,fin:0,fat:1.08,eye:`#d4b06a`}}},gf=e=>e.zp&&hf[e.zp]?`ZELDA `+hf[e.zp].name:pf[mf(e.genes)],_f=[{name:`Thường`,color:`#d9dde3`},{name:`Tinh xảo`,color:`#5fd35a`},{name:`Hiếm`,color:`#3fa9ff`},{name:`Sử thi`,color:`#b06bff`},{name:`Truyền thuyết`,color:`#ff4a4a`},{name:`Thần thoại`,color:`#ffcf3a`},{name:`Hải Vương`,color:`#d4b06a`}],vf={mu:{name:`Mũ`,base:{def:8,hp:40}},giap:{name:`Giáp`,base:{def:14,hp:90}},vukhi:{name:`Vũ khí`,base:{atk:16}},bua:{name:`Bùa`,base:{atk:5,hp:70}},canh:{name:`Cánh`,base:{atk:6,def:6,hp:40}}},yf=[1,1.7,2.6,4,6,9,16],bf=1.35,xf=[{coins:200},{coins:500},{coins:1200},{coins:3e3,gems:5},{coins:6e3,gems:20}],Sf={go:{name:`Rương gỗ`,price:{coins:300},odds:[[0,.75],[1,.25]],color:`#c98a4b`},ngoc:{name:`Rương ngọc`,price:{gems:10},odds:[[1,.55],[2,.35],[3,.1]],color:`#ff7ad1`}},Cf=e=>e?.set===`robot`,wf=e=>{let t=Cf(e)?bf:1;return Object.fromEntries(Object.entries(vf[e.slot].base).map(([n,r])=>[n,Math.round(r*yf[e.tier]*(1+.12*(e.plus||0))*t)]))},Tf=e=>`${vf[e.slot].name} ${e.set?zf[e.set].short+` `:``}${_f[e.tier].name}${e.plus?` +`+e.plus:``}`,Ef=e=>Math.round(80*((e.plus||0)+1)*(e.tier+1)),Df=e=>(e.plus||0)>=7?(e.plus-6)*2:0,Of=.3,kf=()=>({id:`w`+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),slot:`canh`,tier:6,el:If(),exp:Date.now()+6048e5}),Af=e=>!!e.exp&&e.exp<=Date.now();function jf(e){let t=Math.max(0,e.exp-Date.now()),n=Math.floor(t/864e5),r=Math.floor(t%864e5/36e5),i=Math.floor(t%36e5/6e4);return n?`${n} ngày ${r} giờ`:r?`${r} giờ ${i} phút`:`${i} phút`}function Mf(e){let t=[],n=e.bag.length;e.bag=e.bag.filter(e=>!Af(e));let r=n-e.bag.length;for(let n of e.fish)for(let[e,i]of Object.entries(n.equip||{}))Af(i)&&(delete n.equip[e],t.push(n.id),r++);return{n:r,fishIds:t}}function Nf(e){let t=e.plus||0;return t>=10?`max`:(e.plus=t+1,`ok`)}var Pf=.25,Ff={b3:{atk:.08,def:.08,hp:.08},b5:{atk:.18,def:.18,hp:.18}},If=()=>{let e=Object.keys(G);return e[Math.floor(Math.random()*e.length)]},Lf=e=>Object.values(e.equip||{}).filter(t=>t.el===e.el).length;function Rf(e){let t=[];for(let[n,r]of Object.entries(Bf(e))){let e=zf[n];t.push({name:e.name,color:e.color,have:r,tiers:[{need:3,b:e.b3},{need:5,b:e.b5}]})}return t.push({name:`Cộng hưởng hệ `+G[e.el].name,color:G[e.el].color,have:Lf(e),tiers:[{need:3,b:Ff.b3},{need:5,b:Ff.b5}],el:!0}),t}var zf={sanho:{name:`Bộ San Hô`,short:`San Hô`,color:`#ff7a8a`,b3:{hp:.15},b5:{atk:.1,def:.1,hp:.1}},bangtinh:{name:`Bộ Băng Tinh`,short:`Băng Tinh`,color:`#7fe7ff`,b3:{def:.18},b5:{atk:.12,def:.12,hp:.12}},hoalong:{name:`Bộ Hỏa Long`,short:`Hỏa Long`,color:`#ff7a2a`,b3:{atk:.15},b5:{atk:.15,def:.1,hp:.1}},rongco:{name:`Bộ Rừng Cổ`,short:`Rừng Cổ`,color:`#8fd16a`,b3:{hp:.22},b5:{atk:.15,def:.15,hp:.15}},longvuong:{name:`Bộ Long Vương`,short:`Long Vương`,color:`#ffd23a`,b3:{atk:.22},b5:{atk:.2,def:.2,hp:.2}},robot:{name:`Bộ Chiến Giáp Robot`,short:`Robot`,color:`#00f0ff`,bossOnly:!0,b3:{atk:.28,def:.2,hp:.2},b5:{atk:.35,def:.35,hp:.35}}};function Bf(e){let t={};for(let n of Object.values(e.equip||{}))n.set&&(t[n.set]=(t[n.set]||0)+1);return t}var Vf=e=>Object.entries(Bf(e)).find(([,e])=>e>=5)?.[0]||null,Hf={cua:{name:`Cua Đỏ`,desc:`Kẹp thêm 1 đòn (45% Công) sau mỗi lượt của chủ`,bonus:{atk:.08},price:{coins:1500},color:`#ff5a3a`},rua:{name:`Rùa Ngọc`,desc:`Che chắn: chủ nhận ít hơn 18% sát thương`,bonus:{def:.12},price:{coins:2500},color:`#3fbf8a`},sua:{name:`Sứa Trăng`,desc:`Hồi cho chủ 7% máu tối đa mỗi lượt`,bonus:{hp:.1},price:{gems:25},color:`#c9a8ff`},sao:{name:`Sao Biển Vàng`,desc:`Chủ có thêm 12% tỉ lệ chí mạng`,bonus:{atk:.05,hp:.05},price:{gems:40},color:`#ffcf3a`}},Uf={4:30,5:60},Wf=e=>e.eggSlots||3;function Gf(e){let t=Math.random(),n=0;for(let[r,i]of Sf[e].odds)if(n=r,(t-=i)<0)break;let r=Object.keys(vf);return{id:`g`+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),slot:r[Math.floor(Math.random()*r.length)],tier:n,el:If()}}var Kf={v:0},qf=e=>Kf.v?Math.floor(e*(1+Kf.v)+Math.random()):Math.round(e);function Jf(e){let t=sp(e.xp),n={};for(let r of[`atk`,`def`,`hp`])n[r]=Math.round(e.stats[r]*(1+.05*(t-1)));for(let t of Object.values(e.equip||{}))for(let[r,i]of Object.entries(wf(t)))n[r]+=Math.round(i*(t.el===e.el?1.25:1));let r={atk:Kf.v,def:Kf.v,hp:Kf.v},i=Lf(e);if(i>=3)for(let[e,t]of Object.entries(Ff.b3))r[e]+=t;if(i>=5)for(let[e,t]of Object.entries(Ff.b5))r[e]+=t;for(let[t,n]of Object.entries(Bf(e))){if(n>=3)for(let[e,n]of Object.entries(zf[t].b3))r[e]+=n;if(n>=5)for(let[e,n]of Object.entries(zf[t].b5))r[e]+=n}if(e.pet&&Hf[e.pet])for(let[t,n]of Object.entries(Hf[e.pet].bonus))r[t]+=n;if(e.equip?.canh?.tier===6&&!Af(e.equip.canh))for(let e in r)r[e]+=Of;for(let e in n)n[e]=Math.round(n[e]*(1+r[e]));return n}var Yf={cua:150,rua:165,sua:185,sao:210},Xf={hackim:{name:`Hắc Kim Thiên Lôi`,desc:`Cửu thiên kim lôi giáng toàn đội địch (155% sát thương) và nạp 25 năng lượng`,mode:`all`,mult:1.55,selfEn:25,fx:`thunderstorm`,zp:!0},ngaphuong:{name:`Phượng Hoàng Niết Bàn`,desc:`Hóa Phượng lửa thiêu đốt địch yếu nhất (295% sát thương) và tự hồi 25% máu`,mode:`low`,mult:2.95,selfHeal:.25,fx:`phoenix`,zp:!0},kimkiem:{name:`Vạn Kiếm Băng Phong`,desc:`Mưa kiếm băng hoàng kim xuyên mục tiêu (220%), đóng băng 1 lượt & bắn lan 80%`,mode:`splash`,mult:2.2,subMult:.8,freeze:1,fx:`iceblades`,zp:!0},thanchi:{name:`Ám Nguyệt Thực Nhật`,desc:`Nguyệt thực hắc kim nuốt toàn đội địch (140%) và hút 40% máu cho đồng đội`,mode:`all`,mult:1.4,drain:.4,fx:`mooneclipse`,zp:!0},hoangkim:{name:`Hoàng Kim Long Hộ`,desc:`Đại kết giới rồng vàng hồi lớn máu cả đội (135% Công + 14% Máu) & tăng 15% Công`,mode:`heal`,healAtk:1.35,healMax:.14,buffAtk:.15,fx:`goldshield`,zp:!0},ngocdia:{name:`Hắc Ngọc Hàn Triều`,desc:`Sóng thần băng ngọc đen quét toàn địch (138%) kèm 55% đóng băng mỗi mục tiêu`,mode:`all`,mult:1.38,freezeChance:.55,fx:`blizzard`,zp:!0}},Zf={kiem:{fire:{name:`Viêm Kiếm Trảm`,desc:`Lao chém chữ X rực lửa vào kẻ địch yếu nhất: 275% sát thương`,mode:`low`,mult:2.75,fx:`xslash`},ice:{name:`Hàn Kiếm Tuyệt Sát`,desc:`Đâm kiếm băng cực hàn: 205% sát thương và đóng băng địch 1 lượt`,mode:`single`,mult:2.05,freeze:1,fx:`iceblades`},thunder:{name:`Lôi Kiếm Nhất Thiểm`,desc:`Chớp kiếm chém 210% mục tiêu chính và giật lan 95% sang kẻ địch khác`,mode:`chain2`,mult:2.1,subMult:.95,fx:`railbolt`},wood:{name:`Thanh Kiếm Đoạt Mệnh`,desc:`Kiếm khí rừng già chém 235% sát thương và hút 45% máu cho bản thân`,mode:`low`,mult:2.35,selfDrain:.45,fx:`xslash`},moon:{name:`Nguyệt Kiếm Phân Quang`,desc:`Lưỡi liềm ánh trăng chém xuyên 2 kẻ địch: 175% sát thương mỗi mục tiêu`,mode:`multi2`,mult:1.75,fx:`xslash`}},chep:{fire:{name:`Hỏa Long Cuộn Sóng`,desc:`Hóa rồng lửa phun bão diệm hỏa đốt toàn bộ địch: 138% sát thương`,mode:`all`,mult:1.38,fx:`dragonwave`},ice:{name:`Băng Long Tuyết Vũ`,desc:`Gọi bão tuyết rồng băng quét toàn đội địch (120%) và đóng băng 1 địch`,mode:`all`,mult:1.2,freezeOne:1,fx:`blizzard`},thunder:{name:`Kim Long Giáng Thế`,desc:`Rồng sấm giáng liên hoàn lôi điện lên toàn bộ địch: 142% sát thương`,mode:`all`,mult:1.42,fx:`thunderstorm`},wood:{name:`Mộc Long Xuân Vũ`,desc:`Mưa linh khí rồng xanh hồi máu dồi dào cho cả đội (120% Công + 12% Máu)`,mode:`heal`,healAtk:1.2,healMax:.12,fx:`lifebloom`},moon:{name:`Ngân Long Tinh Hà`,desc:`Dải ngân hà trăng bạc quét toàn địch (118%) và hồi máu đồng đội yếu nhất`,mode:`all`,mult:1.18,drain:.32,fx:`starfall`}},noc:{fire:{name:`Viêm Đạn Bạo Phá`,desc:`Bắn cầu dung nham nổ 255% mục tiêu chính và 65% nổ lan toàn đội địch`,mode:`splash`,mult:2.55,subMult:.65,fx:`meteor`},ice:{name:`Băng Gai Xung Kích`,desc:`Phóng mưa gai băng đâm 2 kẻ địch (155% mỗi mục tiêu) và đóng băng 1 lượt`,mode:`multi2`,mult:1.55,freeze:1,fx:`spikes`},thunder:{name:`Lôi Cầu Quá Tải`,desc:`Phóng cầu hồ quang điện nổ tung giữa đội hình địch: 135% toàn diện`,mode:`all`,mult:1.35,fx:`railbolt`},wood:{name:`Gai Mộc Hộ Thân`,desc:`Bắn mưa gai rừng lên toàn địch (105%) đồng thời hồi 10% máu cả đội`,mode:`all`,mult:1.05,teamHealPct:.1,fx:`spikes`},moon:{name:`Tinh Cầu Hấp Tinh`,desc:`Cầu trọng lực bóng đêm nổ 235% sát thương đơn và hút máu nuôi đội`,mode:`low`,mult:2.35,drain:.45,fx:`mooneclipse`}},than:{fire:{name:`Chu Tước Thánh Hỏa`,desc:`Giáng cột lửa thánh thiêu rụi kẻ địch nhiều máu nhất: 265% sát thương`,mode:`high`,mult:2.65,fx:`phoenix`},ice:{name:`Tuyết Tiên Kết Giới`,desc:`Khóa chặt kẻ địch trong tinh thể băng (190% sát thương) & tự hồi 15% máu`,mode:`single`,mult:1.9,freeze:1,selfHeal:.15,fx:`blizzard`},thunder:{name:`Thiên Lôi Thần Phạt`,desc:`Triệu hồi cột thiên lôi phán quyết đánh toàn bộ địch: 132% sát thương`,mode:`all`,mult:1.32,fx:`thunderstorm`},wood:{name:`Thánh Diệp Hồi Sinh`,desc:`Ánh sáng rừng thiêng đại hồi phục cho toàn đội (130% Công + 11% Máu)`,mode:`heal`,healAtk:1.3,healMax:.11,fx:`lifebloom`},moon:{name:`Nguyệt Thần Chúc Phúc`,desc:`Trụ sáng trăng rằm đánh toàn bộ địch (115%) và hút 36% máu hồi cho đội`,mode:`all`,mult:1.15,drain:.36,fx:`starfall`}},bong:{fire:{name:`Hỏa Quyền Liên Kích`,desc:`Lao tới tung 2 đòn hỏa quyền liên hoàn cực mạnh (2 × 140% sát thương)`,mode:`hits2`,mult:1.4,fx:`multistrike`},ice:{name:`Băng Phá Trùng Kích`,desc:`Húc băng chùy phá giáp địch: 195% sát thương và đóng băng 1 lượt`,mode:`single`,mult:1.95,freeze:1,fx:`iceblades`},thunder:{name:`Lôi Đình Xung Phong`,desc:`Hóa tia chớp lao xuyên toàn bộ đội hình địch: 130% sát thương`,mode:`all`,mult:1.3,fx:`railbolt`},wood:{name:`Sinh Lực Đại Dương`,desc:`Tụ linh khí biển xanh hồi máu toàn đội (112% Công + 10% Máu tối đa)`,mode:`heal`,healAtk:1.12,healMax:.1,fx:`lifebloom`},moon:{name:`Ảo Ảnh Nguyệt Kích`,desc:`Phân thân bóng trăng tập kích 2 đòn (2 × 125%) vào địch yếu nhất & hút máu`,mode:`hits2_low`,mult:1.25,drain:.3,fx:`multistrike`}}};function Qf(e){if(!e)return Zf.bong.fire;let t=e.zp&&Xf[e.zp]?e.zp:e.f?.zp&&Xf[e.f.zp]?e.f.zp:null;if(t)return Xf[t];let n=G[e.el]?e.el:e.f?.el||`fire`,r=e.genes?.sp||e.look?.sp||e.f?.genes?.sp||`bong`;return Zf[Zf[r]?r:{koi:`chep`,betta:`than`,round:`noc`,disc:`than`,slim:`kiem`,small:`bong`}[r]||`bong`][n]||Zf.bong[n]}function $f(e,{form:t=1,zp:n=null,pet:r=null}={}){let i=e.atk*2.4+e.def*2+e.hp*.36;return Math.round(i*(t>=2?1.12:t===1?1.05:1)*(n?1.06:1)+(Yf[r]||0))}var ep=e=>$f(Jf(e),{form:lp(e),zp:e.zp,pet:e.pet});function tp(e,t=5,n=6){let r=(e.team||[]).map(t=>e.fish.find(e=>e.id===t)).filter(e=>e&&sp(e.xp)>=t).slice(0,n);return r.length?r:e.fish.filter(e=>sp(e.xp)>=t).sort((e,t)=>ep(t)-ep(e)).slice(0,n)}var np=e=>tp(e).reduce((e,t)=>e+ep(t),0),rp=[{name:`Thường`,color:`#e6e6e6`,min:0},{name:`Tốt`,color:`#8fd16a`,min:190},{name:`Hiếm`,color:`#6ec3ff`,min:235},{name:`Sử thi`,color:`#c9a8ff`,min:280},{name:`Huyền thoại`,color:`#f2c14e`,min:330}],ip=e=>{let t=rp[0];for(let n of rp)e.atk+e.def+e.hp/10>=n.min&&(t=n);return t},ap={tep:{name:`Tép`,color:`#ff9a6b`,hunger:20,happy:3,xp:12,pack:10,price:40,desc:`Mồi rẻ, no bụng`},rong:{name:`Rong`,color:`#6fd38a`,hunger:12,happy:15,xp:8,pack:10,price:60,desc:`Cá vui hơn`},trun:{name:`Trùn đỏ`,color:`#e2474f`,hunger:26,happy:8,xp:22,pack:10,price:110,desc:`Lớn nhanh hơn tép`},muc:{name:`Mực con`,color:`#ffd1e0`,hunger:45,happy:12,xp:40,pack:5,price:160,desc:`No rất lâu`},ngoc:{name:`Ngọc trai`,color:`#fff3d6`,hunger:35,happy:25,xp:60,pack:1,price:50,desc:`Nhiều kinh nghiệm`},dan:{name:`Linh đan`,color:`#b98cff`,hunger:50,happy:40,xp:320,pack:1,price:3,cur:`gem`,desc:`Tăng cấp cực nhanh`}},op={fire:{coins:400},ice:{coins:400},thunder:{coins:450},wood:{coins:350},moon:{gems:15}},sp=e=>1+Math.floor(Math.sqrt(e/15)),cp=e=>e<120?0:e<2500?1:2,lp=e=>e.form??cp(e.xp),up=[`Cá con`,`Chiến Ngư`,`Ngư Long`],dp=[.68,1.08,1.36],fp=[null,{lv:5,coins:200,gems:0},{lv:15,coins:1500,gems:10}];function pp(e){let t=e.equip||{},n={},r={},i=-1,a=0;for(let[e,o]of Object.entries(t))n[e]=o.tier,Cf(o)&&(r[e]=1,a++),i=Math.max(i,o.tier);let o=Vf(e),s=o?zf[o].color:a>=3?zf.robot.color:i>=0?_f[i].color:``;return{...e.genes,zp:e.zp?1:+!!e.genes?.zp,form:lp(e),glow:lp(e)===2?G[e.el].color:``,gear:n,rgear:r,aura:s}}var mp=e=>1+Math.floor(Math.sqrt(e/40)),hp=(e,t)=>e+Math.random()*(t-e),gp=e=>e[Math.floor(Math.random()*e.length)],_p=(e,t,n)=>`hsl(${Math.round((e%360+360)%360)}, ${Math.round(t)}%, ${Math.round(n)}%)`;function vp(e){let t=/hsl\((\d+), (\d+)%, (\d+)%\)/.exec(e);if(!t)return e;let n=t[1]/360,r=t[2]/100,i=t[3]/100,a=e=>{let t=(e+n*12)%12,a=r*Math.min(i,1-i);return i-a*Math.max(-1,Math.min(t-3,9-t,1))};return`#`+[a(0),a(8),a(4)].map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)}function yp(e){let t=G[e];return{c1:vp(_p(hp(...t.hues),hp(70,92),hp(50,62))),c2:vp(_p(hp(...t.accent),hp(70,95),hp(55,72))),pattern:gp(ff),fin:Math.floor(Math.random()*3),fat:+hp(.92,1.1).toFixed(2),sp:gp(Object.keys(pf))}}function bp(e,t=[]){for(let n=0;n<40;n++){let n=gp(G[e].prefix)+` `+gp(df);if(!t.includes(n))return n}return gp(G[e].prefix)+` `+gp(df)+` `+Math.floor(hp(2,99))}var xp=Date.now()%1e5,Sp=()=>`f`+(xp++).toString(36)+Math.floor(Math.random()*1e4).toString(36);function Cp({el:e,sex:t,xp:n=0,genes:r,stats:i,name:a,taken:o,form:s=0}){let c=i||{atk:Math.round(hp(60,95)),def:Math.round(hp(60,95)),hp:Math.round(hp(600,950))};return{id:Sp(),name:a||bp(e,o),el:e,sex:t||gp([`m`,`f`]),form:s,genes:r||yp(e),stats:c,equip:{},xp:n,hunger:80,happy:80,born:Date.now(),nextCoin:Date.now()+hp(2e4,5e4)}}var wp=e=>e.zp?`zp:`+e.zp:e.el+`:`+mf(e.genes);function Tp(e,t=!1){let n=e=>Math.round(hp(...{atk:[110,145],def:[110,145],hp:[1100,1450]}[e])*(r?1.12:1)),r=t||Math.random()<.3?gp(Object.keys(hf)):null;if(r){let t=hf[r],i=Cp({el:t.el,genes:{...t.genes},name:t.name,stats:{atk:n(`atk`),def:n(`def`),hp:n(`hp`)},taken:e});return i.zp=r,i}return Cp({el:gp(Object.keys(G)),stats:{atk:n(`atk`),def:n(`def`),hp:n(`hp`)},taken:e})}function Ep(){let e=[Cp({el:`fire`,sex:`m`,xp:1900,name:`Hỏa Lân`,form:1,genes:{c1:`#ff7a45`,c2:`#ffcf4d`,pattern:`saddle`,fin:1,fat:1},stats:{atk:104,def:82,hp:900}}),Cp({el:`ice`,sex:`f`,xp:1200,name:`Băng Tử`,form:1,genes:{c1:`#5fb8ff`,c2:`#d8f3ff`,pattern:`gradient`,fin:2,fat:.96,sp:`than`},stats:{atk:86,def:104,hp:850}}),Cp({el:`wood`,sex:`m`,xp:60,name:`Lục Diệp`,genes:{c1:`#6cc94f`,c2:`#f4e06a`,pattern:`stripes`,fin:0,fat:1.04,sp:`chep`},stats:{atk:78,def:90,hp:780}})];return{v:1,coins:500,gems:20,food:{tep:30,rong:10,trun:0,muc:0,ngoc:2,dan:0},ownerXp:0,fish:e,eggs:[],bag:[],dex:Object.fromEntries(e.map(e=>[wp(e),1])),floorCoins:3,lastTick:Date.now(),settings:{sound:!0,music:!0}}}var Dp=`ngulong_save_v1`,K=null;function Op(){try{K=JSON.parse(localStorage.getItem(Dp))}catch{K=null}let e=!K;K||=Ep();for(let e of K.fish)e.form??=cp(e.xp);for(let e of K.eggs)e.child&&e.child.form==null&&(e.child.form=0);for(let e in ap)K.food[e]??=0;K.bag??=[],K.deco??=[],K.decoDex??={},K.bg??=`tantich`,K.bgs??=[`tantich`];let t={vong:`bua`,an:`vukhi`};for(let e of K.bag)e.slot=t[e.slot]||e.slot;for(let e of K.fish)for(let[n,r]of Object.entries(t))e.equip?.[n]&&(e.equip[r]={...e.equip[n],slot:r},delete e.equip[n]);for(let e of K.fish)K.dex[wp(e)]=1;for(let e of K.fish)e.equip??={};let n=[`fire`,`ice`,`thunder`,`wood`,`moon`];for(let e of[...K.bag,...K.fish.flatMap(e=>Object.values(e.equip))])e.el??=n[Math.floor(Math.random()*n.length)];return K.deco.forEach((e,t)=>{e.sex??=t%2?`f`:`m`}),Mp(),e}var kp=null;function q(e=!1){e?(clearTimeout(kp),kp=null,K.lastTick=Date.now(),localStorage.setItem(Dp,JSON.stringify(K))):kp||=setTimeout(()=>q(!0),1500)}function Ap(e){return!e||typeof e!=`object`||!Array.isArray(e.fish)?!1:(clearTimeout(kp),kp=null,localStorage.setItem(Dp,JSON.stringify(e)),Op(),q(!0),!0)}var jp=100/360;function Mp(){let e=Math.min(10080,Math.max(0,(Date.now()-(K.lastTick||Date.now()))/6e4));if(e<.5)return;let t=0;for(let n of K.fish){let r=Math.min(e,Math.max(0,n.hunger-15)/jp);lp(n)>0&&(t+=Math.floor(r/1.2)),n.hunger=Math.max(0,n.hunger-e*jp),n.happy=Math.max(10,n.happy-e*(n.hunger<=0?.4:.1)),n.nextCoin=Date.now()+15e3+Math.random()*3e4}t+=Math.floor(e/4)*(K.deco?.length||0),K.floorCoins=Math.min(25,(K.floorCoins||0)+t),K.lastTick=Date.now()}var Np=`open.splash.equip.enhance.fail.pet.reward.error.click.coin.feed.hatch.levelup.breed.buy.swing.hit.crit.fire.ice.thunder.heal.moon.boss.win.lose`.split(`.`),Pp={};for(let e of Np){let t=new Audio(`./sounds/${e}.mp3`);t.preload=`auto`,t.addEventListener(`canplaythrough`,()=>{Pp[e]=t},{once:!0})}var Fp=null,Ip=null,Lp={};function Rp(){return Fp||(Fp=new(window.AudioContext||window.webkitAudioContext),Ip=Fp.createGain(),Ip.gain.value=.5,Ip.connect(Fp.destination)),Fp.state===`suspended`&&Fp.resume(),Fp}function zp(e,t,{type:n=`sine`,vol:r=.3,to:i=e,at:a=0,attack:o=.005}={}){let s=Rp(),c=s.currentTime+a,l=s.createOscillator(),u=s.createGain();l.type=n,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,i),c+t),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(u),u.connect(Ip),l.start(c),l.stop(c+t+.02)}var Bp=null;function Vp(e,{vol:t=.3,f:n=1200,to:r=n,q:i=.8,type:a=`lowpass`,at:o=0}={}){let s=Rp(),c=s.currentTime+o;if(!Bp){Bp=s.createBuffer(1,s.sampleRate,s.sampleRate);let e=Bp.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let l=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain();l.buffer=Bp,u.type=a,u.Q.value=i,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(Math.max(30,r),c+e),d.gain.setValueAtTime(t,c),d.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(u),u.connect(d),d.connect(Ip),l.start(c,Math.random()*.5),l.stop(c+e+.02)}var Hp=(e,t,n)=>e.forEach((e,r)=>zp(e,t*2.2,{...n,at:r*t})),Up={click:()=>zp(880,.06,{type:`square`,vol:.06,to:620}),coin:()=>{zp(988,.09,{type:`triangle`,vol:.22}),zp(1319,.22,{type:`triangle`,vol:.22,at:.07})},feed:()=>{zp(380,.09,{vol:.2,to:900}),zp(520,.09,{vol:.15,to:1100,at:.08})},hatch:()=>{Vp(.07,{vol:.35,f:3e3,type:`highpass`}),Hp([523,659,784,1047],.08,{type:`triangle`,vol:.18})},levelup:()=>Hp([523,659,784,1047,1319],.07,{type:`triangle`,vol:.2}),breed:()=>{Hp([1047,1319,1568,2093],.09,{vol:.12}),zp(660,.6,{vol:.08,to:990})},buy:()=>{Up.coin(),zp(1568,.25,{type:`triangle`,vol:.15,at:.15})},swing:()=>Vp(.16,{vol:.25,f:600,to:3500,type:`bandpass`,q:1.5}),hit:()=>{Vp(.09,{vol:.4,f:1800,to:400}),zp(180,.12,{vol:.35,to:60})},crit:()=>{Vp(.14,{vol:.55,f:2600,to:300}),zp(220,.2,{type:`square`,vol:.18,to:50}),zp(1400,.08,{type:`triangle`,vol:.15})},fire:()=>{Vp(.55,{vol:.45,f:300,to:2400}),zp(110,.5,{type:`sawtooth`,vol:.12,to:55}),Vp(.3,{vol:.4,f:900,to:200,at:.4})},ice:()=>{[1760,2349,2093,2637].forEach((e,t)=>zp(e,.18,{type:`triangle`,vol:.1,at:t*.05})),Vp(.35,{vol:.2,f:5e3,type:`highpass`})},thunder:()=>{Vp(.05,{vol:.6,f:6e3,type:`highpass`}),Vp(.7,{vol:.55,f:900,to:80,at:.04}),zp(70,.6,{type:`sawtooth`,vol:.15,to:40})},heal:()=>Hp([660,880,1109,1320],.08,{vol:.14}),moon:()=>{zp(440,.8,{vol:.12,to:880,attack:.2}),zp(660,.8,{vol:.1,to:1320,attack:.2}),Hp([1760,2217,2637],.1,{vol:.06})},boss:()=>{zp(82,1.2,{type:`sawtooth`,vol:.2,to:41}),Vp(1,{vol:.3,f:400,to:60}),zp(123,1.2,{type:`square`,vol:.06,to:61})},win:()=>{Hp([523,659,784],.1,{type:`triangle`,vol:.2}),Hp([1047,784,1047,1319],.13,{type:`triangle`,vol:.2,at:0}),setTimeout(()=>Hp([1047,1319,1568],.12,{type:`triangle`,vol:.2}),350)},open:()=>{zp(420,.12,{type:`triangle`,vol:.12,to:840}),Vp(.12,{vol:.08,f:800,to:3e3,type:`bandpass`,q:2})},splash:()=>{Vp(.25,{vol:.25,f:1400,to:300,type:`bandpass`,q:1.2}),zp(900,.12,{vol:.12,to:300,at:.03}),zp(1300,.08,{vol:.07,to:500,at:.1})},equip:()=>{zp(1568,.18,{type:`triangle`,vol:.16}),zp(2093,.25,{type:`triangle`,vol:.12,at:.05}),Vp(.06,{vol:.25,f:5e3,type:`highpass`})},enhance:()=>{zp(300,.45,{type:`sawtooth`,vol:.06,to:1200}),Hp([784,988,1175,1568,2093],.06,{type:`triangle`,vol:.16,at:.25})},fail:()=>{Vp(.18,{vol:.3,f:900,to:150}),Hp([440,370],.12,{type:`square`,vol:.07})},pet:()=>{zp(1200,.08,{vol:.14,to:1800}),zp(1500,.1,{vol:.12,to:2200,at:.09})},reward:()=>{Hp([784,988,1175,1568],.07,{type:`triangle`,vol:.18}),Hp([2093,2637,3136],.05,{vol:.06,at:.3}),Vp(.4,{vol:.08,f:6e3,type:`highpass`,at:.25})},error:()=>{zp(220,.12,{type:`square`,vol:.08}),zp(180,.16,{type:`square`,vol:.08,at:.1})},lose:()=>Hp([392,330,262,196],.18,{type:`triangle`,vol:.18}),skillcast:()=>{Vp(.22,{vol:.35,f:450,to:4200,type:`bandpass`,q:1.8}),zp(220,.28,{type:`sawtooth`,vol:.13,to:440}),Hp([587,880,1175,1760],.055,{type:`triangle`,vol:.2,at:.04})},laser:()=>{zp(1600,.24,{type:`sawtooth`,vol:.15,to:260}),Vp(.18,{vol:.28,f:3800,to:700,type:`bandpass`,q:2.2})}};function J(e){if(!K?.settings?.sound)return;let t=performance.now();if(t-(Lp[e]||0)<45)return;Lp[e]=t;let n=Pp[e];if(n)try{let e=n.cloneNode();e.volume=.8,e.play().catch(()=>{})}catch{}else try{Up[e]?.()}catch{}}var Wp={};function Gp(e){if(!Wp[e]){let t=new Audio(`./sounds/${e}.mp3`);t.loop=!0,t.volume=e===`arena-music`?.5:.45,t.addEventListener(`error`,()=>{t.dead=!0,Kp()}),Wp[e]=t}return Wp[e]}function Kp(){let e=document.body.classList.contains(`inbattle`),t=e&&document.body.classList.contains(`inpvp`),n=`music`;t&&!Gp(`arena-music`).dead?n=`arena-music`:e&&!Gp(`boss-music`).dead&&(n=`boss-music`);for(let[e,t]of Object.entries(Wp))e!==n&&(t.pause(),e!==`music`&&(t.currentTime=0,t.started=!1));let r=Gp(n);r.dead||(K.settings.music&&!document.hidden?(n!==`music`&&r.paused&&!r.started&&(r.currentTime=0),r.started=!0,r.play().catch(()=>{})):r.pause())}var qp=`1.9.1`,Jp=[`Làm mới toàn bộ icon 2.5D, thanh Hub nổi cân đối phía dưới và giao diện Cài đặt, Đăng nhập / Đăng ký 2 cột`,`Tài khoản Chủ hồ & Đám mây: sao lưu hồ cá tự động và đồng bộ Bảng xếp hạng trực tuyến cùng người chơi khác`,`Bộ Chiến Giáp Robot mới (+35% chỉ số gốc, hào quang Điện Tử Cyan) độc quyền chỉ rớt khi Đánh Boss kèm Xem trước phần thưởng`,`31 Tuyệt kỹ riêng cho từng Ngư chiến: bảng Cut-in xuất chiêu hiện tên kỹ năng cực ngầu, hiệu ứng 3D nâng cấp & nhạc Đấu Trường mới`,`Tổng hợp Hồ cá & Thả cá nhanh nhiều con cùng lúc, thêm nút Bỏ qua chiến đấu nhanh sau lượt đánh đầu tiên`],Yp=0,Xp=()=>`ig`+((Yp=(Yp+1)%9e5)+100),Zp=(e,t=36,n=``)=>{let r=Xp();return`<svg${n?` class="${n}"`:``} viewBox="0 0 48 48" width="${t}" height="${t}" aria-hidden="true">${e(r)}</svg>`},Qp=(e,t=18,n=`fi-ico`)=>`<svg class="${n}" viewBox="0 0 24 24" width="${t}" height="${t}" aria-hidden="true">${e}</svg>`,$p=`stroke="#261309" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`,em=`stroke="#081d2b" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`,tm={tep:e=>`
    <defs>
      <linearGradient id="${e}a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd09b"/><stop offset=".45" stop-color="#ff854d"/><stop offset="1" stop-color="#d63b1c"/>
      </linearGradient>
      <linearGradient id="${e}b" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe6c2"/><stop offset="1" stop-color="#ff9966"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="26" rx="16" ry="14" fill="#ff8a4d" opacity=".16"/>
    <path d="M36 14c4-3.5 6.5-7.5 7.5-11M35.5 17c4.5-1 7.5-3.2 9.5-6.8" fill="none" stroke="#ff9f6e" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M20 34.5 12 40.5l8.5 1.5 2.5-5.2z" fill="url(#${e}b)" ${$p}/>
    <path d="M18.5 32.5 10 36l6.5 3.5 4.5-4.5z" fill="url(#${e}a)" ${$p}/>
    <path d="M18 27.5l-3 5M22.5 28l-1.5 5.2M26.5 26.8l.2 4.8" stroke="#c93b1e" stroke-width="2" stroke-linecap="round"/>
    <path d="M35.5 14.5C24.5 10 11.5 16 11 27.5c-.3 6.8 5.2 11.2 11.5 9.8l-2-4.8c-3.5.2-5.5-1.8-5.2-5.2.6-6 9-9.5 17.2-6.8 2.8.9 5-1.2 3-6z" fill="url(#${e}a)" ${$p}/>
    <path d="M16 19.5l4.2 3.8M21.2 16l2.8 4.8M27 14.2l1.4 5.2" fill="none" stroke="#b52d12" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M16.5 18.2c4.5-3.5 10.8-4.5 16.2-2.6" fill="none" stroke="#fff3e0" stroke-width="2" stroke-linecap="round" opacity=".75"/>
    <circle cx="32.5" cy="17" r="2.7" fill="#1e110c" stroke="#fff" stroke-width="1"/>
    <circle cx="33.3" cy="16.1" r=".95" fill="#fff"/>`,rong:e=>`
    <defs>
      <linearGradient id="${e}a" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9effb8"/><stop offset=".5" stop-color="#3cd070"/><stop offset="1" stop-color="#177a3e"/>
      </linearGradient>
      <linearGradient id="${e}b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6ee896"/><stop offset="1" stop-color="#146936"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="16" fill="#3cd070" opacity=".15"/>
    <path d="M15 39c-6-7 2.5-12-2-20-2.5-4.8 1-10.5 5-12.5-.4 5.5-2.4 8 0 12.8 3.6 7-3.4 12.5 1.5 19.7z" fill="url(#${e}b)" ${em}/>
    <path d="M32 39c-2.5-6 4.8-9.5 3.5-15.5-.3-3.8 3.2-6.5 5.8-7.5-1.2 4.5-2.4 6-1.2 9.5 1.5 5.8-4.5 8.5-3.5 13.5z" fill="url(#${e}b)" ${em}/>
    <path d="M23.5 39.5c-3.8-9.5 4.8-13.2 1.2-22.5-2.4-6 2.4-11 6.2-12.2-1.2 6-3.6 8.4-1.2 13.2 3.6 8.4-3.6 13.2-1.2 21.5z" fill="url(#${e}a)" ${em}/>
    <path d="M25.2 12c-1 4 1.5 8 0 14" fill="none" stroke="#d4ffe0" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>
    <ellipse cx="24" cy="40.5" rx="15" ry="3.8" fill="#8b9bb0" ${em}/>
    <ellipse cx="21" cy="39.6" rx="8" ry="1.4" fill="#c5d4e6" opacity=".65"/>
    <circle cx="12" cy="11" r="2.2" fill="#bdf4ff" opacity=".85"/><circle cx="38" cy="12" r="1.6" fill="#bdf4ff" opacity=".8"/>`,trun:e=>`
    <defs>
      <linearGradient id="${e}a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ff7a88"/><stop offset=".5" stop-color="#e82c3f"/><stop offset="1" stop-color="#991122"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="25" rx="17" ry="13" fill="#ff4d5e" opacity=".15"/>
    <path d="M7 31c3.5-8 9-8 11.5-2.5s6 6.5 9.8 0 7.2-10 12.2-6c2.6 2.2 2.4 6-.2 7.2-2.2.4-3.6-.8-3.8-2.2" fill="none" stroke="#261309" stroke-width="10.2" stroke-linecap="round"/>
    <path d="M7 31c3.5-8 9-8 11.5-2.5s6 6.5 9.8 0 7.2-10 12.2-6c2.6 2.2 2.4 6-.2 7.2-2.2.4-3.6-.8-3.8-2.2" fill="none" stroke="url(#${e}a)" stroke-width="7" stroke-linecap="round"/>
    <path d="M12.5 25.2l1.8 3.6M20.5 31.8l2.6-2.2M29 24.8l3.2 1.5M35.2 20.2l.8 3.6" stroke="#850d1d" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M8.5 28c1.5-2.5 3.4-3.4 5.2-2.8M31.5 22c2-2 4.2-2.4 6-1.2" fill="none" stroke="#ffd1d7" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
    <circle cx="39.8" cy="25.5" r="1.3" fill="#1e110c"/><circle cx="40.2" cy="25.1" r=".45" fill="#fff"/>`,muc:e=>`
    <defs>
      <linearGradient id="${e}a" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe0ec"/><stop offset=".55" stop-color="#ff8fb8"/><stop offset="1" stop-color="#e04882"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="16" fill="#ff8fb8" opacity=".16"/>
    <path d="M14 14l-5 4 5 2zM34 14l5 4-5 2z" fill="#ff78a8" ${$p}/>
    <path d="M15.5 23.5c-4.5 3.8-6.8 10.5-4.5 15.5M20.5 24.5c-2.2 4.8-2.2 10.5 0 16.5M27.5 24.5c2.2 4.8 2.2 10.5 0 16.5M32.5 23.5c4.5 3.8 6.8 10.5 4.5 15.5" fill="none" stroke="#261309" stroke-width="5" stroke-linecap="round"/>
    <path d="M15.5 23.5c-4.5 3.8-6.8 10.5-4.5 15.5M20.5 24.5c-2.2 4.8-2.2 10.5 0 16.5M27.5 24.5c2.2 4.8 2.2 10.5 0 16.5M32.5 23.5c4.5 3.8 6.8 10.5 4.5 15.5" fill="none" stroke="#ffa6c8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M24 4.5c7.5 4.8 10 12 8.8 20H15.2C14 16.5 16.5 9.3 24 4.5z" fill="url(#${e}a)" ${$p}/>
    <rect x="14.5" y="21" width="19" height="4.8" rx="2.4" fill="#ffb8d2" ${$p}/>
    <circle cx="19.5" cy="18.5" r="3" fill="#fff" ${$p}/><circle cx="28.5" cy="18.5" r="3" fill="#fff" ${$p}/>
    <circle cx="20" cy="18.8" r="1.5" fill="#1f1018"/><circle cx="29" cy="18.8" r="1.5" fill="#1f1018"/>
    <circle cx="20.6" cy="18.1" r=".6" fill="#fff"/><circle cx="29.6" cy="18.1" r=".6" fill="#fff"/>
    <ellipse cx="16.2" cy="21" rx="1.6" ry=".9" fill="#ff477e" opacity=".55"/><ellipse cx="31.8" cy="21" rx="1.6" ry=".9" fill="#ff477e" opacity=".55"/>
    <path d="M19.5 9.5c2-1.6 4.2-2.2 6.2-1.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>`,ngoc:e=>`
    <defs>
      <linearGradient id="${e}a" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffd9b8"/><stop offset=".6" stop-color="#f09365"/><stop offset="1" stop-color="#b8522e"/>
      </linearGradient>
      <radialGradient id="${e}p" cx="35%" cy="30%" r="70%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fff4dc"/><stop offset="1" stop-color="#d4b394"/>
      </radialGradient>
    </defs>
    <circle cx="24" cy="25" r="16" fill="#ffe7a8" opacity=".2"/>
    <path d="M5.5 27C5.5 14.5 13.5 7 24 7s18.5 7.5 18.5 20L38 30H10z" fill="url(#${e}a)" ${$p}/>
    <path d="M12 26.5c.4-6.5 2.5-11.5 6-14.5M18.5 26.5c.3-7.5 1.6-13 3.8-16M29.5 26.5c-.3-7.5-1.6-13-3.8-16M36 26.5c-.4-6.5-2.5-11.5-6-14.5" fill="none" stroke="#b54f2b" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M5 29.5c3-2 9.5-3 19-3s16 1 19 3c-1.5 7.5-9.2 12-19 12s-17.5-4.5-19-12z" fill="#f7b086" ${$p}/>
    <circle cx="24" cy="27.5" r="9.5" fill="#7ce8ff" opacity=".28"/>
    <circle cx="24" cy="27.5" r="7.6" fill="url(#${e}p)" ${$p}/>
    <ellipse cx="21.2" cy="24.5" rx="2.6" ry="1.6" transform="rotate(-28 21.2 24.5)" fill="#fff"/>
    <path d="M36 9l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2zM10 11l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z" fill="#fff6b8"/>`,dan:e=>`
    <defs>
      <radialGradient id="${e}a" cx="35%" cy="28%" r="72%">
        <stop offset="0" stop-color="#f0d4ff"/><stop offset=".45" stop-color="#a85cf5"/><stop offset="1" stop-color="#4e189c"/>
      </radialGradient>
      <linearGradient id="${e}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff099"/><stop offset="1" stop-color="#d48312"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="26" r="17" fill="#b978ff" opacity=".26"/>
    <path d="M29 20.5c4.5-.5 7.5 1.2 9.5 4M30 21.5c3 1.5 5 4 5.5 6.8" fill="none" stroke="#ff4a6b" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M20.5 5.5h7l-.8 4.2h-5.4z" fill="url(#${e}g)" ${$p}/>
    <path d="M24 9.2c5.2 0 8.5 3.2 8.5 6.8 0 2.5-1.5 4.4-3.8 5.4 4.8 1.5 8.3 5.8 8.3 11.2 0 6.8-5.6 11.4-13 11.4S11 39.4 11 32.6c0-5.4 3.5-9.7 8.3-11.2-2.3-1-3.8-2.9-3.8-5.4 0-3.6 3.3-6.8 8.5-6.8z" fill="url(#${e}a)" ${$p}/>
    <rect x="18.5" y="19.6" width="11" height="3.2" rx="1.6" fill="#ff4268" ${$p}/>
    <circle cx="24" cy="32.5" r="5.8" fill="#f3e2ff" opacity=".9"/>
    <path d="M24 27.8l1.5 3.2 3.2 1.5-3.2 1.5-1.5 3.2-1.5-3.2-3.2-1.5 3.2-1.5z" fill="url(#${e}g)"/>
    <path d="M15.2 28.5c1-3 3.2-5 5.8-5.8M18.2 14.5c.8-1.8 2.2-2.8 4-3.2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".82"/>
    <circle cx="38" cy="10" r="1.8" fill="#ffe785"/><circle cx="9" cy="15" r="1.4" fill="#ffe785"/>`},nm=(e,t=36)=>Zp(tm[e]||tm.tep,t,`food-svg`),rm={arena:(e=30)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff4a8"/><stop offset=".45" stop-color="#ffca38"/><stop offset="1" stop-color="#c46d08"/>
      </linearGradient>
      <linearGradient id="${e}b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7ef4ff"/><stop offset="1" stop-color="#0b72b5"/>
      </linearGradient>
    </defs>
    <path d="M12 11H5.5c0 8.5 3.8 13.5 9 14.8M36 11h6.5c0 8.5-3.8 13.5-9 14.8" fill="none" stroke="#261309" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M12 11H5.5c0 8.5 3.8 13.5 9 14.8M36 11h6.5c0 8.5-3.8 13.5-9 14.8" fill="none" stroke="#ffd859" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M20 31.5h8v6.5h-8z" fill="#d98214" ${$p}/>
    <path d="M13.5 38h21l2 5h-25z" fill="url(#${e}g)" ${$p}/>
    <path d="M11.5 7h25v12.5c0 8.8-5.4 14.2-12.5 15-7.1-.8-12.5-6.2-12.5-15z" fill="url(#${e}g)" ${$p}/>
    <path d="M15 9.5h4.2v10c0 5.8 1.4 9.5 3.8 11.8-5.2-1.2-8-5.5-8-11.8z" fill="#fff9cc" opacity=".68"/>
    <polygon points="24,12.5 29.2,19 24,25.5 18.8,19" fill="url(#${e}b)" stroke="#261309" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M24 14.5l2.5 4.5-2.5 1.5-2.5-1.5z" fill="#d4fcff"/>
    <path d="M24 2.5l1.3 2.7 2.9.4-2.1 2 .5 2.8-2.6-1.4-2.6 1.4.5-2.8-2.1-2 2.9-.4z" fill="#fff7b8" stroke="#9e5406" stroke-width="1"/>`,e),gift:(e=30)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}p" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ff88b8"/><stop offset="1" stop-color="#bf1b60"/>
      </linearGradient>
      <linearGradient id="${e}l" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffb0d0"/><stop offset="1" stop-color="#e0347a"/>
      </linearGradient>
      <linearGradient id="${e}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff3a6"/><stop offset="1" stop-color="#d98714"/>
      </linearGradient>
    </defs>
    <rect x="8" y="20" width="32" height="22" rx="3.5" fill="url(#${e}p)" ${$p}/>
    <path d="M11 22h5v18h-5z" fill="#ffa8cc" opacity=".38"/>
    <rect x="5.5" y="14" width="37" height="7.5" rx="2.8" fill="url(#${e}l)" ${$p}/>
    <rect x="20.5" y="14" width="7" height="28" fill="url(#${e}g)" ${$p}/>
    <path d="M24 14.5c-4-7.8-13-8.5-11.8-2.4 1 4.2 11.8 2.4 11.8 2.4zm0 0c4-7.8 13-8.5 11.8-2.4-1 4.2-11.8 2.4-11.8 2.4z" fill="url(#${e}g)" ${$p}/>
    <circle cx="24" cy="14" r="3" fill="#fff2a6" ${$p}/>
    <path d="M39 4.5l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1zM9 4l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z" fill="#fff5a8"/>`,e),quest:(e=30)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}p" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffbeb"/><stop offset="1" stop-color="#e8cc96"/>
      </linearGradient>
      <linearGradient id="${e}r" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#b86b12"/>
      </linearGradient>
    </defs>
    <rect x="10" y="7" width="28" height="33" rx="3" fill="url(#${e}p)" ${$p}/>
    <rect x="6.5" y="5" width="35" height="5.5" rx="2.7" fill="url(#${e}r)" ${$p}/>
    <rect x="6.5" y="37.5" width="35" height="5.5" rx="2.7" fill="url(#${e}r)" ${$p}/>
    <path d="M14.5 17.5l2.6 2.6 5.2-5.4M14.5 26.5l2.6 2.6 5.2-5.4" fill="none" stroke="#1e9e54" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M25.5 17.5h8M25.5 26.5h6.5M15 33.5h11" stroke="#b5894a" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="35.5" cy="34.5" r="6" fill="#e0342d" ${$p}/>
    <path d="M35.5 31.2l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="#ffe885"/>`,e),shop:(e=32)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffd573"/><stop offset="1" stop-color="#a85c11"/>
      </linearGradient>
      <linearGradient id="${e}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8cf4ff"/><stop offset="1" stop-color="#14638f"/>
      </linearGradient>
    </defs>
    <rect x="8.5" y="18" width="31" height="23.5" rx="3" fill="url(#${e}w)" ${$p}/>
    <rect x="12.5" y="21.5" width="23" height="14" rx="2" fill="url(#${e}g)" stroke="#5c3008" stroke-width="1.4"/>
    <circle cx="19.5" cy="29" r="4.2" fill="#ffd447" stroke="#7a4604" stroke-width="1.3"/>
    <polygon points="29,24.5 33,28.5 29,33.5 25,28.5" fill="#ff5ca8" stroke="#6b0f3b" stroke-width="1.2"/>
    <rect x="6.5" y="38.5" width="35" height="4.5" rx="2" fill="#ffd97d" ${$p}/>
    <path d="M5.5 11.5L9.5 6h29l4 5.5v5.5c0 2.4-2 4.2-4.4 4.2-2.2 0-4-1.5-4.3-3.5-.4 2-2.1 3.5-4.4 3.5s-4-1.5-4.4-3.5c-.4 2-2.1 3.5-4.4 3.5s-4-1.5-4.4-3.5c-.3 2-2.1 3.5-4.3 3.5-2.4 0-4.4-1.8-4.4-4.2z" fill="#fff5e0" ${$p}/>
    <path d="M9.5 6h6l-1.5 11.2c0 2-1.8 3.6-4.2 3.6-2.4 0-4.3-1.8-4.3-4.2v-5.1zM21.2 6h5.6l.6 11.2c0 2-1.5 3.6-3.4 3.6s-3.4-1.6-3.4-3.6zM32.5 6h6l4 5.5v5.1c0 2.4-1.9 4.2-4.3 4.2-2.4 0-4.2-1.6-4.2-3.6z" fill="#e83c38" stroke="#261309" stroke-width="1.4" stroke-linejoin="round"/>`,e),gear:(e=28)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}m" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f2fbff"/><stop offset=".5" stop-color="#9ec0d4"/><stop offset="1" stop-color="#4e6f85"/>
      </linearGradient>
      <radialGradient id="${e}c" cx="35%" cy="30%" r="70%">
        <stop offset="0" stop-color="#b8fbff"/><stop offset=".5" stop-color="#2cb8f0"/><stop offset="1" stop-color="#0a4a78"/>
      </radialGradient>
    </defs>
    <path d="M20.5 4h7l1.2 4.8 4 1.7 4.3-2.6 4.9 4.9-2.6 4.3 1.7 4 4.8 1.2v7l-4.8 1.2-1.7 4 2.6 4.3-4.9 4.9-4.3-2.6-4 1.7L27.5 44h-7l-1.2-4.8-4-1.7-4.3 2.6-4.9-4.9 2.6-4.3-1.7-4L2.2 25.7v-7L7 17.5l1.7-4-2.6-4.3 4.9-4.9 4.3 2.6 4-1.7z" transform="scale(.92) translate(2 2)" fill="url(#${e}m)" ${em}/>
    <circle cx="24" cy="24" r="11.2" fill="#ffd666" ${em}/>
    <circle cx="24" cy="24" r="7.4" fill="url(#${e}c)" ${em}/>
    <ellipse cx="21.8" cy="21.5" rx="2.4" ry="1.4" transform="rotate(-30 21.8 21.5)" fill="#fff" opacity=".85"/>`,e),breed:(e=44)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}f1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe785"/><stop offset=".5" stop-color="#ff9436"/><stop offset="1" stop-color="#d43d1a"/>
      </linearGradient>
      <linearGradient id="${e}f2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#c4f7ff"/><stop offset=".5" stop-color="#45b6ff"/><stop offset="1" stop-color="#1256a8"/>
      </linearGradient>
      <linearGradient id="${e}h" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ff9ec4"/><stop offset="1" stop-color="#e01e68"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="18" fill="#ffb8e6" opacity=".18"/>
    <path d="M9 24C7 14 15 6.5 26.5 8.5c2.8.5 5 2 6.2 3.8-4.5 2.5-9.5 1.8-13.5-.5-4.2-2.2-7 1.5-6.5 6.2L8 21.5z" fill="url(#${e}f1)" ${$p}/>
    <path d="M8.5 21.5 3.5 26l6.2 1.2z" fill="#ffba52" ${$p}/>
    <circle cx="28.5" cy="10.8" r="1.4" fill="#1e110c"/>
    <path d="M39 24c2 10-6 17.5-17.5 15.5-2.8-.5-5-2-6.2-3.8 4.5-2.5 9.5-1.8 13.5.5 4.2 2.2 7-1.5 6.5-6.2L40 26.5z" fill="url(#${e}f2)" ${em}/>
    <path d="M39.5 26.5 44.5 22l-6.2-1.2z" fill="#7ce2ff" ${em}/>
    <circle cx="19.5" cy="37.2" r="1.4" fill="#081d2b"/>
    <path d="M24 31.5s-8.5-5-8.5-11c0-3.6 3-6 5.8-5.4 1.4.3 2.2 1.1 2.7 2.1.5-1 1.3-1.8 2.7-2.1 2.8-.6 5.8 1.8 5.8 5.4 0 6-8.5 11-8.5 11z" fill="url(#${e}h)" ${$p}/>
    <ellipse cx="21" cy="18.2" rx="2" ry="1.1" transform="rotate(-25 21 18.2)" fill="#fff" opacity=".8"/>
    <path d="M38 8l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1zM9 34l.9 1.8 1.8.9-1.8.9-.9 1.8-.9-1.8-1.8-.9 1.8-.9z" fill="#fff4a3"/>`,e),boss:(e=44)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}s" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9d4e8"/><stop offset="1" stop-color="#5d7b94"/>
      </linearGradient>
      <linearGradient id="${e}h" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff099"/><stop offset="1" stop-color="#c9740c"/>
      </linearGradient>
      <linearGradient id="${e}b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ff6b57"/><stop offset=".55" stop-color="#b81d2a"/><stop offset="1" stop-color="#590918"/>
      </linearGradient>
    </defs>
    <path d="M7 6l4.5 1L38 33.5l-3.5 3.5L8 10.5z" fill="url(#${e}s)" ${em}/>
    <path d="M41 6l-4.5 1L10 33.5l3.5 3.5L40 10.5z" fill="url(#${e}s)" ${em}/>
    <path d="M32 38.5l7.5-7.5M37 36.5l4.5 4.5M16 38.5l-7.5-7.5M11 36.5l-4.5 4.5" stroke="#ffd447" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M15 18C9 15 5.5 9.5 7 5.5c2.8 3.2 6.5 5.5 10.8 6.5zM33 18c6-3 9.5-8.5 8-12.5-2.8 3.2-6.5 5.5-10.8 6.5z" fill="url(#${e}h)" ${$p}/>
    <path d="M24 12c-8 0-12.5 5.2-12.5 12.2 0 4.2 2 6.8 4.2 8.2L17 38l3.5-2.8 3.5 2.8 3.5-2.8L31 38l1.3-5.6c2.2-1.4 4.2-4 4.2-8.2C36.5 17.2 32 12 24 12z" fill="url(#${e}b)" ${$p}/>
    <path d="M17.5 15.5c3-1.5 10-1.5 13 0" fill="none" stroke="#ffad9e" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
    <polygon points="15.5,23 22,25.2 17,28.2" fill="#fff275" stroke="#261309" stroke-width="1.1" stroke-linejoin="round"/>
    <polygon points="32.5,23 26,25.2 31,28.2" fill="#fff275" stroke="#261309" stroke-width="1.1" stroke-linejoin="round"/>
    <polygon points="24,15 26.5,19.5 24,22 21.5,19.5" fill="#ffd859"/>`,e),equip:(e=44)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#f5b82e"/><stop offset="1" stop-color="#a86208"/>
      </linearGradient>
      <linearGradient id="${e}e" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#62f5b8"/><stop offset="1" stop-color="#0b6e4f"/>
      </linearGradient>
    </defs>
    <path d="M11 16C5.5 13 3 15 4.5 19.5c-2 .8-2 3.5.8 4.8-1 2.2.8 4.2 4.2 4.2L13 26zM37 16c5.5-3 8-1 6.5 3.5 2 .8 2 3.5-.8 4.8 1 2.2-.8 4.2-4.2 4.2L35 26z" fill="#eef9ff" ${em}/>
    <path d="M24 5.5l14.5 5.2v11.8c0 10-6.4 16.5-14.5 20-8.1-3.5-14.5-10-14.5-20V10.7z" fill="url(#${e}g)" ${em}/>
    <path d="M24 9.5l10.5 3.8v9c0 7.4-4.5 12.2-10.5 15-6-2.8-10.5-7.6-10.5-15v-9z" fill="url(#${e}e)" stroke="#083b2a" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M24 9.5v27.8c-6-2.8-10.5-7.6-10.5-15v-9z" fill="#fff" opacity=".16"/>
    <polygon points="24,15 29.2,22.5 24,30.5 18.8,22.5" fill="#ff4785" stroke="#4a0720" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="24,16.8 27,22.5 24,24.5 21,22.5" fill="#ffb8d4"/>`,e),dex:(e=44)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}p" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#e8d3a2"/>
      </linearGradient>
      <linearGradient id="${e}f" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff099"/><stop offset=".5" stop-color="#ff9d2e"/><stop offset="1" stop-color="#d9411e"/>
      </linearGradient>
    </defs>
    <path d="M4.5 13.5h39v26.5h-39z" rx="3" fill="#b8252a" ${$p}/>
    <path d="M6.5 10.5c6.8-2.2 13-1 17.5 2.8 4.5-3.8 10.7-5 17.5-2.8v25.5c-6.8-2.2-13-1-17.5 2.8-4.5-3.8-10.7-5-17.5-2.8z" fill="url(#${e}p)" ${$p}/>
    <path d="M24 13.3v25.5" stroke="#8c6230" stroke-width="1.8"/>
    <path d="M21.5 38l2.5-1.5 2.5 1.5v7l-2.5-1.8-2.5 1.8z" fill="#ff3b5c" stroke="#590a18" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M10.5 18h9M10.5 23h8M10.5 28h9" stroke="#b8945e" stroke-width="2" stroke-linecap="round"/>
    <path d="M27 24.5c3-5.5 9.2-6 12.2-1.2-3 4.8-9.2 4.2-12.2 1.2zm12.2-1.2 3.2-2.8v5.6z" fill="url(#${e}f)" stroke="#5c1f06" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="30.5" cy="23.5" r="1.1" fill="#261309"/>
    <path d="M33 7.5l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1zM15 5.5l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z" fill="#fff3a1"/>`,e),foodTag:(e=20)=>Qp(`
    <path d="M4 13h16c-.6 4.5-4 7.5-8 7.5S4.6 17.5 4 13z" fill="#ffca47" stroke="#3b1e08" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="9" cy="10" r="2.6" fill="#ff7a4d" stroke="#3b1e08" stroke-width="1.3"/>
    <circle cx="14.5" cy="9.5" r="2.8" fill="#5ce085" stroke="#3b1e08" stroke-width="1.3"/>
    <circle cx="12" cy="7" r="2.4" fill="#ff8fb8" stroke="#3b1e08" stroke-width="1.3"/>`,e,`hub-ico`),fishTag:(e=20)=>Qp(`
    <path d="M2.5 12c3.5-5.5 10.5-6.2 14.5-1.5L21.5 7v10L17 13.5C13 18.2 6 17.5 2.5 12z" fill="#4cc3ff" stroke="#072236" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M9 7.5l3-3.5 1.5 3.5z" fill="#ffd859" stroke="#072236" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="7.5" cy="11.2" r="1.3" fill="#072236"/><circle cx="7.8" cy="10.9" r=".45" fill="#fff"/>`,e,`hub-ico`),plusFood:(e=28)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#e08b14"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="17" fill="url(#${e}g)" ${$p}/>
    <circle cx="24" cy="24" r="13.5" fill="none" stroke="#fff9d2" stroke-width="1.5" opacity=".65"/>
    <path d="M24 15v18M15 24h18" stroke="#4a2600" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M24 15v18M15 24h18" stroke="#fffdf0" stroke-width="2.4" stroke-linecap="round"/>`,e),plusEgg:(e=28)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}e" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f3e6ff"/><stop offset=".6" stop-color="#b985ff"/><stop offset="1" stop-color="#6b38c9"/>
      </linearGradient>
    </defs>
    <path d="M22 6C31.5 6 37 22.5 37 30c0 8.5-6.6 14-15 14S7 38.5 7 30C7 22.5 12.5 6 22 6z" fill="url(#${e}e)" ${em}/>
    <circle cx="16.5" cy="25" r="3.6" fill="#ff94c2" opacity=".85"/>
    <circle cx="26" cy="32" r="4.2" fill="#7ce2ff" opacity=".85"/>
    <circle cx="35.5" cy="14.5" r="8.5" fill="#ffd647" ${$p}/>
    <path d="M35.5 10.5v8M31.5 14.5h8" stroke="#3b1e00" stroke-width="2.8" stroke-linecap="round"/>`,e),tank:(e=28)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9cf6ff"/><stop offset=".5" stop-color="#28a8e0"/><stop offset="1" stop-color="#0b4f7c"/>
      </linearGradient>
      <linearGradient id="${e}r" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff0a6"/><stop offset="1" stop-color="#c97d12"/>
      </linearGradient>
    </defs>
    <path d="M10 11h28c4 4.5 6 10 5.5 16-.6 8.5-7.5 14.5-19.5 14.5S5.1 35.5 4.5 27C4 21 6 15.5 10 11z" fill="url(#${e}w)" ${em}/>
    <path d="M11 16c6-2 19-2 26 0" fill="none" stroke="#d9fbff" stroke-width="2" stroke-linecap="round" opacity=".75"/>
    <rect x="9" y="7" width="30" height="5" rx="2.5" fill="url(#${e}r)" ${em}/>
    <path d="M13 26c2.6-4.2 7.8-4.5 10.6-.8L27 22v7l-3.4-3.2C20.8 29.5 15.6 29.2 13 26z" fill="#ffd04d" stroke="#3b1e08" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M35 32.5c-2.2-3.5-6.5-3.8-9-.6L23 29.2v5.8l3-2.6c2.5 3.2 6.8 3 9 .1z" fill="#ff78a8" stroke="#3b0d20" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M11 23c-.5 5 2 9.5 6 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>`,e),account:(e=28)=>Zp(e=>`
    <defs>
      <linearGradient id="${e}b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7ce8ff"/><stop offset="1" stop-color="#14649c"/>
      </linearGradient>
      <linearGradient id="${e}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff2a6"/><stop offset="1" stop-color="#cf8110"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="25" r="18" fill="url(#${e}b)" ${em}/>
    <circle cx="24" cy="21" r="6.5" fill="#fff3d6" ${em}/>
    <path d="M12.5 38.5c1.8-6.2 6.2-9.5 11.5-9.5s9.7 3.3 11.5 9.5" fill="#ffd659" ${em}/>
    <path d="M15 11.5l2.5-6 6.5 4.2 6.5-4.2 2.5 6z" fill="url(#${e}g)" ${$p}/>`,e)},im={swords:(e=16)=>Qp(`<path d="M4 20l4.5-1.5L20 7V4h-3L5.5 15.5z" fill="#eef6fc" stroke="#261309" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 4h3l11.5 11.5L20 20l-4.5-1.5L4 7z" fill="#c9dfee" stroke="#261309" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 14l5 5M19 14l-5 5" stroke="#ffd23a" stroke-width="2.4" stroke-linecap="round"/>`,e,`i-sw`),medal:(e=18)=>Qp(`<path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z" fill="#ea3e48"/><circle cx="12" cy="14.5" r="7.5" fill="#d99416" stroke="#4f2d00" stroke-width="1.4"/><circle cx="12" cy="14.5" r="5.5" fill="#ffe473"/><path d="M12 10.5l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#c77606"/>`,e,`i-medal`),ticket:(e=18)=>Qp(`<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5z" fill="#ffa447" stroke="#4f2600" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 6v12" stroke="#4f2600" stroke-width="1.4" stroke-dasharray="2.2 2.2"/><path d="M14.5 9l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" fill="#fff6c4"/>`,e,`i-medal`),deco:(e=16)=>Qp(`<path d="M3 12c3.2-5 9.5-5.5 13-1.2L20.5 7v10L16 13.2C12.5 17.5 6.2 17 3 12z" fill="#ff9466" stroke="#2b1408" stroke-width="1.5" stroke-linejoin="round"/><circle cx="7.5" cy="11.3" r="1.2" fill="#2b1408"/>`,e),food:(e=16)=>Qp(`<path d="M17.5 7.5C12 5.2 6 8.2 5.8 14c-.2 3.4 2.6 5.6 5.8 4.8l-1-2.4c-1.7 0-2.7-1-2.5-2.6.3-3 4.4-4.8 8.4-3.4 1.4.5 2.5-.6 1-2.9z" fill="#ff8f5c" stroke="#2b1408" stroke-width="1.5" stroke-linejoin="round"/><circle cx="15.8" cy="8.8" r="1.1" fill="#2b1408"/>`,e),chest:(e=16)=>Qp(`<rect x="3" y="10" width="18" height="10" rx="2" fill="#9c5a25" stroke="#2b1408" stroke-width="1.5"/><path d="M3 11c0-4.5 3.5-7 9-7s9 2.5 9 7z" fill="#e08b3a" stroke="#2b1408" stroke-width="1.5"/><rect x="3" y="9.5" width="18" height="2.6" fill="#ffd659" stroke="#2b1408" stroke-width="1.2"/><rect x="10" y="8.5" width="4" height="5" rx="1" fill="#fff0a6" stroke="#2b1408" stroke-width="1.2"/>`,e),pet:(e=16)=>Qp(`<ellipse cx="12" cy="15.5" rx="5.2" ry="4.2" fill="#ff8fb8" stroke="#2b1408" stroke-width="1.5"/><circle cx="6" cy="10" r="2.2" fill="#ffb3d1" stroke="#2b1408" stroke-width="1.4"/><circle cx="10" cy="7" r="2.2" fill="#ffb3d1" stroke="#2b1408" stroke-width="1.4"/><circle cx="14" cy="7" r="2.2" fill="#ffb3d1" stroke="#2b1408" stroke-width="1.4"/><circle cx="18" cy="10" r="2.2" fill="#ffb3d1" stroke="#2b1408" stroke-width="1.4"/>`,e),bg:(e=16)=>Qp(`<rect x="2.5" y="4" width="19" height="16" rx="3" fill="#2994d4" stroke="#082233" stroke-width="1.5"/><circle cx="8" cy="9" r="2.2" fill="#ffe47a"/><path d="M3 17.5c3-3 6-3 9-.5s5.5 2 9-.5V19a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19z" fill="#46d18f"/>`,e),dna:(e=16)=>Qp(`<path d="M12 20s-7-4.2-7-9.5C5 7.2 7.6 5 10 5.6c1.1.3 1.7.9 2 1.7.3-.8.9-1.4 2-1.7 2.4-.6 5 1.6 5 4.9 0 5.3-7 9.5-7 9.5z" fill="#ff6699" stroke="#3b0d20" stroke-width="1.5" stroke-linejoin="round"/>`,e),egg:(e=16)=>Qp(`<path d="M12 2.5C17.2 2.5 20 11.5 20 15.5c0 4.5-3.6 7-8 7s-8-2.5-8-7C4 11.5 6.8 2.5 12 2.5z" fill="#f5ebff" stroke="#7c4dff" stroke-width="1.7"/><circle cx="9.5" cy="13" r="2.2" fill="#ff85b8"/><circle cx="14.5" cy="16.5" r="2.6" fill="#6ecbff"/>`,e),bolt:(e=15)=>Qp(`<path d="M13.8 2L5 13h5.8L9 22l10-11.5h-5.8z" fill="#ffd647" stroke="#6e3f00" stroke-width="1.4" stroke-linejoin="round"/>`,e),eye:(e=15)=>Qp(`<path d="M2 12c2.5-4.5 6-6.8 10-6.8S19.5 7.5 22 12c-2.5 4.5-6 6.8-10 6.8S4.5 16.5 2 12z" fill="#bfeaff" stroke="#082638" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.4" fill="#0d5b8c"/><circle cx="13" cy="11" r="1.1" fill="#fff"/>`,e),crown:(e=16)=>Qp(`<path d="M3 18L5 7.5l4.5 4L12 5.5l2.5 6 4.5-4L21 18z" fill="#ffd54f" stroke="#5c3500" stroke-width="1.5" stroke-linejoin="round"/><rect x="4" y="17.5" width="16" height="2.6" rx="1" fill="#e69a17" stroke="#5c3500" stroke-width="1.2"/>`,e),rank:(e=16)=>Qp(`<rect x="3" y="12" width="5" height="8" rx="1" fill="#8fd4ff" stroke="#082638" stroke-width="1.4"/><rect x="9.5" y="6" width="5" height="14" rx="1" fill="#ffd647" stroke="#4a2800" stroke-width="1.4"/><rect x="16" y="9.5" width="5" height="10.5" rx="1" fill="#ffb07a" stroke="#3b1b08" stroke-width="1.4"/>`,e),calendar:(e=16)=>Qp(`<rect x="3" y="5" width="18" height="16" rx="2.5" fill="#fff6e0" stroke="#3b1e08" stroke-width="1.5"/><path d="M3 9.5h18" stroke="#3b1e08" stroke-width="1.4"/><rect x="3" y="5" width="18" height="4.5" rx="2" fill="#ff6b57" stroke="#3b1e08" stroke-width="1.4"/><path d="M8 3v3.5M16 3v3.5" stroke="#3b1e08" stroke-width="1.8" stroke-linecap="round"/><path d="M8.5 15l2.3 2.3 4.8-4.8" fill="none" stroke="#1e9e54" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,e),user:(e=15)=>Qp(`<circle cx="12" cy="8" r="4.2" fill="#ffe699" stroke="#2b1600" stroke-width="1.5"/><path d="M4.5 20.5c1.5-4.8 4.4-7.2 7.5-7.2s6 2.4 7.5 7.2z" fill="#5cc8ff" stroke="#082436" stroke-width="1.5" stroke-linejoin="round"/>`,e),cloud:(e=15)=>Qp(`<path d="M6.5 18.5h11a4.2 4.2 0 0 0 .6-8.3A5.8 5.8 0 0 0 7 8.8a4.6 4.6 0 0 0-.5 9.7z" fill="#8fe6ff" stroke="#08283b" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 10.5v5.5M9.6 13l2.4-2.5 2.4 2.5" fill="none" stroke="#08283b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,e),skip:(e=15)=>Qp(`<polygon points="3,5 12,12 3,19" fill="#ffe066" stroke="#4a2600" stroke-width="1.5" stroke-linejoin="round"/><polygon points="11,5 20,12 11,19" fill="#ffe066" stroke="#4a2600" stroke-width="1.5" stroke-linejoin="round"/><rect x="19.5" y="5" width="2.4" height="14" rx="1" fill="#fff3b0" stroke="#4a2600" stroke-width="1.1"/>`,e),wave:(e=15)=>Qp(`<path d="M2 13c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5 0M2 18c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5 0" fill="none" stroke="#7ce6ff" stroke-width="2" stroke-linecap="round"/>`,e)},am={mu:`<path d="M12 2.5l2.5 4.2h-5z" fill="currentColor"/><path d="M4.5 15.5a7.5 7.5 0 0 1 15 0v3.8l-3-1.2-2.2 2.4h-4.6L7.5 18l-3 1.3z"/><circle cx="12" cy="13.2" r="2" fill="#fff" opacity=".75"/>`,giap:`<path d="M12 2.5l8 3.2v5.8c0 5.2-3.5 9.2-8 11.2-4.5-2-8-6-8-11.2V5.7z"/><path d="M12 6v13M7.5 10.2h9" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`,vukhi:`<path d="M12 3v18M8 5.5v4a4 4 0 0 0 8 0v-4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><polygon points="12,1.5 14.2,5 9.8,5"/><polygon points="8,3.5 9.6,6.2 6.4,6.2"/><polygon points="16,3.5 17.6,6.2 14.4,6.2"/>`,bua:`<circle cx="12" cy="4.8" r="2.4" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="12,7.8 18.5,14.2 12,21.5 5.5,14.2"/><circle cx="12" cy="14.4" r="2.2" fill="#fff" opacity=".65"/>`,canh:`<path d="M11.5 14.5C8.5 7 3.8 4.5 1.2 5.8c1.8 2.2 2 5 4 6.2-2 .2-3 1.8-2.8 3.2 2.8 1 6.2.4 9.1-.7z"/><path d="M12.5 14.5c3-7.5 7.7-10 10.3-8.7-1.8 2.2-2 5-4 6.2 2 .2 3 1.8 2.8 3.2-2.8 1-6.2.4-9.1-.7z"/>`,pet:`<ellipse cx="12" cy="15.2" rx="4.8" ry="4"/><circle cx="6.2" cy="9.8" r="2.1"/><circle cx="10" cy="6.8" r="2.1"/><circle cx="14" cy="6.8" r="2.1"/><circle cx="17.8" cy="9.8" r="2.1"/>`},om={feed:()=>Zp(e=>`
    <defs><linearGradient id="${e}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd06b"/><stop offset="1" stop-color="#e05822"/></linearGradient></defs>
    <path d="M6.5 26c4.5-9 15.5-11 24.5-4.2l7-5.8v16l-7-5.8C22 33 11 31 6.5 26z" fill="url(#${e}a)" ${$p}/>
    <circle cx="14" cy="23.5" r="2.3" fill="#261309"/><circle cx="14.6" cy="22.9" r=".8" fill="#fff"/>
    <circle cx="36" cy="10" r="3" fill="#ffd859" ${$p}/><circle cx="29.5" cy="6.5" r="2.4" fill="#ff945e" ${$p}/>`,32),coin:()=>Zp(e=>`
    <defs><radialGradient id="${e}c" cx="35%" cy="30%" r="72%"><stop offset="0" stop-color="#fff8c4"/><stop offset=".5" stop-color="#ffd042"/><stop offset="1" stop-color="#c47d0c"/></radialGradient></defs>
    <circle cx="24" cy="24" r="16.5" fill="url(#${e}c)" ${$p}/>
    <circle cx="24" cy="24" r="12" fill="none" stroke="#b87209" stroke-width="2"/>
    <path d="M16.5 24c2.8-4.5 8.5-4.8 11.5 0-3 4.8-8.7 4.5-11.5 0zm11.5 0l4.2-3.2v6.4z" fill="#b87209"/>`,32),win:()=>rm.boss(32),breed:()=>rm.breed(32),enh:()=>Zp(e=>`
    <defs><linearGradient id="${e}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0f8ff"/><stop offset=".5" stop-color="#8eb6d4"/><stop offset="1" stop-color="#406380"/></linearGradient></defs>
    <path d="M10 38L28 20" stroke="#8f5824" stroke-width="6" stroke-linecap="round"/>
    <path d="M10 38L28 20" stroke="#c98542" stroke-width="3" stroke-linecap="round"/>
    <rect x="21" y="6" width="19" height="12" rx="2.8" transform="rotate(45 30.5 12)" fill="url(#${e}h)" ${em}/>
    <path d="M12 10l2.2-4.8 2.2 4.8 4.8 2.2-4.8 2.2-2.2 4.8-2.2-4.8-4.8-2.2z" fill="#ffe066" stroke="#9e5a06" stroke-width="1"/>`,32),tower:(e=32)=>Zp(e=>`
    <defs><linearGradient id="${e}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset="1" stop-color="#cca366"/></linearGradient></defs>
    <rect x="14" y="27" width="20" height="16" fill="url(#${e}w)" ${$p}/>
    <path d="M10 28L24 19l14 9z" fill="#e04832" ${$p}/>
    <rect x="16.5" y="14" width="15" height="9" fill="url(#${e}w)" ${$p}/>
    <path d="M12.5 15.5L24 5.5l11.5 10z" fill="#f05a3e" ${$p}/>
    <circle cx="24" cy="4.5" r="2.2" fill="#ffe266" ${$p}/>
    <path d="M21 43v-7.5a3 3 0 0 1 6 0V43z" fill="#593214" ${$p}/>
    <rect x="21.5" y="17" width="5" height="4.5" rx="1.5" fill="#70dcff" stroke="#261309" stroke-width="1.2"/>`,e),arena:()=>rm.arena(32),all:()=>rm.gift(38)},sm={thuong:{name:`Thường`,color:`#9aa8b0`,coin:3},hiem:{name:`Hiếm`,color:`#3fa9ff`,coin:6},suthi:{name:`Sử thi`,color:`#b06bff`,coin:12},huyen:{name:`Huyền thoại`,color:`#ffb81a`,coin:20}},cm={cavang:{name:`Cá Vàng`,rar:`thuong`,price:{coins:600},s:.62,desc:`Cá vàng đuôi voan trong bể kính`,g:{sp:`round`,c1:`#ff8a2a`,c2:`#ffd25a`,fc:`#ffd9a8`,fc2:`#ff8a2a`,pattern:`gradient`,fin:3,fat:1.18,frays:1}},baymau:{name:`Cá Bảy Màu`,rar:`thuong`,price:{coins:500},s:.5,desc:`Cá guppy, đuôi xòe nhiều màu`,g:{sp:`small`,c1:`#a8d8ff`,c2:`#6aa6d8`,fc:`#ff4fa3`,fc2:`#ffb12e`,fspots:1,pattern:`plain`,fin:5,fat:.85}},cahe:{name:`Cá Hề`,rar:`thuong`,price:{coins:700},s:.58,desc:`Cá hề sống trong hải quỳ`,g:{sp:`bong`,c1:`#ff7a10`,c2:`#ffffff`,fc:`#ff8a1a`,pattern:`bands`,fin:0,fat:1}},neon:{name:`Đàn Cá Neon`,rar:`thuong`,price:{coins:800},s:.34,school:3,desc:`Cá neon bơi thành đàn, sọc xanh phát sáng`,g:{sp:`slim`,c1:`#e6eef6`,c2:`#25e3ff`,c3:`#ff3a4a`,fc:`#e8f0f8`,pattern:`neon`,fin:1,fat:.9}},canoc:{name:`Cá Nóc`,rar:`thuong`,price:{coins:900},s:.6,desc:`Cá nóc phồng tròn khi giật mình`,g:{sp:`noc`,c1:`#f2c44a`,c2:`#fff3b0`,fc:`#f2c44a`,pattern:`spots`,fin:0,fat:1.2}},betta:{name:`Cá Xiêm`,rar:`hiem`,price:{gems:20},s:.56,desc:`Cá xiêm đá, vây xòe như dải lụa`,g:{sp:`betta`,c1:`#2a46ff`,c2:`#1b2a9a`,fc:`#3d5bff`,fc2:`#e0245a`,frays:1,pattern:`gradient`,fin:4,fat:.9}},koi:{name:`Cá Koi`,rar:`hiem`,price:{gems:25},s:.78,desc:`Cá koi Kohaku ở hồ sân vườn`,g:{sp:`koi`,c1:`#fbf8f2`,c2:`#e8402e`,fc:`#fff4ee`,pattern:`koi`,fin:0,fat:1}},thantien:{name:`Cá Thần Tiên`,rar:`hiem`,price:{gems:22},s:.62,desc:`Cá ông tiên vây dài trong bể thủy sinh`,g:{sp:`than`,c1:`#eef2f6`,c2:`#2a2430`,fc:`#dfe6ec`,pattern:`vstripes`,fin:2,fat:.95}},hongket:{name:`Cá Hồng Két`,rar:`hiem`,price:{gems:18},s:.66,desc:`Cá hồng két tròn trịa, miệng chúm chím`,g:{sp:`round`,c1:`#ff5a2a`,c2:`#ffb37a`,fc:`#ff7a3a`,pattern:`gradient`,fin:0,fat:1.3}},cadia:{name:`Cá Dĩa`,rar:`suthi`,price:{gems:45},s:.7,desc:`Cá dĩa tròn như chiếc đĩa, vân xanh ngọc`,g:{sp:`disc`,c1:`#c4502a`,c2:`#4fe0e8`,fc:`#d9603a`,pattern:`wavy`,fin:0,fat:1.05,eye:`#e8402e`}},lahan:{name:`Cá La Hán`,rar:`suthi`,price:{gems:50},s:.74,desc:`Cá la hán gù đầu, đốm đen may mắn`,g:{sp:`bong`,c1:`#e8305a`,c2:`#ff8fa6`,fc:`#e8405e`,pattern:`flower`,fin:1,fat:1.05,hump:`#ff9ab0`}},cangua:{name:`Cá Ngựa`,rar:`suthi`,price:{gems:40},s:.62,desc:`Cá ngựa cuộn đuôi, bơi đứng thẳng`,g:{sp:`ngua`,c1:`#ffb43a`,c2:`#ff7a2a`}}};Object.assign(cm,{mun:{name:`Cá Mún`,rar:`thuong`,lai:!0,s:.5,desc:`Cá mún vàng đỏ, hiền và dễ nuôi`,g:{sp:`small`,c1:`#ffcf3a`,c2:`#ff3a2a`,fc:`#ff5a2a`,pattern:`gradient`,fin:0,fat:1.05}},hobarb:{name:`Cá Hổ`,rar:`thuong`,lai:!0,s:.52,desc:`Cá hổ vàng sọc đen, vây đỏ`,g:{sp:`bong`,c1:`#ffcf6a`,c2:`#1d1a1a`,fc:`#ff3a2a`,pattern:`vstripes`,fin:0,fat:.95}},sacgam:{name:`Cá Sặc Gấm`,rar:`thuong`,lai:!0,s:.55,desc:`Cá sặc gấm sọc cam xanh óng ánh`,g:{sp:`than`,c1:`#ff7a3a`,c2:`#3a8aff`,fc:`#ff9a5a`,fc2:`#3a8aff`,pattern:`vstripes`,fin:1,fat:.95}},duoikiem:{name:`Cá Đuôi Kiếm`,rar:`thuong`,lai:!0,s:.55,desc:`Cá đuôi kiếm đỏ, vây đuôi nhọn dài`,g:{sp:`small`,c1:`#ff4a2a`,c2:`#ffb07a`,fc:`#ff3a1a`,fc2:`#1d1a1a`,pattern:`gradient`,fin:1,fat:.9}},buom:{name:`Cá Bướm`,rar:`hiem`,lai:!0,s:.62,desc:`Cá bướm vàng chanh của rạn san hô`,g:{sp:`disc`,c1:`#ffe03a`,c2:`#ffffff`,fc:`#ffd21a`,pattern:`gradient`,fin:2,fat:.95}},phuonghoang:{name:`Cá Phượng Hoàng`,rar:`hiem`,lai:!0,s:.56,desc:`Cá phượng hoàng vàng xanh, vây hồng`,g:{sp:`round`,c1:`#ffd25a`,c2:`#3fb8ff`,fc:`#ff5a8a`,fc2:`#3fb8ff`,pattern:`spots`,fin:2,fat:1}},alixanh:{name:`Cá Ali Xanh`,rar:`hiem`,lai:!0,s:.6,desc:`Cá ali xanh điện, sọc đậm`,g:{sp:`slim`,c1:`#2a6aff`,c2:`#7ad8ff`,fc:`#3a7aff`,fc2:`#0a1a6a`,pattern:`vstripes`,fin:1,fat:1.15}},xiemvang:{name:`Cá Xiêm Hoàng Kim`,rar:`suthi`,lai:!0,s:.58,desc:`Cá xiêm vàng óng, vây lụa xòe rộng`,g:{sp:`betta`,c1:`#ffd23a`,c2:`#fff1a0`,fc:`#ffe9a0`,fc2:`#ff9a2a`,frays:1,pattern:`gradient`,fin:4,fat:.9}},cauvong:{name:`Cá Cầu Vồng`,rar:`suthi`,lai:!0,s:.6,desc:`Cá cầu vồng xanh vàng đổi màu theo ánh sáng`,g:{sp:`slim`,c1:`#4fa8ff`,c2:`#ffcf3a`,fc:`#ff6a3a`,fc2:`#ffcf3a`,pattern:`gradient`,fin:5,fat:1.15}},rongkim:{name:`Cá Rồng Kim`,rar:`huyen`,lai:!0,s:.85,desc:`Cá rồng kim long, vảy vàng rực, mang tài lộc`,g:{sp:`koi`,c1:`#f2b52e`,c2:`#fff1b0`,fc:`#f7c94a`,fc2:`#c07a10`,pattern:`gradient`,fin:3,fat:.85}},koivang:{name:`Cá Koi Hoàng Kim`,rar:`huyen`,lai:!0,s:.8,desc:`Cá koi Yamabuki vàng ánh kim, cực hiếm`,g:{sp:`koi`,c1:`#ffd23a`,c2:`#fff6c8`,fc:`#ffe27a`,pattern:`koi`,fin:0,fat:1}}});var lm=Object.keys(cm),um=lm.filter(e=>!cm[e].lai),dm={thuong:10,hiem:5,suthi:2,huyen:.6},fm={thuong:.02,hiem:.04,suthi:.07,huyen:.12},pm={thuong:20,hiem:45,suthi:90,huyen:180,fish:240};function mm(e,t){let n=(fm[cm[e].rar]+fm[cm[t].rar])/2,r={};for(let n of lm)r[n]=n===e||n===t?Math.max(14,dm[cm[n].rar]*4):dm[cm[n].rar];let i=Object.values(r).reduce((e,t)=>e+t,0);return{deco:Object.fromEntries(Object.entries(r).map(([e,t])=>[e,t/i*(1-n)])),fish:n}}function hm(e,t){let n=mm(e,t),r=Math.random();if((r-=n.fish)<0)return{kind:`fish`};for(let[e,t]of Object.entries(n.deco))if((r-=t)<0)return{kind:`deco`,k:e};return{kind:`deco`,k:e}}var gm=e=>({...cm[e].g,form:1,deco:!0}),_m={tantich:{name:`Tàn tích cổ`,price:null,desc:`Cột đá, vòm cổng cổ dưới đáy hồ`},thuysinh:{name:`Bể thủy sinh`,price:{coins:3e3},desc:`Rừng cây thủy sinh, lũa gỗ, sỏi suối`},sanho:{name:`Rạn san hô`,price:{coins:6e3},desc:`San hô rực rỡ, hải quỳ, vỏ sò`},hosen:{name:`Hồ sen`,price:{gems:60},desc:`Lá sen nổi, cọng sen, đá cuội, nắng vàng`},cantho:{name:`Tây Đô Cần Thơ`,price:{coins:6800},desc:`Cầu Cần Thơ dây văng, ghe cây bẹo Chợ nổi Cái Răng, sen Bến Ninh Kiều`},demsau:{name:`Biển đêm`,price:{gems:100},desc:`Đáy biển ban đêm, cây phát sáng lung linh`},zelda:{name:`ZELDA PHONE`,price:null,code:!0,buff:.05,desc:`Tàu đắm, rương vàng, đèn biển ZELDA PHONE · +5% công, thủ, máu, xu, kinh nghiệm · chỉ nhận qua code`}},vm=`ngulong_auth_v1`,ym=`ngulong_lb_cache_v1`,bm=`ngulong_vault_v1`,xm=[`https://zeldaphone.store/api/ngulong`,`https://zelda-phone.zelda-phone-web.workers.dev/api/ngulong`];function Sm(){let e=[],t=localStorage.getItem(`ngulong_api_url`);t&&e.push(t.replace(/\/+$/,``)),qu.isNativePlatform()||location.port!==`5199`&&location.port!==`5190`||e.push(`/api/ngulong`);for(let t of xm)e.includes(t)||e.push(t);return e}var Y=null,Cm=[],wm=null,Tm=new Set;try{Y=JSON.parse(localStorage.getItem(vm)||`null`)}catch{Y=null}try{Cm=JSON.parse(localStorage.getItem(ym)||`[]`)||[]}catch{Cm=[]}function Em(){Y?localStorage.setItem(vm,JSON.stringify(Y)):localStorage.removeItem(vm)}function Dm(e){if(Array.isArray(e)){Cm=e;try{localStorage.setItem(ym,JSON.stringify(e))}catch{}Tm.forEach(e=>{try{e()}catch{}})}}var Om=()=>Y,km=()=>!!(Y&&Y.token&&Y.username),Am=()=>Cm;function jm(){let e=K.arena||{},t=(K.team||[]).map(e=>K.fish.find(t=>t.id===e)).filter(e=>e&&sp(e.xp)>=5).slice(0,6),n=(t.length?t:[...K.fish].filter(e=>sp(e.xp)>=5).sort((e,t)=>ep(t)-ep(e)).slice(0,6)).map(e=>({name:e.name,el:e.el,lv:sp(e.xp),form:lp(e),zp:e.zp||null,pet:e.pet||null,look:pp(e),stats:Jf(e),power:ep(e)})),r=n.reduce((e,t)=>e+t.power,0)||np(K);return{pts:e.pts||1e3,power:r,ownerLv:mp(K.ownerXp||0),wins:e.wins||0,losses:e.losses||0,fish:n}}var Mm=[{username:`chuhoti_sg`,displayName:`Ông Chủ Tí SG`,pts:1560,power:14200,ownerLv:18,wins:24,losses:5,fish:[],updatedAt:Date.now()-36e5},{username:`minhtri_zelda`,displayName:`Minh Trí ZELDA`,pts:1380,power:10850,ownerLv:14,wins:15,losses:4,fish:[],updatedAt:Date.now()-54e5},{username:`baoyen_thuycung`,displayName:`Bảo Yến Thủy Cung`,pts:1210,power:7900,ownerLv:11,wins:9,losses:3,fish:[],updatedAt:Date.now()-72e5}];function Nm(){try{let e=JSON.parse(localStorage.getItem(bm)||`null`);if(e&&typeof e==`object`&&e.users)return e}catch{}let e={};for(let t of Mm)e[t.username]={...t,seeded:!0};return{users:e}}function Pm(e){try{localStorage.setItem(bm,JSON.stringify(e))}catch{try{let t={users:{}};for(let[n,r]of Object.entries(e.users||{}))t.users[n]=n===Y?.username?r:{...r,save:null};localStorage.setItem(bm,JSON.stringify(t))}catch{}}}function Fm(e=16){let t=new Uint8Array(e);if(globalThis.crypto?.getRandomValues)globalThis.crypto.getRandomValues(t);else for(let n=0;n<e;n++)t[n]=Math.floor(Math.random()*256);return[...t].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function Im(e,t){let n=`ngulong:${t}:${e}`;if(globalThis.crypto?.subtle){let e=await globalThis.crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(n));return[...new Uint8Array(e)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}let r=0x811c9dc5,i=16777619;for(let e=0;e<n.length;e++){let t=n.charCodeAt(e);r=Math.imul(r^t,16777619)>>>0,i=Math.imul(i^t+e,0x85ebca6b)>>>0}return r.toString(16).padStart(8,`0`)+i.toString(16).padStart(8,`0`)}var Lm=(e,t)=>{let n=String(e||``).replace(/[\r\n\t<>]/g,``).trim().slice(0,20);return n.length>=2?n:t};function Rm(e){return Object.values(e.users||{}).sort((e,t)=>(t.pts||1e3)-(e.pts||1e3)||(t.power||0)-(e.power||0)).slice(0,100).map(e=>({username:e.username,name:e.displayName||e.username,pts:e.pts||1e3,power:e.power||0,ownerLv:e.ownerLv||1,wins:e.wins||0,losses:e.losses||0,fish:Array.isArray(e.fish)?e.fish:[],updatedAt:e.updatedAt||Date.now()}))}async function zm(e,t=`GET`,n=null){let r=Nm();if(e===`/leaderboard`&&t===`GET`)return{ok:!0,localVault:!0,players:Rm(r),serverTime:Date.now()};let i=n||{};if(e===`/register`){let e=String(i.username||``).trim().toLowerCase(),t=String(i.password||``);if(!/^[a-z0-9_]{3,20}$/.test(e))return{ok:!1,error:`Tên đăng nhập cần 3–20 ký tự chữ không dấu (a-z), số (0-9) hoặc dấu _.`};if(t.length<4)return{ok:!1,error:`Mật khẩu cần ít nhất 4 ký tự.`};if(r.users[e]&&!r.users[e].seeded)return{ok:!1,error:`Tên đăng nhập này đã có người dùng, bạn chọn tên khác nhé.`};if(r.users[e]?.seeded)return{ok:!1,error:`Tên đăng nhập này đã được đăng ký trên Bảng xếp hạng.`};let n=Lm(i.displayName,e),a=Fm(12),o=await Im(t,a),s=`lv_`+Fm(20),c=i.snapshot||jm(),l=Date.now(),u=null;try{u=i.save?JSON.parse(JSON.stringify(i.save)):null}catch{u=null}return r.users[e]={username:e,displayName:n,salt:a,passHash:o,token:s,pendingPw:t,pts:Math.round(+c.pts||1e3),power:Math.round(+c.power||0),ownerLv:Math.round(+c.ownerLv||1),wins:Math.round(+c.wins||0),losses:Math.round(+c.losses||0),fish:Array.isArray(c.fish)?c.fish.slice(0,6):[],save:u,createdAt:l,updatedAt:l},Pm(r),{ok:!0,localVault:!0,token:s,user:{username:e,displayName:n,pts:r.users[e].pts,power:r.users[e].power,ownerLv:r.users[e].ownerLv,updatedAt:l},players:Rm(r)}}if(e===`/login`){let e=String(i.username||``).trim().toLowerCase(),t=String(i.password||``),n=r.users[e];return!n||n.seeded?{ok:!1,error:`Tài khoản chưa tồn tại (hoặc máy chủ đám mây đang cập nhật).`}:await Im(t,n.salt)===n.passHash?(n.token||(n.token=`lv_`+Fm(20),Pm(r)),{ok:!0,localVault:!0,token:n.token,user:{username:n.username,displayName:n.displayName,pts:n.pts,power:n.power,ownerLv:n.ownerLv,updatedAt:n.updatedAt},save:n.save||null,players:Rm(r)}):{ok:!1,error:`Mật khẩu chưa đúng.`}}let a=Y?.username&&r.users[Y.username]||Object.values(r.users).find(e=>e.token&&e.token===Y?.token);if(!a||a.seeded)return{ok:!1,error:`Phiên đăng nhập không hợp lệ, vui lòng đăng nhập lại.`};if(e===`/sync`){let e=i.snapshot||jm();if(i.displayName&&(a.displayName=Lm(i.displayName,a.displayName)),a.pts=Math.round(+e.pts||1e3),a.power=Math.round(+e.power||0),a.ownerLv=Math.round(+e.ownerLv||1),a.wins=Math.round(+e.wins||0),a.losses=Math.round(+e.losses||0),a.fish=Array.isArray(e.fish)?e.fish.slice(0,6):[],i.save)try{a.save=JSON.parse(JSON.stringify(i.save))}catch{}return a.updatedAt=Date.now(),Pm(r),{ok:!0,localVault:!0,user:{username:a.username,displayName:a.displayName,pts:a.pts,power:a.power,ownerLv:a.ownerLv,updatedAt:a.updatedAt},players:Rm(r)}}if(e===`/profile`){if(i.displayName&&(a.displayName=Lm(i.displayName,a.displayName)),i.newPassword){if(String(i.newPassword).length<4)return{ok:!1,error:`Mật khẩu mới cần ít nhất 4 ký tự.`};if(await Im(String(i.oldPassword||``),a.salt)!==a.passHash)return{ok:!1,error:`Mật khẩu hiện tại chưa đúng.`};a.salt=Fm(12),a.passHash=await Im(String(i.newPassword),a.salt),a.pendingPw=String(i.newPassword)}return a.save?.arena&&i.displayName&&(a.save.arena.playerName=a.displayName),a.updatedAt=Date.now(),Pm(r),{ok:!0,localVault:!0,user:{username:a.username,displayName:a.displayName,pts:a.pts,power:a.power,ownerLv:a.ownerLv,updatedAt:a.updatedAt},players:Rm(r)}}return{ok:!1,error:`Không tìm thấy yêu cầu.`}}async function Bm(e,t,n,r,i){let a={"Content-Type":`application/json`,Accept:`application/json`},o=i===void 0?Y?.token:i;o&&!String(o).startsWith(`lv_`)&&(a.Authorization=`Bearer `+o);let s=new AbortController,c=setTimeout(()=>s.abort(),5500);try{let i=await fetch(e+t,{method:n,headers:a,body:r?JSON.stringify(r):void 0,signal:s.signal,cache:`no-store`}),o=await i.text(),c=null;try{c=o?JSON.parse(o):null}catch{c=null}return!c||typeof c!=`object`||typeof c.ok!=`boolean`?{_unavailable:!0,status:i.status}:{_unavailable:!1,status:i.status,data:c}}catch{return{_unavailable:!0,status:0}}finally{clearTimeout(c)}}var Vm=!1;async function Hm(e){if(Vm||!Y?.username||!String(Y?.token||``).startsWith(`lv_`))return!1;let t=Nm(),n=t.users[Y.username];if(!n?.pendingPw)return!1;Vm=!0;try{let r=await Bm(e,`/register`,`POST`,{username:n.username,displayName:Y.displayName||n.displayName,password:n.pendingPw,snapshot:jm(),save:K},``);if(!r._unavailable&&r.data?.ok)return Y.token=r.data.token,Y.localVault=!1,delete n.pendingPw,Pm(t),Em(),!0;let i=await Bm(e,`/login`,`POST`,{username:n.username,password:n.pendingPw},``);if(!i._unavailable&&i.data?.ok)return Y.token=i.data.token,Y.localVault=!1,delete n.pendingPw,Pm(t),Em(),!0}finally{Vm=!1}return!1}async function Um(e,t=`GET`,n=null){let r=Sm();for(let i of r){String(Y?.token||``).startsWith(`lv_`)&&(e===`/sync`||e===`/profile`)&&await Hm(i);let r=await Bm(i,e,t,n);if(!r._unavailable){if(e===`/leaderboard`&&r.data.ok&&String(Y?.token||``).startsWith(`lv_`)&&Hm(i).catch(()=>{}),r.status===401&&e!==`/login`){if(String(Y?.token||``).startsWith(`lv_`))return zm(e,t,n);Y=null,Em(),Tm.forEach(e=>{try{e()}catch{}})}return r.data}}return zm(e,t,n)}async function Wm(){let e=await Um(`/leaderboard`,`GET`);return e.ok&&Array.isArray(e.players)&&Dm(e.players),e}async function Gm({includeSave:e=!0,displayName:t}={}){if(!km())return{ok:!1,guest:!0};t?(Y.displayName=t,K.arena&&(K.arena.playerName=t)):K.arena&&Y.displayName&&!K.arena.playerName&&(K.arena.playerName=Y.displayName);let n=await Um(`/sync`,`POST`,{displayName:Y.displayName,snapshot:jm(),save:e?K:void 0});return n.ok&&(Y.displayName=n.user.displayName,Y.lastSync=n.user.updatedAt||Date.now(),Y.localVault=!!n.localVault,Y.ownerUser=Y.username,K._accountUser=Y.username,K.arena&&(K.arena.playerName=Y.displayName),Em(),q(),n.players&&Dm(n.players)),n}function Km(e=!0){km()&&(clearTimeout(wm),wm=setTimeout(()=>{Gm({includeSave:e})},2200))}async function qm({username:e,displayName:t,password:n}){let r=await Um(`/register`,`POST`,{username:e,displayName:t,password:n,snapshot:jm(),save:{...K,_accountUser:String(e||``).trim().toLowerCase()}});return r.ok&&(Y={token:r.token,username:r.user.username,displayName:r.user.displayName,lastSync:r.user.updatedAt||Date.now(),localVault:!!r.localVault},K._accountUser=Y.username,K.arena&&(K.arena.playerName=Y.displayName),Em(),q(!0),r.players&&Dm(r.players)),r}async function Jm({username:e,password:t}){let n=await Um(`/login`,`POST`,{username:e,password:t});return n.ok&&(Y={token:n.token,username:n.user.username,displayName:n.user.displayName,lastSync:n.user.updatedAt||Date.now(),localVault:!!n.localVault},Em(),n.players&&Dm(n.players)),n}async function Ym({displayName:e,oldPassword:t,newPassword:n}){let r=await Um(`/profile`,`POST`,{displayName:e,oldPassword:t,newPassword:n});return r.ok&&Y&&(Y.displayName=r.user.displayName,Y.lastSync=r.user.updatedAt||Date.now(),K.arena&&(K.arena.playerName=Y.displayName),Em(),q(),r.players&&Dm(r.players)),r}function Xm(e=!1,t=null){clearTimeout(wm),Y=null,Em(),e&&(Ap(Ep()),t?.()),Tm.forEach(e=>{try{e()}catch{}})}var Zm=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Qm=e=>Math.floor(e||0).toLocaleString(`vi-VN`),$m=e=>{if(!e)return`chưa đồng bộ`;let t=Math.max(0,Math.floor((Date.now()-e)/1e3));if(t<10)return`vừa xong`;if(t<60)return`${t} giây trước`;let n=Math.floor(t/60);if(n<60)return`${n} phút trước`;let r=new Date(e);return`${String(r.getHours()).padStart(2,`0`)}:${String(r.getMinutes()).padStart(2,`0`)}`},eh={user:`<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><circle cx="10" cy="6.8" r="3.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.8 16.8c.9-3 3.3-4.6 6.2-4.6s5.3 1.6 6.2 4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,lock:`<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><rect x="4.2" y="8.8" width="11.6" height="8.2" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6.8 8.8V6.4a3.2 3.2 0 0 1 6.4 0v2.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,eye:`<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M2 10s3-5.2 8-5.2S18 10 18 10s-3 5.2-8 5.2S2 10 2 10z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="10" cy="10" r="2.3" fill="currentColor"/></svg>`};function th({modal:e,toast:t,refresh:n,getGame:r,onUpdated:i}={}){let a=`login`,o=!1,s=e(`<div class="acc-wrap"></div>`,[],`shopm accm`),c=s.el.querySelector(`.acc-wrap`),l=e=>{e&&(e._accountUser=Y?.username,Ap(e)&&(K.arena&&Y?.displayName&&(K.arena.playerName=Y.displayName),q(!0),r()?.reloadWorld?.(),n?.()))},u=()=>{if(km()){let a=jm(),o=(K.fish?.length||0)+(K.deco?.length||0),l=Cm.findIndex(e=>e.username===Y.username);c.innerHTML=`
        <div class="shophead acc-tophead">
          <h2 class="mh-ico">${rm.account(26)} Hồ sơ Chủ hồ</h2>
          <span class="acc-online-pill"><i></i> Đã kết nối đám mây</span>
          <button class="x mclose" aria-label="Đóng">×</button>
        </div>

        <div class="acc-pass">
          <div class="acc-avatar-ring">
            ${rm.account(54)}
            ${l>=0?`<span class="acc-rkbadge">#${l+1}</span>`:``}
          </div>
          <div class="acc-meta">
            <div class="acc-namerow">
              <b>${Zm(Y.displayName)}</b>
              <span class="acc-handle">@${Zm(Y.username)}</span>
            </div>
            <small>☁ Sao lưu gần nhất: <b>${$m(Y.lastSync)}</b> · Tự động đồng bộ khi săn Boss & Đấu Trường</small>
          </div>
          <button type="button" class="btn btn-s btn-gold" id="accSyncNow">${im.cloud(15)} Đồng bộ ngay</button>
        </div>

        <div class="acc-stats">
          <div class="ast-box"><small>👑 Cấp Chủ hồ</small><b>Lv ${a.ownerLv}</b></div>
          <div class="ast-box"><small>⚔ Lực chiến đội</small><b class="pow">${Qm(a.power)}</b></div>
          <div class="ast-box"><small>🏆 Điểm Đấu Trường</small><b class="gold">${Qm(a.pts)}đ ${l>=0?`<em>Top #${l+1}</em>`:``}</b></div>
          <div class="ast-box"><small>🐟 Cá trong hồ</small><b>${o} con</b></div>
        </div>

        <div class="acc-editbox">
          <label class="acc-inlbl" for="accDispIn">${im.crown(14)} Tên hiển thị trên Bảng xếp hạng trực tuyến</label>
          <div class="acc-inrow">
            <div class="acc-input-box">
              <span class="acc-inico">${im.crown(16)}</span>
              <input id="accDispIn" maxlength="20" value="${Zm(Y.displayName)}" placeholder="Tên Chủ hồ của bạn">
            </div>
            <button type="button" class="btn btn-s btn-purple" id="accSaveName">Lưu danh hiệu</button>
          </div>
        </div>

        <div class="acc-foot">
          <button type="button" class="btn btn-s btn-ghost" id="accPassBtn">🔑 Đổi mật khẩu</button>
          <span class="muted acc-srv-note">🟢 ${Cm.length||1} người chơi trên BXH</span>
          <div class="sp"></div>
          <button type="button" class="btn btn-s btn-ghost acc-logout" id="accLogout">Đăng xuất</button>
        </div>`,c.querySelector(`.mclose`).onclick=()=>{J(`click`),s.close()},c.querySelector(`#accSyncNow`).onclick=async e=>{let n=e.currentTarget;n.disabled=!0,n.textContent=`Đang đồng bộ…`,J(`click`);let r=await Gm({includeSave:!0});r.ok?(J(`levelup`),t(`Đã đồng bộ hồ cá & Bảng xếp hạng thành công!`),u(),i?.()):(J(`error`),t(r.error||`Chưa đồng bộ được.`),n.disabled=!1,u())},c.querySelector(`#accSaveName`).onclick=async()=>{let e=c.querySelector(`#accDispIn`).value.trim();if(e.length<2){J(`error`),t(`Tên hiển thị cần ít nhất 2 ký tự.`);return}J(`click`);let r=await Ym({displayName:e});r.ok?(t(`Đã cập nhật danh hiệu trên Bảng xếp hạng!`),n?.(),u(),i?.()):(J(`error`),t(r.error||`Chưa đổi tên được.`))},c.querySelector(`#accPassBtn`).onclick=()=>{J(`click`);let n=e(`
          <h2 class="mh-ico">${rm.account(24)} Đổi mật khẩu</h2>
          <label class="field">Mật khẩu hiện tại<input id="oldPw" type="password" maxlength="40"></label>
          <label class="field">Mật khẩu mới (ít nhất 4 ký tự)<input id="newPw" type="password" maxlength="40"></label>`,[{label:`Hủy`,cls:`btn-ghost`},{label:`Cập nhật`,cls:`btn-gold`,keep:!0,fn:async()=>{let e=await Ym({oldPassword:n.el.querySelector(`#oldPw`).value,newPassword:n.el.querySelector(`#newPw`).value});e.ok?(J(`levelup`),t(`Đã đổi mật khẩu thành công!`),n.close()):(J(`error`),t(e.error||`Chưa đổi được mật khẩu.`))}}])},c.querySelector(`#accLogout`).onclick=()=>{J(`click`),e(`<h2>Đăng xuất tài khoản @${Zm(Y.username)}?</h2>
          <p>Dữ liệu của tài khoản đã được lưu trên đám mây. Bạn muốn giữ hồ cá trên máy hay tạo hồ khách mới để đăng nhập tài khoản khác?</p>`,[{label:`Hủy`,cls:`btn-ghost`},{label:`Đăng xuất (giữ hồ trên máy)`,cls:`btn-ghost`,fn:()=>{Xm(!1),n?.(),u(),i?.(),t(`Đã đăng xuất tài khoản.`)}},{label:`Đăng xuất & tạo hồ mới`,cls:`btn-coral`,fn:()=>{Xm(!0,()=>r()?.reloadWorld?.()),n?.(),u(),i?.(),t(`Đã đăng xuất và chuyển sang hồ khách mới.`)}}])};return}let d=a===`register`;c.innerHTML=`
      <div class="acc-portal">
        <div class="acc-hero">
          <div class="acc-crest">
            <span class="acc-halo"></span>
            <div class="acc-crest-ico">${rm.account(58)}</div>
            <span class="acc-crown-tag">${im.crown(13)} ZELDA CLOUD</span>
          </div>
          <h3>Ngư Long Truyền Kỳ</h3>
          <p class="acc-hero-sub">Liên kết tài khoản Chủ hồ để bảo vệ toàn bộ Ngư chiến, Giáp Robot và tranh ngôi Bá Chủ Đại Dương!</p>
          <div class="acc-perks">
            <div class="acc-perk"><i>☁</i><div><b>Sao lưu Đám mây</b><small>Tự động lưu cá, xu, ngọc & đồ</small></div></div>
            <div class="acc-perk"><i>🏆</i><div><b>Đua Top Trực tuyến</b><small>Đồng bộ Lực chiến & Điểm hạng</small></div></div>
            <div class="acc-perk"><i>📱</i><div><b>Chơi đa thiết bị</b><small>Đổi máy không lo mất hồ cá</small></div></div>
          </div>
          <div class="acc-live">
            <span class="live-dot"></span>
            <span>Máy chủ BXH: <b>${Cm.length?`${Cm.length} Chủ hồ online`:`Sẵn sàng kết nối`}</b></span>
          </div>
        </div>

        <div class="acc-pane">
          <div class="acc-pane-top">
            <div class="acc-seg">
              <button type="button" class="${d?``:`on`}" data-at="login">🔑 Đăng nhập</button>
              <button type="button" class="${d?`on`:``}" data-at="register">✨ Đăng ký mới</button>
            </div>
            <button class="x mclose" aria-label="Đóng">×</button>
          </div>

          <div class="acc-pane-title">
            <b>${d?`Tạo Tài Khoản Chủ Hồ Mới`:`Chào Mừng Chủ Hồ Trở Lại!`}</b>
            <small>${d?`Chỉ mất 5 giây · Hồ cá hiện tại sẽ được đồng bộ ngay lên mây`:`Đăng nhập để khôi phục hồ cá đám mây & tiếp tục leo hạng`}</small>
          </div>

          <div class="acc-form">
            <label class="acc-field">
              <span class="acc-flbl">Tên tài khoản <em>(3–20 ký tự chữ thường, số, _)</em></span>
              <div class="acc-input-box">
                <span class="acc-inico">${eh.user}</span>
                <input id="accUser" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="VD: chuhoti99">
              </div>
            </label>

            ${d?`
              <label class="acc-field">
                <span class="acc-flbl">Danh hiệu hiển thị trên Bảng xếp hạng</span>
                <div class="acc-input-box">
                  <span class="acc-inico gold">${im.crown(16)}</span>
                  <input id="accDisp" maxlength="20" value="${Zm(K.arena?.playerName||``)}" placeholder="VD: Ông Chủ Tí Sài Gòn">
                </div>
              </label>`:``}

            <label class="acc-field">
              <span class="acc-flbl">Mật khẩu bảo vệ <em>(tối thiểu 4 ký tự)</em></span>
              <div class="acc-input-box">
                <span class="acc-inico">${eh.lock}</span>
                <input id="accPass" type="${o?`text`:`password`}" maxlength="40" autocomplete="${d?`new-password`:`current-password`}" placeholder="Nhập mật khẩu của bạn">
                <button type="button" class="acc-pwbtn" id="accTogglePw">${eh.eye}<span>${o?`Ẩn`:`Hiện`}</span></button>
              </div>
            </label>

            <p class="acc-err hidden" id="accErr"></p>

            <button type="button" class="btn btn-gold acc-cta" id="accSubmit">
              ${d?`✨ Tạo Tài Khoản & Đồng Bộ Ngay`:`🚀 Đăng Nhập Vào Hồ Cá`}
            </button>

            <div class="acc-switch-line">
              ${d?`Đã có tài khoản Chủ hồ? <button type="button" data-at="login">Đăng nhập tại đây →</button>`:`Chưa có tài khoản? <button type="button" data-at="register">Tạo tài khoản miễn phí →</button>`}
            </div>
          </div>
        </div>
      </div>`,c.querySelector(`.mclose`).onclick=()=>{J(`click`),s.close()},c.querySelectorAll(`[data-at]`).forEach(e=>{e.onclick=()=>{J(`click`),a=e.dataset.at,u()}}),c.querySelector(`#accTogglePw`).onclick=()=>{let e=c.querySelector(`#accUser`).value,t=c.querySelector(`#accDisp`)?.value,n=c.querySelector(`#accPass`).value;o=!o,u(),c.querySelector(`#accUser`).value=e,c.querySelector(`#accDisp`)&&t!==void 0&&(c.querySelector(`#accDisp`).value=t),c.querySelector(`#accPass`).value=n};let f=e=>{let t=c.querySelector(`#accErr`);t.textContent=e,t.classList.remove(`hidden`),J(`error`)},p=async()=>{let r=c.querySelector(`#accUser`).value.trim().toLowerCase(),o=c.querySelector(`#accPass`).value,s=c.querySelector(`#accDisp`)?.value.trim()||r,d=c.querySelector(`#accSubmit`);if(!/^[a-z0-9_]{3,20}$/.test(r))f(`Tên đăng nhập cần 3–20 ký tự chữ không dấu (a-z), số (0-9) hoặc dấu _.`);else if(o.length<4)f(`Mật khẩu cần ít nhất 4 ký tự.`);else if(d.disabled=!0,d.textContent=`Đang xử lý…`,a===`register`){let e=await qm({username:r,displayName:s,password:o});if(!e.ok){d.disabled=!1,d.textContent=`✨ Tạo Tài Khoản & Đồng Bộ Ngay`,f(e.error||`Không tạo được tài khoản.`);return}J(`levelup`),t(`Chào mừng ${Y.displayName}! Đã tạo tài khoản & đồng bộ lên Bảng xếp hạng!`),n?.(),i?.(),u()}else{let a=await Jm({username:r,password:o});if(!a.ok){d.disabled=!1,d.textContent=`🚀 Đăng Nhập Vào Hồ Cá`,f(a.error||`Đăng nhập thất bại.`);return}J(`levelup`);let s=a.save,c=(K.ownerXp||0)<15&&K.coins===500&&!K._accountUser,p=K._accountUser===Y.username;s&&(p||c||K._accountUser&&K._accountUser!==Y.username)?(l(s),t(`Đăng nhập thành công! Đã tải hồ cá của ${Y.displayName}.`),i?.(),u()):s?e(`<h2>Tìm thấy hồ cá trên đám mây</h2>
            <p>Tài khoản <b>${Zm(Y.displayName)} (@${Zm(Y.username)})</b> đã có bản lưu đám mây (Cấp ${mp(s.ownerXp||0)} · ${Qm(s.coins)} xu · ${Qm(s.arena?.pts||1e3)} điểm hạng).</p>
            <p>Bạn muốn tải hồ cá đám mây về máy hay giữ hồ đang chơi trên máy này?</p>`,[{label:`Giữ hồ trên máy & lưu đè lên mây`,cls:`btn-ghost`,fn:async()=>{K._accountUser=Y.username,await Gm({includeSave:!0}),n?.(),i?.(),u()}},{label:`Tải hồ cá đám mây về`,cls:`btn-gold`,fn:()=>{l(s),i?.(),u()}}],``,!1):(K._accountUser=Y.username,await Gm({includeSave:!0}),t(`Chào mừng trở lại, ${Y.displayName}!`),n?.(),i?.(),u())}};c.querySelector(`#accSubmit`).onclick=p,c.querySelectorAll(`input`).forEach(e=>{e.onkeydown=e=>{e.key===`Enter`&&p()}}),setTimeout(()=>c.querySelector(`#accUser`)?.focus(),60)};return Wm().then(()=>{s.el.isConnected&&km()}),u(),s}var X=(e,t=document)=>t.querySelector(e),nh=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),rh=e=>Math.floor(e).toLocaleString(`vi-VN`),ih={shop:`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M4 9h16l-1.2 11H5.2zM8 9V7a4 4 0 0 1 8 0v2"/></svg>`,coin:`<span class="i-coin"></span>`,gem:`<span class="i-gem"></span>`,male:`<svg class="sx m" viewBox="0 0 16 16" aria-label="Đực"><circle cx="6.5" cy="9.5" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 6.5 14 2M10 2h4v4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,female:`<svg class="sx f" viewBox="0 0 16 16" aria-label="Cái"><circle cx="8" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10v5M5.5 12.5h5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`},ah=e=>e.sex===`m`?ih.male:ih.female,oh=e=>`<span class="el" style="color:${G[e].color}">${G[e].name}</span>`;function Z(e,t={}){let n=document.createElement(`div`);n.className=`toast`,n.innerHTML=`<p>${e}</p>${t.progress===void 0?``:`<div class="bar"><i></i></div>`}`,X(`#toasts`).appendChild(n);let r={close:()=>n.remove(),text:e=>{let t=n.querySelector(`p`);t&&(t.textContent=e)},progress:e=>{let t=n.querySelector(`.bar i`);t&&(t.style.width=Math.max(0,Math.min(100,e))+`%`)}};return t.sticky||setTimeout(r.close,t.ms||2600),r}var sh=[];function ch(e,t=[{label:`Đóng`,cls:`btn-ghost`}],n=``,r=!0){let i=document.createElement(`div`);i.className=`modal-wrap`,i.innerHTML=`<div class="modal ${n}">${e}<div class="modal-btns"></div></div>`;let a=()=>{i.remove();let e=sh.indexOf(o);e>=0&&sh.splice(e,1)},o={close:a,el:i,closable:r};return t.forEach(e=>{let t=document.createElement(`button`);t.className=`btn `+(e.cls||``),t.textContent=e.label,t.onclick=()=>{J(`click`),e.fn&&e.fn(),e.keep||a()},X(`.modal-btns`,i).appendChild(t)}),r&&i.addEventListener(`pointerdown`,e=>{e.target===i&&a()}),X(`#overlay`).appendChild(i),sh.push(o),J(`open`),o}function lh(){for(let e of[...sh])e.close();document.querySelectorAll(`.panel.open`).forEach(e=>e.classList.remove(`open`))}function uh(){let e=[...sh].reverse().find(e=>e.closable);if(e)return e.close(),!0;let t=document.querySelector(`.panel.open`);return t?(t.classList.remove(`open`),!0):!1}var dh=null,fh=()=>dh;function ph(e){dh=e,document.body.insertAdjacentHTML(`beforeend`,`
  <div id="hud">
    <div class="top">
      <button class="chip owner" id="ownerChip" aria-label="Tài khoản & Cấp chủ hồ" title="Tài khoản & Hồ sơ Chủ hồ"><b id="ownerLv">1</b><span><small>${im.crown(13)}<em id="ownerLbl">Chủ hồ</em><i class="acc-dot" id="accDot"></i></small><span class="xpbar"><i id="ownerXp"></i></span></span></button>
      <div class="chip cc">${ih.coin}<b id="coins">0</b></div>
      <div class="chip cg">${ih.gem}<b id="gems">0</b></div>
      <button class="chip stam" id="stamChip" aria-label="Thể lực"><span class="i-bolt"></span><b id="stam">0</b><small id="stamT"></small></button>
      <button class="chip pow" id="powChip" aria-label="Lực chiến đội" title="Lực chiến đội">${im.swords(21)}<b id="teamPow">0</b></button>
      <div class="sp"></div>
      <button class="ibtn arena" id="btnArena" aria-label="Đấu Trường Đại Dương" title="Đấu Trường Đại Dương">${rm.arena(30)}<span class="ilbl">Đấu trường</span><span class="badge" id="arenaBadge"></span></button>
      <button class="ibtn code" id="btnCode" aria-label="Nhập code quà" title="Nhập code quà">${rm.gift(30)}<span class="ilbl">Code quà</span></button>
      <button class="ibtn quest" id="btnQuest" aria-label="Nhiệm vụ" title="Nhiệm vụ">${rm.quest(30)}<span class="ilbl">Nhiệm vụ</span><span class="badge" id="questBadge"></span></button>
      <button class="ibtn shop" id="btnShopTop" aria-label="Cửa hàng" title="Cửa hàng">${rm.shop(30)}<span class="ilbl">Cửa hàng</span></button>
      <button class="ibtn set" id="btnSettings" aria-label="Cài đặt" title="Cài đặt">${rm.gear(28)}<span class="ilbl">Cài đặt</span></button>
    </div>
    <div class="side">
      <button class="sbtn breed" id="btnBreed" aria-label="Lai giống" title="Lai cá cảnh">${rm.breed(42)}<span class="slbl">Lai cá</span><span class="badge" id="eggBadge"></span></button>
      <button class="sbtn boss" id="btnBoss" aria-label="Đánh boss" title="Đánh boss">${rm.boss(42)}<span class="slbl">Đánh boss</span></button>
      <button class="sbtn gear" id="btnGear" aria-label="Trang bị" title="Trang bị & Linh thú">${rm.equip(42)}<span class="slbl">Trang bị</span></button>
      <button class="sbtn dexb" id="btnDex" aria-label="Ngư Điển" title="Ngư Điển">${rm.dex(42)}<span class="slbl">Ngư điển</span><span class="badge" id="dexBadge"></span></button>
    </div>
    <div id="info" class="info hidden"></div>
    <div class="bottom">
      <div class="hub-dock">
        <div class="hub-sec hub-foods">
          <div class="hub-tag food" title="Chọn mồi rồi chạm mặt nước để thả">${rm.foodTag(20)}<span>MỒI</span></div>
          <div class="foods-row" id="foods"></div>
        </div>
        <div class="hub-sep" aria-hidden="true"><i></i></div>
        <div class="hub-sec hub-fishes">
          <button type="button" class="hub-tag fish btn-tank" id="btnTankAll" title="Tổng hợp toàn bộ cá trong hồ & Thả cá nhanh">${rm.tank(22)}<span>HỒ CÁ</span><b id="fishCount">0</b></button>
          <div class="fishlist" id="fishlist"></div>
        </div>
      </div>
    </div>
  </div>
  <div class="panel" id="breedPanel"></div>
  <div id="overlay"></div>
  <div id="toasts"></div>
  <div id="hint" class="hint">Chạm vào mặt nước để thả mồi · Chạm xu để nhặt</div>`),X(`#btnSettings`).onclick=()=>{J(`click`),cg()},X(`#btnShopTop`).onclick=()=>{J(`click`),Oh(`deco`)},X(`#btnArena`).onclick=()=>{J(`click`),dh.openArena()},X(`#powChip`).onclick=()=>{J(`click`),dh.openArena(`power`)},X(`#btnQuest`).onclick=()=>{J(`click`),dh.openQuests()},X(`#btnCode`).onclick=()=>{J(`click`),dh.openCode()},X(`#btnBreed`).onclick=()=>{J(`click`),Yh()},X(`#btnBoss`).onclick=()=>{J(`click`),dh.openBoss()},X(`#stamChip`).onclick=()=>{J(`click`),dh.staminaInfo()},X(`#btnGear`).onclick=()=>{J(`click`),Uh()},X(`#btnDex`).onclick=()=>{J(`click`),dh.openDex()},X(`#btnTankAll`).onclick=()=>{J(`click`),og(`all`)},X(`#ownerChip`).onclick=()=>{J(`click`),th({modal:ch,toast:Z,refresh:hh,getGame:fh})},setTimeout(()=>X(`#hint`)?.classList.add(`fade`),6e3),hh()}function mh(e,t){if(e.textContent===t)return;let n=e.textContent!==`0`&&e.textContent!==``;e.textContent=t,n&&(e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`))}function hh(){mh(X(`#coins`),rh(K.coins)),mh(X(`#gems`),rh(K.gems)),mh(X(`#teamPow`),rh(np(K)));let e=mp(K.ownerXp);X(`#ownerLv`).textContent=e;let t=(e-1)**2*40,n=e**2*40;X(`#ownerXp`).style.width=Math.min(100,(K.ownerXp-t)/(n-t)*100)+`%`;let r=Om(),i=X(`#ownerLbl`),a=X(`#accDot`);i&&(i.textContent=km()?r.displayName:`Tài khoản`),a&&(a.className=`acc-dot `+(km()?`on`:`guest`),a.title=km()?`Đã đăng nhập @${r.username}`:`Chưa đăng nhập — Bấm để tạo tài khoản`);let o=K.eggs.filter(e=>e.readyAt<=Date.now()).length;X(`#eggBadge`).textContent=o||``,X(`#eggBadge`).style.display=o?``:`none`,_h(),vh(),xh(),X(`#breedPanel`).classList.contains(`open`)&&eg()}var gh={tep:`Tép`,rong:`Rong`,trun:`Trùn`,muc:`Mực`,ngoc:`Ngọc`,dan:`Linh đan`};function _h(){X(`#foods`).innerHTML=Object.entries(ap).filter(([e])=>K.food[e]>0||dh.food===e||e===`tep`).map(([e,t])=>`
    <button class="food ${dh.food===e?`on`:``}" data-k="${e}" aria-label="${t.name}" title="${t.name}: +${t.xp} KN · +${t.hunger} No">
      ${nm(e,33)}<em class="fnm">${gh[e]||t.name}</em><small class="cnt">${K.food[e]}</small>
    </button>`).join(``)+`<button class="food buy" id="btnShop" aria-label="Mua mồi" title="Mua thêm thức ăn">${rm.plusFood(27)}<em class="fnm">Mua</em></button>`,X(`#foods`).querySelectorAll(`.food[data-k]`).forEach(e=>{e.onclick=()=>{J(`click`),dh.food=e.dataset.k,_h()}}),X(`#btnShop`).onclick=()=>{J(`click`),Oh(`food`)}}function vh(){let e=K.fish.length+(K.deco?.length||0);X(`#fishCount`).textContent=`${K.fish.length}/6 · ${e}`;let t=K.fish.map(e=>{let t=e.hunger<25?`#ff6b57`:e.hunger<55?`#f2c14e`:`#3fbf8a`,n=!!e.zp;return`<button class="fcard ${dh.selected===e.id?`on`:``} ${n?`zpf`:``} ${e.hunger<25?`hungry`:``}" data-id="${e.id}" style="--el:${G[e.el].color}">
      <span class="fthumb-box"><img class="fthumb" src="${Xh(e)}" alt=""></span>
      <span class="fmeta">
        <b>${nh(e.name)}</b>
        <small><i class="el-dot"></i>${G[e.el].name} · Lv ${sp(e.xp)}</small>
        <span class="mini"><i style="width:${Math.max(5,Math.round(e.hunger))}%;background:${t}"></i></span>
      </span>
      ${n?`<em class="ftag zpt">ZP</em>`:lp(e)===2?`<em class="ftag">Long</em>`:``}</button>`}).join(``),n=K.fish.length<6?`<button class="fcard-add" id="btnHubBreed" aria-label="Ấp thêm Ngư chiến" title="Lai cá cảnh để ấp thêm Ngư chiến (${K.fish.length}/6)">${rm.plusEgg(27)}<em class="fnm">Ấp cá</em></button>`:``;X(`#fishlist`).innerHTML=t+n,X(`#fishlist`).querySelectorAll(`.fcard`).forEach(e=>{e.onclick=()=>{J(`click`),dh.select(e.dataset.id)}});let r=X(`#btnHubBreed`);r&&(r.onclick=()=>{J(`click`),Yh()})}function yh(e,t,n){return`<div class="stat"><span>${e}</span><span class="mini big"><i style="width:${Math.max(0,Math.min(100,t))}%;background:${n}"></i></span></div>`}var bh=``;function xh(){let e=X(`#info`),t=K.fish.find(e=>e.id===dh.selected);if(!t){e.classList.add(`hidden`),bh=``;return}let n=fp[lp(t)+1],r=!!n&&sp(t.xp)>=n.lv&&K.coins>=n.coins&&K.gems>=n.gems,i=[t.id,t.name,Math.round(t.hunger),Math.round(t.happy),t.xp,t.form,r,JSON.stringify(t.equip)].join(`|`);if(i===bh&&!e.classList.contains(`hidden`))return;bh=i,e.classList.remove(`hidden`);let a=lp(t),o=sp(t.xp),s=ip(t.stats),c=Qf(t),l=t.hunger<25?`Đói rồi! Chạm mặt nước để thả mồi.`:t.happy<40?`Hơi buồn, cho ăn Rong để vui lên.`:a===0?`Đang lớn, cho ăn thêm rồi tiến hóa để nhả xu.`:`Khỏe re, đang nhả xu cho bạn.`;e.innerHTML=`
    <div class="ihead"><img class="ithumb" src="${Xh(t)}" alt=""><div class="iname"><b>${nh(t.name)} ${ah(t)}</b><p class="sub">${oh(t.el)} · Lv ${o} · <span style="color:${s.color}">${s.name}</span></p><p class="sub">${gf(t)} · ${up[a]}</p></div><button class="x" id="infoClose" aria-label="Đóng">×</button></div>
    ${yh(`No`,t.hunger,t.hunger<25?`#e0533d`:`#f2a33a`)}
    ${yh(`Vui`,t.happy,`#3fbf8a`)}
    <p class="stats"><b class="ipow">⚔ Lực chiến ${rh(ep(t))}</b><br>${(({atk:e,def:t,hp:n})=>`Công ${e} · Thủ ${t} · Máu ${n}`)(Jf(t))}${Object.keys(t.equip||{}).length?` <span class="geq">+đồ</span>`:``}</p>
    <div class="iskill" style="--el:${G[t.el].color}"><b>✨ ${nh(c.name)}</b><small>${nh(c.desc)}</small></div>
    <p class="mood">${l}</p>
    ${n?`<div class="evo"><span><b>Tiến hóa → ${up[a+1]}</b><small>Cần Lv ${n.lv}</small><small class="cost">${ih.coin}${n.coins}${n.gems?` `+ih.gem+n.gems:``}</small></span><button class="btn btn-s btn-gold" id="infoEvo" ${r?``:`disabled`}>Tiến hóa</button></div>`:`<p class="evo max">Đã đạt dạng tối thượng</p>`}
    <div class="irow"><button class="btn btn-s btn-ghost" id="infoRename">Đổi tên</button><button class="btn btn-s btn-ghost" id="infoRelease">Thả về biển</button></div>`,X(`#infoClose`).onclick=()=>dh.select(null);let u=X(`#infoEvo`);u&&(u.onclick=()=>{J(`click`),dh.evolve(t.id)}),X(`#infoRename`).onclick=()=>{let e=ch(`<h2>Đổi tên cá</h2><label class="field">Tên mới<input id="nm" maxlength="18" value="${nh(t.name)}"></label>`,[{label:`Hủy`,cls:`btn-ghost`},{label:`Lưu`,cls:`btn-gold`,fn:()=>{let n=X(`#nm`,e.el).value.trim();n&&(t.name=n,q(),hh())}}]);setTimeout(()=>X(`#nm`,e.el)?.focus(),50)},X(`#infoRelease`).onclick=()=>{let e=20+sp(t.xp)*10;ch(`<h2>Thả ${nh(t.name)} về biển?</h2><p>Con cá này sẽ rời hồ và không quay lại. Bạn nhận ${e} xu.</p>`,[{label:`Giữ lại`,cls:`btn-ghost`},{label:`Thả về biển`,cls:`btn-coral`,fn:()=>dh.release(t.id,e)}])}}var Sh=null,Ch=(e,t)=>({...yp(Object.keys(G)[t%5]),sp:e,pattern:[`saddle`,`stripes`,`gradient`,`spots`,`plain`][t]}),wh=e=>({el:e,genes:yp(e),sex:Math.random()<.5?`m`:`f`,price:op[e]}),Th=e=>e.gems?ih.gem+rh(e.gems):ih.coin+rh(e.coins),Eh=(e,t=1)=>K.coins>=(e.coins||0)*t&&K.gems>=(e.gems||0)*t,Dh=(e,t=!1)=>`<svg class="schest-svg" viewBox="0 0 64 56" width="60" height="52" aria-hidden="true">
  <rect x="6" y="22" width="52" height="28" rx="6" fill="#5b3415" stroke="#241205" stroke-width="2.5"/>
  <path d="M6 24C6 13 15 8 32 8s26 5 26 16z" fill="${e}" stroke="#241205" stroke-width="2.5"/>
  <rect x="6" y="21" width="52" height="6" fill="#ffd24a" stroke="#241205" stroke-width="2"/>
  <rect x="26" y="18" width="12" height="14" rx="3" fill="#ffe999" stroke="#241205" stroke-width="2"/>
  ${t?`<polygon points="32,20 36,25 32,30 28,25" fill="#ff3e9d"/>`:`<circle cx="32" cy="25" r="2.3" fill="#6b3d10"/>`}
  <path d="M15 13h14" stroke="rgba(255,255,255,.55)" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;function Oh(e=`deco`){Sh||=Object.keys(op).map(wh);let t=`all`,n=ch(`
    <div class="shophead mainshophead">
      <h2 class="mh-ico">${rm.shop(26)} Cửa hàng</h2>
      <div class="tabs shoptabs">
        <button data-t="deco">${im.deco(15)}Cá cảnh</button>
        <button data-t="food">${im.food(15)}Thức ăn</button>
        <button data-t="gear">${im.chest(15)}Rương đồ</button>
        <button data-t="pet">${im.pet(15)}Linh thú</button>
        <button data-t="bg">${im.bg(15)}Phông nền</button>
        <button data-t="fish">${im.swords(15)}Ngư chiến</button>
      </div>
      <div class="wallet2 shopwal"></div>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="shopbody2"></div>`,[],`shopm mainshopm`);X(`.mclose`,n.el).onclick=()=>{J(`click`),n.close()};let r=X(`.shopbody2`,n.el),i=()=>{if(n.el.querySelectorAll(`.shoptabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.t===e)),X(`.shopwal`,n.el).innerHTML=`<span>${ih.coin}${rh(K.coins)}</span><span>${ih.gem}${rh(K.gems)}</span>`,e===`deco`){let e=(K.deco||[]).length,a=[[`all`,`Tất cả`,um.length],...[`thuong`,`hiem`,`suthi`].map(e=>[e,sm[e].name,um.filter(t=>cm[t].rar===e).length])],o=um.filter(e=>t===`all`||cm[e].rar===t);r.innerHTML=`
        <div class="sh-subbar">
          <div class="gtabs2">
            ${a.map(([e,n,r])=>`<button class="${t===e?`on`:``}" data-sdf="${e}">${n}<em>${r}</em></button>`).join(``)}
          </div>
          <div class="sh-subright">
            <button type="button" class="sh-pill sh-pill-btn" id="shOpenTank" title="Mở tổng hợp hồ cá & thả nhanh">Hồ cá cảnh: <b>${e}/20</b> ▾</button>
            <button class="btn btn-s btn-purple" id="shGoBreed">${im.dna(14)} Đi Lai Cá</button>
          </div>
        </div>
        <div class="sdeco-grid">
          ${o.map(t=>{let n=cm[t],r=sm[n.rar],i=(K.deco||[]).filter(e=>e.k===t).length;return`<div class="scard deco" style="--el:${r.color}">
              <div class="scard-top">
                <span class="srar" style="background:${r.color}">${r.name}</span>
                ${i?`<span class="sown">Có ${i}</span>`:``}
              </div>
              <img class="sfish-img" src="${$d(gm(t))}" alt="">
              <b>${n.name}</b>
              <small class="sdesc">${n.desc}</small>
              <span class="syield">${ih.coin}+${r.coin} xu/đợt</span>
              <button class="btn btn-gold btn-s" data-d="${t}" ${Eh(n.price)&&e<20?``:`disabled`}>${e>=20?`Đầy hồ`:Th(n.price)}</button>
            </div>`}).join(``)}
        </div>`,r.querySelectorAll(`[data-sdf]`).forEach(e=>{e.onclick=()=>{J(`click`),t=e.dataset.sdf,i()}}),X(`#shOpenTank`,r).onclick=()=>{J(`click`),n.close(),og(`deco`)},X(`#shGoBreed`,r).onclick=()=>{J(`click`),n.close(),Yh()},r.querySelectorAll(`[data-d]`).forEach(e=>{e.onclick=()=>{dh.buyDeco(e.dataset.d)&&i()}})}else if(e===`food`)r.innerHTML=`
        <div class="sh-subbar">
          <span class="muted">Chọn mồi ở thanh dưới hồ rồi chạm mặt nước để thả · Mồi cao cấp giúp cá vọt cấp & tiến hóa nhanh.</span>
        </div>
        <div class="sfood-grid">
          ${Object.entries(ap).map(([e,t])=>{let n=t.cur===`gem`?{gems:t.price}:{coins:t.price};return`<div class="sfood-card" style="--fc:${t.color}">
              <div class="sfood-head">
                <div class="sfood-ico">${nm(e,42)}</div>
                <div class="sfood-title">
                  <b>${t.name} <em>×${t.pack}</em></b>
                  <small>${t.desc}</small>
                </div>
                <span class="sown">Kho: <b>${rh(K.food[e]||0)}</b></span>
              </div>
              <div class="sfood-stats">
                <span class="xp">⚡ +${t.xp} KN</span>
                <span>🍖 +${t.hunger} No</span>
                <span>😊 +${t.happy} Vui</span>
              </div>
              <button class="btn btn-gold btn-s" data-k="${e}" ${Eh(n)?``:`disabled`}>Mua · ${Th(n)}</button>
            </div>`}).join(``)}
        </div>`,r.querySelectorAll(`[data-k]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.k,n=ap[t],r=n.cur===`gem`?`gems`:`coins`;K[r]<n.price||(K[r]-=n.price,K.food[t]+=n.pack,dh.food=t,q(),J(`buy`),hh(),Z(`Đã mua ${n.name} ×${n.pack}`),i())}});else if(e===`gear`)r.innerHTML=`
        <div class="sh-subbar">
          <span class="sh-tiers">Phẩm chất: ${_f.slice(0,6).map(e=>`<b style="color:${e.color}">${e.name}</b>`).join(` › `)} · <em class="rb-shophint">🤖 Chiến Giáp Robot (+35%) chỉ rớt khi Đánh Boss</em></span>
          <button class="btn btn-s btn-purple" id="shGoGear">${rm.equip(17)} Mở Trang Bị (${K.bag.length})</button>
        </div>
        <div class="schest-grid">
          ${Object.entries(Sf).map(([e,t])=>{let n=!!t.price.gems,r=n?{gems:t.price.gems*5}:{coins:t.price.coins*5},i=n?3:1;return`<div class="schest-card ${n?`gem`:`wood`}" style="--cc:${t.color}">
              <div class="schest-top">
                <div class="schest-art">${Dh(t.color,n)}</div>
                <div class="schest-info">
                  <h3>${t.name}</h3>
                  <small>Mở ngẫu nhiên 1 trong 5 món: Mũ, Giáp, Vũ khí, Bùa hoặc Cánh (ngẫu nhiên Ngũ hành).</small>
                  <div class="schest-previews">
                    ${Bh.map(e=>`<img src="${ef(e,i)}" width="26" height="26" alt="" title="${vf[e].name}">`).join(``)}
                  </div>
                </div>
              </div>
              <div class="schest-odds">
                ${t.odds.map(([e,t])=>`<span style="--tc:${_f[e].color}"><i></i>${_f[e].name} <b>${Math.round(t*100)}%</b></span>`).join(``)}
              </div>
              <div class="schest-acts">
                <button class="btn btn-s btn-gold" data-c="${e}" data-n="1" ${Eh(t.price,1)?``:`disabled`}>Mở 1 · ${Th(t.price)}</button>
                <button class="btn btn-s ${n?`btn-purple`:`btn-ghost`}" data-c="${e}" data-n="5" ${Eh(t.price,5)?``:`disabled`}>Mở ×5 · ${Th(r)}</button>
              </div>
            </div>`}).join(``)}
        </div>`,X(`#shGoGear`,r).onclick=()=>{J(`click`),n.close(),Uh()},r.querySelectorAll(`[data-c]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.c,r=+e.dataset.n||1,a=Sf[t];if(!Eh(a.price,r))return;K.coins-=(a.price.coins||0)*r,K.gems-=(a.price.gems||0)*r;let o=Array.from({length:r},()=>{let e=Gf(t);return K.bag.push(e),e});if(q(),J(`hatch`),hh(),i(),r===1){let e=o[0];ch(`<div class="reveal" style="--t:${_f[e.tier].color}">${kh(e,92)}<h2 style="color:${_f[e.tier].color}">${Tf(e)}</h2><p>Hệ <b style="color:${G[e.el].color}">${G[e.el].name}</b> · ${jh(wf(e))}</p></div>`,[{label:`Mặc cho cá`,cls:`btn-ghost`,fn:()=>{n.close(),Uh(e.id)}},{label:`Cất vào túi`,cls:`btn-gold`}])}else{let e=[...o].sort((e,t)=>t.tier-e.tier)[0];ch(`<div class="reveal" style="--t:${_f[e.tier].color}">
              <h2 style="color:${_f[e.tier].color}">Mở ${r} ${a.name}!</h2>
              <div class="sreveal-grid">${o.map(e=>`<div class="srv-item" style="--t:${_f[e.tier].color}">
                ${kh(e,48)}${zh(e)}
                <b style="color:${_f[e.tier].color}">${vf[e.slot].name} ${_f[e.tier].name}</b>
                <small style="color:${G[e.el].color}">Hệ ${G[e.el].name}</small>
              </div>`).join(``)}</div>
            </div>`,[{label:`Mở Trang Bị`,cls:`btn-ghost`,fn:()=>{n.close(),Uh(e.id)}},{label:`Tuyệt vời!`,cls:`btn-gold`}])}}});else if(e===`pet`)r.innerHTML=`
        <div class="sh-subbar">
          <span class="muted">Linh thú bơi hộ vệ bên cạnh cá, tăng chỉ số phần trăm và tung kỹ năng phụ trợ trong chiến đấu.</span>
          <button class="btn btn-s btn-purple" id="shGoPet">${im.pet(15)} Đeo Linh Thú</button>
        </div>
        <div class="spet-grid">
          ${Object.entries(Hf).map(([e,t])=>{let n=(K.pets||[]).filter(t=>t===e).length;return`<div class="scard pet" style="--el:${t.color}">
              <div class="scard-top">
                <span class="spet-pwr">⚔ +${Yf[e]||150} LC</span>
                ${n?`<span class="sown">Có ${n}</span>`:``}
              </div>
              <img class="spet-img" src="${of(e)}" alt="">
              <b style="color:${t.color}">${t.name}</b>
              <span class="spet-bonus">${Rh(t.bonus)}</span>
              <small class="sdesc">${t.desc}</small>
              <button class="btn btn-gold btn-s" data-p="${e}" ${Eh(t.price)?``:`disabled`}>${Th(t.price)}</button>
            </div>`}).join(``)}
        </div>`,X(`#shGoPet`,r).onclick=()=>{J(`click`),n.close(),Uh()},r.querySelectorAll(`[data-p]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.p,n=Hf[t];Eh(n.price)&&(K.coins-=n.price.coins||0,K.gems-=n.price.gems||0,(K.pets||=[]).push(t),q(),J(`buy`),hh(),i(),Z(`Đã sở hữu ${n.name}! Vào Trang bị → Linh thú để đeo cho cá.`,{ms:3400}))}});else if(e===`bg`)K.bgs||=[`tantich`],r.innerHTML=`
        <div class="sh-subbar">
          <span class="muted">Mở khóa một lần, đổi cảnh hồ thoải mái · Chạm vào hình thu nhỏ để <b>Xem thử</b> trực tiếp ngoài hồ.</span>
        </div>
        <div class="sbg-grid">
          ${Object.entries(_m).map(([e,t])=>{let n=K.bgs.includes(e),r=(K.bg||`tantich`)===e;return`<div class="bgc ${r?`on`:``} ${t.code?`zp`:``} ${e===`cantho`?`ct`:``}">
              <button type="button" class="bgprev bg-${e}" data-prev="${e}" title="Xem thử ${t.name}">
                <i></i><i></i><i></i>
                <span class="bgpeek">${r?`✓ Đang dùng`:`${im.eye(12)} Xem thử`}</span>
              </button>
              <b>${t.name}</b>
              <small>${t.desc}</small>
              ${r?`<button class="btn btn-s btn-ghost" disabled>✓ Đang dùng</button>`:n?`<button class="btn btn-s btn-purple" data-use="${e}">Sử dụng</button>`:t.code?`<button class="btn btn-s btn-ghost" data-code="1">🎁 Nhập code quà</button>`:`<button class="btn btn-s btn-gold" data-buy="${e}" ${Eh(t.price)?``:`disabled`}>${Th(t.price)}</button>`}
            </div>`}).join(``)}
        </div>`,r.querySelectorAll(`[data-use]`).forEach(e=>{e.onclick=()=>{J(`click`),dh.setBg(e.dataset.use),i()}}),r.querySelectorAll(`[data-prev]`).forEach(e=>{e.onclick=()=>{J(`click`),n.close(),dh.previewBg(e.dataset.prev)}}),r.querySelectorAll(`[data-code]`).forEach(e=>{e.onclick=()=>{J(`click`),n.close(),dh.openCode()}}),r.querySelectorAll(`[data-buy]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.buy,n=_m[t].price;Eh(n)&&(K.coins-=n.coins||0,K.gems-=n.gems||0,K.bgs.push(t),J(`buy`),dh.setBg(t),q(),hh(),Z(`Đã mở khóa phông nền ${_m[t].name}!`),i())}});else{let e=(e,t,n,r)=>`<div class="scard view ${r?`zpc`:``}" style="--el:${r?`#d4b06a`:n?G[n].color:`#6ec3ff`}">
        ${r?`<span class="drar zpt">ZELDA</span>`:``}
        <img class="sfish-img sm" src="${$d({...e,zp:+!!r,form:1})}" alt="">
        <b>${t}</b>
        <small>${n?`Hệ `+G[n].name:`Đủ 5 hệ`}</small>
      </div>`;r.innerHTML=`
        <div class="sh-battlebanner">
          <div>
            <b>⚔ Ngư chiến không bán bằng xu · Đang nuôi ${K.fish.length}/6 con</b>
            <small>Ghép đôi <b>Cá cảnh</b> tại Lò Lai để ấp nở Ngư chiến chỉ số gốc cao (có cơ hội ra dòng <b>ZELDA PHONE</b> cực hiếm!).</small>
          </div>
          <div class="sh-bbtns">
            <button class="btn btn-s btn-gold" id="shFishToBreed">${im.dna(14)} Đi Lai Cá</button>
            <button class="btn btn-s btn-ghost" id="shFishToDex">${rm.dex(17)} Ngư Điển</button>
          </div>
        </div>
        <div class="sh-fishsec">
          <small class="sh-sec-t gold">★ 6 Siêu Ngư chiến ZELDA PHONE (+6% Lực chiến)</small>
          <div class="sfish-row6">${Object.values(hf).map(t=>e(t.genes,t.name,t.el,!0)).join(``)}</div>
        </div>
        <div class="sh-fishsec">
          <small class="sh-sec-t">5 Loài Ngư chiến Ngũ Hành (Lửa · Băng · Sấm · Mộc · Trăng)</small>
          <div class="sfish-row5">${Object.keys(pf).map((t,n)=>e(Ch(t,n),pf[t],null,!1)).join(``)}</div>
        </div>`,X(`#shFishToBreed`,r).onclick=()=>{J(`click`),n.close(),Yh()},X(`#shFishToDex`,r).onclick=()=>{J(`click`),n.close(),dh.openDex()}}};n.el.querySelectorAll(`.shoptabs button`).forEach(t=>{t.onclick=()=>{J(`click`),e=t.dataset.t,i()}}),i()}function kh(e,t=40){let n=Cf(e),r=n?zf.robot.color:_f[e.tier].color,i=ef(e.slot,e.tier,n);return i?`<span class="gwrap ${n?`rb`:``}"><img class="gi t${e.tier}" src="${i}" width="${t}" height="${t}" alt="" style="color:${r}">${e.plus?`<em class="plus">+${e.plus}</em>`:``}${n?`<em class="rbtag" title="Bộ Chiến Giáp Robot (+35% chỉ số · Độc quyền Boss)">RB</em>`:e.set?`<em class="setd" style="background:${zf[e.set].color}" title="${zf[e.set].name}"></em>`:``}</span>`:`<svg class="gi t${e.tier}" viewBox="0 0 24 24" width="${t}" height="${t}" style="color:${r}" fill="currentColor" stroke="currentColor" aria-hidden="true">${am[e.slot]}</svg>`}var Ah=(e,t=24)=>`<svg class="gghost" viewBox="0 0 24 24" width="${t}" height="${t}" fill="currentColor" stroke="currentColor" aria-hidden="true">${am[e]||``}</svg>`,jh=e=>Object.entries(e).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${t}`).join(` · `),Mh=e=>e.tier===6?`<span class="wnote">👑 +${Of*100}% Công, Thủ, Máu · Còn ${jf(e)}</span>`:``,Nh=e=>40*(e.tier+1)**2+30*(e.plus||0)**2,Ph=e=>(K.pets||[]).filter(t=>t===e).length-K.fish.filter(t=>t.pet===e).length,Fh=null;function Ih(e,t){let n=e.querySelector(`.ginsp-head`);n&&(n.style.setProperty(`--fl`,t),n.classList.remove(`flash`),n.offsetWidth,n.classList.add(`flash`))}function Lh(e,t){let n={...e.equip||{},[t.slot]:t};return ep({...e,equip:n})}var Rh=e=>Object.entries(e).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${Math.round(t*100)}%`).join(`, `),zh=e=>e.el?`<em class="eld" style="background:${G[e.el].color}" title="Hệ ${G[e.el].name}"></em>`:``,Bh=Object.keys(vf);function Vh(e){let t=[...new Set(K.pets||[])];return t.length?`<div class="gpet-box">
    <div class="gpet-top">
      <b>🐾 Chọn Linh thú đồng hành</b>
      ${e.pet?`<button class="btn btn-s btn-ghost" data-pk="none">Cất linh thú</button>`:`<small class="muted">Chạm vào Linh thú bên dưới để đeo</small>`}
    </div>
    <div class="petpick">${t.map(t=>{let n=Ph(t)+ +(e.pet===t),r=e.pet===t;return`<button class="ppk ${r?`on`:``}" data-pk="${t}" ${n>0?``:`disabled`} style="--t:${Hf[t].color}">
        <img src="${of(t)}" alt="">
        <b>${Hf[t].name} ${r?`<em>Đang đeo</em>`:`<em class="cnt">Còn ${n}</em>`}</b>
        <small>${Hf[t].desc}</small>
      </button>`}).join(``)}</div>
  </div>`:`<div class="ginsp-empty">
      <div><b>Chưa sở hữu Linh thú</b><small>Linh thú bơi theo hỗ trợ cá chiến đấu và tăng mạnh Lực chiến.</small></div>
      <button class="btn btn-s btn-gold" data-gshop="pet">Mua Linh thú →</button>
    </div>`}function Hh(e){return`<div class="gbonus-pills">${Rf(e).map(e=>{let t=[...e.tiers].reverse().find(t=>e.have>=t.need),n=e.tiers.find(t=>e.have<t.need),r=e.tiers.map(e=>`${e.need} món: ${Rh(e.b)}`).join(` | `),i=t?`✓ ${Rh(t.b)}`:n?`(${n.need} món: ${Rh(n.b)})`:``;return`<div class="gbpill ${t?`on`:``}" style="--c:${e.color}" title="${nh(r)}">
      <span class="gbname"><i></i>${nh(e.name.replace(`Cộng hưởng hệ `,`Hệ `))} <b>${e.have}/5</b></span>
      <small>${i}</small>
    </div>`}).join(``)}</div>`}function Uh(e){if(!K.fish.length)return;Fh=K.fish.find(e=>e.id===(dh.selected||Fh))?.id||K.fish[0].id;let t=e?{where:`bag`,id:e}:null,n=e&&K.bag.find(t=>t.id===e)?.slot||`all`,r=ch(`
    <div class="shophead gearhead">
      <h2 class="mh-ico">${rm.equip(25)} Trang bị</h2>
      <div class="fpick"></div>
      <div class="wallet2 gearwal"></div>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="gearbody2"></div>`,[],`shopm gearm`);X(`.mclose`,r.el).onclick=()=>{J(`click`),r.close()};let i=(e,r)=>{if(r===`pet`){let r=!!e.pet,i=t?.where===`pet`||n===`pet`;return`<button class="gslot2 pet ${r?`filled`:`empty`} ${i?`on`:``}" data-pet="1" style="--t:${r?Hf[e.pet].color:`#3a788c`}">
        <span class="gsico">${r?`<img src="${of(e.pet)}" width="34" height="34" alt="">`:Ah(`pet`,22)+`<i>+</i>`}</span>
        <small>${r?Hf[e.pet].name.split(` `)[0]:`Linh thú`}</small>
      </button>`}let i=vf[r],a=e.equip[r],o=!a&&K.bag.some(e=>e.slot===r),s=t?.where===`fish`&&t.id===r||!a&&n===r;return`<button class="gslot2 ${a?`t`+a.tier+` filled`:`empty`} ${s?`on`:``} ${o?`avail`:``}" data-s="${r}" style="--t:${a?_f[a.tier].color:`#3a788c`}">
      <span class="gsico">${a?kh(a,34)+zh(a):Ah(r,22)+(o?`<i class="dot-av">!</i>`:`<i>+</i>`)}</span>
      <small>${i.name}</small>
    </button>`},a=()=>{let e=K.fish.find(e=>e.id===Fh)||K.fish[0];Fh=e.id,X(`.gearwal`,r.el).innerHTML=`<span>${ih.coin}${rh(K.coins)}</span><span>${ih.gem}${rh(K.gems)}</span>`,X(`.fpick`,r.el).innerHTML=K.fish.map(t=>{let n=Object.keys(t.equip||{}).length+ +!!t.pet;return`<button class="fpbtn ${t.id===e.id?`on`:``}" data-f="${t.id}" style="--el:${G[t.el].color}">
        <img src="${Xh(t)}" alt="">
        <span><b>${nh(t.name)}</b><small>Lv${sp(t.xp)} · ${n}/6</small></span>
      </button>`}).join(``);let o=K.bag.filter(e=>n===`all`||e.slot===n).sort((t,n)=>(n.el===e.el)-(t.el===e.el)||Lh(e,n)-Lh(e,t)||n.tier-t.tier||(n.plus||0)-(t.plus||0)),s=t?.where===`bag`?K.bag.find(e=>e.id===t.id):t?.where===`fish`?e.equip[t.id]:null;if(!s&&t?.where!==`pet`){if(t=null,n===`pet`)t={where:`pet`};else if(n!==`all`&&e.equip[n])t={where:`fish`,id:n},s=e.equip[n];else if(o.length)t={where:`bag`,id:o[0].id},s=o[0];else{let n=Bh.find(t=>e.equip[t]);n&&(t={where:`fish`,id:n},s=e.equip[n])}}let c=Jf(e),l=pp(e),u=ep(e),d=s&&xf[s.tier],f=d&&K.coins>=d.coins&&K.gems>=(d.gems||0),p=Object.keys(e.equip||{}).length>0||!!e.pet,m=[...new Set(K.pets||[])].reduce((e,t)=>e+Math.max(0,Ph(t)),0),h=[[`all`,`Tất cả`,K.bag.length],...Bh.map(e=>[e,vf[e].name,K.bag.filter(t=>t.slot===e).length]),[`pet`,`Linh thú`,(K.pets||[]).length]],g;g=n===`pet`?Vh(e):o.length?`<div class="gbag-grid">${o.map(n=>{let r=Lh(e,n)-u;return`<button class="gitem2 t${n.tier} ${t?.where===`bag`&&t.id===n.id?`on`:``} ${n.el===e.el?`match`:``}" data-b="${n.id}" style="--t:${_f[n.tier].color}" title="${nh(Tf(n))}">
          ${kh(n,42)}${zh(n)}
          ${r>0?`<em class="gup">▲</em>`:``}
        </button>`}).join(``)}</div>`:`<div class="gbag-empty">
        <p class="muted">${n===`all`?`Túi trang bị đang trống. Mở rương hoặc đánh Boss để săn đồ mới!`:`Chưa có ${vf[n].name} nào trong túi đồ.`}</p>
        <button class="btn btn-s btn-gold" data-gshop="gear">Mở Rương Trang Bị →</button>
      </div>`;let _;if(n===`pet`||t?.where===`pet`)_=n===`pet`?`<div class="ginsp-tip"><span>💡 Linh thú mỗi con chỉ đi theo 1 cá cùng lúc (${m} con đang rảnh).</span><button class="btn btn-s btn-ghost" data-gshop="pet">Cửa hàng Linh thú</button></div>`:Vh(e);else if(s){let n=s.el===e.el,r=wf(s),i=t.where===`bag`?Lh(e,s)-u:0,a=Ef(s),o=Df(s),c=(s.plus||0)<10&&K.coins>=a&&K.gems>=o;_=`
        <div class="ginsp-head" style="--t:${_f[s.tier].color}">
          <div class="ginsp-ico">${kh(s,48)}${zh(s)}</div>
          <div class="ginsp-meta">
            <div class="ginsp-title">
              <b style="color:${_f[s.tier].color}">${Tf(s)}</b>
              <span class="gloc ${t.where}">${t.where===`fish`?`Đang mặc`:`Trong túi`}</span>
              ${t.where===`bag`?`<span class="gdp ${i>0?`up`:i<0?`dn`:``}">${i>0?`▲ +${rh(i)}`:i<0?`▼ ${rh(i)}`:`= 0`} Lực chiến</span>`:``}
            </div>
            <div class="ginsp-sub">
              ${Cf(s)?`<span class="gtag rb" style="--c:${zf.robot.color}">🤖 Độc quyền Boss (+${Math.round((bf-1)*100)}% chỉ số gốc)</span>`:``}
              ${s.el?`<span class="gtag" style="--c:${G[s.el].color}">Hệ ${G[s.el].name}${n?` (+${Math.round(Pf*100)}%)`:``}</span>`:``}
              ${s.set?`<span class="gtag" style="--c:${zf[s.set].color}">${zf[s.set].name}</span>`:``}
              <span class="gstats-line">${Object.entries(r).map(([e,t])=>{let r=n?Math.round(t*(1+Pf)):t;return`<b>${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${r}</b>`}).join(` · `)}</span>
            </div>
            ${Mh(s)}
          </div>
        </div>
        <div class="ginsp-acts">
          ${t.where===`bag`?`<button class="btn btn-s btn-green" data-a="wear">${e.equip[s.slot]?`⇄ Thay vào`:`✓ Mặc vào`}</button>`:`<button class="btn btn-s btn-ghost" data-a="off">Tháo ra</button>`}
          ${(s.plus||0)<10?`<button class="btn btn-s btn-purple" data-a="enh" ${c?``:`disabled`}>Cường hóa +${(s.plus||0)+1} · ${ih.coin}${rh(a)}${o?` `+ih.gem+o:``}</button>`:`<span class="gmax">★ Đã +10</span>`}
          ${d?`<button class="btn btn-s btn-gold" data-a="up" ${f?``:`disabled`}>Lên ${_f[s.tier+1].name} · ${ih.coin}${rh(d.coins)}${d.gems?` `+ih.gem+d.gems:``}</button>`:s.tier<6?`<span class="gmax">★ Bậc tối đa</span>`:``}
          ${t.where===`bag`&&!s.exp?`<button class="btn btn-s btn-ghost gsell" data-a="sell" title="Bán món đồ này">Bán +${rh(Nh(s))}</button>`:``}
        </div>`}else _=`<div class="ginsp-tip"><span>Chạm vào ô trang bị trên cá hoặc món đồ trong túi để xem chỉ số & cường hóa.</span></div>`;X(`.gearbody2`,r.el).innerHTML=`
      <div class="gdoll" style="--aura:${l.aura||G[e.el].color};--el:${G[e.el].color}">
        <div class="gdoll-stage">
          <div class="gdoll-col">
            ${[`mu`,`giap`,`vukhi`].map(t=>i(e,t)).join(``)}
          </div>
          <div class="gdoll-center">
            <div class="gdoll-portrait">
              <img src="${$d(l,l.glow)}" alt="">
            </div>
            <b class="gdoll-name">${nh(e.name)}</b>
            <small class="gdoll-sub"><span style="color:${G[e.el].color}">Hệ ${G[e.el].name}</span> · ${up[lp(e)]}</small>
            <small class="gdoll-sk" title="${nh(Qf(e).desc)}">✨ ${nh(Qf(e).name)}</small>
            <div class="gdpow">⚔ ${rh(u)}</div>
            <div class="gdstats">
              <span><small>Công</small><b>${rh(c.atk)}</b></span>
              <span><small>Thủ</small><b>${rh(c.def)}</b></span>
              <span><small>Máu</small><b>${rh(c.hp)}</b></span>
            </div>
          </div>
          <div class="gdoll-col">
            ${[`bua`,`canh`,`pet`].map(t=>i(e,t)).join(``)}
          </div>
        </div>
        ${Hh(e)}
        <div class="gdoll-acts">
          <button class="btn btn-s btn-gold" id="gAutoEquip">${im.bolt(14)} Mặc nhanh tối ưu</button>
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
      </div>`,r.el.querySelectorAll(`[data-f]`).forEach(e=>{e.onclick=()=>{J(`click`),Fh=e.dataset.f,t=null,a()}}),r.el.querySelectorAll(`[data-ft]`).forEach(e=>{e.onclick=()=>{J(`click`),n=e.dataset.ft,t=n===`pet`?{where:`pet`}:null,a()}}),r.el.querySelectorAll(`[data-s]`).forEach(r=>{r.onclick=()=>{J(`click`);let i=r.dataset.s;n=i,t=e.equip[i]?{where:`fish`,id:i}:null,a()}}),r.el.querySelectorAll(`[data-b]`).forEach(e=>{e.onclick=()=>{J(`click`),t={where:`bag`,id:e.dataset.b},a()}});let v=r.el.querySelector(`[data-pet]`);v&&(v.onclick=()=>{J(`click`),n=`pet`,t={where:`pet`},a()}),r.el.querySelectorAll(`[data-gshop]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.gshop;J(`click`),r.close(),Oh(t)}}),r.el.querySelectorAll(`[data-pk]`).forEach(t=>{t.onclick=()=>{let n=t.dataset.pk;e.pet=n===`none`?null:n,J(n===`none`?`click`:`pet`),dh.restyle(e.id),q(),hh(),a()}}),X(`#gAutoEquip`,r.el).onclick=()=>{let n=0;for(let t of Bh){let r=K.bag.filter(e=>e.slot===t);if(!r.length)continue;let i=null,a=ep(e);for(let t of r){let n=Lh(e,t);n>a&&(a=n,i=t)}i&&(K.bag=K.bag.filter(e=>e!==i),e.equip[t]&&K.bag.push(e.equip[t]),e.equip[t]=i,n++)}if(!e.pet){let t=[...new Set(K.pets||[])].filter(e=>Ph(e)>0),r=null,i=ep(e);for(let n of t){let t=ep({...e,pet:n});t>i&&(i=t,r=n)}r&&(e.pet=r,n++)}n>0?(J(`equip`),dh.restyle(e.id),q(),hh(),t=null,a(),Z(`Đã mặc nhanh ${n} trang bị mạnh nhất cho ${e.name}!`)):(J(`click`),Z(`${e.name} đang mặc bộ tối ưu nhất hiện có.`))},X(`#gStripAll`,r.el).onclick=()=>{if(p){for(let t of Bh)e.equip[t]&&(K.bag.push(e.equip[t]),delete e.equip[t]);e.pet=null,J(`click`),dh.restyle(e.id),q(),hh(),t=null,a(),Z(`Đã tháo toàn bộ trang bị của ${e.name} vào túi.`)}},r.el.querySelectorAll(`[data-a]`).forEach(n=>{n.onclick=()=>{if(!s)return;let i=n.dataset.a;if(i===`wear`)K.bag=K.bag.filter(e=>e!==s),e.equip[s.slot]&&K.bag.push(e.equip[s.slot]),e.equip[s.slot]=s,t={where:`fish`,id:s.slot},J(`equip`),dh.restyle(e.id);else if(i===`off`)delete e.equip[s.slot],K.bag.push(s),t={where:`bag`,id:s.id},J(`click`),dh.restyle(e.id);else if(i===`up`){if(!f)return;K.coins-=d.coins,K.gems-=d.gems||0,s.tier++,J(`levelup`),Z(`Nâng bậc thành công: ${Tf(s)}!`),Ih(r.el,_f[s.tier].color),t.where===`fish`&&dh.restyle(e.id)}else if(i===`enh`){let n=Ef(s),i=Df(s);if(K.coins<n||K.gems<i){Z(`Chưa đủ xu hoặc ngọc.`);return}K.coins-=n,K.gems-=i,Nf(s),dh.track(`enh`),J(`enhance`),Z(`Cường hóa thành công: +${s.plus}!`),Ih(r.el,`#ffe27a`),t.where===`fish`&&dh.restyle(e.id)}else i===`sell`&&(K.bag=K.bag.filter(e=>e!==s),K.coins+=Nh(s),t=null,J(`coin`));q(),hh(),a()}})};a()}var Wh=null,Gh=null,Kh=`all`,qh={thuong:0,hiem:1,suthi:2,huyen:3},Jh={thuong:`Thường`,hiem:`Hiếm`,suthi:`Sử thi`,huyen:`Huyền thoại`,fish:`Ngư chiến`};function Yh(){dh.select(null),X(`#breedPanel`).classList.add(`open`),eg()}var Xh=e=>{let t=pp(e);return $d(t,t.glow)},Zh=e=>$d(gm(e.k)),Qh={thuong:`#cfd8de`,hiem:`#6ec3ff`,suthi:`#c48bff`,huyen:`#ffcf3a`,fish:`#ff6a4a`};function $h(e,t){let n=t===`dad`,r=n&&Kh===`m`||!n&&Kh===`f`;if(!e)return`<button type="button" class="br-pcard empty ${t} ${r?`focus`:``}" data-focus-sex="${n?`m`:`f`}">
      <span class="br-role ${n?`m`:`f`}">${n?ih.male:ih.female} ${n?`CÁ BỐ`:`CÁ MẸ`}</span>
      <div class="br-ghost">${n?`♂`:`♀`}</div>
      <small>Chạm chọn cá ${n?`đực`:`cái`}</small>
    </button>`;let i=cm[e.k],a=sm[i.rar];return`<button type="button" class="br-pcard filled ${t}" data-clear="${t}" style="--el:${a.color}" title="Chạm để bỏ chọn ${i.name}">
    <span class="br-role ${n?`m`:`f`}">${n?ih.male:ih.female} ${n?`BỐ`:`MẸ`}</span>
    <span class="br-rar" style="background:${a.color}">${a.name}</span>
    <img src="${Zh(e)}" alt="">
    <b>${i.name}</b>
    <small>${ih.coin}+${a.coin}/đợt · Bỏ chọn ×</small>
  </button>`}function eg(){let e=X(`#breedPanel`),t=K.deco||[],n=t.filter(e=>e.sex===`m`),r=t.filter(e=>e.sex===`f`),i=n.find(e=>e.id===Wh)||null,a=r.find(e=>e.id===Gh)||null;Wh&&!i&&(Wh=null),Gh&&!a&&(Gh=null);let o=Wf(K),s=K.eggs.length>=o,c=K.coins<300,l=n.length>0&&r.length>0,u;if(i&&a){let e=mm(i.k,a.k),t=Object.entries(e.deco).sort((e,t)=>t[1]-e[1]).map(([e,t])=>({k:e,p:t,D:cm[e]})),n=e=>(e<.01?(e*100).toFixed(1):Math.round(e*100))+`%`;u=`
      <div class="br-odds">
        <div class="orow3 fishodd">
          <span class="oi">⚔</span>
          <div><b>Ngư chiến (có dòng ZELDA)</b><small>Chỉ số gốc cao · ấp ${pm.fish/60} giờ</small></div>
          <em>${n(e.fish)}</em>
        </div>
        <div class="br-olist">
          ${t.map(({k:e,p:t,D:r})=>{let i=K.decoDex?.[e],a=pm[r.rar]<60?pm[r.rar]+`p`:pm[r.rar]/60+`h`;return`<div class="orow3" style="--c:${sm[r.rar].color}">
              <img src="${$d(gm(e))}" class="${i?``:`unk`}" alt="">
              <div><b>${i||!r.lai?r.name:`??? (Loài mới)`}</b><small>${sm[r.rar].name}${r.lai?` · Chỉ lai`:``} · ${a}</small></div>
              <em>${n(t)}</em>
            </div>`}).join(``)}
        </div>
      </div>`}else u=`
      <div class="br-guide">
        <div class="heart on" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3.2 1.7-2 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z"/></svg></div>
        <b>Ghép đôi 1 Đực + 1 Cái</b>
        <p>Ấp nở <b>11 loài cá cảnh bí ẩn</b> hoặc <b>Ngư chiến & Siêu cá ZELDA</b>. Bố mẹ càng hiếm, tỉ lệ ra Ngư chiến càng cao!</p>
      </div>`;let d=l?!i||!a?`Chọn đủ bố & mẹ hoặc bấm Ghép nhanh`:s?`Lò ấp đã đầy — mở trứng hoặc thêm ô`:c?`Cần 300 xu để lai`:`Sẵn sàng lai tạo trứng mới!`:t.length?`Cần có đủ cả cá đực (${n.length}) và cá cái (${r.length})`:`Chưa có cá cảnh để ghép đôi`,f=[...t].filter(e=>Kh===`all`||e.sex===Kh).sort((e,t)=>(qh[cm[t.k]?.rar]||0)-(qh[cm[e.k]?.rar]||0)||(e.sex>t.sex?1:-1)),p=f.length?`<div class="br-pgrid">${f.map(e=>{let t=e.id===Wh||e.id===Gh,n=cm[e.k],r=sm[n.rar];return`<button type="button" class="br-pick ${t?`on`:``}" data-id="${e.id}" style="--el:${r.color}" aria-pressed="${t}">
        <span class="br-sex ${e.sex}">${e.sex===`m`?ih.male:ih.female}</span>
        <span class="br-pkrar" style="color:${r.color}">${r.name}</span>
        <img src="${Zh(e)}" alt="">
        <b>${n.name}</b>
      </button>`}).join(``)}</div>`:`<div class="gbag-empty">
        <p class="muted">${t.length?`Chưa có cá cảnh ${Kh===`m`?`đực (♂)`:`cái (♀)`} trong hồ.`:`Hồ chưa có cá cảnh nào để lai giống.`}</p>
        <button type="button" class="btn btn-s btn-gold" id="brBuyDeco">🛍 Mua Cá Cảnh →</button>
      </div>`,m=K.eggs.map(e=>{let t=e.readyAt-Date.now(),n=t<=0,r=e.total||72e5,i=Math.max(0,Math.min(100,100-t/r*100)),a=e.ca||G[e.pa]?.color||`#fff`,o=e.cb||G[e.pb]?.color||`#fff`,s=Qh[e.rar]||`#f6efff`;return`<button type="button" class="eggc eggc2 ${n?`ready`:``} r-${e.rar||`fish`}" data-e="${e.id}" style="--g:${s}">
      <svg viewBox="0 0 40 48" class="eggi" aria-hidden="true"><path d="M20 2C31 2 37 22 37 30c0 10-7.6 16-17 16S3 40 3 30C3 22 9 2 20 2Z" fill="#f6efff" stroke="${s}" stroke-width="3"/><circle cx="14" cy="24" r="5" fill="${a}"/><circle cx="26" cy="32" r="6" fill="${o}"/></svg>
      ${n?`<div class="egg-txt"><b>Nở ngay!</b><small>${Jh[e.rar]||`Trứng quý`}</small></div>`:`<div class="egg-txt"><b class="t" data-t="${e.readyAt}" data-tot="${r}">${tg(t)}</b><i><b style="width:${i}%"></b></i><small>⚡ Tăng tốc</small></div>`}
    </button>`}).join(``)+Array.from({length:Math.max(0,o-K.eggs.length)},()=>`<div class="eggc eggc2 empty"><span>Ô trống</span></div>`).join(``)+(Uf[o+1]?`<button type="button" class="eggc eggc2 lock" id="buySlot"><b>+ Ô ấp</b><small>${ih.gem}${Uf[o+1]}</small></button>`:``);e.innerHTML=`
    <div class="modal shopm breedm">
      <div class="shophead breedhead">
        <h2 class="mh-ico">${rm.breed(26)} Lai cá cảnh</h2>
        <span class="sh-pill">Lò ấp: <b>${K.eggs.length}/${o}</b></span>
        <button type="button" class="sh-pill sh-pill-btn" id="brOpenTank" title="Quản lý & thả nhanh cá cảnh">Cá cảnh: <b>${t.length}/20</b> ▾</button>
        <div class="sp"></div>
        <button type="button" class="btn btn-s btn-ghost" id="brOpenShop">${rm.shop(17)} Mua cá cảnh</button>
        <div class="wallet2 shopwal">
          <span>${ih.coin}${rh(K.coins)}</span>
          <span>${ih.gem}${rh(K.gems)}</span>
        </div>
        <button type="button" class="x mclose" id="breedBack" aria-label="Đóng">×</button>
      </div>

      <div class="breedbody2">
        <div class="br-left">
          <div class="br-stage">
            <div class="br-couple">
              ${$h(i,`dad`)}
              <div class="br-mid">${u}</div>
              ${$h(a,`mom`)}
            </div>
            <div class="br-actions">
              <button type="button" class="btn btn-s btn-ghost" id="brAutoPair" ${l?``:`disabled`} title="Tự chọn 1 cá đực & 1 cá cái hiếm nhất">${im.bolt(14)} Ghép nhanh</button>
              <button type="button" class="btn btn-s btn-purple br-gobtn" id="doBreed" ${!i||!a||s||c?`disabled`:``}>${im.dna(15)} Lai ngay · ${ih.coin}300</button>
              <small class="br-why">${d}</small>
            </div>
          </div>

          <div class="br-incub">
            <div class="br-inchead"><b class="mh-ico">${im.egg(16)} Lò ấp trứng</b><small>${K.eggs.length}/${o} ô</small></div>
            <div class="br-egrid">${m}</div>
          </div>
        </div>

        <div class="br-right">
          <div class="gtabs2">
            <button type="button" class="${Kh===`all`?`on`:``}" data-bsf="all">Tất cả<em>${t.length}</em></button>
            <button type="button" class="${Kh===`m`?`on`:``}" data-bsf="m">♂ Đực<em>${n.length}</em></button>
            <button type="button" class="${Kh===`f`?`on`:``}" data-bsf="f">♀ Cái<em>${r.length}</em></button>
          </div>
          <div class="br-listwrap">
            ${p}
          </div>
        </div>
      </div>
    </div>`,e.onpointerdown=t=>{t.target===e&&(J(`click`),e.classList.remove(`open`))},X(`#breedBack`,e).onclick=()=>{J(`click`),e.classList.remove(`open`)},X(`#brOpenTank`,e).onclick=()=>{J(`click`),e.classList.remove(`open`),og(`deco`)};let h=()=>{J(`click`),e.classList.remove(`open`),Oh(`deco`)};X(`#brOpenShop`,e).onclick=h;let g=X(`#brBuyDeco`,e);g&&(g.onclick=h),e.querySelectorAll(`[data-bsf]`).forEach(e=>{e.onclick=()=>{J(`click`),Kh=e.dataset.bsf,eg()}}),e.querySelectorAll(`[data-focus-sex]`).forEach(e=>{e.onclick=()=>{J(`click`),Kh=e.dataset.focusSex,eg()}}),X(`#brAutoPair`,e).onclick=()=>{if(!l)return;let e=[...n].sort((e,t)=>(qh[cm[t.k]?.rar]||0)-(qh[cm[e.k]?.rar]||0))[0],t=[...r].sort((e,t)=>(qh[cm[t.k]?.rar]||0)-(qh[cm[e.k]?.rar]||0))[0];Wh=e.id,Gh=t.id,J(`click`),eg()},e.querySelectorAll(`.br-pick`).forEach(e=>{e.onclick=()=>{J(`click`);let n=t.find(t=>t.id===e.dataset.id);n&&(n.sex===`m`?Wh=Wh===n.id?null:n.id:Gh=Gh===n.id?null:n.id,eg())}}),e.querySelectorAll(`[data-clear]`).forEach(e=>{e.onclick=()=>{J(`click`),e.dataset.clear===`dad`?Wh=null:Gh=null,eg()}});let _=X(`#buySlot`,e);_&&(_.onclick=()=>{let e=Uf[o+1];ch(`<h2>Mở thêm ô ấp?</h2><p>Ô ấp thứ ${o+1} giúp bạn ấp nhiều trứng cùng lúc.</p>`,[{label:`Thôi`,cls:`btn-ghost`},{label:`Mở · ${e} ngọc`,cls:`btn-purple`,fn:()=>{K.gems<e?Z(`Chưa đủ ngọc.`):(K.gems-=e,K.eggSlots=o+1,q(),J(`levelup`),hh(),eg())}}])});let v=X(`#doBreed`,e);v&&(v.onclick=()=>{dh.breed(i,a)&&eg()}),e.querySelectorAll(`.eggc[data-e]`).forEach(e=>{e.onclick=()=>{let t=K.eggs.find(t=>t.id===e.dataset.e);if(!t)return;if(t.readyAt<=Date.now()){dh.hatch(t);return}let n=Math.max(5,Math.ceil((t.readyAt-Date.now())/18e5)*2);ch(`<h2>Tăng tốc ấp trứng</h2><p>Còn ${tg(t.readyAt-Date.now())}. Chọn cách ấp nhanh:</p>`,[{label:`Thôi`,cls:`btn-ghost`},{label:`-30 phút · 150 xu`,cls:`btn-gold`,fn:()=>{K.coins<150?Z(`Chưa đủ xu.`):(K.coins-=150,t.readyAt-=18e5,q(),J(`coin`),hh(),t.readyAt<=Date.now()?dh.hatch(t):eg())}},{label:`Nở ngay · ${n} ngọc`,cls:`btn-purple`,fn:()=>{K.gems<n?Z(`Chưa đủ ngọc. Lên cấp chủ hồ để nhận thêm ngọc.`):(K.gems-=n,t.readyAt=Date.now(),q(),dh.hatch(t))}}])}})}var tg=e=>{let t=Math.floor(e/36e5),n=Math.floor(e%36e5/6e4),r=Math.floor(e%6e4/1e3);return t+`:`+String(n).padStart(2,`0`)+`:`+String(r).padStart(2,`0`)};function ng(){let e=X(`#breedPanel`);if(!e.classList.contains(`open`))return;let t=!1;e.querySelectorAll(`.eggc .t`).forEach(e=>{let n=+e.dataset.t-Date.now();if(n<=0){t=!0;return}e.textContent=tg(n);let r=e.parentElement.querySelector(`i b`);r&&(r.style.width=Math.max(0,100-n/(+e.dataset.tot||72e5)*100)+`%`)}),t&&eg()}function rg(){Wh=Gh=null}var ig={thuong:100,hiem:300,suthi:800,huyen:2e3},ag=e=>20+sp(e.xp)*10;function og(e=`all`){let t=e,n=`power`,r=!1,i=new Set,a=new Set,o=ch(`
    <div class="shophead tankhead">
      <h2 class="mh-ico">${rm.tank(26)} Tổng hợp Hồ cá</h2>
      <div class="tabs tanktabs">
        <button type="button" data-tt="all">Tất cả <em id="tkAllCnt">0</em></button>
        <button type="button" data-tt="battle">${im.swords(14)}Ngư chiến <em id="tkBatCnt">0</em></button>
        <button type="button" data-tt="deco">${im.deco(14)}Cá cảnh <em id="tkDecCnt">0</em></button>
      </div>
      <button type="button" class="btn btn-s btn-coral" id="tkToggleBatch">${im.wave(14)} Thả cá nhanh</button>
      <button type="button" class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="tankbody"></div>`,[],`shopm tankm`);X(`.mclose`,o.el).onclick=()=>{J(`click`),o.close()};let s=X(`.tankbody`,o.el),c=()=>{for(let e of[...i])K.fish.some(t=>t.id===e)||i.delete(e);for(let e of[...a])(K.deco||[]).some(t=>t.id===e)||a.delete(e)},l=()=>{c();let e=K.fish||[],u=K.deco||[],d=e.length+u.length;X(`#tkAllCnt`,o.el).textContent=d,X(`#tkBatCnt`,o.el).textContent=`${e.length}/6`,X(`#tkDecCnt`,o.el).textContent=`${u.length}/20`;let f=X(`#tkToggleBatch`,o.el);f.classList.toggle(`on`,r),f.innerHTML=r?`✓ Đang chọn thả nhanh`:`${im.wave(14)} Thả cá nhanh`,o.el.querySelectorAll(`.tanktabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.tt===t));let p=e.reduce((e,t)=>e+ep(t),0),m=u.filter(e=>e.sex===`m`).length,h=u.filter(e=>e.sex===`f`).length,g=[`huyen`,`suthi`,`hiem`,`thuong`].map(e=>({rk:e,n:u.filter(t=>cm[t.k]?.rar===e).length})).filter(e=>e.n>0),_=e.reduce((e,t)=>{let n=lp(t);if(n<=0)return e;let r=(n===2?20:5+Math.floor(sp(t.xp)/3))*(t.happy>70?1.5:1);return e+Math.round(3600/(50*(n===2?.7:1))*r)},0),v=u.reduce((e,t)=>e+Math.round(3600/70*(sm[cm[t.k]?.rar]?.coin||3)),0),y=e.filter(e=>i.has(e.id)),b=u.filter(e=>a.has(e.id)),x=y.length+b.length,S=y.reduce((e,t)=>e+ag(t),0)+b.reduce((e,t)=>e+(ig[cm[t.k]?.rar]||100),0),C=[...e].sort((e,t)=>n===`rar_asc`?ep(e)-ep(t):ep(t)-ep(e)),w=[...u].sort((e,t)=>{let r=qh[cm[e.k]?.rar]||0,i=qh[cm[t.k]?.rar]||0;return n===`rar_asc`?r-i:i-r}),T=new Set(K.team||[]),E=e=>{let t=i.has(e.id),n=T.has(e.id),r=Object.keys(e.equip||{}).length+ +!!e.pet,a=ag(e);return`<div class="tk-card battle ${e.zp?`zpf`:``} ${t?`checked`:``}" data-tk-fish="${e.id}" style="--el:${e.zp?`#d4b06a`:G[e.el].color}">
        <button type="button" class="tk-chk ${t?`on`:``}" data-chk-fish="${e.id}" title="Tích chọn để thả về biển">${t?`✓`:``}</button>
        <div class="tk-badges">
          ${e.zp?`<span class="zptag">ZELDA</span>`:`<span class="tk-tag" style="background:${G[e.el].color}">${G[e.el].name}</span>`}
          ${n?`<span class="tk-teamtag">Đội chiến</span>`:``}
        </div>
        <img class="tk-img" src="${Xh(e)}" alt="">
        <b class="tk-name">${nh(e.name)} ${ah(e)}</b>
        <small class="tk-sub">Lv ${sp(e.xp)} · ${up[lp(e)]}${r?` · ${r} đồ`:``}</small>
        <div class="tk-foot">
          <span class="tk-pow">${im.swords(12)} ${rh(ep(e))}</span>
          <span class="tk-val">${ih.coin}+${rh(a)}</span>
        </div>
      </div>`},D=e=>{let t=cm[e.k],n=sm[t.rar],r=a.has(e.id),i=ig[t.rar]||100;return`<div class="tk-card deco ${r?`checked`:``}" data-tk-deco="${e.id}" style="--el:${n.color}">
        <button type="button" class="tk-chk ${r?`on`:``}" data-chk-deco="${e.id}" title="Tích chọn để thả về biển">${r?`✓`:``}</button>
        <div class="tk-badges">
          <span class="tk-tag" style="background:${n.color};color:#06202c">${n.name}</span>
          ${t.lai?`<span class="tk-laitag">Chỉ lai</span>`:``}
        </div>
        <img class="tk-img" src="${Zh(e)}" alt="">
        <b class="tk-name">${nh(t.name)} ${ah(e)}</b>
        <small class="tk-sub">Nhả +${n.coin} xu/đợt</small>
        <div class="tk-foot">
          <span class="tk-sexpill ${e.sex}">${e.sex===`m`?`♂ Đực`:`♀ Cái`}</span>
          <span class="tk-val">${ih.coin}+${rh(i)}</span>
        </div>
      </div>`},O=t===`all`||t===`battle`,k=t===`all`||t===`deco`;s.innerHTML=`
      <div class="tk-summary">
        <div class="tk-sbox">
          <small>Tổng cá trong hồ</small>
          <b>${d} / 26 con</b>
          <span>${e.length}/6 Ngư chiến · ${u.length}/20 Cá cảnh</span>
        </div>
        <div class="tk-sbox">
          <small>Tổng Lực chiến Ngư chiến</small>
          <b class="pow">${im.swords(15)} ${rh(p)}</b>
          <span>Đội ra trận: ${rh(np(K))}</span>
        </div>
        <div class="tk-sbox">
          <small>Cơ cấu Cá cảnh</small>
          <b>♂ ${m} Đực · ♀ ${h} Cái</b>
          <span>${g.length?g.map(e=>`<i style="color:${sm[e.rk].color}">${sm[e.rk].name} ${e.n}</i>`).join(` · `):`Chưa có cá cảnh`}</span>
        </div>
        <div class="tk-sbox">
          <small>Sản lượng tự nhả xu</small>
          <b class="gold">${ih.coin}~${rh(_+v)}/giờ</b>
          <span>Tích lũy cả khi tắt game</span>
        </div>
      </div>

      <div class="tk-toolbar">
        <div class="tk-quicks">
          <small>Chọn thả nhanh:</small>
          <button type="button" class="btn btn-s btn-ghost" id="tkPickDup" ${u.length?``:`disabled`} title="Giữ lại mỗi loài ít nhất 1 Đực + 1 Cái để lai giống, chỉ chọn những con trùng dư">Cá cảnh trùng dư</button>
          <button type="button" class="btn btn-s btn-ghost" id="tkPickCommon" ${u.some(e=>cm[e.k]?.rar===`thuong`)?``:`disabled`}>Cá cảnh Thường</button>
          ${x?`<button type="button" class="btn btn-s btn-ghost" id="tkClearSel">Bỏ chọn (${x})</button>`:``}
        </div>
        <div class="gtabs2 tk-sorts">
          <button type="button" class="${n===`power`?`on`:``}" data-sort="power">Mạnh / Hiếm trước</button>
          <button type="button" class="${n===`rar_asc`?`on`:``}" data-sort="rar_asc">Yếu / Thường trước</button>
        </div>
      </div>

      <div class="tk-scroll">
        ${d?``:`<div class="gbag-empty"><p class="muted">Hồ đang trống. Hãy vào Cửa hàng mua Cá cảnh hoặc ấp trứng Ngư chiến nhé!</p></div>`}
        ${O&&C.length?`
          ${t===`all`?`<div class="tk-sechead">${im.swords(14)} <b>Ngư chiến trong hồ (${C.length}/6)</b><small>${r?`Chạm vào thẻ cá để tích chọn thả`:`Chạm vào thẻ cá để xem thông tin · Bấm ô góc trái để chọn thả nhanh`}</small></div>`:``}
          <div class="tk-grid">${C.map(E).join(``)}</div>`:``}
        ${k&&w.length?`
          ${t===`all`?`<div class="tk-sechead">${im.deco(14)} <b>Cá cảnh trong hồ (${w.length}/20)</b><small>Dùng để ngắm, nhả xu & lai tạo Ngư chiến</small></div>`:``}
          <div class="tk-grid">${w.map(D).join(``)}</div>`:``}
        ${(t===`battle`&&!C.length||t===`deco`&&!w.length)&&d?`<div class="gbag-empty"><p class="muted">${t===`battle`?`Chưa có Ngư chiến nào trong hồ.`:`Chưa có Cá cảnh nào trong hồ.`}</p></div>`:``}
      </div>

      <div class="tk-actionbar ${x?`active`:``}">
        <div class="tk-actinfo">
          ${x?`<b>Đã chọn ${x} cá</b> (${y.length?`${y.length} Ngư chiến`:``}${y.length&&b.length?`, `:``}${b.length?`${b.length} Cá cảnh`:``}) · Thu về <b class="gold">${ih.coin}+${rh(S)} xu</b>`:`<span class="muted">Tích chọn ô góc trái trên các thẻ cá (hoặc bấm "Cá cảnh trùng dư") để thả nhanh nhiều con cùng lúc.</span>`}
        </div>
        <button type="button" class="btn btn-s btn-coral" id="tkDoRelease" ${x?``:`disabled`}>${im.wave(14)} Thả nhanh ${x?`${x} cá (+${rh(S)} xu)`:``}</button>
      </div>`,s.querySelectorAll(`[data-sort]`).forEach(e=>{e.onclick=()=>{J(`click`),n=e.dataset.sort,l()}});let A=e=>{i.has(e)?i.delete(e):i.add(e),J(`click`),l()},ee=e=>{a.has(e)?a.delete(e):a.add(e),J(`click`),l()};s.querySelectorAll(`[data-chk-fish]`).forEach(e=>{e.onclick=t=>{t.stopPropagation(),r=!0,A(e.dataset.chkFish)}}),s.querySelectorAll(`[data-chk-deco]`).forEach(e=>{e.onclick=t=>{t.stopPropagation(),r=!0,ee(e.dataset.chkDeco)}}),s.querySelectorAll(`[data-tk-fish]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.tkFish;r?A(t):(J(`click`),o.close(),dh.select(t))}}),s.querySelectorAll(`[data-tk-deco]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.tkDeco;if(r){ee(t);return}let n=(K.deco||[]).find(e=>e.id===t);n&&(J(`click`),dh.inspectDeco?.(n,()=>l()))}}),X(`#tkPickDup`,s).onclick=()=>{J(`click`),r=!0,a.clear();let e=new Set;for(let t of u){let n=t.k+`:`+t.sex;e.has(n)?a.add(t.id):e.add(n)}a.size?Z(`Đã chọn nhanh ${a.size} cá cảnh trùng dư (vẫn giữ đủ cặp giống)!`):Z(`Không có cá cảnh trùng giới tính dư thừa nào (mỗi loài chỉ đang có tối đa 1 đực & 1 cái).`),l()},X(`#tkPickCommon`,s).onclick=()=>{J(`click`),r=!0;let e=0;for(let t of u)cm[t.k]?.rar===`thuong`&&(a.add(t.id),e++);e&&Z(`Đã chọn ${e} cá cảnh bậc Thường.`),l()};let j=X(`#tkClearSel`,s);j&&(j.onclick=()=>{J(`click`),i.clear(),a.clear(),l()}),X(`#tkDoRelease`,s).onclick=()=>{if(!x)return;J(`click`);let t=y.some(e=>e.zp),n=b.some(e=>cm[e.k]?.rar===`huyen`||cm[e.k]?.rar===`suthi`),o=y.length>0&&y.length>=e.length,s=[];t&&s.push(`<b style="color:#d4b06a">Có cá dòng hiếm ZELDA PHONE!</b>`),n&&s.push(`<b style="color:#ff9ad5">Có cá cảnh Sử thi / Huyền thoại!</b>`),o&&s.push(`Bạn đang chọn thả toàn bộ Ngư chiến trong hồ.`),ch(`<h2>Thả ${x} cá về biển?</h2>
        <p>Bạn sẽ thả <b>${x} con cá</b> về đại dương và nhận ngay <b style="color:#ffe27a">${ih.coin}+${rh(S)} xu</b>. Trang bị đang mặc trên Ngư chiến (nếu có) sẽ tự động tháo cất về Túi đồ.</p>
        ${s.length?`<p style="color:#ffb4a2">⚠ Lưu ý: ${s.join(` · `)}</p>`:``}`,[{label:`Giữ lại`,cls:`btn-ghost`},{label:`Thả ngay · +${rh(S)} xu`,cls:`btn-coral`,fn:()=>{let e=dh.releaseMany({fishIds:[...i],decoIds:[...a]});i.clear(),a.clear(),r=!1,l(),Z(`Đã thả ${e.count} cá về biển! Nhận +${rh(e.coins)} xu${e.returnedGear?` (cất ${e.returnedGear} trang bị vào túi)`:``}.`,{ms:3400})}}])}};X(`#tkToggleBatch`,o.el).onclick=()=>{J(`click`),r=!r,r||(i.clear(),a.clear()),l()},o.el.querySelectorAll(`.tanktabs button`).forEach(e=>{e.onclick=()=>{J(`click`),t=e.dataset.tt,l()}}),l()}var sg={sfx:`<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="10" fill="#133f5c" stroke="#5bd4ff" stroke-width="1.5"/>
    <path d="M9 14.5h4.5L19 10v16l-5.5-4.5H9z" fill="#ffe07a"/>
    <path d="M22.5 13.5a6.5 6.5 0 0 1 0 9M25.5 10.5a10.8 10.8 0 0 1 0 15" fill="none" stroke="#6ef2ff" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,music:`<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="10" fill="#2d1950" stroke="#c896ff" stroke-width="1.5"/>
    <path d="M14 23V12l11-2.5V21" fill="none" stroke="#e4c7ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="11.5" cy="23.5" r="3.2" fill="#ff9ad5"/><circle cx="22.5" cy="21.5" r="3.2" fill="#7cf3ff"/>
  </svg>`,eco:`<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="10" fill="#103d2c" stroke="#5be8a8" stroke-width="1.5"/>
    <rect x="8" y="12" width="18" height="12" rx="3" fill="none" stroke="#8affc8" stroke-width="2"/>
    <rect x="26" y="15.5" width="2.5" height="5" rx="1" fill="#8affc8"/>
    <path d="M18.5 13.5 14.5 18.5h3.5l-1 4 4-5h-3.5z" fill="#ffe27a"/>
  </svg>`};function cg(){let e=ch(`<div class="set-wrap"></div>`,[],`shopm setm`),t=X(`.set-wrap`,e.el),n=()=>{let r=Om(),i=km();t.innerHTML=`
      <div class="shophead set-head">
        <h2 class="mh-ico">${rm.gear(28)} Cài đặt Hệ thống</h2>
        <span class="set-ver">v${qp}${dh.appInfo.name?` · APK `+nh(dh.appInfo.name):``}</span>
        <button class="x mclose" aria-label="Đóng">×</button>
      </div>

      <div class="set-acc ${i?`on`:`guest`}">
        <div class="set-acc-ico">${rm.account(44)}</div>
        <div class="set-acc-info">
          ${i?`<div class="set-acc-title"><b>${nh(r.displayName)}</b><span>@${nh(r.username)}</span><em class="set-live">● Đám mây</em></div>
               <small>Hồ cá & điểm hạng Đấu Trường đang được tự động sao lưu trực tuyến.</small>`:`<div class="set-acc-title"><b>Chế độ Khách (Chưa liên kết tài khoản)</b></div>
               <small>Đăng nhập hoặc tạo tài khoản để sao lưu hồ cá lên mây & đua Top Bảng xếp hạng!</small>`}
        </div>
        <div class="set-acc-btns">
          ${i?`<button type="button" class="btn btn-s btn-ghost" id="setSyncNow">${im.cloud(14)} Đồng bộ</button>`:``}
          <button type="button" class="btn btn-s ${i?`btn-purple`:`btn-gold`}" id="setOpenAcc">${i?`Hồ sơ`:`Đăng nhập / ĐK`}</button>
        </div>
      </div>

      <div class="set-list">
        <label class="set-row ${K.settings.sound?`on`:``}">
          <div class="set-ico">${sg.sfx}</div>
          <div class="set-txt">
            <b>Tiếng hiệu ứng (SFX)</b>
            <small>Âm thanh thả mồi, nhặt xu, cường hóa & tung tuyệt kỹ</small>
          </div>
          <input type="checkbox" id="optSound" ${K.settings.sound?`checked`:``}>
          <span class="sw-pill"><i></i></span>
        </label>

        <label class="set-row ${K.settings.music?`on`:``}">
          <div class="set-ico">${sg.music}</div>
          <div class="set-txt">
            <b>Nhạc nền tự động 3 chế độ</b>
            <small>Nhạc Hồ cá thư giãn · Nhạc Boss kịch tính · Nhạc Đấu Trường mới</small>
          </div>
          <input type="checkbox" id="optMusic" ${K.settings.music?`checked`:``}>
          <span class="sw-pill"><i></i></span>
        </label>

        <label class="set-row ${K.settings.low?`on`:``}">
          <div class="set-ico">${sg.eco}</div>
          <div class="set-txt">
            <b>Chế độ Tiết kiệm pin</b>
            <small>Giảm hạt sáng & hiệu ứng mặt nước để máy mát, mượt hơn</small>
          </div>
          <input type="checkbox" id="optLow" ${K.settings.low?`checked`:``}>
          <span class="sw-pill"><i></i></span>
        </label>
      </div>

      <div class="set-foot">
        <button type="button" class="btn btn-s btn-ghost set-act" id="setCodeBtn">${rm.gift(20)} Nhập Code Quà</button>
        <button type="button" class="btn btn-s btn-ghost set-act" id="setUpdBtn">🔄 Kiểm tra cập nhật</button>
        <div class="sp"></div>
        <button type="button" class="btn btn-s btn-gold set-done" id="setDoneBtn">✓ Hoàn tất</button>
      </div>`,X(`.mclose`,t).onclick=()=>{J(`click`),e.close()},X(`#setDoneBtn`,t).onclick=()=>{J(`click`),e.close()},X(`#setCodeBtn`,t).onclick=()=>{J(`click`),e.close(),dh.openCode()},X(`#setUpdBtn`,t).onclick=()=>{J(`click`),e.close(),dh.checkUpdate(!0)},X(`#setOpenAcc`,t).onclick=()=>{J(`click`),e.close(),th({modal:ch,toast:Z,refresh:hh,getGame:fh})};let a=X(`#setSyncNow`,t);a&&(a.onclick=async()=>{a.disabled=!0,a.textContent=`Đang lưu…`,J(`click`);let e=await Gm({includeSave:!0});e.ok?(J(`levelup`),Z(`Đã đồng bộ hồ cá & Bảng xếp hạng thành công!`)):(J(`error`),Z(e.error||`Chưa đồng bộ được.`)),n()}),X(`#optSound`,t).onchange=e=>{K.settings.sound=e.target.checked,q(),e.target.closest(`.set-row`).classList.toggle(`on`,K.settings.sound),K.settings.sound&&J(`click`)},X(`#optMusic`,t).onchange=e=>{K.settings.music=e.target.checked,q(),Kp(),J(`click`),e.target.closest(`.set-row`).classList.toggle(`on`,K.settings.music)},X(`#optLow`,t).onchange=e=>{K.settings.low=e.target.checked,q(),dh.applyQuality(),J(`click`),e.target.closest(`.set-row`).classList.toggle(`on`,K.settings.low)}};n()}function lg(e,t,n,r=`#ffd34d`){let i=document.createElement(`div`);i.className=`float`,i.style.left=e+`px`,i.style.top=t+`px`,i.style.color=r,i.textContent=n,document.body.appendChild(i),setTimeout(()=>i.remove(),1100)}var ug=`__capgo_keep_url_path_after_reload`,dg=`__capgo_history_stack__`,fg=100;if(typeof window<`u`&&typeof document<`u`&&typeof history<`u`){let e=window;if(!e.__capgoHistoryPatched){e.__capgoHistoryPatched=!0;let t=()=>{try{if(e.__capgoKeepUrlPathAfterReload)return!0}catch{}try{return window.localStorage.getItem(ug)===`1`}catch{return!1}},n=()=>{try{let e=window.sessionStorage.getItem(dg);if(!e)return{stack:[],index:-1};let t=JSON.parse(e);return!t||!Array.isArray(t.stack)||typeof t.index!=`number`?{stack:[],index:-1}:t}catch{return{stack:[],index:-1}}},r=(e,t)=>{try{window.sessionStorage.setItem(dg,JSON.stringify({stack:e,index:t}))}catch{}},i=()=>{try{window.sessionStorage.removeItem(dg)}catch{}},a=e=>{try{let t=e??window.location.href,n=new URL(t instanceof URL?t.toString():t,window.location.href);return`${n.pathname}${n.search}${n.hash}`}catch{return null}},o=(e,t)=>{if(e.length<=fg)return{stack:e,index:t};let n=e.length-fg;return{stack:e.slice(n),index:Math.max(0,t-n)}},s=e=>{document.readyState===`complete`||document.readyState===`interactive`?e():window.addEventListener(`DOMContentLoaded`,e,{once:!0})},c=!1,l=!1,u=!1,d=()=>{if(!c)return;let e=n(),t=a();t&&(e.stack.length===0?(e.stack.push(t),e.index=0,r(e.stack,e.index)):((e.index<0||e.index>=e.stack.length)&&(e.index=e.stack.length-1),e.stack[e.index]!==t&&(e.stack[e.index]=t,r(e.stack,e.index))))},f=(e,t)=>{if(!c||l)return;let i=a(e);if(!i)return;let{stack:s,index:u}=n();s.length===0?(s.push(i),u=s.length-1):t?((u<0||u>=s.length)&&(u=s.length-1),s[u]=i):u>=s.length-1?(s.push(i),u=s.length-1):(s=s.slice(0,u+1),s.push(i),u=s.length-1),{stack:s,index:u}=o(s,u),r(s,u)},p=()=>{if(!c||l)return;let e=n();if(e.stack.length===0){d();return}let t=e.index>=0&&e.index<e.stack.length?e.index:e.stack.length-1,r=a();if(e.stack.length===1&&r===e.stack[0])return;let i=e.stack[0];if(!i)return;l=!0;try{history.replaceState(history.state,document.title,i);for(let t=1;t<e.stack.length;t+=1)history.pushState(history.state,document.title,e.stack[t])}catch{l=!1;return}l=!1;let o=t-(e.stack.length-1);o===0?(history.replaceState(history.state,document.title,e.stack[t]),window.dispatchEvent(new PopStateEvent(`popstate`))):history.go(o)},m=()=>{c&&!u&&(u=!0,s(()=>{u=!1,p()}))},h=null,g=null,_=()=>{if(!c||l)return;let e=a();if(!e)return;let t=n(),i=t.stack.lastIndexOf(e);i>=0?t.index=i:(t.stack.push(e),t.index=t.stack.length-1);let s=o(t.stack,t.index);r(s.stack,s.index)},v=()=>{h&&g||(h=history.pushState,g=history.replaceState,history.pushState=function(e,t,n){let r=h?.call(history,e,t,n);return f(n,!1),r},history.replaceState=function(e,t,n){let r=g?.call(history,e,t,n);return f(n,!0),r},window.addEventListener(`popstate`,_))},y=()=>{h&&=(history.pushState=h,null),g&&=(history.replaceState=g,null),window.removeEventListener(`popstate`,_)},b=e=>{c===e?c&&(d(),m()):(c=e,c?(v(),d(),m()):(y(),i()))};window.addEventListener(`CapacitorUpdaterKeepUrlPathAfterReload`,t=>{let n=t?.detail?.enabled;typeof n==`boolean`?(e.__capgoKeepUrlPathAfterReload=n,b(n)):(e.__capgoKeepUrlPathAfterReload=!0,b(!0))}),b(t())}}var pg;(function(e){e[e.UNKNOWN=0]=`UNKNOWN`,e[e.UPDATE_NOT_AVAILABLE=1]=`UPDATE_NOT_AVAILABLE`,e[e.UPDATE_AVAILABLE=2]=`UPDATE_AVAILABLE`,e[e.UPDATE_IN_PROGRESS=3]=`UPDATE_IN_PROGRESS`})(pg||={});var mg;(function(e){e[e.UNKNOWN=0]=`UNKNOWN`,e[e.PENDING=1]=`PENDING`,e[e.DOWNLOADING=2]=`DOWNLOADING`,e[e.INSTALLING=3]=`INSTALLING`,e[e.INSTALLED=4]=`INSTALLED`,e[e.FAILED=5]=`FAILED`,e[e.CANCELED=6]=`CANCELED`,e[e.DOWNLOADED=11]=`DOWNLOADED`})(mg||={});var hg;(function(e){e[e.OK=0]=`OK`,e[e.CANCELED=1]=`CANCELED`,e[e.FAILED=2]=`FAILED`,e[e.NOT_AVAILABLE=3]=`NOT_AVAILABLE`,e[e.NOT_ALLOWED=4]=`NOT_ALLOWED`,e[e.INFO_MISSING=5]=`INFO_MISSING`})(hg||={});var gg=Ju(`CapacitorUpdater`,{web:()=>pd(()=>import(`./web-B3weqjsz.js`).then(e=>new e.CapacitorUpdaterWeb),[],import.meta.url)}),_g=qu.isNativePlatform(),vg=_g?Ju(`ApkUpdater`):null,yg=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),bg=e=>(e/1048576).toFixed(1).replace(`.`,`,`),xg=(e,t)=>{let n=String(e).split(`.`).map(Number),r=String(t).split(`.`).map(Number);for(let e=0;e<3;e++){let t=(n[e]||0)-(r[e]||0);if(t)return t}return 0},Sg=!1,Cg=null,wg=null,Tg=null,Eg=null,Dg=0,Og={build:0,name:``};async function kg(){if(_g){try{await gg.notifyAppReady()}catch{}try{let e=await md.getInfo();Og.build=+e.build||0,Og.name=e.version}catch{}}let e=localStorage.getItem(`ngulong_seen_ver`);e&&e!==`1.9.1`&&Ag(qp,Jp),localStorage.setItem(`ngulong_seen_ver`,qp),_g&&(setTimeout(()=>jg(!1),4e3),setInterval(()=>jg(!1),18e5),md.addListener(`resume`,async()=>{if(Eg&&vg)try{let{allowed:e}=await vg.canInstall();if(e){let e=Eg.info;Eg.dlg?.close(),Eg=null,await Ig(e);return}}catch{}!wg&&!Eg&&jg(!1)}))}function Ag(e,t){ch(`<h2 class="notes-title">Có gì mới · bản ${yg(e)}</h2>
    <ul class="notes">${(t||[]).map(e=>`<li>${yg(e)}</li>`).join(``)}</ul>
    <p class="muted">Cá, đồ và xu của bạn được giữ nguyên.</p>`,[{label:`Vào chơi`,cls:`btn-coral`}],`light`)}async function jg(e){if(!_g){e&&Z(`Bản chơi trên web luôn là bản mới nhất.`);return}if(wg){e&&wg.showModal&&wg.showModal();return}if(Tg){await Ig(Tg);return}if(Sg)return;if(Cg){Ng();return}Sg=!0;let t=`check`;try{let n=await fetch(`https://raw.githubusercontent.com/lcltaro999-byte/ngu-long-truyen-ky/main/version.json?t=`+Date.now(),{cache:`no-store`});if(!n.ok)throw Error(`http `+n.status);let r=await n.json();if(r.apk&&+r.apk.code>Og.build){if(!e&&!r.apk.force&&Dg===+r.apk.code)return;Pg(r.apk);return}if(r.web&&xg(r.web.version,`1.9.1`)>0&&(+r.web.minApk||0)<=Og.build){t=`download`,await Mg(r.web);return}e&&Z(`Bạn đang dùng bản mới nhất (`+qp+`).`)}catch(n){console.error(`[update]`,t,n?.message||n),e&&Z(t===`check`?`Chưa kiểm tra được, bạn xem lại mạng nhé.`:`Tải bản mới chưa được: `+(n?.message||n),{ms:5e3})}finally{Sg=!1}}async function Mg(e){let t=((await gg.list().catch(()=>({bundles:[]}))).bundles||[]).find(t=>t.version===e.version&&t.status!==`error`);if(!t){let n=Z(`Đang tải bản ${e.version}…`,{sticky:!0,progress:0}),r=await gg.addListener(`updaterEvent`,e=>{e.type===`download`&&n.progress(e.data.percent||0)});try{t=await gg.download({url:e.url,version:e.version,checksum:e.checksum})}finally{r.remove(),n.close()}}Cg=t,localStorage.setItem(`ngulong_pending_notes`,JSON.stringify(e.notes||[])),Ng()}function Ng(){let e=Cg;ch(`<h2>Bản ${yg(e.version)} đã sẵn sàng</h2><p>Khởi động lại game để dùng bản mới. Tiến trình được giữ nguyên.</p>`,[{label:`Để lần sau`,cls:`btn-ghost`,fn:()=>gg.next({id:e.id}).catch(()=>{})},{label:`Khởi động lại`,cls:`btn-green`,fn:()=>gg.set({id:e.id})}])}function Pg(e){let t=[{label:`Cập nhật ngay${e.size?` (`+e.size+`)`:``}`,cls:`btn-purple`,fn:()=>Fg(e)}];e.force||t.unshift({label:`Nhắc tôi sau`,cls:`btn-ghost`,fn:()=>{Dg=+e.code}}),ch(`<h2>Có phiên bản mới ${yg(e.name)}</h2>
    <p>${e.force?`Bản cập nhật này bắt buộc cài đặt để tiếp tục chơi.`:`Bản cập nhật sẽ tải trực tiếp trên nền game, không cần mở trình duyệt.`} Cá, trang bị và xu được giữ nguyên.</p>
    ${e.notes?.length?`<ul class="notes">${e.notes.map(e=>`<li>${yg(e)}</li>`).join(``)}</ul>`:``}`,t,`purple`,!e.force)}async function Fg(e){if(!vg||wg)return;let t={info:e,pct:0,loaded:0,total:0,dlg:null,bgToast:null,showModal:null};wg=t;let n=()=>t.total>0?`${bg(t.loaded)} / ${bg(t.total)} MB`:t.loaded>0?`${bg(t.loaded)} MB`:`Đang kết nối máy chủ…`,r=()=>{let r=t.pct>=0?t.pct:0;if(t.dlg){let e=X(`#updPct`,t.dlg.el),i=X(`#updMb`,t.dlg.el),a=X(`#updFill`,t.dlg.el);e&&(e.textContent=(t.pct>=0?r:`…`)+`%`),i&&(i.textContent=n()),a&&(a.style.width=r+`%`)}if(t.bgToast){let n=t.pct>=0?` ${r}%`:``,i=t.total>0?` (${bg(t.loaded)}/${bg(t.total)} MB)`:``;t.bgToast.text(`Đang tải bản ${e.name}…${n}${i}`),t.bgToast.progress(r)}},i=()=>{t.dlg&&=(t.dlg.close(),null),t.bgToast||(t.bgToast=Z(`Đang tải bản ${e.name}…`,{sticky:!0,progress:Math.max(0,t.pct)}),r())},a=()=>{if(t.bgToast&&=(t.bgToast.close(),null),t.dlg)return;let n=e.force?[]:[{label:`Hủy tải`,cls:`btn-ghost`,fn:()=>{vg.cancel().catch(()=>{})}},{label:`Chạy ngầm`,cls:`btn-gold`,keep:!0,fn:()=>i()}];t.dlg=ch(`<h2>Đang tải bản ${yg(e.name)}</h2>
      <div class="upd-prog">
        <div class="upd-row"><b id="updPct">0%</b><span id="updMb">Đang kết nối máy chủ…</span></div>
        <div class="upd-bar"><i id="updFill"></i></div>
      </div>
      <p class="muted">${e.force?`Đang tải trực tiếp trong game, tải xong sẽ mở cài đặt ngay.`:`Bạn có thể bấm "Chạy ngầm" để vừa nuôi cá vừa tải bản mới.`}</p>`,n,`purple`,!1),r()};t.showModal=a,a();let o=null;try{o=await vg.addListener(`progress`,e=>{t.pct=typeof e.percent==`number`?e.percent:-1,t.loaded=e.loaded||0,t.total=e.total||0,r()});let n=e.url.includes(`?`)?`&`:`?`;await vg.download({url:`${e.url}${n}v=${e.code}`,tag:String(e.code)})}catch(n){if(o?.remove(),t.dlg?.close(),t.bgToast?.close(),wg=null,n?.code===`CANCELLED`){Z(`Đã hủy tải bản cập nhật.`);return}let r=[{label:`Thử lại`,cls:`btn-purple`,fn:()=>Fg(e)}];e.force||r.unshift({label:`Đóng`,cls:`btn-ghost`}),ch(`<h2>Chưa tải được bản ${yg(e.name)}</h2>
      <p>Kết nối mạng bị gián đoạn (${yg(n?.message||`lỗi mạng`)}). Bạn kiểm tra lại Wi-Fi / 4G rồi bấm Thử lại nhé.</p>`,r,`purple`,!e.force);return}o?.remove(),t.dlg?.close(),t.bgToast?.close(),wg=null,Tg=e,await Ig(e)}async function Ig(e){if(!vg)return;let t=!0;try{t=(await vg.canInstall()).allowed}catch{}if(!t){let t=[{label:`Mở cài đặt quyền`,cls:`btn-purple`,keep:!0,fn:()=>vg.openInstallSettings().catch(()=>Z(`Không mở được cài đặt quyền.`))}];e.force||t.unshift({label:`Để sau`,cls:`btn-ghost`,fn:()=>{Eg=null}}),Eg={info:e,dlg:ch(`<h2>Cho phép cài bản cập nhật</h2>
      <p>Đã tải xong bản <b>${yg(e.name)}</b> ngay trong game! Lần đầu tiên, Android cần bạn cho phép <b>Ngư Long</b> cài bản nâng cấp:</p>
      <p>Bấm <b>Mở cài đặt quyền</b> → gạt bật <b>Cho phép từ nguồn này</b> → quay lại game để tự động cài đặt.</p>`,t,`purple`,!e.force)};return}let n=[{label:`Cài đặt ngay`,cls:`btn-green`,keep:!0,fn:()=>vg.install().catch(e=>Z(`Không mở được trình cài đặt: `+(e?.message||e)))}];e.force||n.unshift({label:`Đóng`,cls:`btn-ghost`}),ch(`<h2>Đã tải xong bản ${yg(e.name)}</h2>
    <p>Bấm <b>Cài đặt</b> trên hộp thoại Android vừa hiện để nâng cấp. Toàn bộ cá, trang bị và xu của bạn vẫn giữ nguyên.</p>`,n,`purple`,!e.force);try{await vg.install()}catch(e){Z(`Không mở được trình cài đặt: `+(e?.message||e))}}var Lg=[{name:`Rạn San Hô`,boss:`Lôi Ngư Vương`,bossEl:`thunder`,bossSp:`kiem`,pool:[`wood`,`thunder`,`fire`],sky:[`#9be3f0`,`#2a86b5`,`#123f6b`],floor:`#e9cf98`,fog:`#4fa6c8`,prop:`coral`,set:`sanho`,card:`linear-gradient(160deg,#4fc3dc,#1b5f8f)`},{name:`Hang Băng Tinh`,boss:`Băng Hà Long Ngư`,bossEl:`ice`,bossSp:`than`,pool:[`ice`,`moon`,`thunder`],sky:[`#3f8fb0`,`#173a5c`,`#08142a`],floor:`#9fc4d6`,fog:`#1d4a66`,prop:`crystal`,set:`bangtinh`,card:`linear-gradient(160deg,#3d7fa8,#0d2340)`},{name:`Vực Dung Nham`,boss:`Hỏa Diệm Ma Long`,bossEl:`fire`,bossSp:`noc`,pool:[`fire`,`moon`,`wood`],sky:[`#ff9a5a`,`#7a2230`,`#1a0710`],floor:`#3a2a2e`,fog:`#5a1f24`,prop:`lava`,set:`hoalong`,card:`linear-gradient(160deg,#e0643a,#3a0f1a)`},{name:`Rừng Rong Cổ`,boss:`Cổ Mộc Thủy Quái`,bossEl:`wood`,bossSp:`chep`,pool:[`wood`,`ice`,`moon`],sky:[`#9fe0a8`,`#2f7a5a`,`#0c2a22`],floor:`#6b8a4a`,fog:`#2f6a50`,prop:`kelp`,set:`rongco`,card:`linear-gradient(160deg,#5fbf7a,#123a2a)`},{name:`Cung Điện Long Vương`,boss:`Long Vương Hải Đế`,bossEl:`moon`,bossSp:`than`,pool:[`moon`,`fire`,`thunder`,`ice`],sky:[`#c9b3ff`,`#4a2f8a`,`#120a2a`],floor:`#d8c08a`,fog:`#3a2a6a`,prop:`palace`,set:`longvuong`,card:`linear-gradient(160deg,#9a7aff,#2a1450)`}],Rg={fire:`wood`,wood:`thunder`,thunder:`ice`,ice:`fire`},zg=(e,t)=>Rg[e]===t?1.5:Rg[t]===e?.75:e===`moon`&&t!==`moon`?1.1:1,Bg=(e,t)=>e+`-`+t,Vg=(e,t)=>6+e*3+t,Hg=10;function Ug(){let e=K.stamina??={v:60,t:Date.now()},t=24e4;if(e.v>=60)e.t=Date.now();else{let n=Math.floor((Date.now()-e.t)/t);n>0&&(e.v=Math.min(60,e.v+n),e.t+=n*t)}return e}function Wg(){let e=Ug(),t=document.getElementById(`stam`),n=document.getElementById(`stamT`);if(t){if(t.textContent=e.v+`/60`,e.v>=60)n.textContent=``;else{let t=Math.max(0,e.t+24e4-Date.now());n.textContent=Math.floor(t/6e4)+`:`+String(Math.floor(t/1e3)%60).padStart(2,`0`)}}}function Gg(){let e=Ug();ch(`<h2>Thể lực ${e.v}/60</h2><p>Mỗi lần đánh boss tốn thể lực (map khó tốn nhiều hơn). Tự hồi 1 điểm mỗi 4 phút, kể cả khi tắt game.</p>`,[{label:`Đóng`,cls:`btn-ghost`},{label:`Hồi đầy · ${Hg} ngọc`,cls:`btn-gold`,fn:()=>{K.gems<Hg?Z(`Không đủ ngọc.`):e.v>=60?Z(`Thể lực đang đầy.`):(K.gems-=Hg,e.v=60,e.t=Date.now(),q(),hh(),Wg(),J(`levelup`),Z(`Thể lực đã đầy!`))}}])}var Kg=(e,t)=>e===0&&t===0||!!K.boss.cleared[t===0?Bg(e-1,2):Bg(e,t-1)],Q=(e,t)=>e+Math.random()*(t-e),qg=e=>e[Math.floor(Math.random()*e.length)],Jg=(e,t=document)=>t.querySelector(e),Yg=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Xg=null,Zg=null;function Qg(e,t){Xg=e,Zg=t,K.team??=[],K.boss??={cleared:{}},setTimeout(Wg,0),document.body.insertAdjacentHTML(`beforeend`,`
  <div id="battle" class="hidden">
    <div class="btop"><b class="bmap"></b><div class="waves"></div><div class="sp"></div>
      <button class="bbtn" id="bAuto">Tự động</button><button class="bbtn" id="bSpeed">x1</button><button class="bbtn skip" id="bSkip" title="Bỏ qua nhanh để xem kết quả sau lượt đánh đầu tiên">${im.skip(14)}<span>Bỏ qua (lượt 1)</span></button><button class="bbtn red" id="bQuit">Thoát</button></div>
    <div class="bbars"></div>
    <div class="banner"></div>
    <div id="skillCutIn" class="sk-cutin" aria-hidden="true"></div>
    <div class="bteam"></div>
  </div>`),Jg(`#bAuto`).onclick=()=>{J(`click`),$.auto=!$.auto,Jg(`#bAuto`).classList.toggle(`on`,$.auto)},Jg(`#bSpeed`).onclick=()=>{J(`click`),$.speed=$.speed===1?2:1,Jg(`#bSpeed`).textContent=`x`+$.speed},Jg(`#bSkip`).onclick=()=>{$.active&&!$.settled&&(J(`click`),($.turns||0)>=1?$_():($.skipQueued=!$.skipQueued,J_(),$.skipQueued&&Z(`Sẽ tổng kết nhanh ngay khi kết thúc lượt đánh đầu tiên!`,{ms:2e3})))},Jg(`#bQuit`).onclick=()=>{J(`click`),$.pvp?ch(`<h2>Rút lui khỏi Đấu Trường?</h2><p>Rời trận giữa chừng sẽ tính là thua khiêu chiến.</p>`,[{label:`Đấu tiếp`,cls:`btn-ghost`},{label:`Rút lui`,cls:`btn-coral`,fn:()=>{let e=$.pvp.onDone;$.run++,e(!1,()=>h1(),!0)}}]):ch(`<h2>Rời trận?</h2><p>Tiến độ ải này sẽ mất, xu đã nhặt vẫn giữ.</p>`,[{label:`Đánh tiếp`,cls:`btn-ghost`},{label:`Rời trận`,cls:`btn-coral`,fn:()=>h1()}])}}var $={active:!1,auto:!0,speed:1,units:[],fx:[],timers:[],time:0},$g=()=>$.active;function e_(e){let t=new Vn;t.fog=new Bn(e.fog,14,40);let[n,r,i]=e.sky.map(e=>new B(e));t.add(new V(new co(50,32,16),new bo({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:n},b:{value:r},c:{value:i}},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform vec3 a,b,c; void main(){ float h = normalize(vP).y;
      vec3 col = mix(b, a, smoothstep(0.0, 0.5, h)); col = mix(c, col, smoothstep(-0.35, 0.05, h)); gl_FragColor = vec4(col,1.0); }`}))),t.add(new qo(`#ffffff`,e.fog,e.prop===`coral`?1.6:1.2));let a=new cs(e.prop===`lava`?`#ffcf9a`:`#ffffff`,2);a.position.set(2,10,8),t.add(a);let o=(e,t={})=>new Co({color:e,gradientMap:_d,...t}),s=new V(new Ii(40,48),o(e.floor));s.rotation.x=-Math.PI/2,s.position.y=-2.6,t.add(s);for(let n of[-5,5]){let r=new V(new Li(3.6,4,.5,6),o({lava:`#4a3438`,crystal:`#6f93a8`,kelp:`#5a6a3a`,palace:`#f0e2b8`,colosseum:`#e6dac0`}[e.prop]||`#c9b183`));if(r.position.set(n,-2.45,-.5),t.add(r),e.prop===`colosseum`){let e=new V(new lo(3.85,.1,6,6),o(`#d4b06a`,{emissive:`#7a5812`,emissiveIntensity:.4}));e.rotation.x=Math.PI/2,e.rotation.z=Math.PI/6,e.position.set(n,-2.2,-.5),t.add(e)}}let c=[];if(e.prop===`coral`){let e=[`#ff7a8a`,`#ffb347`,`#c86bff`,`#ff5f6d`];for(let n=0;n<18;n++){let n=new jn,r=o(qg(e));for(let e=0;e<4;e++){let e=new V(new Li(.08,.16,Q(.8,1.8),6),r);e.position.set(Q(-.3,.3),.5,Q(-.3,.3)),e.rotation.set(Q(-.5,.5),0,Q(-.5,.5)),n.add(e)}n.position.set(Q(-16,16),-2.6,Q(-14,-4)),n.scale.setScalar(Q(.8,2)),t.add(n)}for(let e=0;e<26;e++){let n=new V(new Ri(.12,Q(1.5,3.5),5),o(`#3fae5a`));n.position.set(Q(-18,18),-1.6,Q(-12,-3)),t.add(n),c.push(t=>{n.rotation.z=Math.sin(t*1.4+e)*.15})}}else if(e.prop===`crystal`){for(let e=0;e<22;e++){let e=new V(new ao(1,0),o(qg([`#7fe7ff`,`#4fc3f7`,`#b3f0ff`]),{emissive:`#2fa7d8`,emissiveIntensity:.45,transparent:!0,opacity:.85}));e.scale.set(Q(.3,.6),Q(1,2.6),Q(.3,.6)),e.position.set(Q(-17,17),-2.2,Q(-13,-3)),e.rotation.z=Q(-.4,.4),t.add(e)}for(let e=0;e<12;e++){let e=new V(new co(.35,10,6,0,Math.PI*2,0,Math.PI/2),o(`#5ad1ff`,{emissive:`#3fb7ff`,emissiveIntensity:.8}));e.position.set(Q(-15,15),-2.2,Q(-9,-2)),t.add(e)}for(let e=0;e<10;e++){let e=new V(new Bi(Q(1.5,3)),o(`#2b4a63`));e.position.set(Q(-20,20),-1.5,Q(-18,-10)),t.add(e)}}else if(e.prop===`kelp`){for(let e=0;e<34;e++){let e=Q(4,9),n=new jn,r=new V(new Li(.06,.12,e,6,6),o(qg([`#3f9a4a`,`#5bbf5a`,`#2f7a3a`])));r.position.y=e/2,n.add(r);for(let t=0;t<5;t++){let r=new V(new co(.4,8,6),o(`#6fd06a`));r.scale.set(.35,1,.12),r.position.set(t%2?.25:-.25,e*(.25+t*.15),0),r.rotation.z=t%2?-.6:.6,n.add(r)}n.position.set(Q(-20,20),-2.6,Q(-16,-3)),t.add(n);let i=Q(0,6);c.push(e=>{n.rotation.z=Math.sin(e*.9+i)*.12,n.rotation.x=Math.sin(e*.7+i)*.05})}for(let e=0;e<6;e++){let e=new V(new Li(.5,.6,Q(4,7),8),o(`#6a4a2a`));e.rotation.z=Math.PI/2,e.rotation.y=Q(-.6,.6),e.position.set(Q(-16,16),-2.2,Q(-12,-4)),t.add(e)}for(let e=0;e<14;e++){let e=new V(new co(.08,6,4),new qr({color:`#c8ff7a`,fog:!1})),n=Q(0,6),r=Q(-14,14),i=Q(-8,2);t.add(e),c.push(t=>e.position.set(r+Math.sin(t*.5+n)*1.5,1+Math.sin(t*.8+n)*2,i))}}else if(e.prop===`colosseum`){for(let e=0;e<8;e++){let n=Math.PI*(.14+e/7*.72),r=Math.cos(n)*18,i=-Math.sin(n)*13-2,a=new V(new Li(.68,.82,10.5,12),o(`#ebe4d0`));a.position.set(r,2.6,i),t.add(a);let s=new V(new Li(1.05,1.15,.7,8),o(`#d4b06a`));s.position.set(r,-2.25,i),t.add(s);let l=new V(new Fi(1.9,.5,1.9),o(`#d4b06a`,{emissive:`#6a4e10`,emissiveIntensity:.35}));l.position.set(r,8,i),t.add(l);let u=new V(new ao(.48,0),o(`#6ef3ff`,{emissive:`#3ad8ff`,emissiveIntensity:.85}));u.position.set(r,9,i),t.add(u),c.push(t=>{u.rotation.y=t*1.4+e,u.position.y=9+Math.sin(t*1.8+e)*.18})}let e=new V(new so(6.8,7.35,48),new qr({color:`#ffd86b`,transparent:!0,opacity:.45,side:2}));e.rotation.x=-Math.PI/2,e.position.set(0,-2.55,-.3),t.add(e);let n=new V(new lo(7.5,.5,10,40,Math.PI),o(`#d4b06a`,{emissive:`#5a4210`,emissiveIntensity:.3}));n.position.set(0,-.5,-15.5),t.add(n);let r=new jn,i=o(`#ffe27a`,{emissive:`#d49a1a`,emissiveIntensity:.75}),a=new V(new Li(.14,.14,3.8,8),i);r.add(a);for(let e of[-.75,0,.75]){let t=new V(new Ri(.22,e?1.2:1.6,6),i);t.position.set(e,2.1+(e?-.15:.1),0),r.add(t)}let s=new V(new Fi(1.7,.22,.22),i);s.position.set(0,1.45,0),r.add(s),r.position.set(0,8.8,-15.5),t.add(r),c.push(e=>{r.position.y=8.8+Math.sin(e*1.3)*.25})}else if(e.prop===`palace`){for(let e of[-15,-10,10,15])for(let n of[-12,-6]){let r=new V(new Li(.7,.8,11,12),o(`#e8dcc0`));r.position.set(e,2.8,n),t.add(r);let i=new V(new Fi(2,.5,2),o(`#ffd23a`,{emissive:`#8a6a10`,emissiveIntensity:.3}));i.position.set(e,8.4,n),t.add(i);let a=new V(new lo(.9,.18,8,24,Math.PI*1.6),o(`#d4a020`));a.position.set(e,4,n+.8),a.rotation.z=.5,t.add(a)}let e=new V(new lo(9,.6,10,40,Math.PI),o(`#c23a3a`));e.position.set(0,0,-16),t.add(e);let n=new V(new co(1.4,24,16),o(`#fff4d0`,{emissive:`#ffd27a`,emissiveIntensity:.8}));n.position.set(0,9,-16),t.add(n),c.push(e=>{n.position.y=9+Math.sin(e)*.3});for(let e=0;e<10;e++){let e=new V(new co(.4,10,8),o(`#ff5a3a`,{emissive:`#ff3a1a`,emissiveIntensity:.7}));e.scale.y=1.3;let n=Q(-17,17),r=Q(3,7),i=Q(-10,-4),a=Q(0,6);t.add(e),c.push(t=>e.position.set(n,r+Math.sin(t*1.2+a)*.2,i))}}else{for(let e=0;e<14;e++){let e=new V(new Bi(Q(1.2,2.8)),o(`#2a1c20`));e.position.set(Q(-20,20),-1.8,Q(-16,-5)),t.add(e)}for(let e=0;e<9;e++){let n=new V(new oo(Q(3,7),Q(.25,.6)),new qr({color:`#ff6a1a`,fog:!1}));n.rotation.x=-Math.PI/2,n.rotation.z=Q(-.6,.6),n.position.set(Q(-16,16),-2.58,Q(-10,3)),t.add(n),c.push(t=>n.material.color.setHSL(.05+.03*Math.sin(t*2+e),1,.5+.08*Math.sin(t*3+e)))}}let l=new Fr,u=new Float32Array(360);for(let e=0;e<120;e++)u[e*3]=Q(-18,18),u[e*3+1]=Q(-3,8),u[e*3+2]=Q(-10,4);l.setAttribute(`position`,new br(u,3));let d=new Oi(l,new Ci({color:e.prop===`lava`?`#ffb057`:`#ffffff`,size:.09,transparent:!0,opacity:.7,fog:!1}));t.add(d),c.push((t,n)=>{for(let t=0;t<120;t++){let r=u[t*3+1]+n*(e.prop===`lava`?.9:.5);r>8&&(r=-3),u[t*3+1]=r}l.attributes.position.needsUpdate=!0});let f=new as(42,innerWidth/innerHeight,.1,120);return f.position.set(0,1.6,17),f.lookAt(0,.4,0),{scene:t,camera:f,anim:c}}var t_=[[-4,2.9,.2],[-4,.9,.6],[-4,-1.1,1],[-7,2.3,-.6],[-7,.3,-.2],[-7,-1.6,.2]],n_=[[4,2.8,.2],[4,.8,.6],[4,-1.2,1],[7,1.6,-.4]],r_=[[4,2.9,.2],[4,.9,.6],[4,-1.1,1],[7,2.3,-.6],[7,.3,-.2],[7,-1.6,.2]],i_=1.65,a_={name:`Đấu Trường Đại Dương`,sky:[`#52d8e8`,`#144d7a`,`#07142b`],floor:`#d9cca8`,fog:`#1b557a`,prop:`colosseum`},o_=e=>e.f?.pet||e.petKey;function s_(e){let t=Bd(e.look),n=new jn;n.add(t),n.position.set(...e.pos),n.rotation.y=e.side===`team`?0:Math.PI,n.scale.setScalar(e.scale),$.arena.scene.add(n);let r=new V(new so(.75,.95,32),new qr({color:e.side===`team`?G[e.el].color:`#ff4060`,transparent:!0,opacity:.55,side:2,blending:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.scale.setScalar(e.scale),$.arena.scene.add(r);let i=document.createElement(`div`);i.className=`ubar `+e.side+(e.boss?` boss`:``),i.innerHTML=`<small>${Yg(e.name)}</small><span class="hp"><i></i></span>${e.side,``}`,Jg(`.bbars`).appendChild(i);let a={...e,g:n,mesh:t,ring:r,bar:i,uni:t.userData.uniforms,home:n.position.clone(),hp:e.max,energy:e.side===`team`||$.pvp?30:0,frozen:0,dead:!1,flash:0,ph:Math.random()*6};return $.units.push(a),a}function c_(e){$.arena.scene.remove(e.g,e.ring),e.mesh.userData.dispose(),e.pet?.userData.dispose(),e.bar.remove(),$.units.splice($.units.indexOf(e),1)}var l_=e=>$.units.filter(t=>t.side===e&&!t.dead);function u_(e=1){return K.team.map(e=>K.fish.find(t=>t.id===e)).filter(e=>e&&sp(e.xp)>=5).slice(0,6).map((t,n)=>{let r=Jf(t),i=s_({side:`team`,f:t,name:t.name,el:t.el,look:pp(t),pos:t_[n],scale:.85,max:Math.round(r.hp*e),atk:r.atk,def:r.def,spd:50+sp(t.xp)+Q(0,10)});return t.pet&&Hf[t.pet]&&(i.pet=af(t.pet),i.pet.position.set(-1.1,.75,.4),i.pet.scale.setScalar(.9),i.g.add(i.pet)),i})}function d_(e){e.fish.slice(0,6).forEach((e,t)=>{let n=s_({side:`enemy`,zp:e.zp||null,petKey:e.pet,name:e.name,el:e.el,look:e.look,pos:r_[t],scale:.85,max:Math.round(e.stats.hp*i_),atk:e.stats.atk,def:e.stats.def,spd:50+e.lv+Q(0,10)});e.pet&&Hf[e.pet]&&(n.pet=af(e.pet),n.pet.position.set(-1.1,.75,.4),n.pet.scale.setScalar(.9),n.g.add(n.pet))}),Jg(`.waves`).innerHTML=`<i class="on">⚔</i>`,p_(`⚔ ${e.name}`,!1)}function f_(){let{m:e,l:t,wave:n}=$,r=Lg[e],i=e*3+t,a=$.tower?1+.3*($.tower-1)+.004*$.tower**2:(1+.7*i)*(1+.12*n);if(n<4){let e=Math.min(4,2+ +(n>=2)+ +(t===2)+($.tower?Math.min(2,Math.floor($.tower/12)):0));for(let t=0;t<e;t++){let e=qg(r.pool),o=yp(e),s=i>=3&&Math.random()<.5?{mu:Math.min(5,Math.floor(i/2))}:{};s_({side:`enemy`,name:`${pf[o.sp].replace(`Cá `,``)} ${G[e].name}`,el:e,look:{...o,form:+(n>=2),gear:s},pos:n_[t],scale:n>=2?.85:1,max:Math.round(650*a),atk:Math.round(105*a),def:Math.round(50*a),spd:Q(40,60)})}}else{let n=r.bossEl,i={...yp(n),sp:r.bossSp,fin:2,pattern:`saddle`,c1:new B(G[n].color).multiplyScalar(.7).getHexString()};i.c1=`#`+i.c1;let o=Math.min(5,2+e+ +(t===2));s_({side:`enemy`,boss:!0,name:r.boss,el:n,look:{...i,form:2,glow:G[n].color,gear:{mu:o,giap:o,vukhi:o,canh:o},aura:`#ff3050`},pos:[5.2,.9,0],scale:2,max:Math.round(650*a*5),atk:Math.round(105*a*1.35),def:Math.round(50*a*1.25),spd:55})}$.tower?(Jg(`.waves`).innerHTML=`<i class="on ${n===4?`skull`:``}">${$.tower}</i>`,p_(n===4?`Tầng ${$.tower} · BOSS ${r.boss}`:`Tháp · Tầng ${$.tower}`,n===4),n===4&&(J(`boss`),$.shake=.6)):(Jg(`.waves`).innerHTML=[0,1,2,3,4].map(e=>`<i class="${e<n?`done`:e===n?`on`:``} ${e===4?`skull`:``}">${e===4?`☠`:e+1}</i>`).join(``),p_(n<4?`Ải ${n+1} / 5`:`BOSS · ${r.boss}`,n===4),n===4&&(J(`boss`),$.shake=.6))}function p_(e,t){let n=Jg(`.banner`);n.className=`banner show`+(t?` boss`:``),n.textContent=e,clearTimeout(n._t),n._t=setTimeout(()=>{n.className=`banner`},1600)}var m_=new co(1,12,8);function h_(e,t=1){return new qr({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1,fog:!1})}function g_(e,t,{vel:n=new z,size:r=.12,life:i=.8,grow:a=0,grav:o=0,geo:s=m_}={}){let c=new V(s,h_(t));return c.position.copy(e),c.scale.setScalar(r),$.arena.scene.add(c),$.fx.push({m:c,vel:n,life:i,max:i,size:r,grow:a,grav:o}),c}function __(e,t,n=24,r=4,i=.12){for(let a=0;a<n;a++)g_(e,t,{vel:new z(Q(-1,1),Q(-1,1),Q(-1,1)).normalize().multiplyScalar(Q(r*.4,r)),size:Q(i*.6,i*1.4),life:Q(.4,.9)})}function v_(e,t,n=1.5){let r=new V(new lo(1,.06,8,40),h_(t));r.position.copy(e),$.arena.scene.add(r),$.fx.push({m:r,vel:new z,life:.6,max:.6,size:.2,grow:n*3,dispose:!0})}function y_(e,t,n=`#fff59a`){let r=[];for(let n=0;n<=10;n++){let i=e.clone().lerp(t,n/10);n&&n<10&&i.add(new z(Q(-.4,.4),Q(-.3,.3),Q(-.3,.3))),r.push(i)}for(let e of[.09,.035]){let t=new V(new uo(new Xi(r,!1,`catmullrom`,0),30,e,5),h_(e>.05?n:`#ffffff`));$.arena.scene.add(t),$.fx.push({m:t,vel:new z,life:.35,max:.35,size:1,grow:0,dispose:!0,keep:!0})}}function b_(e,t,n,r,i,a=!0){return new Promise(o=>{let s=g_(e,n,{size:r,life:99}),c=g_(e,`#ffffff`,{size:r*.5,life:99});$.fx.push({proj:!0,m:s,core:c,from:e.clone(),to:t.clone(),t:0,dur:i,trail:a,color:n,res:o,size:r})})}function x_(e){return new Promise(t=>$.timers.push({t:e/1e3,res:t}))}var S_=e=>e.g.position.clone().add(new z(0,.1*e.scale,0));function C_(e){let t=e.clone().project($.arena.camera);return{x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight}}function w_(e,t,n,r){let i=C_(e.g.position.clone().add(new z(Q(-.3,.3),.9*e.scale,0))),a=document.createElement(`div`);a.className=`dmg`+(r?` big`:``),a.textContent=t,a.style.color=n,a.style.left=i.x+`px`,a.style.top=i.y+`px`,Jg(`#battle`).appendChild(a),setTimeout(()=>a.remove(),1e3)}function T_(e,t,n){if(t.dead)return 0;let r=zg(e.el,t.el),i=Math.random()<.12+(o_(e)===`sao`?.12:0),a=o_(t)===`rua`?.82:1,o=e.atk*(1+(e.atkBuff||0)),s=Math.max(1,Math.round(o*n*r*(i?1.6:1)*a*(100/(100+t.def))*Q(.92,1.08)));return t.hp-=s,t.flash=1,t.energy=Math.min(100,t.energy+12),t.knock=i?1.4:1,t.kdir=Math.sign(t.home.x-e.home.x)||1,$.hitstop=Math.max($.hitstop||0,i?.13:.06),$.punch=Math.max($.punch||0,i?1:.45),N_(S_(t),i?`#fff2b0`:`#ffffff`,i?16:8,t.kdir),i&&(v_(S_(t),`#fff2b0`,1.6),F_(`#fff6d0`,.35)),w_(t,(i?`Chí mạng `:``)+s,r>1?`#ffdf5a`:r<1?`#c9d3dd`:`#ffffff`,i||r>1),J(i?`crit`:`hit`),i&&($.shake=Math.max($.shake,.2)),t.boss&&!t.phase2&&t.hp>0&&t.hp<t.max/2&&E_(t),t.hp<=0&&(t.hp=0,t.dead=!0,t.deadT=0,__(S_(t),G[t.el].color,30,5)),s}function E_(e){e.phase2=!0,e.atk=Math.round(e.atk*1.3),e.def=Math.round(e.def*1.15),e.scale*=1.2,e.ring.scale.setScalar(e.scale);let t={...e.look,aura:`#ffd23a`,glow:`#ffe27a`,gear:Object.fromEntries(Object.keys(e.look.gear).map(e=>[e,5]))};e.g.remove(e.mesh),e.mesh.userData.dispose(),e.mesh=Bd(t),e.g.add(e.mesh),e.uni=e.mesh.userData.uniforms,e.look=t,p_(`BIẾN HÌNH!`,!0),J(`boss`),$.shake=.8;for(let t=0;t<3;t++)v_(e.g.position.clone(),t%2?`#ff3050`:`#ffd23a`,2.5+t);__(S_(e),`#ffd23a`,60,7,.16),w_(e,`Công +30%`,`#ffd23a`,!0),e.bar.classList.add(`rage`)}function D_(e,t){if(e.dead)return;let n=Math.round(Math.min(t,e.max-e.hp));e.hp+=n,w_(e,`+`+n,`#7dff8a`);for(let t=0;t<8;t++)g_(e.g.position.clone().add(new z(Q(-.6,.6),Q(-.5,.2),Q(-.3,.3))),`#7dff8a`,{vel:new z(0,Q(1,2),0),size:.09,life:.9,geo:O_})}var O_=new ao(1,0).scale(.6,1,.25);async function k_(e,t){let n=e.side===`team`?1:-1;e.wind=.001,e.windDir=n,P_(e,G[e.el].color,8),await x_(170),e.wind=0,e.dashTo=t.g.position.clone().add(new z(-n*1.6*t.scale*.6,0,0)),e.dashT=0,await x_(220)}function A_(e,t){let n=S_(e);if(I_(n,G[t].color),t===`fire`){__(n,`#ff8a2a`,14,3,.12);for(let e=0;e<6;e++)g_(n.clone().add(new z(Q(-.3,.3),0,0)),`#ffcf5a`,{vel:new z(Q(-.4,.4),Q(1.5,2.5),0),size:.1,life:.6})}else if(t===`ice`)for(let e=0;e<8;e++)g_(n,`#c8f3ff`,{vel:new z(Q(-1,1),Q(-1,1),Q(-.5,.5)).normalize().multiplyScalar(3),size:.12,life:.5,geo:j_});else if(t===`thunder`)y_(n.clone().add(new z(Q(-.6,.6),1.6,0)),n,`#fff59a`),__(n,`#fff59a`,10,3,.08);else if(t===`wood`)for(let e=0;e<8;e++)g_(n,`#7ddc5a`,{vel:new z(Q(-1,1),Q(-.5,1.5),Q(-.5,.5)).multiplyScalar(2),size:.1,life:.7,geo:O_,grav:2});else for(let e=0;e<10;e++)g_(n,e%2?`#e0d0ff`:`#b58cff`,{vel:new z(Q(-1,1),Q(-1,1),0).normalize().multiplyScalar(2.5),size:.09,life:.6,geo:M_})}var j_=new ao(1,0).scale(.35,1.2,.35),M_=new ao(1,0).scale(1,1,.2);function N_(e,t,n,r){for(let i=0;i<n;i++)g_(e,t,{vel:new z(r*Q(1.5,5),Q(-2.5,2.5),Q(-1,1)),size:Q(.04,.08),life:Q(.25,.45),geo:j_,grav:3})}function P_(e,t,n){let r=S_(e);for(let i=0;i<n;i++){let n=new z(Q(-1,1),Q(-1,1),Q(-.4,.4)).normalize().multiplyScalar(1.3*e.scale);g_(r.clone().add(n),t,{vel:n.clone().multiplyScalar(-4.5),size:.08,life:.22})}}function F_(e,t=.5){let n=document.createElement(`div`);n.className=`bflash`,n.style.background=e,n.style.setProperty(`--op`,t),Jg(`#battle`).appendChild(n),setTimeout(()=>n.remove(),420)}function I_(e,t){let n=new V(new lo(.75,.07,6,24,Math.PI*.9),h_(t));n.position.copy(e),n.rotation.z=Q(-1,1)+Math.PI/2,n.rotation.y=Q(-.4,.4),$.arena.scene.add(n),$.fx.push({m:n,vel:new z,life:.28,max:.28,size:1,grow:0,dispose:!0,keep:!0});let r=new V(new lo(.75,.025,6,24,Math.PI*.9),h_(`#ffffff`));r.position.copy(e),r.rotation.copy(n.rotation),$.arena.scene.add(r),$.fx.push({m:r,vel:new z,life:.22,max:.22,size:1,grow:0,dispose:!0,keep:!0})}function L_(e,t,n=!1){let r=Jg(`#skillCutIn`);if(!r)return;let i=n?`#ff3b5c`:t.zp?`#ffd86b`:G[e.el].color,a=n?`☠ TUYỆT KỸ ÁC LONG`:t.zp||e.f?.zp||e.zp?`★ TUYỆT KỸ ZELDA`:`✦ TUYỆT KỸ HỆ ${G[e.el].name.toUpperCase()}`,o=$d(e.look,e.look.glow||i);r.className=`sk-cutin ${e.side} ${n?`boss`:``} ${t.zp||e.f?.zp||e.zp?`zp`:``}`,r.style.setProperty(`--skc`,i),r.innerHTML=`
    <div class="skc-plate">
      <span class="skc-rays"></span>
      <div class="skc-avatar"><img src="${o}" alt=""></div>
      <div class="skc-txt">
        <span class="skc-sub"><i>${a}</i> · ${Yg(e.name)}</span>
        <b class="skc-name">${Yg(t.name)}!</b>
      </div>
    </div>`,r.offsetWidth,r.classList.add(`show`),J(`skillcast`),clearTimeout(r._t),r._t=setTimeout(()=>{r.classList.remove(`show`)},Math.round(1250/($.speed||1)))}function R_(e,t){let n=e.g.position.clone().add(new z(0,-.55*e.scale,0));for(let r=0;r<2;r++){let i=new V(new so((.7+r*.35)*e.scale,(.86+r*.38)*e.scale,r?6:32),h_(r?`#ffffff`:t,.85));i.position.copy(n),i.rotation.x=-Math.PI/2,i.rotation.z=r*.5,$.arena.scene.add(i),$.fx.push({m:i,vel:new z(0,.15,0),life:.62,max:.62,size:1,grow:1.5+r*.6,dispose:!0})}for(let r=0;r<14;r++){let i=r/14*Math.PI*2;g_(n.clone().add(new z(Math.cos(i)*.95*e.scale,Q(0,.4),Math.sin(i)*.95*e.scale)),r%2?`#ffffff`:t,{vel:new z(0,Q(1.8,3.4),0),size:.09*e.scale,life:.55,geo:M_})}}function z_(e,t,n=1.25){for(let r of[-.68,.68]){let i=new V(new lo(.95*n,.09*n,6,26,Math.PI*.95),h_(t));i.position.copy(e),i.rotation.z=r+Math.PI/2,i.rotation.y=Q(-.25,.25),$.arena.scene.add(i),$.fx.push({m:i,vel:new z,life:.34,max:.34,size:1,grow:0,dispose:!0,keep:!0});let a=new V(new lo(.95*n,.035*n,6,26,Math.PI*.95),h_(`#ffffff`));a.position.copy(e),a.rotation.copy(i.rotation),$.arena.scene.add(a),$.fx.push({m:a,vel:new z,life:.26,max:.26,size:1,grow:0,dispose:!0,keep:!0})}v_(e.clone(),t,1.8*n)}function B_(e,t,n=.68,r=13,i=.62){let a=new V(new Li(n,n*1.18,r,18,1,!0),h_(t,.72));a.position.copy(e).add(new z(0,r*.42,0)),$.arena.scene.add(a),$.fx.push({m:a,vel:new z,life:i,max:i,size:1,grow:0,dispose:!0,keep:!0});let o=new V(new Li(n*.42,n*.5,r,14,1,!0),h_(`#ffffff`,.85));o.position.copy(a.position),$.arena.scene.add(o),$.fx.push({m:o,vel:new z,life:i*.8,max:i*.8,size:1,grow:0,dispose:!0,keep:!0}),v_(e.clone(),t,n*2.5)}function V_(e){e.dead||e.frozen||(e.frozen=1,w_(e,`Đóng băng!`,`#9be8ff`),e.ice||=W_(e))}async function H_(e,t){let n=qg(t);J(`swing`),await k_(e,n),A_(n,e.el),T_(e,n,1),e.energy=Math.min(100,e.energy+34),await x_(320),o_(e)===`cua`&&!n.dead&&(w_(n,`Cua kẹp!`,`#ff8a6a`),I_(S_(n),`#ff5a3a`),T_(e,n,.45),await x_(200))}async function U_(e,t,n){let r=e.el,i=Qf(e),a=i.zp?`#ffd86b`:G[r].color,o=G[r].color;e.energy=0,L_(e,i,!1),R_(e,a),w_(e,i.name+`!`,a,!0),e.cast=1.15,F_(a,.34),$.punch=.95;for(let t=0;t<3;t++)P_(e,t%2?`#ffffff`:o,12),await x_(95);if(i.mode===`heal`){J(`heal`);for(let t of n)i.fx===`goldshield`?(B_(t.g.position.clone(),`#ffd86b`,.65*t.scale,10,.55),__(S_(t),`#ffe58f`,20,4,.11)):(v_(t.g.position.clone(),`#7dff8a`,1.65),v_(t.g.position.clone().add(new z(0,.35,0)),`#c8ff9a`,1.2),__(S_(t),`#7dff8a`,16,3.2,.1)),D_(t,e.atk*(i.healAtk||1.15)+t.max*(i.healMax||.11)),i.buffAtk&&(t.atkBuff=Math.max(t.atkBuff||0,i.buffAtk),w_(t,`Công +${Math.round(i.buffAtk*100)}%`,`#ffd86b`,!0));await x_(460);return}let s=e=>e.reduce((e,t)=>t.hp<e.hp?t:e),c=e=>e.reduce((e,t)=>t.hp>e.hp?t:e),l=[],u=[];if(i.mode===`low`||i.mode===`hits2_low`)l=[s(t)];else if(i.mode===`high`)l=[c(t)];else if(i.mode===`single`||i.mode===`hits2`)l=[qg(t)];else if(i.mode===`multi2`)l=[...t].sort(()=>Math.random()-.5).slice(0,2);else if(i.mode===`splash`){let e=s(t);l=[e],u=t.filter(t=>t!==e)}else if(i.mode===`chain2`){let e=qg(t);l=[e];let n=t.filter(t=>t!==e);n.length&&(u=[qg(n)])}else l=[...t];let d=0,f=i.fx||`meteor`;if(i.mode===`hits2`||i.mode===`hits2_low`){let t=l[0];await k_(e,t);for(let n=0;n<2&&!t.dead;n++)J(`swing`),z_(S_(t),n===0?o:a,1+n*.28),__(S_(t),o,22,4.8,.12),$.shake=.28,d+=T_(e,t,i.mult),await x_(190)}else if(f===`xslash`){J(`swing`),await k_(e,l[0]);for(let t of l)z_(S_(t),o,1.3*t.scale),__(S_(t),a,28,5.5,.13),N_(S_(t),`#ffffff`,18,e.side===`team`?1:-1),$.shake=.34,d+=T_(e,t,i.mult)}else if(f===`phoenix`||f===`meteor`){J(`fire`);let t=l[0];for(let n=-1;n<=1;n++)b_(S_(e).add(new z(0,n*.42,n*.15)),S_(t),n===0?`#ffe07a`:`#ff6a1a`,n===0?.48:.24,.48+Math.abs(n)*.05);await x_(510),B_(t.g.position.clone(),`#ff7a2a`,.85*t.scale,13,.62),__(S_(t),`#ff9a3a`,46,6.8,.17),__(S_(t),`#fff09a`,24,3.8,.11),$.shake=.48,d+=T_(e,t,i.mult);for(let t of u)v_(S_(t),`#ff7a2a`,1.6),__(S_(t),`#ff9a3a`,18,4.2,.12),d+=T_(e,t,i.subMult||.65)}else if(f===`dragonwave`){J(`fire`),await Promise.all(l.map((t,n)=>b_(S_(e).add(new z(0,(n-1)*.3,0)),S_(t),`#ff8028`,.34,.45+n*.04))),$.shake=.42;for(let t of l)B_(t.g.position.clone(),`#ff6a1a`,.62*t.scale,10,.5),__(S_(t),`#ffb347`,26,5,.13),d+=T_(e,t,i.mult)}else if(f===`iceblades`||f===`spikes`){J(r===`wood`?`swing`:`ice`);let t=r===`wood`?`#7dff8a`:`#9be8ff`;for(let n of l)for(let r=0;r<4;r++)b_(S_(e).add(new z(0,(r-1.5)*.36,0)),S_(n),r%2?`#ffffff`:t,.17,.38+r*.045);await x_(480),$.shake=.32;for(let n of l){z_(S_(n),t,1.1);for(let e=0;e<16;e++)g_(S_(n),t,{vel:new z(Q(-1,1),Q(-1,1),Q(-.6,.6)).normalize().multiplyScalar(4.4),size:.14,life:.55,geo:j_});d+=T_(e,n,i.mult)}for(let n of u)__(S_(n),t,18,4,.11),d+=T_(e,n,i.subMult||.75)}else if(f===`blizzard`){J(`ice`);for(let e of l){B_(e.g.position.clone(),`#8ae8ff`,.72*e.scale,12,.6);for(let t=0;t<14;t++)g_(S_(e).add(new z(Q(-1.2,1.2),Q(2.2,4.5),Q(-.5,.5))),`#d8f8ff`,{vel:new z(Q(-1.2,1.2),-Q(4,7),0),size:.13,life:.55,geo:j_})}await x_(240),$.shake=.35;for(let t of l)__(S_(t),`#d8f6ff`,22,4.2,.11),d+=T_(e,t,i.mult)}else if(f===`railbolt`){J(`laser`);for(let t of l)y_(S_(e),S_(t),`#6ef7ff`),y_(S_(e),S_(t),`#fff59a`),v_(S_(t),`#6ef7ff`,1.7),__(S_(t),`#fff59a`,24,5,.11);await x_(140),$.shake=.34;for(let t of l)d+=T_(e,t,i.mult);if(u.length){await x_(110),J(`thunder`);for(let t of u)y_(S_(l[0]),S_(t),`#fff59a`),__(S_(t),`#6ef7ff`,18,4.2,.1),d+=T_(e,t,i.subMult||.9)}}else if(f===`thunderstorm`){J(`thunder`);for(let e of l){for(let t=0;t<2;t++)y_(S_(e).add(new z(Q(-1.2,1.2),8,Q(-.4,.4))),S_(e),t?`#6ef7ff`:`#fff59a`);B_(e.g.position.clone(),`#ffe86b`,.55*e.scale,13,.48),__(S_(e),`#fff59a`,22,4.8,.11)}$.shake=.42,await x_(150);for(let t of l)d+=T_(e,t,i.mult)}else{J(`moon`);for(let e of l){B_(e.g.position.clone(),f===`mooneclipse`?`#b37aff`:`#d8c2ff`,.72*e.scale,13,.66);for(let t=0;t<12;t++)g_(S_(e).add(new z(Q(-1,1),Q(2.5,5),Q(-.4,.4))),t%2?`#ffe9a8`:`#e0d0ff`,{vel:new z(Q(-.6,.6),-Q(4,6.5),0),size:.13,life:.55,geo:M_})}await x_(200),$.shake=.34;for(let t of l)__(S_(t),`#e0d0ff`,20,4.2,.11),d+=T_(e,t,i.mult)}if(i.freeze)for(let e of l)V_(e);if(i.freezeOne){let e=l.filter(e=>!e.dead);e.length&&V_(qg(e))}if(i.freezeChance)for(let e of l)!e.dead&&Math.random()<i.freezeChance&&V_(e);if(i.drain&&d>0&&n.length){let e=n.reduce((e,t)=>t.hp/t.max<e.hp/e.max?t:e);v_(e.g.position.clone(),`#c9a8ff`,1.4),D_(e,d*i.drain)}if(i.selfDrain&&d>0&&!e.dead&&(v_(e.g.position.clone(),`#7dff8a`,1.35),D_(e,d*i.selfDrain)),i.selfHeal&&!e.dead&&(v_(e.g.position.clone(),`#ffe07a`,1.4),D_(e,e.max*i.selfHeal)),i.teamHealPct)for(let e of n)v_(e.g.position.clone(),`#7dff8a`,1.3),D_(e,e.max*i.teamHealPct);i.selfEn&&!e.dead&&(e.energy=Math.min(100,e.energy+i.selfEn),w_(e,`+${i.selfEn} Nộ`,`#ffe27a`)),await x_(460)}function W_(e){let t=new V(new io(1.1*e.scale,0),new Co({color:`#bff1ff`,gradientMap:_d,transparent:!0,opacity:.5}));return t.position.copy(e.g.position),$.arena.scene.add(t),t}async function G_(e,t){let n=G[e.el].color;e.energy=0,L_(e,{name:`Đại Hải Khiếu`},!0),R_(e,`#ff3b5c`),w_(e,`Đại Hải Khiếu!`,`#ff5a6a`,!0),$.shake=.58,J(`boss`);for(let t=0;t<3;t++)v_(e.g.position.clone(),t%2?`#ff3b5c`:n,2.2+t),await x_(110);for(let r of t)b_(S_(e),S_(r),n,.34,.45);await x_(470);for(let r of t)B_(r.g.position.clone(),n,.55*r.scale,10,.48),__(S_(r),n,22,4.5,.13),T_(e,r,.95);await x_(450)}async function K_(e){let t=l_(e.side===`team`?`enemy`:`team`),n=l_(e.side);t.length&&(o_(e)===`sua`&&e.hp<e.max&&D_(e,e.max*.07),e.frozen?(e.frozen--,w_(e,`Bị đóng băng`,`#9be8ff`),!e.frozen&&e.ice&&(__(e.ice.position,`#d8f6ff`,20,3,.1),$.arena.scene.remove(e.ice),e.ice=null),await x_(450)):(e.side===`team`&&e.energy>=100&&($.auto||e.want)?(e.want=!1,await U_(e,t,n)):e.side===`enemy`&&e.energy>=100?e.boss?await G_(e,t):await U_(e,t,n):await H_(e,t),e.side===`enemy`&&!e.boss&&!$.pvp&&(e.energy=Math.min(100,e.energy+8)),e.boss&&(e.energy=Math.min(100,e.energy+18))))}async function q_(){let e=$.run;for(;$.active&&e===$.run;){$.queue.length||($.queue=$.units.filter(e=>!e.dead).sort((e,t)=>t.spd-e.spd));let t=$.queue.shift();if(t&&!t.dead){if(d1(),await K_(t),e!==$.run)return;if($.turns=($.turns||0)+1,J_(),d1(),!l_(`enemy`).length){if(await e1(),e!==$.run)return}else if(!l_(`team`).length){u1();return}else if($.skipQueued){$_();return}}}}function J_(){let e=Jg(`#bSkip`);if(!e)return;let t=e.querySelector(`span`);e.disabled=!!$.settled;let n=($.turns||0)>=1;e.classList.toggle(`ready`,n&&!$.settled),e.classList.toggle(`queued`,!n&&!!$.skipQueued),t&&(t.textContent=$.settled?`Đã xong`:n?`Bỏ qua ngay`:$.skipQueued?`Chờ hết lượt 1…`:`Bỏ qua (sau lượt 1)`)}function Y_(e,t,n){if(t.dead)return 0;let r=zg(e.el,t.el),i=Math.random()<.12+(o_(e)===`sao`?.12:0),a=o_(t)===`rua`?.82:1,o=e.atk*(1+(e.atkBuff||0)),s=Math.max(1,Math.round(o*n*r*(i?1.6:1)*a*(100/(100+t.def))*Q(.92,1.08)));return t.hp-=s,t.energy=Math.min(100,t.energy+12),t.boss&&!t.phase2&&t.hp>0&&t.hp<t.max/2&&(t.phase2=!0,t.atk=Math.round(t.atk*1.3),t.def=Math.round(t.def*1.15)),t.hp<=0&&(t.hp=0,t.dead=!0,t.deadT=1.2),s}function X_(e,t){e.dead||(e.hp=Math.round(Math.min(e.max,e.hp+t)))}function Z_(e){let t=l_(e.side===`team`?`enemy`:`team`),n=l_(e.side);if(t.length){if(o_(e)===`sua`&&e.hp<e.max&&X_(e,e.max*.07),e.frozen>0)e.frozen--,!e.frozen&&e.ice&&($.arena.scene.remove(e.ice),e.ice=null);else{if(e.energy>=100){if(e.energy=0,e.want=!1,e.side===`enemy`&&e.boss)for(let n of t)Y_(e,n,.95);else{let r=Qf(e);if(r.mode===`heal`)for(let t of n)X_(t,e.atk*(r.healAtk||1.15)+t.max*(r.healMax||.11)),r.buffAtk&&(t.atkBuff=Math.max(t.atkBuff||0,r.buffAtk));else{let i=e=>e.reduce((e,t)=>t.hp<e.hp?t:e),a=e=>e.reduce((e,t)=>t.hp>e.hp?t:e),o=[],s=[];if(r.mode===`low`||r.mode===`hits2_low`)o=[i(t)];else if(r.mode===`high`)o=[a(t)];else if(r.mode===`single`||r.mode===`hits2`)o=[qg(t)];else if(r.mode===`multi2`)o=[...t].sort(()=>Math.random()-.5).slice(0,2);else if(r.mode===`splash`){let e=i(t);o=[e],s=t.filter(t=>t!==e)}else if(r.mode===`chain2`){let e=qg(t);o=[e];let n=t.filter(t=>t!==e);n.length&&(s=[qg(n)])}else o=[...t];let c=0;if(r.mode===`hits2`||r.mode===`hits2_low`){let t=o[0];for(let n=0;n<2;n++)t.dead||(c+=Y_(e,t,r.mult))}else{for(let t of o)c+=Y_(e,t,r.mult);for(let t of s)c+=Y_(e,t,r.subMult||.7)}if(r.freeze)for(let e of o)e.dead||(e.frozen=1);if(r.freezeOne){let e=o.filter(e=>!e.dead);e.length&&(qg(e).frozen=1)}if(r.freezeChance)for(let e of o)!e.dead&&Math.random()<r.freezeChance&&(e.frozen=1);if(r.drain&&c>0&&n.length&&X_(n.reduce((e,t)=>t.hp/t.max<e.hp/e.max?t:e),c*r.drain),r.selfDrain&&c>0&&X_(e,c*r.selfDrain),r.selfHeal&&X_(e,e.max*r.selfHeal),r.teamHealPct)for(let e of n)X_(e,e.max*r.teamHealPct);r.selfEn&&(e.energy=Math.min(100,e.energy+r.selfEn))}}}else{let n=qg(t);Y_(e,n,1),e.energy=Math.min(100,e.energy+34),o_(e)===`cua`&&!n.dead&&Y_(e,n,.45)}e.side===`enemy`&&!e.boss&&!$.pvp&&(e.energy=Math.min(100,e.energy+8)),e.boss&&(e.energy=Math.min(100,e.energy+18))}}}function Q_(){let e=0;for(;l_(`team`).length&&l_(`enemy`).length&&e<900;){$.queue.length||($.queue=$.units.filter(e=>!e.dead).sort((e,t)=>t.spd-e.spd));let t=$.queue.shift();t&&!t.dead&&(Z_(t),e++)}if(l_(`team`).length&&l_(`enemy`).length){let e=l_(`team`).reduce((e,t)=>e+t.hp/t.max,0)/Math.max(1,l_(`team`).length),t=l_(`enemy`).reduce((e,t)=>e+t.hp/t.max,0)/Math.max(1,l_(`enemy`).length);for(let n of l_(e>=t?`enemy`:`team`))n.hp=0,n.dead=!0,n.deadT=1.2}}function $_(){if($.active&&!$.settled)for($.settled=!0,$.skipQueued=!1,$.run++,$.timers.length=0,Jg(`#skillCutIn`)?.classList.remove(`show`),J_();;){if(Q_(),d1(),!l_(`team`).length){u1(!0);return}if($.pvp){for(let e of l_(`team`))e.f.xp+=qf(35);J(`win`),p_(`CHIẾN THẮNG!`,!1),__(new z(0,1.2,0),`#ffd23a`,65,6,.16),q(),hh(),(0,$.pvp.onDone)(!0,()=>h1());return}let e=$.tower?Math.floor($.tower/7):$.m*3+$.l,t=Math.round(25*(1+e)*($.wave===4?6:1));t=qf(t),$.coins+=t,K.coins+=t;for(let t of l_(`team`))t.f.xp+=qf(18*(1+e));if(Zg.track(`win`),q(),hh(),$.tower){o1(!0);return}for(let e of $.units.filter(e=>e.side===`enemy`))c_(e);if($.queue=[],$.wave<4){$.wave++;for(let e of l_(`team`))X_(e,e.max*.2);f_()}else{i1(!0);return}}}async function e1(){if($.pvp){$.settled=!0,J_(),$.run++;for(let e of l_(`team`))e.f.xp+=qf(35);J(`win`),p_(`CHIẾN THẮNG!`,!1),__(new z(0,1.2,0),`#ffd23a`,65,6,.16),q(),hh();let e=$.pvp.onDone;setTimeout(()=>e(!0,()=>h1()),950);return}let e=$.tower?Math.floor($.tower/7):$.m*3+$.l,t=Math.round(25*(1+e)*($.wave===4?6:1));t=qf(t),$.coins+=t,K.coins+=t;for(let t of l_(`team`))t.f.xp+=qf(18*(1+e));if(Zg.track(`win`),q(),hh(),$.tower)await x_(900),o1();else{await x_(900);for(let e of $.units.filter(e=>e.side===`enemy`))c_(e);if($.queue=[],$.wave<4){$.wave++;for(let e of l_(`team`))D_(e,e.max*.2);f_(),await x_(900)}else i1()}}var t1=(e,t)=>Math.min(.35,+(.1+e*.035+t*.03).toFixed(3)),n1=e=>Math.min(.45,+(.15+Math.floor(e/10)*.03).toFixed(3)),r1=(e,t)=>qf(250*(1+e*3+t));function i1(e=!1){$.settled=!0,J_(),$.run++;let{m:t,l:n}=$,r=t*3+n,i=Bg(t,n),a=!K.boss.cleared[i];K.boss.cleared[i]=!0;let o=2+r+(a?8:0);K.gems+=o;let s=Math.min(5,Math.floor(r/2)+ +(Math.random()<.35)),c=Object.keys(vf),l=t1(t,n),u=Math.random()<l,d={id:`g`+Date.now().toString(36),slot:qg(c),tier:s,el:If(),set:u?`robot`:Math.random()<.3+.2*n?Lg[t].set:void 0},f=!u&&Math.random()<l*.5;a1(d,r>=5&&Math.random()<.5?{id:`g`+Date.now().toString(36)+`x`,slot:qg(c),tier:Math.max(0,s-1),el:If(),set:f?`robot`:Math.random()<.4?Lg[t].set:void 0}:null,`Thưởng: ${$.coins} xu · ${o} ngọc${a?` (thưởng lần đầu +8 ngọc)`:``}`,e)}function a1(e,t,n,r=!1){let i=e.tier,a=Cf(e),o=a?zf.robot.color:_f[i].color;q(),hh(),J(`win`),p_(a?`SIÊU GIÁP ROBOT!`:`CHIẾN THẮNG!`,!1),__(new z(4.6,-1.6,.5),o,55,5.5,.15);let s=()=>{K.bag.push(e),t&&K.bag.push(t),q(),hh(),Km(!0),ch(`<div class="reveal" style="--t:${o}">
      ${a?`<span class="rb-dropbadge">🤖 ĐỘC QUYỀN BOSS · +${Math.round((bf-1)*100)}% CHỈ SỐ GỐC</span>`:``}
      <img src="${ef(e.slot,e.tier,a)}" alt="" class="rv">
      <h2 style="color:${o}">${Tf(e)}</h2>
      <p>${Object.entries(wf(e)).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${t}`).join(` · `)}</p>
      ${e.set?`<p style="color:${zf[e.set].color}"><b>${zf[e.set].name}</b> (gom 3 hoặc 5 món kích hoạt hào quang & thưởng bộ)</p>`:``}
      ${t?`<p>Thêm: <b style="color:${Cf(t)?zf.robot.color:_f[t.tier].color}">${Tf(t)}</b></p>`:``}
      <p class="muted">${n}</p></div>`,$.tower&&$.tower<100?[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>h1()},{label:`Tầng ${$.tower+1} · 5 thể lực`,cls:`btn-gold`,fn:()=>s1()}]:[{label:`Về hồ`,cls:`btn-gold`,fn:()=>h1()}],``,!1)};if(r){s();return}let c=document.createElement(`button`);c.className=`drop`+(a?` robot`:``),c.style.setProperty(`--t`,o),c.innerHTML=`<span class="beam"></span><img src="${ef(e.slot,e.tier,a)}" alt=""><b>${a?`🤖 Nhặt Giáp Robot`:`Nhặt đồ`}</b>`;let l=C_(new z(4.6,-1.6,.5));c.style.left=l.x+`px`,c.style.top=l.y+`px`,Jg(`#battle`).appendChild(c),c.onclick=()=>{J(`coin`),c.remove(),s()}}function o1(e=!1){$.settled=!0,J_(),$.run++;let t=$.tower,n=t%10==0;K.tower=Math.max(K.tower||0,t);let r=n?5+t/5:t%5==0?2:0;if(K.gems+=r,Zg.track(`tower`),q(),hh(),Km(!0),J(`win`),p_(`Qua tầng ${t}!`,!1),n){let n=Math.min(5,1+Math.floor(t/20)),i=Math.random()<n1(t);a1({id:`g`+Date.now().toString(36),slot:qg(Object.keys(vf)),tier:n,el:If(),set:i?`robot`:Lg[Math.min(4,Math.floor((t-1)/20))].set},null,`Tầng ${t}: ${$.coins} xu · ${r} ngọc`,e);return}let i=t+1;ch(`<h2>Qua tầng ${t}!</h2><p>Nhặt được ${$.coins} xu${r?` · ${r} ngọc`:``}.</p><p class="muted">Đội giữ nguyên máu khi lên tầng. Tầng boss: 10, 20, 30…</p>`,t>=100?[{label:`Về hồ`,cls:`btn-gold`,fn:()=>h1()}]:[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>h1()},{label:`Tầng ${i} · 5 thể lực`,cls:`btn-gold`,fn:()=>s1()}],``,!1)}function s1(){let e=Ug();if(e.v<5){Z(`Hết thể lực.`),h1(),Gg();return}e.v>=60&&(e.t=Date.now()),e.v-=5,q(),Wg(),$.tower++,$.coins=0,$.queue=[],$.turns=0,$.skipQueued=!1,$.settled=!1,$.run++,J_(),c1();for(let e of $.units.filter(e=>e.side===`enemy`||e.dead))c_(e);for(let e of l_(`team`))D_(e,e.max*.15);$.wave=$.tower%10==0?4:0,f_(),d1();let t=$.run;x_(1e3).then(()=>{t===$.run&&q_()})}function c1(){$.m=Math.min(4,Math.floor(($.tower-1)/20)),$.l=0,Jg(`.bmap`).textContent=`Tháp Thủy Thần · Tầng ${$.tower}`}function l1(){f1(0,0,Math.min(100,(K.tower||0)+1))}function u1(e=!1){if($.settled=!0,J_(),$.run++,J(`lose`),$.pvp){p_(`THẤT BẠI`,!0);let t=$.pvp.onDone;e?t(!1,()=>h1()):setTimeout(()=>t(!1,()=>h1()),850)}else $.tower?ch(`<h2>Dừng ở tầng ${$.tower}</h2><p>Kỷ lục: tầng ${K.tower||0}. Nhặt được ${$.coins} xu.</p><p class="muted">Lên cấp, cường hóa trang bị rồi leo tiếp.</p>`,[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>h1()}],``,!1):ch(`<h2>Đội đã thua</h2><p>Ải ${$.wave+1}/5 của ${Lg[$.m].name}. Nhặt được ${$.coins} xu.</p><p class="muted">Gợi ý: cho cá lên cấp, tiến hóa, mặc trang bị tốt hơn hoặc chọn cá khắc hệ (Lửa > Mộc > Sấm > Băng > Lửa).</p>`,[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>h1()},{label:`Đánh lại`,cls:`btn-gold`,fn:()=>f1($.m,$.l)}],``,!1)}function d1(){let e=Jg(`.bteam`),t=$.units.filter(e=>e.side===`team`);e.childElementCount!==t.length&&(e.innerHTML=t.map((e,t)=>{let n=Qf(e);return`<div class="tcard" data-i="${t}" style="--el:${G[e.el].color}">
      <img src="${$d(e.look,e.look.glow)}" alt=""><div class="tinfo"><b>${Yg(e.name)}</b><span class="hp"><i></i></span><span class="en"><i></i></span></div>
      <button class="sk" aria-label="${Yg(n.name)}" title="${Yg(n.name)}: ${Yg(n.desc)}">${Yg(n.name)}</button></div>`}).join(``),e.querySelectorAll(`.tcard`).forEach(e=>{let n=t[+e.dataset.i];e.querySelector(`.sk`).onclick=()=>{n.energy>=100&&!n.dead&&(n.want=!0,J(`click`),$.queue=[n,...$.queue.filter(e=>e!==n)],e.classList.add(`queued`))}})),t.forEach((t,n)=>{let r=e.children[n];r.querySelector(`.hp i`).style.width=t.hp/t.max*100+`%`,r.querySelector(`.en i`).style.width=t.energy+`%`,r.classList.toggle(`ready`,t.energy>=100&&!t.dead),r.classList.toggle(`dead`,t.dead),t.want||r.classList.remove(`queued`)})}function f1(e,t,n=0){if(lh(),$.active&&m1(),!K.team.map(e=>K.fish.find(t=>t.id===e)).filter(e=>e&&sp(e.xp)>=5).length){Z(`Đội chưa có cá. Chọn cá Lv 5 trở lên vào đội.`),A1();return}let r=Ug(),i=n?5:Vg(e,t);n&&(e=Math.min(4,Math.floor((n-1)/20)),t=0),r.v<i?(Z(`Cần ${i} thể lực, bạn còn ${r.v}.`),Gg()):(r.v>=60&&(r.t=Date.now()),r.v-=i,q(),Wg(),$.arena=e_(Lg[e]),Object.assign($,{active:!0,pvp:null,m:e,l:t,tower:n,wave:n&&n%10==0?4:0,coins:0,queue:[],units:[],fx:[],timers:[],turns:0,skipQueued:!1,settled:!1,run:($.run||0)+1,shake:0}),J_(),document.body.classList.remove(`inpvp`),document.body.classList.add(`inbattle`),Kp(),Jg(`#battle`).classList.remove(`hidden`),Jg(`.bmap`).textContent=n?`Tháp Thủy Thần · Tầng ${n}`:`${Lg[e].name} · Cấp ${t+1}`,Jg(`#bAuto`).classList.toggle(`on`,$.auto),Jg(`.bteam`).innerHTML=``,u_(),f_(),d1(),g1(),x_(1200).then(()=>q_()))}function p1(e,t){return lh(),$.active&&m1(),K.team.map(e=>K.fish.find(t=>t.id===e)).filter(e=>e&&sp(e.xp)>=5).length?($.arena=e_(a_),Object.assign($,{active:!0,pvp:{rival:e,onDone:t},m:0,l:0,tower:0,wave:0,coins:0,queue:[],units:[],fx:[],timers:[],turns:0,skipQueued:!1,settled:!1,run:($.run||0)+1,shake:0}),J_(),document.body.classList.add(`inbattle`,`inpvp`),Kp(),Jg(`#battle`).classList.remove(`hidden`),Jg(`.bmap`).textContent=`Đấu Trường · ⚔ ${e.name} (${e.pts}đ)`,Jg(`#bAuto`).classList.toggle(`on`,$.auto),Jg(`.bteam`).innerHTML=``,u_(i_),d_(e),d1(),g1(),x_(1200).then(()=>q_()),!0):(Z(`Đội chưa có cá. Chọn cá Lv 5 trở lên vào đội.`),A1(()=>Zg.openArena?.()),!1)}function m1(){for(let e of[...$.units])c_(e);for(let e of $.fx)e.m&&($.arena.scene.remove(e.m),e.m.material.dispose(),e.dispose&&e.m.geometry.dispose()),e.core&&$.arena.scene.remove(e.core);$.fx=[],$.timers=[],Jg(`#battle`).querySelectorAll(`.drop,.dmg`).forEach(e=>e.remove()),Jg(`#skillCutIn`)?.classList.remove(`show`)}function h1(){$.run++,m1(),$.active=!1,$.pvp=null,document.body.classList.remove(`inbattle`,`inpvp`),Kp(),Jg(`#battle`).classList.add(`hidden`),hh()}function g1(){$.arena&&($.arena.camera.aspect=innerWidth/innerHeight,$.arena.camera.updateProjectionMatrix())}function _1(e){if(!$.active)return;$.hitstop>0&&($.hitstop-=e);let t=e*$.speed*($.hitstop>0?.06:1);$.time+=t;let n=$.time;for(let e of $.arena.anim)e(n,t);for(let e of[...$.timers])e.t-=t,e.t<=0&&($.timers.splice($.timers.indexOf(e),1),e.res());for(let e of $.units){e.uni.uTime.value+=t,e.uni.uAmp.value=e.dead?.02:.12;let r=e.home.clone();if(r.y+=Math.sin(n*2+e.ph)*.12,e.wind>0&&(e.wind=Math.min(1,e.wind+t*7),r.x-=e.windDir*.55*Math.sin(e.wind*Math.PI/2)),e.dashTo){e.dashT+=t/.5,e.dashT<.5&&Math.random()<.85&&g_(e.g.position.clone().add(new z(Q(-.2,.2),Q(-.2,.2),0)),G[e.el].color,{size:.14*e.scale,life:.28});let n=e.dashT<.5?e.dashT*2:2-e.dashT*2;r.lerp(e.dashTo,Math.max(0,Math.sin(Math.min(1,n)*Math.PI/2))),e.dashT>=1&&(e.dashTo=null)}if(e.flash>0&&(e.flash-=t*3,r.x+=Math.sin(n*60)*.08*e.flash),e.knock>0&&(e.knock=Math.max(0,e.knock-t*4),r.x+=e.kdir*.6*e.knock*e.knock),e.cast>0?(e.cast-=t*1.5,e.g.scale.setScalar(e.scale*(1+.12*Math.sin(e.cast*Math.PI)))):e.dead||e.g.scale.setScalar(e.scale),!e.dead){let n=e.dashTo&&e.dashT<.5?Math.sin(e.dashT*2*Math.PI)*.35:e.wind>0?-.18*e.wind:0;e.g.rotation.z+=((e.side===`team`?-n:n)-e.g.rotation.z)*Math.min(1,t*14),e.knock>0&&(e.g.scale.x*=1-.18*e.knock,e.g.scale.y*=1+.14*e.knock)}e.dead&&(e.deadT+=t,e.g.rotation.z=Math.min(Math.PI,e.deadT*4)*(e.side===`team`?1:-1),r.y=e.home.y-e.deadT*1.2,e.g.scale.setScalar(e.scale*Math.max(.01,1-e.deadT*.6)),e.ring.visible=!1,e.bar.style.display=`none`),e.g.position.copy(r),e.ring.position.set(r.x,r.y-.7*e.scale,r.z),e.ring.material.opacity=.35+.25*Math.sin(n*3+e.ph),e.ice&&e.ice.position.copy(r);let i=e.mesh.children[1];if(i?.material&&(i.material.emissiveIntensity=e.flash>0?e.flash*.8:e.look.glow?.4:0),i?.material&&e.flash>0?i.material.emissive.set(`#ffffff`):i?.material&&i.material.emissive.set(e.look.glow||`#000000`),!e.dead){let t=C_(e.home.clone().add(new z(0,.95*e.scale+.25,0)));e.bar.style.transform=`translate(${t.x}px, ${t.y}px)`,e.bar.querySelector(`.hp i`).style.width=e.hp/e.max*100+`%`}}for(let e of[...$.fx]){if(e.proj){e.t+=t/e.dur;let n=e.from.clone().lerp(e.to,Math.min(1,e.t));n.y+=Math.sin(Math.min(1,e.t)*Math.PI)*.8,e.m.position.copy(n),e.core.position.copy(n),e.trail&&Math.random()<.9&&g_(n,e.color,{size:e.size*.6,life:.35,vel:new z(Q(-.5,.5),Q(-.5,.5),0)}),e.t>=1&&($.arena.scene.remove(e.m,e.core),e.m.material.dispose(),e.core.material.dispose(),$.fx.splice($.fx.indexOf(e),1),e.res());continue}e.life-=t;let n=Math.max(0,e.life/e.max);e.m.position.addScaledVector(e.vel,t),e.vel.multiplyScalar(.94),e.vel.y-=e.grav*t,e.keep||e.m.scale.setScalar(e.size*(e.grow?1+(1-n)*e.grow:.4+n*.6)),e.grow&&e.dispose&&(e.m.rotation.x=Math.PI/2),e.m.material.opacity=n,e.life<=0&&($.arena.scene.remove(e.m),e.m.material.dispose(),e.dispose&&e.m.geometry.dispose(),$.fx.splice($.fx.indexOf(e),1))}let r=$.arena.camera;$.punch>0&&($.punch=Math.max(0,$.punch-e*4));let i=17-($.punch||0)*.7;$.shake>0?($.shake-=e,r.position.set(Q(-1,1)*$.shake*.5,1.6+Q(-1,1)*$.shake*.4,i)):r.position.set(Math.sin(n*.2)*.3,1.6,i),r.lookAt(0,.4,0)}function v1(){Xg.render($.arena.scene,$.arena.camera)}var y1=e=>({...yp(Lg[e].bossEl),sp:Lg[e].bossSp,fin:2,form:2,gear:{mu:2+e,giap:2+e,canh:2+e},aura:`#ff3050`,glow:G[Lg[e].bossEl].color}),b1=Lg.map((e,t)=>y1(t)),x1=Object.keys(vf),S1=e=>Object.entries(e).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${Math.round(t*100)}%`).join(`, `);function C1(){let e=zf.robot;ch(`
    <div class="rb-showcase">
      <div class="rb-showhead">
        <span class="rb-dropbadge">🤖 TRANG BỊ TỐI THƯỢNG ĐỘC QUYỀN ĐÁNH BOSS</span>
        <h2 style="color:${e.color}">${e.name}</h2>
        <p>Chỉ rớt khi hạ <b>Boss 5 Đảo</b> (tỉ lệ 10%–30%) hoặc <b>Boss Tháp Thủy Thần mỗi 10 tầng</b> (tỉ lệ 18%–45%). Không bán trong Cửa hàng hay Đấu Trường!</p>
      </div>
      <div class="rb-showgrid">
        ${x1.map(e=>{let t={slot:e,tier:4,set:`robot`};return`<div class="rb-showitem">
            <img src="${ef(e,4,!0)}" width="56" height="56" alt="">
            <b>${vf[e].name} Robot</b>
            <small>${Object.entries(wf(t)).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${t}`).join(` · `)}</small>
            <em>+${Math.round((bf-1)*100)}% so với đồ thường</em>
          </div>`}).join(``)}
      </div>
      <div class="rb-showbonus">
        <div><b>⚡ Thưởng Bộ 3 món Robot:</b> <span>${S1(e.b3)}</span></div>
        <div><b>⚡ Thưởng Bộ 5 món Robot:</b> <span>Thêm ${S1(e.b5)} + Hào quang Điện Tử Cyan</span></div>
      </div>
    </div>`,[{label:`Săn Boss ngay!`,cls:`btn-gold`}],`idetm`)}function w1(){let e=K.team.map(e=>K.fish.find(t=>t.id===e)).filter(Boolean),t=ch(`<div class="shophead"><h2 class="mh-ico">${rm.boss(26)} Đánh boss</h2><span class="stbadge"><span class="i-bolt"></span>${Ug().v}/60</span><button class="btn btn-s btn-arena-go" id="goArenaMap">${rm.arena(17)} Đấu Trường</button><div class="teamrow">${e.map(e=>`<img src="${$d(pp(e),pp(e).glow)}" alt="${Yg(e.name)}">`).join(``)}${`<i></i>`.repeat(Math.max(0,6-e.length))}<button class="btn btn-s btn-gold" id="editTeam">Đội hình ${e.length}/6</button></div></div>
    <div class="boss-lootbar">
      <div class="blb-icons">${x1.map(e=>`<img src="${ef(e,4,!0)}" width="32" height="32" alt="${vf[e].name} Robot" title="${vf[e].name} Robot">`).join(``)}</div>
      <div class="blb-txt">
        <b>🤖 Độc quyền Boss: Bộ Chiến Giáp Robot (+${Math.round((bf-1)*100)}% chỉ số gốc)</b>
        <small>Chạm vào từng Đảo hoặc Tháp bên dưới để xem trước phần thưởng Xu, Ngọc, Bộ Đảo & tỉ lệ rớt Giáp Robot!</small>
      </div>
      <button type="button" class="btn btn-s btn-purple" id="btnPreviewRobot">Xem Bộ Robot</button>
    </div>
    <div class="sea">${D1()}${Lg.map((e,t)=>E1(e,t)).join(``)}</div>
    <p class="muted hint2">Chạm vào một đảo để xem trước phần thưởng và chọn cấp (mỗi cấp 5 ải, ải cuối là Boss).</p>`,[{label:`Đóng`,cls:`btn-ghost`}],`shopm bossm`);Jg(`#editTeam`,t.el).onclick=()=>{J(`click`),t.close(),A1()},Jg(`#goArenaMap`,t.el).onclick=()=>{J(`click`),t.close(),Zg.openArena?.()},Jg(`#btnPreviewRobot`,t.el).onclick=()=>{J(`click`),C1()},t.el.querySelectorAll(`.isl[data-m]`).forEach(e=>{e.onclick=()=>{J(`click`),O1(+e.dataset.m)}}),Jg(`#islTower`,t.el).onclick=()=>{J(`click`),k1()}}var T1=e=>[0,1,2].filter(t=>K.boss.cleared[Bg(e,t)]).length;function E1(e,t){let n=Kg(t,0),r=T1(t),i=Math.round(t1(t,2)*100);return`<button class="isl ${n?``:`lock`}" data-m="${t}" style="--land:${e.card}" aria-label="${Yg(e.name)}">
    <span class="iboss"><img src="${$d(b1[t],b1[t].glow)}" alt="">${n?``:`<i class="ilock">🔒</i>`}</span>
    <span class="land"></span>
    <b>${e.name}</b>
    <span class="iset-tag" style="--sc:${zf[e.set].color}">Bộ ${zf[e.set].short} · 🤖${i}%</span>
    <span class="istars">${`★`.repeat(r)}<em>${`★`.repeat(3-r)}</em></span></button>`}function D1(){let e=K.tower||0;return`<button class="isl tower" id="islTower" style="--land:linear-gradient(160deg,#ffcf5a,#b86a1c)" aria-label="Tháp Thủy Thần">
    <span class="iboss">${om.tower(54)}</span>
    <span class="land"></span>
    <b>Tháp Thủy Thần</b>
    <span class="iset-tag" style="--sc:#00f0ff">Boss tầng 10 · 🤖18–45%</span>
    <span class="istars tw">${e>=100?`Hoàn thành`:`Tầng `+(e+1)}</span></button>`}function O1(e){let t=Lg[e];if(!Kg(e,0)){J(`error`),Z(`Thắng boss cấp 3 của đảo ${e} để mở đảo này.`);return}let n=zf[t.set],r=zf.robot,i=Math.min(5,Math.floor((e*3+2)/2)),a=ch(`<div class="idet" style="--land:${t.card}">
    <div class="idhead">
      <img src="${$d(b1[e],b1[e].glow)}" alt="">
      <div>
        <h2>${e+1}. ${t.name}</h2>
        <p class="muted">Boss: <b style="color:#fff">${t.boss}</b> · Hệ <b style="color:${G[t.bossEl].color}">${G[t.bossEl].name}</b></p>
      </div>
    </div>

    <div class="idloot-box">
      <div class="idloot-title">🎁 Xem trước Kho báu & Trang bị rớt từ Boss</div>
      <div class="idloot-row">
        <div class="idloot-item" style="--sc:${n.color}">
          <div class="idloot-thumbs">${[`mu`,`giap`,`vukhi`].map(e=>`<img src="${ef(e,i,!1)}" width="30" height="30" alt="">`).join(``)}</div>
          <div>
            <b style="color:${n.color}">${n.name}</b>
            <small>3 món: ${S1(n.b3)} · 5 món: +${S1(n.b5)}</small>
          </div>
        </div>
        <div class="idloot-item robot" style="--sc:${r.color}">
          <div class="idloot-thumbs">${[`mu`,`vukhi`,`canh`].map(e=>`<img src="${ef(e,Math.max(3,i),!0)}" width="30" height="30" alt="">`).join(``)}</div>
          <div>
            <b style="color:${r.color}">🤖 ${r.name} <em>+${Math.round((bf-1)*100)}%</em></b>
            <small>Độc quyền Boss · 3 món: ${S1(r.b3)}</small>
          </div>
        </div>
      </div>
    </div>

    <div class="idlv">${[0,1,2].map(t=>{let r=Kg(e,t),i=K.boss.cleared[Bg(e,t)],a=e*3+t,o=Math.min(5,Math.floor(a/2)),s=Math.min(5,o+1),c=r1(e,t),l=2+a,u=30+20*t,d=Math.round(t1(e,t)*100);return`<button class="lvb2 lvb-rich ${i?`done`:``}" data-l="${t}" ${r?``:`disabled`}>
        <div class="lvb-top">
          <b>${i?`★`:r?`☆`:`🔒`} Cấp ${t+1}</b>
          <span class="lvb-stam"><span class="i-bolt"></span>${Vg(e,t)}</span>
        </div>
        <div class="lvb-rew">
          <span><i class="i-coin"></i>~${c.toLocaleString(`vi-VN`)}</span>
          <span><i class="i-gem"></i>+${l}${i?``:` <em>(+8 đầu)</em>`}</span>
        </div>
        <small class="lvb-tier" style="color:${_f[s].color}">Đồ bậc ${_f[o].name}${s>o?` – `+_f[s].name:``}${a>=5?` · 50% rớt 2 món`:``}</small>
        <div class="lvb-odds">
          <span class="set-pill" style="--sc:${n.color}">Bộ ${n.short} ${u}%</span>
          <span class="rb-pill">🤖 Robot ${d}%</span>
        </div>
      </button>`}).join(``)}</div></div>`,[{label:`← Bản đồ`,cls:`btn-ghost`}],`idetm idet-wide`);a.el.querySelectorAll(`.lvb2`).forEach(t=>{t.onclick=()=>{J(`click`),a.close(),f1(e,+t.dataset.l)}})}function k1(){let e=K.tower||0,t=Math.min(100,e+1),n=Math.min(100,Math.ceil(t/10)*10),r=Math.min(5,1+Math.floor(n/20)),i=5+n/5,a=zf[Lg[Math.min(4,Math.floor((n-1)/20))].set],o=Math.round(n1(n)*100),s=qf(Math.round(25*(1+Math.floor(t/7))*(t%10==0?6:1))),c=ch(`<div class="idet">
    <div class="idhead">
      <div class="twbig">${e>=100?`★`:t}</div>
      <div>
        <h2>Tháp Thủy Thần</h2>
        <p class="muted">Kỷ lục: <b style="color:#ffe27a">${e}/100 tầng</b> · Tầng chẵn chục có Boss giữ kho báu</p>
      </div>
    </div>
    <div class="idloot-box">
      <div class="idloot-title">🎁 Xem trước Phần thưởng Tháp (Tầng Boss kế: Tầng ${n})</div>
      <div class="idloot-row">
        <div class="idloot-item" style="--sc:${a.color}">
          <div class="idloot-thumbs">${[`mu`,`giap`,`bua`].map(e=>`<img src="${ef(e,r,!1)}" width="30" height="30" alt="">`).join(``)}</div>
          <div>
            <b style="color:${_f[r].color}">Chắc chắn rớt đồ ${_f[r].name}</b>
            <small>Thưởng Tầng ${n}: <b style="color:#9be8ff">+${i} Ngọc</b> · ${a.name}</small>
          </div>
        </div>
        <div class="idloot-item robot" style="--sc:${zf.robot.color}">
          <div class="idloot-thumbs">${[`vukhi`,`canh`].map(e=>`<img src="${ef(e,Math.max(3,r),!0)}" width="32" height="32" alt="">`).join(``)}</div>
          <div>
            <b style="color:${zf.robot.color}">🤖 Tỉ lệ Giáp Robot: ${o}%</b>
            <small>Tầng càng cao tỉ lệ rớt Chiến Giáp Robot (+35%) càng lớn!</small>
          </div>
        </div>
      </div>
    </div>
    <div class="idlv"><button class="lvb2 lvb-rich" id="goTower" ${e>=100?`disabled`:``}>
      <div class="lvb-top"><b>⚔ Khiêu chiến Tầng ${t}${t%10==0?` (TẦNG BOSS)`:``}</b><span class="lvb-stam"><span class="i-bolt"></span>5 thể lực</span></div>
      <div class="lvb-rew"><span><i class="i-coin"></i>+${s.toLocaleString(`vi-VN`)} xu</span>${t%10==0?`<span><i class="i-gem"></i>+${5+t/5} ngọc + Trang bị</span>`:t%5==0?`<span><i class="i-gem"></i>+2 ngọc mốc</span>`:`<span class="muted">Đội giữ máu leo tiếp</span>`}</div>
    </button></div></div>`,[{label:`← Bản đồ`,cls:`btn-ghost`}],`idetm idet-wide`);Jg(`#goTower`,c.el).onclick=()=>{J(`click`),c.close(),l1()}}function A1(e=w1){let t=ch(`<div class="shophead"><h2 class="mh-ico">${im.swords(22)} Đội hình</h2><b class="tpow"></b><small class="muted">Chọn tối đa 6 cá (Lv 5+). Mỗi Ngư chiến sở hữu tuyệt kỹ riêng.</small></div><div class="tgrid"></div>`,[{label:`Xong`,cls:`btn-gold`,fn:()=>e?.()}],`shopm teamm`),n=()=>{K.team=K.team.filter(e=>K.fish.some(t=>t.id===e&&sp(t.xp)>=5)),Jg(`.tpow`,t.el).textContent=`⚔ Lực chiến đội `+np(K).toLocaleString(`vi-VN`),Jg(`.tgrid`,t.el).innerHTML=K.fish.map(e=>{let t=sp(e.xp)>=5,n=K.team.indexOf(e.id),r=pp(e),i=Qf(e);return`<button class="tpick ${n>=0?`on`:``}" data-id="${e.id}" ${t?``:`disabled`} style="--el:${G[e.el].color}" title="${Yg(i.name)}: ${Yg(i.desc)}">
        ${n>=0?`<span class="ord">${n+1}</span>`:``}<img src="${$d(r,r.glow)}" alt="">
        <b>${Yg(e.name)}</b><small>${G[e.el].name} · Lv ${sp(e.xp)}</small>
        <small class="skn">${t?`✨ `+Yg(i.name):`Cần Lv 5`}</small><small class="pw">⚔ ${ep(e).toLocaleString(`vi-VN`)}</small></button>`}).join(``),t.el.querySelectorAll(`.tpick`).forEach(e=>{e.onclick=()=>{J(`click`);let t=e.dataset.id,r=K.team.indexOf(t);r>=0?K.team.splice(r,1):K.team.length<6?K.team.push(t):Z(`Đội đã đủ 6 cá.`),q(),Km(!0),n()}})};n()}var j1=(e,t=document)=>t.querySelector(e),M1=()=>{let e=new Date;return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`},N1=()=>{let e=new Date(Date.now()-864e5);return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`};function P1(e){let t=[];if(e.coins&&(K.coins+=e.coins,t.push(`<span class="i-coin"></span>${e.coins}`)),e.gems&&(K.gems+=e.gems,t.push(`<span class="i-gem"></span>${e.gems}`)),e.stamina){let n=Ug();n.v+=e.stamina,t.push(`<span class="i-bolt"></span>${e.stamina}`)}if(e.food)for(let[n,r]of Object.entries(e.food))ap[n]&&(K.food[n]=(K.food[n]||0)+r,t.push(`<span class="fi">${nm(n,20)}</span>${ap[n].name} x${r}`));if(e.pets)for(let n of e.pets)Hf[n]&&((K.pets||=[]).push(n),t.push(`<b style="color:${Hf[n].color}">${Hf[n].name}</b>`));if(e.chest){let n=Gf(e.chest);K.bag.push(n),t.push(`<b style="color:${_f[n.tier].color}">${Tf(n)}</b>`)}if(e.canh)for(let n=0;n<e.canh;n++)K.bag.push(kf()),t.push(`<b style="color:#d4b06a">Cánh Hải Vương (7 ngày)</b>`);if(e.bg&&_m[e.bg]&&(K.bgs||=[`tantich`],K.bgs.includes(e.bg)||K.bgs.push(e.bg),fh()?.setBg(e.bg),t.push(`<b style="color:#d4b06a">Phông nền ${_m[e.bg].name}</b>`)),e.zp)for(let n=0;n<e.zp;n++){let e={id:Sp(),kind:`fish`,rar:`fish`,ca:`#d4b06a`,cb:`#121316`,total:1e3,readyAt:Date.now(),gift:!0,child:Tp(K.fish.map(e=>e.name),!0)};(K.eggs||=[]).push(e),t.push(`<b style="color:#d4b06a">Ngư chiến ZELDA ${hf[e.child.zp].name}</b>`),K.fish.length<6?setTimeout(()=>fh()?.hatch(e),1600):t.push(`<small>(hồ đã đủ 6 ngư chiến: trứng chờ ở mục Lai giống)</small>`)}return q(),hh(),Wg(),t.join(` · `)}var F1=e=>[e.coins&&`<span class="i-coin"></span>${e.coins}`,e.gems&&`<span class="i-gem"></span>${e.gems}`,e.stamina&&`<span class="i-bolt"></span>${e.stamina}`,...Object.entries(e.food||{}).filter(([e])=>ap[e]).map(([e,t])=>`<span class="fi">${nm(e,20)}</span>${ap[e].name} x${t}`),e.chest&&Sf[e.chest].name,...(e.pets||[]).filter(e=>Hf[e]).map(e=>Hf[e].name),e.bg&&_m[e.bg]&&`Phông nền `+_m[e.bg].name,e.zp&&`Ngư chiến ZELDA PHONE x`+e.zp,e.canh&&`Cánh Hải Vương 7 ngày`].filter(Boolean).join(` · `),I1=[{k:`feed`,name:`Cho cá ăn`,n:10,r:{coins:100}},{k:`coin`,name:`Nhặt xu trong hồ`,n:20,r:{coins:150}},{k:`win`,name:`Thắng ải đánh boss`,n:3,r:{gems:5,stamina:10}},{k:`breed`,name:`Lai giống 1 lần`,n:1,r:{gems:3}},{k:`enh`,name:`Cường hóa trang bị`,n:2,r:{coins:200}},{k:`tower`,name:`Qua 1 tầng Tháp Thử Thách`,n:1,r:{gems:3}},{k:`arena`,name:`Đấu 2 trận Đấu Trường`,n:2,r:{coins:180,gems:3}}],L1={gems:5,chest:`go`};function R1(){return K.daily&&K.daily.day===M1()||(K.daily={day:M1(),p:{},got:{}}),K.daily}function z1(e,t=1){let n=R1(),r=I1.find(t=>t.k===e);if(!r)return;let i=n.p[e]||0;n.p[e]=Math.min(r.n,i+t),i<r.n&&n.p[e]>=r.n&&Z(`Hoàn thành nhiệm vụ: ${r.name}! Vào Nhiệm vụ để nhận thưởng.`),q(),V1()}function B1(){let e=R1(),t=I1.filter(t=>(e.p[t.k]||0)>=t.n&&!e.got[t.k]).length;return I1.every(t=>e.got[t.k])&&!e.got.all&&t++,W1()&&t++,t}function V1(){let e=document.getElementById(`questBadge`);if(!e)return;let t=B1();e.textContent=t||``,e.style.display=t?``:`none`}var H1=[{coins:200},{gems:5},{food:{trun:10}},{stamina:30},{gems:10},{food:{dan:2}},{gems:10,chest:`ngoc`}],U1=()=>K.login??={streak:0,last:``},W1=()=>U1().last!==M1();function G1(){let e=U1();return e.last===N1()?e.streak%7:0}function K1(e){if(e.chest)return`<span class="lico"><span class="chest" style="--c:${Sf[e.chest].color}"></span></span><b>+${e.gems||0} Ngọc</b><em class="lsub">${Sf[e.chest].name}</em>`;if(e.coins)return`<span class="lico"><span class="i-coin"></span></span><b>+${e.coins}</b>`;if(e.gems)return`<span class="lico"><span class="i-gem"></span></span><b>+${e.gems}</b>`;if(e.stamina)return`<span class="lico"><span class="i-bolt"></span></span><b>+${e.stamina}</b>`;if(e.food){let[t,n]=Object.entries(e.food)[0],r=ap[t]?.name.replace(`Trùn đỏ`,`Trùn`).replace(`Linh đan`,`Đan`)||t;return`<span class="lico">${nm(t,26)}</span><b>${r} x${n}</b>`}return`<b>${F1(e)}</b>`}function q1(e=W1()?`login`:`daily`){let t=ch(`<div class="shophead"><h2 class="mh-ico">${rm.quest(25)} Nhiệm vụ</h2><div class="tabs"><button data-t="daily">${rm.quest(15)}Hằng ngày</button><button data-t="login">${im.calendar(15)}Điểm danh 7 ngày</button></div><button class="x qclose" aria-label="Đóng">×</button></div><div class="qbody"></div>`,[],`shopm questm`);j1(`.qclose`,t.el).onclick=()=>{J(`click`),t.close()};let n=j1(`.modal`,t.el),r=j1(`.qbody`,t.el),i=()=>{if(n.classList.toggle(`is-login`,e===`login`),t.el.querySelectorAll(`.tabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.t===e)),e===`daily`){let e=R1(),t=I1.every(t=>e.got[t.k]),n=I1.filter(t=>e.got[t.k]).length,a=t=>{let n=(e.p[t.k]||0)>=t.n;return e.got[t.k]?2:+!n};r.innerHTML=`<div class="qtop ${e.got.all?`got`:t?`ok`:``}"><div class="qtopi">${om.all()}</div><div class="qtopt"><b>Hoàn thành tất cả ${n}/${I1.length}</b><span class="qbar"><i style="width:${n/I1.length*100}%"></i></span><small>${F1(L1)}</small></div>
          <button class="qget" data-q="all" ${t&&!e.got.all?``:`disabled`}>${e.got.all?`✓`:`Nhận`}</button></div>
        <div class="qlist2">${[...I1].sort((e,t)=>a(e)-a(t)).map(t=>{let n=Math.min(t.n,e.p[t.k]||0),r=n>=t.n,i=e.got[t.k];return`<div class="qcard ${i?`got`:r?`ok`:``}"><div class="qi">${om[t.k]?.()||``}</div><div class="qt"><b>${t.name}</b><span class="qbar"><i style="width:${n/t.n*100}%"></i><em>${n}/${t.n}</em></span><small>${F1(t.r)}</small></div>
          <button class="qget" data-q="${t.k}" ${r&&!i?``:`disabled`}>${i?`✓`:r?`Nhận`:`…`}</button></div>`}).join(``)}</div>
        <p class="muted hint2">Nhiệm vụ làm mới lúc 0 giờ mỗi ngày.</p>`,r.querySelectorAll(`[data-q]`).forEach(t=>{t.onclick=()=>{let n=t.dataset.q,r=n===`all`?L1:I1.find(e=>e.k===n).r;e.got[n]=!0,J(`coin`),Z(`Nhận: `+P1(r)),V1(),i()}})}else{let e=U1(),t=G1(),n=W1(),a=n?t:(e.streak-1)%7;r.innerHTML=`<div class="lgrid">${H1.map((e,t)=>{let r=t<a||!n&&t===a?`got`:t===a&&n?`now`:``;return`<div class="lday ${r} ${t===6?`big`:``}"><small>Ngày ${t+1}</small>${K1(e)}${r===`got`?`<span class="tick">✓</span>`:``}</div>`}).join(``)}</div>
        <div class="lfoot"><p class="muted hint2">Liên tục mỗi ngày nhận quà lớn · Bỏ 1 ngày về Ngày 1</p>
          ${n?`<button class="btn btn-s btn-gold" id="doLogin">Điểm danh hôm nay</button>`:`<span class="ldone">✓ Đã điểm danh hôm nay</span>`}</div>`;let o=j1(`#doLogin`,r);o&&(o.onclick=()=>{let t=G1();e.streak=t+1,e.last=M1(),J(`levelup`),Z(`Điểm danh Ngày `+(t+1)+`: `+P1(H1[t])),V1(),i()})}};t.el.querySelectorAll(`.tabs button`).forEach(t=>{t.onclick=()=>{J(`click`),e=t.dataset.t,i()}}),i()}function J1(){W1()&&setTimeout(()=>q1(`login`),1500)}var Y1=Object.keys(pf),X1=Object.keys(G);function Z1(e,t){let n=G[e],r=(n.hues[0]+n.hues[1])/2,i=(n.accent[0]+n.accent[1])/2;return{c1:Q1(r,82,56),c2:Q1(i,85,64),pattern:[`saddle`,`stripes`,`gradient`,`spots`,`plain`][Y1.indexOf(t)],fin:Y1.indexOf(t)%3,fat:1,sp:t,form:1}}function Q1(e,t,n){t/=100,n/=100;let r=r=>{let i=(r+e/30)%12,a=t*Math.min(n,1-n);return n-a*Math.max(-1,Math.min(i-3,9-i,1))};return`#`+[r(0),r(8),r(4)].map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)}var $1=(e,t)=>$d(Z1(e,t),``),e0={gems:15},t0={chest:`ngoc`},n0=[[5,{coins:500}],[10,{gems:10}],[15,{coins:2e3}],[20,{gems:25}],[25,{gems:50,chest:`ngoc`}]],r0=(e,t)=>!!K.dex[e+`:`+t];function i0(){let e=K.dexGot??={},t=0;for(let n of X1)Y1.every(e=>r0(n,e))&&!e[`r`+n]&&t++;for(let n of Y1)X1.every(e=>r0(e,n))&&!e[`c`+n]&&t++;let n=X1.reduce((e,t)=>e+Y1.filter(e=>r0(t,e)).length,0);for(let[r]of n0)n>=r&&!e[`m`+r]&&t++;return t}function a0(e=`battle`){let t=e,n=`all`,r=K.dexGot??={},i=Object.keys(hf),a=X1.length*Y1.length,o=a+i.length+lm.length,s=ch(`
    <div class="shophead dexhead">
      <h2 class="mh-ico">${rm.dex(26)} Ngư Điển</h2>
      <div class="tabs dextabs">
        <button data-dt="battle">${im.swords(14)}Ngư chiến <em id="dtBattle"></em><i class="tdot" id="dtDot"></i></button>
        <button data-dt="zelda">${im.crown(14)}Dòng ZELDA <em id="dtZelda"></em></button>
        <button data-dt="deco">${im.deco(14)}Cá cảnh <em id="dtDeco"></em></button>
      </div>
      <span class="dex-progpill" id="dexAllPill"></span>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="dexbody2"></div>`,[],`shopm dexm`);j1(`.mclose`,s.el).onclick=()=>{J(`click`),s.close()};let c=j1(`.dexbody2`,s.el),l=e=>e[0]===`r`?e0:e[0]===`c`?t0:n0.find(([t])=>`m`+t===e)?.[1],u=e=>{let t=[];for(let e of X1)Y1.every(t=>r0(e,t))&&!r[`r`+e]&&t.push(`r`+e);for(let e of Y1)X1.every(t=>r0(t,e))&&!r[`c`+e]&&t.push(`c`+e);for(let[n]of n0)e>=n&&!r[`m`+n]&&t.push(`m`+n);return t},d=()=>{let e=X1.reduce((e,t)=>e+Y1.filter(e=>r0(t,e)).length,0),f=i.filter(e=>K.dex[`zp:`+e]).length,p=lm.filter(e=>K.decoDex?.[e]).length,m=e+f+p,h=u(e);j1(`#dtBattle`,s.el).textContent=`${e}/${a}`,j1(`#dtZelda`,s.el).textContent=`${f}/${i.length}`,j1(`#dtDeco`,s.el).textContent=`${p}/${lm.length}`,j1(`#dtDot`,s.el).style.display=h.length?``:`none`,j1(`#dexAllPill`,s.el).textContent=`Tổng ${m}/${o} (${Math.round(m/o*100)}%)`,s.el.querySelectorAll(`.dextabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.dt===t));let g=(e,t,n,i=`🎁`)=>{let a=!!r[e];return`<button class="dex-rbtn ${a?`got`:t?`ok`:``}" data-k="${e}" ${t&&!a?``:`disabled`} title="${F1(n).replace(/<[^>]+>/g,``)}">${a?`✓`:t?`Nhận`:i}</button>`};if(t===`battle`){c.innerHTML=`
        <div class="dex-split">
          <div class="dex-matrix-card">
            <div class="dexgrid3">
              <span class="dcorner">Hệ \\ Loài</span>
              ${Y1.map(e=>`<small class="dcolh">${pf[e].replace(`Cá `,``)}</small>`).join(``)}
              <small class="dcolh gold">Đủ hệ</small>
              ${X1.map(e=>{let t=Y1.filter(t=>r0(e,t)).length,n=t===Y1.length;return`<div class="drowh" style="--el:${G[e].color}"><b>${G[e].name}</b><small>${t}/5</small></div>
                  ${Y1.map(t=>{let n=r0(e,t);return`<button type="button" class="dcell ${n?`got`:``}" data-cell="${e}:${t}" style="--el:${G[e].color}">
                      <img src="${$1(e,t)}" alt="">
                      ${n?``:`<em>?</em>`}
                    </button>`}).join(``)}
                  ${g(`r`+e,n,e0,`💎15`)}`}).join(``)}
              <small class="dcolh gold">Đủ loài</small>
              ${Y1.map(e=>g(`c`+e,X1.every(t=>r0(t,e)),t0,`🎁`)).join(``)}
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
              ${n0.map(([t,n])=>{let i=e>=t;return`<div class="dmile ${r[`m`+t]?`got`:i?`ok`:``}">
                  <div class="dmile-l">
                    <b>Mốc ${t} loài</b>
                    <small>${F1(n)}</small>
                  </div>
                  ${g(`m`+t,i,n,`${e}/${t}`)}
                </div>`}).join(``)}
            </div>
          </div>
        </div>`,c.querySelectorAll(`[data-cell]`).forEach(e=>{e.onclick=()=>{J(`click`);let[t,n]=e.dataset.cell.split(`:`);Z(r0(t,n)?`${pf[n]} hệ ${G[t].name} · Đã mở khóa trong Ngư Điển!`:`${pf[n]} hệ ${G[t].name} · Chưa sở hữu (lai cá cảnh để ấp ra Ngư chiến mới).`)}});let t=j1(`#dexClaimAll`,c);t&&(t.onclick=()=>{let e=[];for(let t of h){let n=l(t);n&&!r[t]&&(r[t]=!0,e.push(P1(n)))}J(`levelup`),Z(`Đã nhận thưởng Ngư Điển: `+e.join(` · `),{ms:3600}),d()})}else if(t===`zelda`)c.innerHTML=`
        <div class="dex-zbanner">
          <span><b>6 Siêu Ngư Chiến Độc Quyền ZELDA PHONE</b> · Sở hữu chỉ số gốc vượt trội (+6% Lực chiến). Ấp ra từ lai cá cảnh hiếm, mốc Lực chiến 60.000 hoặc đổi tại Cửa hàng Đấu Trường.</span>
          <b>${f} / ${i.length}</b>
        </div>
        <div class="dex-zpgrid">
          ${Object.entries(hf).map(([e,t])=>{let n=!!K.dex[`zp:`+e];return`<button type="button" class="dzpcard ${n?`got`:``}" data-zp="${e}" style="--el:${G[t.el].color}">
              <span class="zptag">ZELDA PHONE</span>
              <span class="dzpel" style="color:${G[t.el].color}">Hệ ${G[t.el].name}</span>
              <img src="${$d({...t.genes,form:1})}" alt="">
              <b>${n?t.name:`??? · Bí ẩn`}</b>
              <small>${n?`✓ Đã thu phục`:`Chưa mở khóa`}</small>
            </button>`}).join(``)}
        </div>`,c.querySelectorAll(`[data-zp]`).forEach(e=>{e.onclick=()=>{J(`click`);let t=e.dataset.zp,n=hf[t];Z(K.dex[`zp:`+t]?`Siêu Ngư chiến ZELDA ${n.name} (Hệ ${G[n.el].name}) · Đã thu phục!`:`Siêu Ngư chiến hệ ${G[n.el].name} · Ấp từ lai cá cảnh bậc cao hoặc đổi 360 Huy chương Đấu Trường.`)}});else{let e=e=>lm.filter(t=>cm[t].rar===e).length,t=e=>lm.filter(t=>cm[t].rar===e&&K.decoDex?.[t]).length,r=lm.filter(e=>cm[e].lai).length,i=lm.filter(e=>cm[e].lai&&K.decoDex?.[e]).length,a=[[`all`,`Tất cả`,`${p}/${lm.length}`],...Object.entries(sm).map(([n,r])=>[n,r.name,`${t(n)}/${e(n)}`]),[`lai`,`🧬 Chỉ lai`,`${i}/${r}`]],o=lm.filter(e=>n===`all`?!0:n===`lai`?!!cm[e].lai:cm[e].rar===n);c.innerHTML=`
        <div class="gtabs2 dex-decofilt">
          ${a.map(([e,t,r])=>`<button class="${n===e?`on`:``}" data-df="${e}">${t}<em>${r}</em></button>`).join(``)}
        </div>
        <div class="dex-decogrid">
          ${o.map(e=>{let t=cm[e],n=sm[t.rar],r=!!K.decoDex?.[e];return`<button type="button" class="ddeco ${r?`got`:``}" data-dc="${e}" style="--el:${n.color}">
              <span class="ddeco-rar" style="background:${n.color}">${n.name}</span>
              ${t.lai?`<span class="ddeco-lai">Chỉ lai</span>`:``}
              <img src="${$d(gm(e))}" alt="">
              <b>${r?t.name:`???`}</b>
              <small><span class="i-coin"></span>+${n.coin}/lần ${r?`· ✓`:``}</small>
            </button>`}).join(``)}
        </div>`,c.querySelectorAll(`[data-df]`).forEach(e=>{e.onclick=()=>{J(`click`),n=e.dataset.df,d()}}),c.querySelectorAll(`[data-dc]`).forEach(e=>{e.onclick=()=>{J(`click`);let t=e.dataset.dc,n=cm[t],r=sm[n.rar];Z(K.decoDex?.[t]?`${n.name} (${r.name}) · ${n.desc}. Nhả ${r.coin} xu mỗi đợt.`:n.lai?`Loài cá cảnh ${r.name} bí ẩn · Chỉ xuất hiện khi lai giống cá cảnh!`:`Loài cá cảnh ${r.name} · Mua ở Cửa hàng → Cá cảnh hoặc lai giống.`)}})}c.querySelectorAll(`.dex-rbtn[data-k]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.k,n=l(t);n&&!r[t]&&(r[t]=!0,J(`levelup`),Z(`Nhận: `+P1(n)),d())}})};s.el.querySelectorAll(`.dextabs button`).forEach(e=>{e.onclick=()=>{J(`click`),t=e.dataset.dt,d()}}),d()}var o0=e=>String(e).toUpperCase().replace(/[^A-Z0-9]/g,``);async function s0(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(`ngulong:`+e));return[...new Uint8Array(t)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}var c0=()=>{let e=new Date;return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)};function l0(){let e=ch(`<div class="codebox"><div class="codeart">${rm.gift(68)}</div><h2>Nhập code quà</h2>
    <p class="muted">Nhập code từ fanpage hoặc sự kiện để nhận quà. Mỗi code dùng được 1 lần.</p>
    <input id="codeIn" class="codein" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="VD: NGULONG2027"></div>`,[{label:`Đóng`,cls:`btn-ghost`},{label:`Nhận quà`,cls:`btn-gold`,keep:!0,fn:()=>r()}],`codem`),t=j1(`#codeIn`,e.el);setTimeout(()=>t.focus(),200),t.onkeydown=e=>{e.key===`Enter`&&r()};let n=!1;async function r(){let r=o0(t.value);if(r.length<4)J(`error`),Z(`Bạn nhập code trước nhé.`);else if(!n){n=!0;try{let n=await s0(r),i=K.codes??={};if(i[n]){J(`error`),Z(`Code này bạn đã dùng rồi.`);return}let a;try{let e=await fetch(`https://raw.githubusercontent.com/lcltaro999-byte/ngu-long-truyen-ky/main/codes.json?t=`+Date.now(),{cache:`no-store`});if(!e.ok)throw 0;a=(await e.json()).codes||{}}catch{J(`error`),Z(`Chưa kết nối được, bạn kiểm tra mạng rồi thử lại.`);return}let o=a[n];if(!o){J(`error`),Z(`Code không đúng.`),t.select();return}if(o.from&&c0()<o.from){J(`error`),Z(`Code này chưa tới ngày dùng.`);return}if(o.exp&&c0()>o.exp){J(`error`),Z(`Code này đã hết hạn.`);return}i[n]=Date.now();let s=P1(o.r||{});e.close(),J(`reward`),ch(`<div class="reveal" style="--t:#ffd23a"><div class="codeart big">${rm.gift(96)}</div><h2 style="color:#ffd23a">Nhận quà thành công!</h2>${o.msg?`<p>${o.msg.replace(/[<>]/g,``)}</p>`:``}<p class="gotr">${s}</p></div>`,[{label:`Tuyệt!`,cls:`btn-gold`}])}finally{n=!1}}}}function u0(e,t=null){let n=cm[e.k],r=sm[n.rar],i={thuong:100,hiem:300,suthi:800,huyen:2e3}[n.rar];return ch(`<div class="decoinfo" style="--el:${r.color}"><img src="${$d(gm(e.k))}" alt=""><div><h2>${n.name} ${e.sex===`f`?`♀`:`♂`}</h2><span class="drar">${r.name}</span>${n.lai?` <span class="drar" style="background:#ff7ad1">Chỉ lai</span>`:``}<p>${n.desc}.</p><p class="muted">Nhả ${r.coin} xu mỗi lần, cả khi tắt game. Không cần cho ăn. Dùng để lai giống ở nút Lai cá.</p></div></div>`,[{label:`Thả về biển · +${i} xu`,cls:`btn-ghost`,fn:()=>{ch(`<h2>Thả ${n.name} về biển?</h2><p>Bạn nhận lại ${i} xu.</p>`,[{label:`Thôi`,cls:`btn-ghost`},{label:`Thả`,cls:`btn-gold`,fn:()=>{window.__game?.sellDeco(e.id),t?.()}}])}},{label:`Đóng`,cls:`btn-gold`}])}var d0=(e,t=document)=>t.querySelector(e),f0=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),p0=e=>Math.floor(e).toLocaleString(`vi-VN`),m0=()=>{let e=new Date;return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`},h0=[{key:`sanho`,name:`San Hô`,min:0,color:`#ff8a7a`,bg:`linear-gradient(150deg,#5a2230,#24101c)`,daily:{coins:250,gems:3},promo:null},{key:`ngoctrai`,name:`Ngọc Trai`,min:1100,color:`#8fe3ff`,bg:`linear-gradient(150deg,#1c5472,#0c2638)`,daily:{coins:450,gems:5},promo:{coins:600,gems:10}},{key:`hophach`,name:`Hổ Phách`,min:1300,color:`#ffb84d`,bg:`linear-gradient(150deg,#6e4214,#2c1908)`,daily:{coins:700,gems:8,chest:`go`},promo:{coins:1200,gems:15,chest:`go`}},{key:`lamngoc`,name:`Lam Ngọc`,min:1550,color:`#4da6ff`,bg:`linear-gradient(150deg,#163e82,#0a1b3d)`,daily:{coins:1e3,gems:12,chest:`go`},promo:{coins:2e3,gems:20,chest:`ngoc`}},{key:`tutinh`,name:`Tử Tinh`,min:1850,color:`#c98aff`,bg:`linear-gradient(150deg,#4d227a,#1d0c36)`,daily:{coins:1400,gems:16,chest:`ngoc`},promo:{coins:3e3,gems:30,chest:`ngoc`}},{key:`hoangkim`,name:`Hoàng Kim`,min:2200,color:`#ffd23a`,bg:`linear-gradient(150deg,#7a5610,#2e1e05)`,daily:{coins:2e3,gems:22,chest:`ngoc`},promo:{coins:5e3,gems:45,food:{dan:2},canh:1}},{key:`haivuong`,name:`Hải Vương ZELDA`,min:2600,color:`#d4b06a`,zp:!0,bg:`linear-gradient(150deg,#2a261e,#0b0b0d)`,daily:{coins:3e3,gems:30,chest:`ngoc`,food:{dan:1}},promo:{gems:80,zp:1,canh:1}}];function g0(e){let t=0;for(let n=0;n<h0.length;n++)e>=h0[n].min&&(t=n);return t}function _0(e,t=44){let n=(h0[e]||h0[0]).color;return`<svg class="acrest" viewBox="0 0 40 40" width="${t}" height="${t}" aria-hidden="true">${e===6?`<polygon points="20,4 35,12 35,28 20,36 5,28 5,12" fill="#121216" stroke="${n}" stroke-width="2.4"/>
       <polygon points="20,7.5 31.5,14 31.5,26 20,32.5 8.5,26 8.5,14" fill="none" stroke="${n}" stroke-width="1" opacity=".6"/>
       <path d="M14 14h12l-11 12h12" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M20 3v4M16 5l4-3 4 3" fill="none" stroke="#ffe7a8" stroke-width="1.6" stroke-linecap="round"/>`:e>=4?`<path d="M20 4l13 6v10c0 9-5.5 14-13 17C12.5 34 7 29 7 20V10z" fill="${n}" stroke="#2b1608" stroke-width="1.8"/>
         <path d="M20 8l9 4.2V20c0 6.5-3.8 10.2-9 12.6C14.8 30.2 11 26.5 11 20v-7.8z" fill="rgba(0,0,0,.28)"/>
         <path d="M13 18l3-5 4 4 4-4 3 5-2 6H15z" fill="#fff6d6" stroke="#2b1608" stroke-width="1.2" stroke-linejoin="round"/>`:e>=2?`<polygon points="20,4 34,14 29,33 11,33 6,14" fill="${n}" stroke="#2b1608" stroke-width="1.8" stroke-linejoin="round"/>
           <polygon points="20,9 29,16 25.5,29 14.5,29 11,16" fill="rgba(255,255,255,.22)"/>
           <path d="M20 12l2.4 5 5.4.7-4 3.8 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.8 5.4-.7z" fill="#fff"/>`:`<circle cx="20" cy="20" r="15" fill="${n}" stroke="#2b1608" stroke-width="1.8"/>
           <circle cx="20" cy="20" r="10.5" fill="rgba(0,0,0,.2)"/>
           <circle cx="20" cy="20" r="5.5" fill="#fff8e8"/>
           <circle cx="18" cy="18" r="1.8" fill="#fff"/>`}</svg>`}var v0=(e=18)=>im.medal(e),y0=(e=18)=>im.ticket(e),b0=(e=15)=>im.swords(e),x0=e=>$f(e.stats,e),S0=[{p:3e3,r:{coins:1e3,gems:5}},{p:6e3,r:{coins:2e3,gems:10}},{p:1e4,r:{gems:15,chest:`ngoc`}},{p:16e3,r:{gems:25,food:{dan:2}}},{p:25e3,r:{gems:40,canh:1}},{p:4e4,r:{gems:60,canh:1}},{p:6e4,r:{gems:100,zp:1}}];function C0(e){let t=T0();return t>(e.bestPow||0)&&(e.bestPow=t),t}function w0(){if(K.team=(K.team||[]).filter(e=>K.fish.some(t=>t.id===e&&sp(t.xp)>=5)),!K.team.length){let e=K.fish.filter(e=>sp(e.xp)>=5).sort((e,t)=>ep(t)-ep(e)).slice(0,6);e.length&&(K.team=e.map(e=>e.id),q())}return K.team.map(e=>K.fish.find(t=>t.id===e)).filter(Boolean)}function T0(){return w0().reduce((e,t)=>e+ep(t),0)}function E0(){let e=m0(),t=K.arena??={pts:1e3,medals:15,bestPts:1e3,bestTier:0,day:e,free:5,refreshes:3,dailyGot:!1,tierGot:{},wins:0,losses:0,streak:0,playerName:``,rivals:null,log:[]};t.day!==e&&(t.day=e,t.free=5,t.refreshes=3,t.dailyGot=!1,t.rivals=null),t.tierGot??={},t.powGot??={},t.log??=[];let n=g0(t.pts);return n>(t.bestTier||0)&&(t.bestTier=n),t.pts>(t.bestPts||0)&&(t.bestPts=t.pts),t}function D0(){let e=E0(),t=0;e.dailyGot||t++;let n=g0(e.pts);for(let r=1;r<=Math.max(n,e.bestTier||0);r++)h0[r].promo&&!e.tierGot[h0[r].key]&&t++;return C0(e),t+=S0.filter(t=>(e.bestPow||0)>=t.p&&!e.powGot[t.p]).length,t}function O0(){let e=E0(),t=D0();return t>0?t:K.fish.some(e=>sp(e.xp)>=5)&&e.free>0?e.free:0}function k0(){let e=document.getElementById(`arenaBadge`);if(!e)return;let t=O0();e.textContent=t||``,e.style.display=t?``:`none`,e.classList.toggle(`gift`,D0()>0)}function A0(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function j0(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}var M0=(e,t,n)=>{e=(e%360+360)%360/360,t/=100,n/=100;let r=r=>{let i=(r+e*12)%12,a=t*Math.min(n,1-n);return n-a*Math.max(-1,Math.min(i-3,9-i,1))};return`#`+[r(0),r(8),r(4)].map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)},N0=Object.keys(G),P0=Object.keys(pf),F0=Object.keys(hf),I0=Object.keys(zf).filter(e=>!zf[e].bossOnly),L0=Object.keys(Hf),R0={fire:[`Hỏa`,`Viêm`,`Xích`,`Diễm`],ice:[`Băng`,`Sương`,`Lam`,`Tuyết`],thunder:[`Lôi`,`Điện`,`Kim`,`Quang`],wood:[`Lục`,`Diệp`,`Thanh`,`Trúc`],moon:[`Nguyệt`,`Tử`,`Ngân`,`Huyền`]},z0=[`Long`,`Lân`,`Vân`,`Phong`,`Ngư`,`Châu`,`Kỳ`,`Vương`,`Kiếm`,`Đế`];function B0(e,t,n=0){let r=A0(t),i=e=>e[Math.floor(r()*e.length)],a=(e,t)=>e+Math.floor(r()*(t-e+1)),o=e<1060?2:e<1220?3:e<1480?4:e<1800?5:6,s=Math.max(5,Math.min(55,Math.round(6+(e-950)/38))),c=Math.min(5,Math.max(0,Math.floor((e-980)/310))),l=e>=2550?.55:e>=2100?.28:e>=1750?.12:0,u=e>=2200?.85:e>=1650?.55:e>=1300?.25:0,d=e>=1600?i(I0):null,f=[];for(let t=0;t<o;t++){let n=Math.max(5,s+a(-2,2)),o=r()<l,p,m,h,g=null;if(o){g=F0[(t+Math.floor(r()*F0.length))%F0.length];let e=hf[g];p=e.el,m={...e.genes},h=e.name}else{p=N0[Math.floor(r()*N0.length)];let e=G[p];m={c1:M0(e.hues[0]+r()*(e.hues[1]-e.hues[0]),78+r()*14,52+r()*10),c2:M0(e.accent[0]+r()*(e.accent[1]-e.accent[0]),78+r()*16,58+r()*12),pattern:i(ff),fin:Math.floor(r()*3),fat:+(.94+r()*.14).toFixed(2),sp:i(P0)},h=i(R0[p])+` `+i(z0)}let _=n>=16?2:+(n>=6),v={},y=Object.keys(vf),b=e<1080?1:e<1350?2:e<1700?4:5;for(let e=0;e<b;e++)v[y[e]]=Math.max(0,Math.min(5,c+ +(r()<.35)-+(r()<.2)));let x=b>=5&&d?zf[d].color:c>=3?_f[c].color:``,S={...m,form:_,glow:_===2?G[p].color:``,gear:v,aura:x},C=(1+.05*(n-1))*(o?1.24:1)*(1+c*.22),w={atk:Math.round((78+r()*26)*C),def:Math.round((74+r()*24)*C),hp:Math.round((780+r()*220)*C)},T=r()<u?i(L0):null;f.push({name:h,el:p,lv:n,form:_,zp:g,pet:T,look:S,stats:w})}if(n>0){let e=f.reduce((e,t)=>e+x0(t),0)||1,t=Math.max(.45,Math.min(2.6,n/e));for(let e of f)e.stats.atk=Math.max(35,Math.round(e.stats.atk*t)),e.stats.def=Math.max(30,Math.round(e.stats.def*t)),e.stats.hp=Math.max(360,Math.round(e.stats.hp*t))}return f}var V0=[[`Long Vương ZELDA`,`Bá Chủ Đại Dương`,2790],[`Ông Chủ Tí`,`Trùm Ngư Chiến Sài Gòn`,2680],[`Minh Trí Sài Gòn`,`Cao Thủ Hắc Kim Long`,2625],[`Anh Cả Hà Nội`,`Đầu Mối Thủy Cung`,2510],[`Bảo Yến Thủy Cung`,`Nữ Hoàng Ngọc Trai`,2415],[`Ngư Ông Phú Quốc`,`Săn Cá Huyền Thoại`,2310],[`Hải Đăng Vũng Tàu`,`Thuyền Trưởng Hoàng Kim`,2220],[`Long Nhi Đà Nẵng`,`Bậc Thầy Lôi Ngư`,2115],[`Cô Bảy San Hô`,`Chủ Hồ Hiếu Khách`,2020],[`Minh Khôi Nha Trang`,`Kỵ Sĩ Băng Hà`,1935],[`Thảo Ngọc Hạ Long`,`Tinh Linh Ánh Trăng`,1865],[`Hoàng Cá Koi`,`Sưu Tập Ngư Điển`,1780],[`Tuấn Săn Thủy Quái`,`Thợ Lặn Biển Sâu`,1705],[`Khánh Linh Cần Thơ`,`Chủ Hồ Miền Tây`,1630],[`Đức Anh Hải Phòng`,`Chiến Thần Sóng Cả`,1565],[`Chú Tư Đại Dương`,`Lão Ngư Vui Tính`,1495],[`Phương Nam Quy Nhơn`,`Người Gác Đảo Xa`,1435],[`Ngọc Hân Phan Thiết`,`Mỹ Nhân Rạn Đá`,1375],[`Gia Huy Đà Lạt`,`Hồ Sương Tuyết Lạnh`,1315],[`Thanh Tùng Cà Mau`,`Mũi Tàu Cực Nam`,1265],[`Bích Trâm Mỹ Tho`,`Tiểu Thư Sứa Trăng`,1215],[`Quốc Bảo Biên Hòa`,`Thợ Rèn Giáp Vàng`,1170],[`Hữu Phúc Bến Tre`,`Đảo Dừa Xanh Mát`,1125],[`Mai Anh Huế`,`Cung Đình Ngư Các`,1085],[`Văn Khoa Bình Dương`,`Tân Binh Nhiệt Huyết`,1050],[`Kim Ngân Rạch Giá`,`Vịnh Ngọc Bình Minh`,1020],[`Trọng Nghĩa Vinh`,`Sóng Biển Cửa Lò`,995],[`Thu Hà Tuy Hòa`,`Ghềnh Đá Đĩa Xanh`,970],[`Nhật Minh Thủ Đức`,`Chủ Hồ Tập Sự`,945],[`Bé Mướp Nghịch Nước`,`Mèo Canh Hồ Cá`,920]],H0=``,U0=null;function W0(){let e=E0();if(H0!==e.day||!U0){let t=j0(e.day);H0=e.day,U0=V0.map(([n,r,i],a)=>{let o=j0(n+e.day)%31-15,s=Math.max(900,i+o),c=B0(s,j0(n)^t&65535),l=c.reduce((e,t)=>e+x0(t),0);return{id:`bot_`+a,name:n,title:r,pts:s,fish:c,power:l,isMe:!1}})}let t=Om(),n=Am().filter(e=>!t||e.username!==t.username),r=new Set(n.map(e=>(e.name||``).toLowerCase()));t?.displayName&&r.add(t.displayName.toLowerCase());let i=U0.filter(e=>!r.has(e.name.toLowerCase())).map(e=>({...e}));for(let e of n){let t=(e.fish||[]).map(e=>({...e,power:e.power||x0(e)})),n=e.power||t.reduce((e,t)=>e+t.power,0);i.push({id:`usr_`+e.username,username:e.username,name:e.name||e.username,title:`Chủ hồ Online · Lv ${e.ownerLv||1}`,pts:e.pts||1e3,fish:t,power:n,isMe:!1,isOnline:!0})}let a=w0().map(e=>({name:e.name,el:e.el,lv:sp(e.xp),form:lp(e),zp:e.zp,pet:e.pet,look:pp(e),stats:Jf(e),power:ep(e)})),o=a.reduce((e,t)=>e+t.power,0),s=t?.displayName||e.playerName||`Bạn (Chủ Hồ)`;return i.push({id:`me`,username:t?.username||null,name:s,title:km()?`@${t.username} · ${h0[g0(e.pts)].name}`:h0[g0(e.pts)].name,pts:e.pts,fish:a,power:o,isMe:!0,isOnline:km()}),i.sort((e,t)=>t.pts-e.pts||t.power-e.power),i.forEach((e,t)=>{e.rank=t+1}),i}var G0=`data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`;function K0(e,t,n){return n?`<div class="ar-lbthumbs">${e.fish.slice(0,4).map((e,n)=>{let r=Zd(e.look,e.look.glow,!0);return r?`<img src="${r}" alt="">`:`<img src="${G0}" data-ei="${t}" data-fi="${n}" alt="">`}).join(``)}${e.fish.length>4?`<small>+${e.fish.length-4}</small>`:``}</div>`:``}var q0=null;function J0(e,t){q0&&=(q0(),null);let n=e.querySelector(`.ar-lb`);if(!n||![...n.querySelectorAll(`img[data-ei]`)].length)return;let r=[],i=0,a=()=>{if(i=0,!n.isConnected)return;let e=0;for(;r.length&&e<2;){let n=r.shift();if(!n.isConnected||!n.dataset.ei)continue;let i=t[+n.dataset.ei]?.fish?.[+n.dataset.fi];delete n.dataset.ei,i&&(n.src=Qd(i.look,i.look.glow),e++)}r.length&&(i=requestAnimationFrame(a))},o=e=>{e.querySelectorAll(`img[data-ei]`).forEach(e=>{e.dataset.q||(e.dataset.q=`1`,r.push(e))}),r.length&&!i&&(i=requestAnimationFrame(a))},s=null;typeof IntersectionObserver<`u`?(s=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(s.unobserve(t.target),o(t.target))},{root:n,rootMargin:`140px 0px`}),n.querySelectorAll(`.ar-lbrow`).forEach(e=>{e.querySelector(`img[data-ei]`)&&s.observe(e)})):n.querySelectorAll(`.ar-lbrow`).forEach(o),q0=()=>{i&&cancelAnimationFrame(i),s?.disconnect(),r.length=0}}var Y0=[`Hải Phong`,`Tiểu Ngư`,`Bảo Long`,`Thanh Hà`,`Minh Nhật`,`Ngọc Bích`,`Hoàng Sơn`,`Phương Thảo`,`Quang Huy`,`Kim Châu`,`Tuấn Kiệt`,`Lan Anh`,`Đình Vũ`,`Mỹ Tiên`,`Khắc Việt`,`Trúc Lam`,`Vĩnh Phát`,`Thiên Ân`,`Hồng Phúc`,`Nhật Hạ`];function X0(e=!1){let t=E0();if(t.rivals&&t.rivals.length===3&&!e)return t.rivals;let n=Math.max(900,T0()),r=900+Math.max(0,t.pts-960)*4.8+Math.max(0,t.pts-1600)**1.28*1.4,i=Math.min(.82,Math.max(.22,(t.pts-980)/1400)),a=Math.round(n*(1-i)+r*i),o=[{tag:`Vừa sức`,tagCls:`r-easy`,pMult:.84,dPts:[-65,-20],winPts:18,losePts:8,medals:12,coins:140},{tag:`Ngang tài`,tagCls:`r-even`,pMult:1,dPts:[-15,25],winPts:26,losePts:10,medals:18,coins:210},{tag:`Cao thủ`,tagCls:`r-hard`,pMult:1.17,dPts:[30,95],winPts:36,losePts:11,medals:26,coins:300}],s=new Set,c=Date.now()^j0(t.day+`:`+t.pts),l=Om(),u=Am().filter(e=>(!l||e.username!==l.username)&&Array.isArray(e.fish)&&e.fish.length>0);return t.rivals=o.map((e,n)=>{let r=A0(c+n*9973);if(n===1&&u.length){let n=[...u].sort((e,n)=>Math.abs((e.pts||1e3)-t.pts)-Math.abs((n.pts||1e3)-t.pts)),i=n[Math.floor(r()*Math.min(3,n.length))];if(i){let n=i.fish.map(e=>({...e,stats:{...e.stats}})),r=n.reduce((e,t)=>e+x0(t),0)||i.power||a;return{id:`rv_usr_`+i.username,name:i.name||i.username,username:i.username,isOnline:!0,pts:i.pts||1e3,tag:`● Người chơi`,tagCls:`r-online`,winPts:e.winPts+2,losePts:e.losePts,medals:e.medals+2,coins:e.coins+g0(t.pts)*35,fish:n,power:r}}}let i=Math.floor(r()*Y0.length);for(;s.has(Y0[i]);)i=(i+1)%Y0.length;let o=Y0[i];s.add(o);let l=Math.max(900,Math.round(t.pts+e.dPts[0]+r()*(e.dPts[1]-e.dPts[0]))),d=Math.round(a*e.pMult),f=B0(l,c+n*31337>>>0,d),p=f.reduce((e,t)=>e+x0(t),0);return{id:`rv_`+Date.now().toString(36)+`_`+n,name:`Chủ hồ `+o,pts:l,tag:e.tag,tagCls:e.tagCls,winPts:e.winPts,losePts:e.losePts,medals:e.medals,coins:e.coins+g0(t.pts)*35,fish:f,power:p}}),q(),t.rivals}var Z0=[{key:`ngoc5`,name:`Ngọc trai x5`,desc:`Mồi giàu kinh nghiệm cho cá lớn nhanh`,cost:18,kind:`grant`,r:{food:{ngoc:5}},color:`#8fe3ff`},{key:`stam30`,name:`Thể lực +30`,desc:`Thêm sức cày ải đánh Boss & leo Tháp`,cost:20,kind:`grant`,r:{stamina:30},color:`#ffd23a`},{key:`dan2`,name:`Linh đan x2`,desc:`Tăng 640 KN giúp cá vọt cấp thần tốc`,cost:25,kind:`grant`,r:{food:{dan:2}},color:`#c98aff`},{key:`suthi`,name:`Rương Sử Thi`,desc:`Chắc chắn mở ra trang bị Sử thi (50% có Bộ)`,cost:45,kind:`gear`,tier:3,setOdds:.5,color:_f[3].color},{key:`truyen`,name:`Rương Truyền Thuyết`,desc:`Chắc chắn ra đồ Truyền thuyết (75% có Bộ)`,cost:110,kind:`gear`,tier:4,setOdds:.75,color:_f[4].color},{key:`thanthoai`,name:`Rương Thần Thoại`,desc:`Trang bị Thần thoại tối thượng + 100% có Bộ!`,cost:240,kind:`gear`,tier:5,setOdds:1,color:_f[5].color},{key:`canh7`,name:`Cánh Hải Vương (7 ngày)`,desc:`Cánh hiếm nhất đại dương: +${Of*100}% Công, Thủ, Máu. Hết hạn sau 7 ngày`,cost:150,kind:`grant`,r:{canh:1},color:`#d4b06a`,zp:!0,tag:`CÁNH HIẾM`},{key:`zp_egg`,name:`Trứng Ngư Chiến ZELDA`,desc:`Nở ngay 1 trong 6 siêu Ngư chiến ZELDA PHONE`,cost:360,kind:`grant`,r:{zp:1},color:`#d4b06a`,zp:!0}];function Q0(e,t){let n=Object.keys(vf),r=Object.keys(zf).filter(e=>!zf[e].bossOnly),i=Object.keys(G),a=n[Math.floor(Math.random()*n.length)],o=i[Math.floor(Math.random()*i.length)],s=Math.random()<t?r[Math.floor(Math.random()*r.length)]:void 0;return{id:`ag`+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),slot:a,tier:e,el:o,set:s}}function $0(e){return e.key===`ngoc5`?nm(`ngoc`,38):e.key===`dan2`?nm(`dan`,38):e.key===`stam30`?`<svg viewBox="0 0 36 36" width="38" height="38" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="rgba(255,210,58,.18)" stroke="#ffd23a" stroke-width="1.5"/><path d="M20.5 5L9 19.5h7.5L14 31 27 15.5h-7.8z" fill="#ffd23a" stroke="#8a4e00" stroke-width="1.4" stroke-linejoin="round"/></svg>`:e.key===`canh7`?`<img src="${ef(`canh`,6)}" width="44" height="44" alt="">`:e.key===`zp_egg`?`<svg viewBox="0 0 40 48" width="36" height="42" aria-hidden="true"><defs><radialGradient id="zpe" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="#4a463e"/><stop offset="65%" stop-color="#18181d"/><stop offset="100%" stop-color="#0b0b0d"/></radialGradient></defs><path d="M20 3C30.5 3 36.5 22 36.5 30c0 9.6-7.4 15.5-16.5 15.5S3.5 39.6 3.5 30C3.5 22 9.5 3 20 3Z" fill="url(#zpe)" stroke="#d4b06a" stroke-width="2.6"/><path d="M14 19h12L15 31h12" fill="none" stroke="#d4b06a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:e.kind===`gear`?`<img src="${ef(e.tier===5?`vukhi`:e.tier===4?`giap`:`mu`,e.tier)}" width="42" height="42" alt="">`:v0(36)}function ev(e,t=!1,n=null){let r=g0(e.pts),i=h0[r],a=ch(`
    <div class="shophead aihead2" style="--tc:${i.color}">
      ${_0(r,44)}
      <div class="ai-meta">
        <h2>${f0(e.name)}</h2>
        <small><b style="color:${i.color}">${i.name}</b> · ${p0(e.pts)} điểm · Lực chiến <b class="aipow">${b0(13)} ${p0(e.power)}</b></small>
      </div>
      ${t&&n?`<button class="btn btn-s btn-gold" id="aiFightBtn">${b0(14)} Khiêu chiến (+${e.winPts}đ)</button>`:``}
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="ainspect">
      <div class="aifish2">${e.fish.length?e.fish.map(e=>`
        <div class="aifcard2 ${e.zp?`zpf`:``}" style="--el:${e.zp?`#d4b06a`:G[e.el].color}">
          ${e.zp?`<span class="zptag">ZELDA</span>`:``}
          <div class="aif-top">
            <img src="${$d(e.look,e.look.glow)}" alt="">
            <div class="aif-txt">
              <b>${f0(e.name)}</b>
              <small style="color:${G[e.el].color}">Hệ ${G[e.el].name} · Lv ${e.lv}</small>
              <small class="muted">${up[e.form]||`Chiến Ngư`} · ✨ ${Qf(e).name}</small>
            </div>
          </div>
          <div class="aif-bot">
            <span class="aist">Công ${e.stats.atk} · Thủ ${e.stats.def} · Máu ${e.stats.hp}</span>
            <b class="aipow">${b0(12)}${p0(e.power??x0(e))}</b>
          </div>
          ${e.pet&&Hf[e.pet]?`<span class="aipet" title="${Hf[e.pet].name}"><img src="${of(e.pet)}" alt="">${Hf[e.pet].name}</span>`:``}
        </div>`).join(``):`<p class="muted">Chưa xếp cá vào đội hình.</p>`}
      </div>
      <p class="muted hint2">Khắc hệ (+50% sát thương): <b style="color:#ff7a4d">Lửa</b> → <b style="color:#8fd16a">Mộc</b> → <b style="color:#ffd84d">Sấm</b> → <b style="color:#7cc8ff">Băng</b> → <b style="color:#ff7a4d">Lửa</b> · <b style="color:#c9a8ff">Trăng</b> +10% lên mọi hệ.</p>
    </div>`,[],`shopm ainspectm`);d0(`.mclose`,a.el).onclick=()=>{J(`click`),a.close()};let o=d0(`#aiFightBtn`,a.el);o&&(o.onclick=()=>{J(`click`),a.close(),n()})}function tv(e,t){let n=E0();if(!w0().length){J(`error`),Z(`Cần ít nhất 1 cá Lv 5 trở lên để tham chiến!`);return}let r=(r=0)=>{if(r>0){if(K.gems<r){J(`error`),Z(`Không đủ ngọc để mua thêm vé đấu.`);return}K.gems-=r}else n.free=Math.max(0,n.free-1);q(),hh(),k0(),t?.close(),z1(`arena`),p1(e,(t,r)=>{let i=n.pts;g0(i);let a=0,o=0,s=0,c=0;t?(n.wins=(n.wins||0)+1,n.streak=(n.streak||0)+1,c=n.streak>=3?Math.min(10,(n.streak-2)*2):0,a=e.winPts+c,n.pts+=a,n.pts>(n.bestPts||0)&&(n.bestPts=n.pts),o=qf(e.coins),s=e.medals+(n.streak>=3?3:0),K.coins+=o,n.medals=(n.medals||0)+s,X0(!0)):(n.losses=(n.losses||0)+1,n.streak=0,a=-Math.min(e.losePts,Math.max(0,n.pts-900)),n.pts=Math.max(900,n.pts+a),o=qf(Math.round(e.coins*.25)),s=4,K.coins+=o,n.medals=(n.medals||0)+s);let l=g0(n.pts),u=l>(n.bestTier||0);l>(n.bestTier||0)&&(n.bestTier=l),n.log.unshift({t:Date.now(),foe:e.name,won:t,dPts:a,pts:n.pts,medals:s}),n.log.length>12&&(n.log.length=12),q(),hh(),k0(),Gm({includeSave:!0});let d=h0[l],f=W0().find(e=>e.isMe)?.rank||`-`;ch(`<div class="ares ${t?`win`:`lose`}" style="--tc:${d.color}">
        <div class="ares-crest">${_0(l,72)}</div>
        <h2 style="color:${t?`#ffe27a`:`#ff8a7a`}">${t?`CHIẾN THẮNG VẺ VANG!`:`TIẾC QUÁ, THUA SÁT NÚT!`}</h2>
        <p class="ares-vs">Đối thủ: <b>${f0(e.name)}</b></p>
        <div class="ares-pts">
          <span class="ap-tier" style="color:${d.color}">${d.name} · Hạng #${f}</span>
          <b>${p0(i)} → ${p0(n.pts)} điểm <em class="${a>=0?`up`:`dn`}">(${a>=0?`+`+a:a})</em></b>
          ${c?`<small class="astreak">🔥 Chuỗi thắng ${n.streak} trận: +${c} điểm thưởng!</small>`:``}
        </div>
        ${u?`<div class="apromo">🎉 THĂNG BẬC MỚI: <b style="color:${d.color}">${d.name}</b>! Vào nhận quà đột phá bậc hạng ngay!</div>`:``}
        <div class="ares-loot">
          <span><span class="i-coin"></span>+${p0(o)} xu</span>
          <span>${v0(20)} +${s} Huy chương</span>
        </div>
      </div>`,[{label:`Về hồ`,cls:`btn-ghost`,fn:()=>r()},{label:`Về Đấu Trường`,cls:`btn-gold`,fn:()=>{r(),nv(u?`tiers`:`fight`)}}],`aresm`,!1)})};n.free>0?r(0):ch(`<h2>Hết vé miễn phí hôm nay</h2><p>Mỗi ngày bạn có 5 vé Đấu Trường miễn phí. Bạn muốn dùng <b>5 ngọc</b> để khiêu chiến thêm trận này không?</p>`,[{label:`Để mai`,cls:`btn-ghost`},{label:`Đấu ngay · 5 ngọc`,cls:`btn-gold`,fn:()=>r(5)}])}function nv(e=`fight`){let t=e,n=E0();w0(),X0(!1),k0();let r=ch(`
    <div class="shophead arenahead">
      <h2 class="mh-ico">${rm.arena(25)} Đấu Trường</h2>
      <div class="tabs artabs">
        <button data-t="fight">${im.swords(14)}Khiêu chiến<i class="tdot" id="arDotFight"></i></button>
        <button data-t="rank">${im.rank(14)}Xếp hạng</button>
        <button data-t="power">${im.bolt(14)}Lực chiến<i class="tdot" id="arDotPow"></i></button>
        <button data-t="shop">${im.medal(14)}Đổi quà</button>
        <button data-t="tiers">${im.crown(14)}Bậc hạng<i class="tdot" id="arDotTier"></i></button>
      </div>
      <div class="wallet2">
        <span title="Vé đấu miễn phí hôm nay">${y0(18)}<b id="arFree">0</b>/5</span>
        <span title="Huy chương Hải Vương">${v0(18)}<b id="arMedals">0</b></span>
      </div>
      <button class="x mclose" aria-label="Đóng">×</button>
    </div>
    <div class="arenabody"></div>`,[],`shopm arenam`);d0(`.mclose`,r.el).onclick=()=>{J(`click`),r.close()};let i=d0(`.arenabody`,r.el),a=e=>{J(`click`),th({modal:ch,toast:Z,refresh:hh,getGame:fh,onUpdated:()=>e?.()})},o=()=>{r.el.querySelectorAll(`.artabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===t)),d0(`#arFree`,r.el).textContent=n.free,d0(`#arMedals`,r.el).textContent=p0(n.medals||0);let e=g0(n.pts),s=h0[e],c=h0[e+1],l=W0(),u=l.find(e=>e.isMe),d=C0(n),f=c?Math.max(0,Math.min(100,(n.pts-s.min)/(c.min-s.min)*100)):100,p=h0.findIndex((t,r)=>r>0&&r<=Math.max(e,n.bestTier||0)&&t.promo&&!n.tierGot[t.key]),m=S0.filter(e=>(n.bestPow||0)>=e.p&&!n.powGot[e.p]).length;if(d0(`#arDotFight`,r.el).style.display=!n.dailyGot||p>0?``:`none`,d0(`#arDotPow`,r.el).style.display=m>0?``:`none`,d0(`#arDotTier`,r.el).style.display=p>0?``:`none`,t===`fight`){let t=X0(!1),l=w0();i.innerHTML=`
        <div class="ar-hero2" style="background:${s.bg};--tc:${s.color}">
          <div class="ar-hleft">
            ${_0(e,46)}
            <div class="ar-hinfo">
              <div class="ar-hname">
                <b style="color:${s.color}">${s.name}</b>
                <span class="ar-rankpill">Hạng #${u?.rank||`-`}</span>
                <span class="ar-wl">Thắng ${n.wins||0} · Thua ${n.losses||0}</span>
                ${n.streak>=2?`<span class="ar-streak">🔥 Chuỗi ${n.streak}</span>`:``}
                <button class="ar-editname ${km()?`onl`:``}" id="arRename" title="Tài khoản & Đồng bộ BXH">${km()?`● @${f0(Om().username)}`:`${im.user(12)} Đăng nhập / Tạo TK`}</button>
              </div>
              <div class="ar-pbar2">
                <i style="width:${f}%;background:${s.color}"></i>
                <em>${p0(n.pts)}đ ${c?`· còn ${p0(c.min-n.pts)}đ lên ${c.name}`:`· Bậc Tối Thượng!`} · Thưởng ngày: ${F1(s.daily).replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim()}</em>
              </div>
            </div>
          </div>
          <div class="ar-hbtns">
            ${p>0?`<button class="btn btn-s btn-gold glowbtn" id="arPromoBtn">🎁 Quà bậc ${h0[p].name}</button>`:`<button class="btn btn-s ${n.dailyGot?`btn-ghost`:`btn-gold glowbtn`}" id="arDailyBtn" ${n.dailyGot?`disabled`:``}>${n.dailyGot?`✓ Quà ngày`:`🎁 Quà ngày`}</button>`}
            <button class="btn btn-s btn-purple" id="arTeamBtn">${b0(14)} Đội (${l.length}/6) · ${p0(u?.power||0)}</button>
            <button class="btn btn-s btn-ghost" id="arRefresh" title="Tìm 3 đối thủ khác">↻ Đổi (${n.refreshes>0?n.refreshes+` MP`:`40 xu`})</button>
          </div>
        </div>

        <div class="ar-rivals2">
          ${t.map((e,t)=>{let r=h0[g0(e.pts)],i=d>0?e.power/d:1,a=i<=.92?`easy`:i<=1.08?`even`:`hard`;return`<div class="ar-rcard2" style="--rc:${r.color}">
              <div class="ar-rtop">
                <span class="ar-rtag ${e.tagCls}">${e.tag}</span>
                <small style="color:${r.color}">${r.name} · ${p0(e.pts)}đ</small>
              </div>
              <div class="ar-rmid">
                <b class="ar-rname">${f0(e.name)}</b>
                <span class="ar-rpow ${a}">${b0(13)}${p0(e.power)}</span>
              </div>
              <button type="button" class="ar-rfish2" data-view="${t}" title="Chạm để xem chi tiết đội hình">
                ${e.fish.map(e=>`<span class="ar-fmini ${e.zp?`zpm`:``}" style="--el:${G[e.el].color}">
                  <img src="${$d(e.look,e.look.glow)}" alt="">
                  <i>Lv${e.lv}</i>
                </span>`).join(``)}
              </button>
              <div class="ar-rbot">
                <div class="ar-rloot2"><b>+${e.winPts}đ</b><span>${v0(14)}+${e.medals}</span><span><span class="i-coin"></span>${e.coins}</span></div>
                <div class="ar-racts2">
                  <button class="btn btn-s btn-ghost ar-eye" data-view="${t}" title="Xem chi tiết đội hình">${im.eye(15)}</button>
                  <button class="btn btn-s btn-gold ar-fightbtn" data-fight="${t}">${b0(14)} Đấu${n.free>0?``:` (5💎)`}</button>
                </div>
              </div>
            </div>`}).join(``)}
        </div>`,d0(`#arRename`,i).onclick=()=>a(o);let m=d0(`#arDailyBtn`,i);m&&(m.onclick=()=>{n.dailyGot||(n.dailyGot=!0,J(`levelup`),Z(`Thưởng hạng ${s.name}: `+P1(s.daily),{ms:3400}),q(),k0(),o())});let h=d0(`#arPromoBtn`,i);h&&(h.onclick=()=>{let e=h0[p];if(!e||n.tierGot[e.key])return;n.tierGot[e.key]=!0,J(`levelup`);let t=P1(e.promo);q(),k0(),o(),ch(`<div class="reveal" style="--t:${e.color}">${_0(p,84)}<h2 style="color:${e.color}">Đột Phá Bậc ${e.name}!</h2><p class="gotr">${t}</p></div>`,[{label:`Tuyệt vời!`,cls:`btn-gold`}])}),d0(`#arTeamBtn`,i).onclick=()=>{J(`click`),r.close(),A1(()=>nv(`fight`))},d0(`#arRefresh`,i).onclick=()=>{if(n.refreshes>0)n.refreshes--;else{if(K.coins<40){J(`error`),Z(`Không đủ xu để đổi đối thủ.`);return}K.coins-=40}J(`click`),X0(!0),q(),hh(),o(),Z(`Đã tìm 3 đối thủ mới!`)},i.querySelectorAll(`[data-view]`).forEach(e=>{e.onclick=()=>{J(`click`);let n=t[+e.dataset.view];ev(n,!0,()=>tv(n,r))}}),i.querySelectorAll(`[data-fight]`).forEach(e=>{e.onclick=()=>{J(`click`),tv(t[+e.dataset.fight],r)}})}else if(t===`rank`){let t=!window.matchMedia(`(max-width: 660px)`).matches,r=u&&u.rank>1?l[u.rank-2]:null,c=l.filter(e=>e.isOnline).length;i.innerHTML=`
        <div class="ar-myrank2" style="--tc:${s.color}">
          ${_0(e,36)}
          <div class="ar-myinfo">
            <b>Hạng của bạn: <span style="color:${s.color}">#${u?.rank||`-`}</span> / ${l.length} · ${f0(u?.name||`Bạn (Chủ Hồ)`)} ${km()?`<em class="onl-tag">● Đã đồng bộ</em>`:``}</b>
            <small>${p0(n.pts)} điểm · Lực chiến ⚔ ${p0(u?.power||0)} · <span class="onl-cnt">🟢 ${c} người chơi thật</span> ${r?`· Cần <b>+${p0(Math.max(1,r.pts-n.pts+1))}đ</b> vượt #${r.rank}`:`· Độc chiếm NGÔI VƯƠNG!`}</small>
          </div>
          <button class="btn btn-s btn-ghost" id="arSyncLb" title="Tải BXH mới nhất từ máy chủ">${im.cloud(14)} Đồng bộ</button>
          <button class="btn btn-s ${km()?`btn-ghost`:`btn-gold`}" id="arRankRename">${im.user(14)} ${km()?`Tài khoản`:`Đăng nhập`}</button>
        </div>
        <div class="ar-lb">
          ${l.map((e,n)=>{let r=g0(e.pts),i=h0[r],a=e.rank===1?`🥇`:e.rank===2?`🥈`:e.rank===3?`🥉`:`#`+e.rank;return`<button class="ar-lbrow ${e.isMe?`me`:``} ${e.isOnline&&!e.isMe?`isonl`:``} ${e.rank<=3?`top`+e.rank:``}" data-lb="${n}" style="--tc:${i.color}">
              <span class="ar-rk">${a}</span>
              ${_0(r,32)}
              <div class="ar-lbname">
                <b>${f0(e.name)} ${e.isMe?`<em>(Bạn)</em>`:``} ${e.isOnline?`<i class="onl-tag">● Người chơi</i>`:``}</b>
                <small><span style="color:${i.color}">${i.name}</span> · ${f0(e.title)} · ⚔ ${p0(e.power)}</small>
              </div>
              ${K0(e,n,t)}
              <b class="ar-lbpts">${p0(e.pts)}<small>điểm</small></b>
            </button>`}).join(``)}
        </div>`,J0(i,l),d0(`#arRankRename`,i).onclick=()=>a(o),d0(`#arSyncLb`,i).onclick=async e=>{let t=e.currentTarget;t.disabled=!0,J(`click`);let n=km()?await Gm({includeSave:!0}):await Wm();n.ok?(Z(`Đã đồng bộ Bảng xếp hạng trực tuyến (${Am().length} người chơi)!`),o()):(Z(n.error||`Chưa kết nối được máy chủ BXH.`),t.disabled=!1)},i.querySelectorAll(`[data-lb]`).forEach(e=>{e.onclick=()=>{J(`click`),ev(l[+e.dataset.lb],!1)}})}else if(t===`power`){let e=!window.matchMedia(`(max-width: 820px)`).matches,t=[...l].sort((e,t)=>t.power-e.power);t.forEach((e,t)=>{e.prank=t+1});let a=t.find(e=>e.isMe),s=a&&a.prank>1?t[a.prank-2]:null,c=w0(),u=[...S0].sort((e,t)=>(n.powGot[e.p]?2:(n.bestPow||0)>=e.p?0:1)-(n.powGot[t.p]?2:(n.bestPow||0)>=t.p?0:1)||e.p-t.p);i.innerHTML=`
        <div class="ar-pow2">
          <div class="ar-pow-left">
            <div class="ar-powhero">
              <div class="ar-phtop">
                <div>
                  <span class="ar-powlbl">Lực chiến đội · Hạng #${a?.prank||`-`}</span>
                  <b class="ar-pownum2">${b0(22)}${p0(d)}</b>
                  <small>${s?`Thiếu <b>${p0(s.power-d+1)}</b> để vượt #${s.prank} ${f0(s.name)}`:`Mạnh nhất đại dương!`}</small>
                </div>
                <button class="btn btn-s btn-purple" id="arTeamBtn2">${b0(14)} Sửa đội</button>
              </div>
              <div class="ar-powteam2">${c.map(e=>{let t=pp(e);return`<span style="--el:${G[e.el].color}" title="${f0(e.name)}"><img src="${$d(t,t.glow)}" alt=""><i>${p0(ep(e))}</i></span>`}).join(``)||`<small class="muted">Chưa có cá Lv 5 để xếp đội.</small>`}</div>
            </div>
            <div class="ar-goals2">
              <div class="ar-ghead"><b>Mốc thưởng Lực chiến</b><small>Kỷ lục: ${p0(n.bestPow||0)}</small></div>
              <div class="ar-glist">
                ${u.map(e=>{let t=!!n.powGot[e.p],r=(n.bestPow||0)>=e.p;return`<div class="ar-goal ${t?`got`:r?`ok`:``}">
                    <b>${b0(13)}${p0(e.p)}</b>
                    <span class="ar-gbar"><i style="width:${Math.min(100,(n.bestPow||0)/e.p*100)}%"></i></span>
                    <small>${F1(e.r)}</small>
                    <button class="qget" data-pg="${e.p}" ${r&&!t?``:`disabled`}>${t?`✓`:r?`Nhận`:`🔒`}</button>
                  </div>`}).join(``)}
              </div>
            </div>
          </div>

          <div class="ar-pow-right">
            <div class="ar-ghead"><b>BXH Lực chiến đội (${t.length} Chủ hồ)</b><small>Chạm để xem đội</small></div>
            <div class="ar-lb ar-powlb">
              ${t.map((t,n)=>{let r=g0(t.pts),i=h0[r],a=t.prank===1?`🥇`:t.prank===2?`🥈`:t.prank===3?`🥉`:`#`+t.prank;return`<button class="ar-lbrow ${t.isMe?`me`:``} ${t.prank<=3?`top`+t.prank:``}" data-pl="${n}" style="--tc:${i.color}">
                  <span class="ar-rk">${a}</span>
                  ${_0(r,30)}
                  <div class="ar-lbname">
                    <b>${f0(t.name)} ${t.isMe?`<em>(Bạn)</em>`:``} ${t.isOnline?`<i class="onl-tag">● Người chơi</i>`:``}</b>
                    <small><span style="color:${i.color}">${i.name}</span> · ${t.fish.length} cá · ${p0(t.pts)}đ</small>
                  </div>
                  ${K0(t,n,e)}
                  <b class="ar-lbpts pow">${p0(t.power)}<small>lực chiến</small></b>
                </button>`}).join(``)}
            </div>
          </div>
        </div>`,J0(i,t),d0(`#arTeamBtn2`,i).onclick=()=>{J(`click`),r.close(),A1(()=>nv(`power`))},i.querySelectorAll(`[data-pg]`).forEach(e=>{e.onclick=()=>{let t=S0.find(t=>t.p===+e.dataset.pg);!t||n.powGot[t.p]||(n.bestPow||0)<t.p||(n.powGot[t.p]=!0,J(`levelup`),Z(`Mốc Lực chiến ${p0(t.p)}: `+P1(t.r),{ms:3600}),q(),k0(),o())}}),i.querySelectorAll(`[data-pl]`).forEach(e=>{e.onclick=()=>{J(`click`),ev(t[+e.dataset.pl],!1)}})}else if(t===`shop`)i.innerHTML=`
        <div class="ar-sgrid2">
          ${Z0.map(e=>{let t=(n.medals||0)>=e.cost;return`<div class="ar-sitem2 ${e.zp?`zps`:``}" style="--sc:${e.color}">
              ${e.zp?`<span class="drar zpt">${e.tag||`ZELDA PHONE`}</span>`:``}
              <div class="ar-sart">${$0(e)}</div>
              <b style="color:${e.color}">${e.name}</b>
              <small>${e.desc}</small>
              <button class="btn btn-s ${t?`btn-gold`:`btn-ghost`}" data-buy="${e.key}" ${t?``:`disabled`}>${v0(15)} ${e.cost}</button>
            </div>`}).join(``)}
        </div>`,i.querySelectorAll(`[data-buy]`).forEach(e=>{e.onclick=()=>{let t=Z0.find(t=>t.key===e.dataset.buy);if(!(!t||(n.medals||0)<t.cost)){if(n.medals-=t.cost,t.kind===`gear`){let e=Q0(t.tier,t.setOdds);K.bag.push(e),q(),J(`hatch`),hh(),o(),ch(`<div class="reveal" style="--t:${_f[e.tier].color}">
              <img class="rv" src="${ef(e.slot,e.tier)}" alt="">
              <h2 style="color:${_f[e.tier].color}">${Tf(e)}</h2>
              <p>Hệ <b style="color:${G[e.el].color}">${G[e.el].name}</b> · ${Object.entries(wf(e)).map(([e,t])=>`${{atk:`Công`,def:`Thủ`,hp:`Máu`}[e]} +${t}`).join(` · `)}</p>
              ${e.set?`<p style="color:${zf[e.set].color}">${zf[e.set].name}</p>`:``}
            </div>`,[{label:`Cất vào túi`,cls:`btn-gold`}])}else{J(`buy`);let e=P1(t.r);q(),hh(),o(),Z(`Đã đổi: `+e,{ms:3400})}}}});else{let t=(n.wins||0)+(n.losses||0),r=t?Math.round((n.wins||0)/t*100):0;i.innerHTML=`
        <div class="ar-tcols2">
          <div class="ar-tpanel">
            <div class="ar-ghead"><b>7 Bậc Hạng Đại Dương</b><small>Đỉnh cao: ${p0(n.bestPts||n.pts)}đ</small></div>
            <div class="ar-tlist">
              ${[...h0].reverse().map((t,r)=>{let i=h0.length-1-r,a=Math.max(e,n.bestTier||0)>=i,o=e===i,s=!t.promo||!!n.tierGot[t.key];return`<div class="ar-trow ${o?`cur`:``} ${t.zp?`zpr`:``}" style="--tc:${t.color}">
                  ${_0(i,34)}
                  <div class="ar-tinfo">
                    <b><span style="color:${t.color}">${t.name}</span> <small>(${p0(t.min)}+đ)</small> ${o?`<em>Hiện tại</em>`:``}</b>
                    <small>Mỗi ngày: ${F1(t.daily)}</small>
                    ${t.promo?`<small class="ar-tpromo">Đột phá: ${F1(t.promo)}</small>`:``}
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
                  <b>${e.won?`⚔ Thắng`:`🛡 Thua`} ${f0(e.foe)}</b>
                  <span><em class="${e.dPts>=0?`up`:`dn`}">${e.dPts>=0?`+`+e.dPts:e.dPts}đ</em> · ${v0(13)}+${e.medals}</span>
                </div>`).join(``)}</div>`:`<p class="muted">Chưa có trận đấu nào. Vào tab Khiêu chiến để so tài ngay!</p>`}
            </div>
          </div>
        </div>`,i.querySelectorAll(`[data-tp]`).forEach(e=>{e.onclick=()=>{let t=h0[+e.dataset.tp];t?.promo&&!n.tierGot[t.key]&&(n.tierGot[t.key]=!0,J(`levelup`),Z(`Quà đột phá ${t.name}: `+P1(t.promo),{ms:3400}),q(),k0(),o())}})}};r.el.querySelectorAll(`.artabs button`).forEach(e=>{e.onclick=()=>{J(`click`),t=e.dataset.t,o()}}),o(),(km()?Gm({includeSave:!1}):Wm()).then(e=>{e?.ok&&r.el.isConnected&&(t===`rank`||t===`power`||t===`fight`)&&o()})}var rv=document.getElementById(`c`),iv=uf(rv),{scene:av,camera:ov,renderer:sv}=iv;Yd(sv);var cv=Op(),lv={food:`tep`,selected:null,appInfo:Og,select(e){lv.selected=e,hh()},checkUpdate:e=>jg(e),applyQuality:dy,release:Rv,releaseMany:zv,reloadWorld:Bv,inspectDeco:(e,t)=>u0(e,t),breed:Wv,hatch:Gv,evolve:Vv,buyFish:Uv,restyle:Hv,openBoss:()=>w1(),staminaInfo:()=>Gg(),openArena:e=>nv(e),buyDeco:bv,sellDeco:xv,setBg:Cv,previewBg:wv,openQuests:()=>q1(),openDex:()=>a0(),openCode:()=>l0(),track:(e,t)=>z1(e,t)},uv=new Map;window.__game=lv;var dv=(e,t)=>e+Math.random()*(t-e),fv=()=>new z(dv(-cf.x,cf.x),dv(cf.yMin,cf.yMax),dv(-cf.z,cf.z));function pv(e,t){let n=Bd(pp(e)),r=new jn;r.add(n),r.position.copy(t||fv()),av.add(r);let i={f:e,g:r,mesh:n,u:n.userData.uniforms,vel:new z(dv(-1,1),0,0),target:fv(),yaw:0,pitch:0,scale:dp[lp(e)],pulse:0,shadow:iv.makeShadow(),stage:lp(e),idle:dv(0,3)};i.yaw=i.vel.x>0?0:Math.PI,r.scale.setScalar(i.scale),e.pet&&(i.pet=af(e.pet),i.pet.position.copy(r.position),i.pet.scale.setScalar(.8),av.add(i.pet),i.petPh=dv(0,6));let a=pp(e);return i.trail=a.aura&&(Math.max(-1,...Object.values(a.gear))>=4||Vf(e))?new qr({color:a.aura,transparent:!0,depthWrite:!1,blending:2}):null,i.trailT=0,uv.set(e.id,i),i}function mv(e){let t=uv.get(e);t&&(av.remove(t.g),av.remove(t.shadow),t.mesh.userData.dispose(),t.pet&&(av.remove(t.pet),t.pet.userData.dispose()),uv.delete(e))}function hv(e){let t=e.g.position.clone();return mv(e.f.id),pv(e.f,t)}var gv=new Map;function _v(e,t){let n=cm[e.k];if(!n)return null;let r=new jn,i=[],a=n.school||1;for(let t=0;t<a;t++){let n=Bd(gm(e.k));t&&n.position.set(-1.2*t+dv(-.3,.3),(t%2?.7:-.7)+dv(-.2,.2),dv(-.6,.6)),r.add(n),i.push(n)}r.position.copy(t||fv()),av.add(r);let o={d:e,g:r,meshes:i,vel:new z(dv(-1,1),0,0),target:fv(),yaw:0,pitch:0,scale:n.s,idle:dv(0,3),shadow:iv.makeShadow(),next:Date.now()+dv(2e4,5e4),ngua:n.g.sp===`ngua`,pulse:0};return o.yaw=o.vel.x>0?0:Math.PI,r.scale.setScalar(o.scale),gv.set(e.id,o),o}function vv(e){let t=gv.get(e);t&&(av.remove(t.g),av.remove(t.shadow),t.meshes.forEach(e=>e.userData.dispose()),gv.delete(e))}function yv(e,t){let n=e.g.position,r=e.ngua?.45:.9;n.distanceTo(e.target)<.8&&(e.idle-=t,e.idle<=0&&(e.target.copy(fv()),e.ngua&&(e.target.y=Math.min(e.target.y,.5)),e.idle=dv(1,4)),r=.25),cy.subVectors(e.target,n),cy.normalize().multiplyScalar(Math.min(r,cy.length()*1.5+.15)),e.vel.lerp(cy,Math.min(1,t*1.1)),n.addScaledVector(e.vel,t),n.x=jt.clamp(n.x,-cf.x,cf.x),n.y=jt.clamp(n.y,cf.yMin,cf.yMax),n.z=jt.clamp(n.z,-cf.z,cf.z);let i=e.vel.length();if(i>.06){let n=Math.atan2(-e.vel.z,e.vel.x)-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),e.yaw+=n*Math.min(1,t*2.6);let r=e.ngua?0:Math.asin(jt.clamp(e.vel.y/i,-1,1))*.6;e.pitch+=(r-e.pitch)*Math.min(1,t*3)}e.g.rotation.set(0,e.yaw,e.pitch+(e.ngua?Math.sin(ny*1.5+e.idle)*.08:0),`YZX`);for(let n of e.meshes){let r=n.userData.uniforms;r.uTime.value+=t*(.8+i),r.uAmp.value=e.ngua?.02:.07+Math.min(i,2)*.05,r.uFreq.value=e.ngua?4:8}let a=e.g.scale.x,o=e.scale*(1+e.pulse*.15);e.g.scale.setScalar(a+(o-a)*Math.min(1,t*4)),e.pulse=Math.max(0,e.pulse-t*2.5),e.shadow.position.set(n.x,lf+.25,n.z),e.shadow.scale.set(2.2*e.scale,1,+e.scale);let s=Date.now();s>e.next&&(Av.filter(e=>!e.fly).length<25&&Pv(n.clone(),sm[cm[e.d.k].rar].coin),e.next=s+dv(5e4,9e4))}function bv(e){let t=cm[e],n=t.price;if((K.deco||=[]).length>=20)return Z(`Hồ cá cảnh đã đủ 20 con. Thả bớt một con để có chỗ.`,{ms:3200}),!1;if(K.coins<(n.coins||0)||K.gems<(n.gems||0))return!1;K.coins-=n.coins||0,K.gems-=n.gems||0;let r={id:Sp(),k:e,sex:Math.random()<.5?`m`:`f`};K.deco.push(r),(K.decoDex||={})[e]=1;let i=_v(r,new z(0,cf.yMax,1));return i.g.scale.setScalar(.01),qv(i.g.position.clone(),sm[t.rar].color),J(`buy`),q(),hh(),Z(`${t.name} đã vào hồ!`),!0}function xv(e){let t=(K.deco||[]).find(t=>t.id===e);if(!t)return;let n={thuong:100,hiem:300,suthi:800,huyen:2e3}[cm[t.k].rar];K.deco=K.deco.filter(t=>t.id!==e),vv(e),K.coins+=n,J(`coin`),q(),hh(),Z(`${cm[t.k].name} đã bơi về biển. +${n} xu`)}var Sv=null;function Cv(e){_m[e]&&(clearTimeout(Sv),Sv=null,K.bg=e,iv.setTheme(e),Kf.v=_m[e].buff||0,q())}function wv(e){_m[e]&&(clearTimeout(Sv),iv.setTheme(e),Z(`Đang xem thử phông nền ${_m[e].name} (12 giây)…`,{ms:3600}),Sv=setTimeout(()=>{Sv=null,iv.setTheme(K.bg||`tantich`)},12e3))}var Tv=[],Ev=new co(.09,10,8),Dv=Object.fromEntries(Object.entries(ap).map(([e,t])=>[e,new So({color:t.color,roughness:.5,emissive:t.color,emissiveIntensity:.35})]));function Ov(e){let t=lv.food;if(K.food[t]<=0){J(`error`),Z(`Hết ${ap[t].name}. Bấm + để mua thêm.`);return}K.food[t]--,z1(`feed`);let n=t===`ngoc`?1:3;for(let r=0;r<n;r++){let r=new V(Ev,Dv[t]);t===`ngoc`&&r.scale.setScalar(1.6),r.position.set(e+dv(-.35,.35),cf.yMax+.6+dv(0,.4),dv(-1.2,1.2)),av.add(r),Tv.push({m:r,k:t,part:1/n,life:25,ph:dv(0,6)})}J(`splash`),q(),hh()}function kv(e){av.remove(e.m),Tv.splice(Tv.indexOf(e),1)}var Av=[],jv=new Li(.27,.27,.06,28).rotateX(Math.PI/2),Mv=new Co({color:`#ffd34d`,gradientMap:_d,emissive:`#c98a10`,emissiveIntensity:.45}),Nv=Ld(null,`#7a4a00`,.03);function Pv(e,t,n=!1){let r=new V(jv,Mv);r.add(new V(jv,Nv)),r.position.copy(e),r.position.z=Math.min(e.z,-.4),n&&(r.position.y=lf+.35+dv(0,.15)),av.add(r),Av.push({m:r,value:t,vy:0,landed:n,ph:dv(0,6),fly:0})}function Fv(){for(let e=0;e<(K.floorCoins||0);e++)Pv(new z(dv(-7,6),0,dv(-2.4,-.6)),5,!0);K.floorCoins=0}Fv();function Iv(e,t,n){let r=mp(K.ownerXp);K.ownerXp+=e;let i=mp(K.ownerXp);i>r&&(K.gems+=5*(i-r),J(`levelup`),Z(`Chủ hồ lên cấp ${i}! Nhận ${5*(i-r)} ngọc.`,{ms:3200}))}function Lv(e,t){let n=ap[t.k],r=e.f,i=sp(r.xp);r.hunger=Math.min(100,r.hunger+n.hunger*t.part),r.happy=Math.min(100,r.happy+n.happy*t.part),r.xp+=qf(n.xp*t.part*(r.happy>70?1.2:1)),e.pulse=1,J(`feed`),Iv(1);let a=Yv(e.g.position);(t.k===`ngoc`||Math.random()<.5)&&lg(a.x,a.y-30,`+${Math.round(n.xp*t.part)} KN`,`#8fe3ff`),sp(r.xp)>i&&(J(`levelup`),lg(a.x,a.y-60,`Lên cấp ${sp(r.xp)}!`,`#ffd34d`));let o=fp[lp(r)+1];o&&sp(r.xp)>=o.lv&&i<o.lv&&(J(`levelup`),Z(`${r.name} đủ cấp tiến hóa thành ${up[lp(r)+1]}! Chạm vào cá rồi bấm Tiến hóa.`,{ms:4e3})),q()}function Rv(e,t){let n=K.fish.find(t=>t.id===e);if(!n)return;let r=0;for(let e of Object.values(n.equip||{}))K.bag.push(e),r++;n.equip={},n.pet=null,K.team=(K.team||[]).filter(t=>t!==e);let i=uv.get(e);i&&(i.leaving=!0,i.target.set(i.g.position.x>0?16:-16,cf.yMax,0)),K.fish=K.fish.filter(t=>t.id!==e),K.coins+=t,lv.selected===e&&(lv.selected=null),q(),hh(),Km(!0),Z(`${n.name} đã bơi về biển. +${t} xu${r?` (cất ${r} trang bị vào túi)`:``}`)}function zv({fishIds:e=[],decoIds:t=[]}={}){let n=0,r=0,i=0,a=new Set(e),o=new Set(t);if(a.size){for(let e of K.fish){if(!a.has(e.id))continue;n+=20+sp(e.xp)*10,r++;for(let t of Object.values(e.equip||{}))K.bag.push(t),i++;e.equip={},e.pet=null;let t=uv.get(e.id);t&&(t.leaving=!0,t.target.set(t.g.position.x>0?16:-16,cf.yMax,0)),lv.selected===e.id&&(lv.selected=null)}K.fish=K.fish.filter(e=>!a.has(e.id)),K.team=(K.team||[]).filter(e=>!a.has(e))}if(o.size){let e={thuong:100,hiem:300,suthi:800,huyen:2e3};for(let t of K.deco||[])o.has(t.id)&&(n+=e[cm[t.k]?.rar]||100,r++,vv(t.id));K.deco=(K.deco||[]).filter(e=>!o.has(e.id))}return r>0&&(K.coins+=n,J(`coin`),q(),hh(),Km(!0)),{count:r,coins:n,returnedGear:i}}function Bv(){for(let e of[...uv.keys()])mv(e);for(let e of[...gv.keys()])vv(e);for(let e of[...Tv])kv(e);for(let e of[...Av])av.remove(e.m);Av.length=0,lv.selected=null,K.fish.forEach(e=>pv(e)),(K.deco||[]).forEach(e=>_v(e)),Fv(),iv.setTheme(K.bg||`tantich`),Kf.v=_m[K.bg]?.buff||0,Wg(),V1(),k0(),hh()}function Vv(e){let t=K.fish.find(t=>t.id===e),n=uv.get(e),r=fp[lp(t)+1];if(!t||!r||sp(t.xp)<r.lv||K.coins<r.coins||K.gems<r.gems)return!1;K.coins-=r.coins,K.gems-=r.gems,t.form=lp(t)+1;for(let e of[`atk`,`def`,`hp`])t.stats[e]=Math.round(t.stats[e]*1.15);if(Iv(30),n){let e=hv(n);e.g.scale.setScalar(.01),qv(e.g.position.clone(),G[t.el].color)}return J(`hatch`),J(`levelup`),q(),hh(),Km(!0),ch(`<h2>Tiến hóa thành công!</h2><p><b>${t.name}</b> đã thành <b style="color:${G[t.el].color}">${up[t.form]}</b>.${t.form===2?` Mọc sừng rồng, râu dài, thân phát sáng và nhả nhiều xu hơn.`:` Thân to hơn, vây dài hơn, giờ đã nhả xu và lai giống được.`}</p>
    <p class="muted">Công, Thủ, Máu đều tăng 15%.</p>`,[{label:`Tuyệt!`,cls:`btn-gold`}]),!0}function Hv(e){let t=uv.get(e);if(!t)return;let n=hv(t);qv(n.g.position.clone(),pp(n.f).aura||`#ffffff`),Km(!0)}function Uv(e){if(K.fish.length>=6)return Z(`Hồ đã đầy. Thả bớt một con về biển để có chỗ.`,{ms:3200}),!1;let t=e.price;if(K.coins<(t.coins||0)||K.gems<(t.gems||0))return!1;K.coins-=t.coins||0,K.gems-=t.gems||0;let n=Cp({el:e.el,sex:e.sex,genes:e.genes,taken:K.fish.map(e=>e.name)});n.hunger=80,n.happy=90,n.nextCoin=Date.now()+3e4,K.fish.push(n),K.dex[wp(n)]=1;let r=pv(n,new z(0,cf.yMax,1));return r.g.scale.setScalar(.01),qv(r.g.position.clone(),G[n.el].color),J(`buy`),lv.selected=n.id,q(),hh(),Z(`${n.name} đã vào hồ!`),!0}function Wv(e,t){if(K.coins<300||K.eggs.length>=Wf(K))return!1;z1(`breed`),K.coins-=300;let n=hm(e.k,t.k),r=n.kind===`fish`?`fish`:cm[n.k].rar,i=pm[r]*6e4,a={id:Sp(),kind:n.kind,rar:r,ca:cm[e.k].g.c1,cb:cm[t.k].g.c1,total:i,readyAt:Date.now()+i};return n.kind===`fish`?a.child=Tp(K.fish.map(e=>e.name)):a.k=n.k,K.eggs.push(a),J(`breed`),q(),hh(),Z(r===`fish`||r===`huyen`||r===`suthi`?`Trứng phát sáng lạ thường! Ấp lâu hơn một chút.`:`Đã có trứng mới trong lò ấp!`,{ms:3e3}),rg(),!0}function Gv(e){if(e.kind===`deco`){if((K.deco||=[]).length>=20){Z(`Hồ cá cảnh đã đủ 20 con. Thả bớt một con để có chỗ.`,{ms:3200});return}K.eggs=K.eggs.filter(t=>t.id!==e.id);let t=cm[e.k],n={id:Sp(),k:e.k,sex:Math.random()<.5?`m`:`f`},r=!K.decoDex?.[e.k];K.deco.push(n),(K.decoDex||={})[e.k]=1,Iv(10),_v(n,new z(0,0,1)).g.scale.setScalar(.01),qv(new z(0,0,1),sm[t.rar].color),J(`hatch`),q(),document.getElementById(`breedPanel`).classList.remove(`open`),hh(),ch(`<div class="hatchm"><img src="${$d(gm(e.k))}" alt=""><h2>Trứng nở!</h2><p><b>${t.name}</b> <span style="color:${sm[t.rar].color}">${sm[t.rar].name}</span> ${n.sex===`m`?`♂`:`♀`} vừa ra đời.${r?` Loài mới, đã ghi vào Ngư Điển!`:``}</p></div>`,[{label:`Tuyệt!`,cls:`btn-gold`}]);return}if(K.fish.length>=6){Z(`Hồ đã đủ 6 ngư chiến. Thả bớt một con về biển để trứng nở.`,{ms:3400});return}K.eggs=K.eggs.filter(t=>t.id!==e.id);let t=e.child;t.hunger=70,t.happy=90,t.born=Date.now(),t.nextCoin=Date.now()+3e4,K.fish.push(t);let n=!K.dex[wp(t)];K.dex[wp(t)]=1,Iv(30),pv(t,new z(0,0,1)).g.scale.setScalar(.01),qv(new z(0,0,1),t.zp?`#d4b06a`:G[t.el].color),J(`hatch`),J(`levelup`),q(),document.getElementById(`breedPanel`).classList.remove(`open`),lv.selected=t.id,hh(),ch(`<div class="hatchm ${t.zp?`zp`:``}"><img src="${$d({...t.genes,form:1})}" alt=""><h2>${t.zp?`Ngư chiến ZELDA PHONE!`:`Ngư chiến xuất hiện!`}</h2><p><b>${t.name}</b> · hệ <span style="color:${G[t.el].color}">${G[t.el].name}</span> nở ra từ trứng cá cảnh.${n?` Đã ghi vào Ngư Điển!`:``}</p>
    <p class="muted">Chỉ số gốc: Công ${t.stats.atk} · Thủ ${t.stats.def} · Máu ${t.stats.hp}</p></div>`,[{label:`Tuyệt!`,cls:`btn-gold`}])}var Kv=[];function qv(e,t){let n=new qr({color:t,transparent:!0});for(let t=0;t<40;t++){let t=new V(Ev,n);t.position.copy(e);let r=new z(dv(-1,1),dv(-1,1),dv(-1,1)).normalize().multiplyScalar(dv(2,5));av.add(t),Kv.push({m:t,v:r,life:1})}}var Jv=new z;function Yv(e){Jv.copy(e).project(ov);let t=rv.getBoundingClientRect();return{x:(Jv.x*.5+.5)*t.width+t.left,y:(-Jv.y*.5+.5)*t.height+t.top}}var Xv=new Es,Zv=new R,Qv=new zr(new z(0,0,1),0),$v=new z;rv.addEventListener(`pointerdown`,e=>{if($g())return;let t=rv.getBoundingClientRect(),n=e.clientX,r=e.clientY,i=null,a=46;for(let e of Av){if(e.fly)continue;let t=Yv(e.m.position),o=Math.hypot(t.x-n,t.y-r);o<a&&(a=o,i=e)}if(i){ey(i,n,r);return}let o=null,s=1e9;for(let e of uv.values()){if(e.leaving)continue;let t=Yv(e.g.position),i=Math.hypot(t.x-n,t.y-r);i<70*e.scale&&i<s&&(s=i,o=e)}if(o){J(`click`),lv.select(o.f.id),o.pulse=.6;return}let c=null,l=1e9;for(let e of gv.values()){let t=Yv(e.g.position),i=Math.hypot(t.x-n,t.y-r);i<60*Math.max(.6,e.scale)&&i<l&&(l=i,c=e)}c?(J(`click`),c.pulse=.8,u0(c.d)):(Zv.set((n-t.left)/t.width*2-1,-((r-t.top)/t.height)*2+1),Xv.setFromCamera(Zv,ov),Xv.ray.intersectPlane(Qv,$v)&&Ov(jt.clamp($v.x,-cf.x,cf.x)),document.getElementById(`hint`)?.classList.add(`fade`))});function ey(e,t,n){e.fly=1,z1(`coin`),K.coins+=qf(e.value),Iv(1),lg(t,n-20,`+`+e.value,`#ffd34d`),J(`coin`);for(let t of Av)!t.fly&&t.m.position.distanceTo(e.m.position)<1.2&&(t.fly=1,K.coins+=qf(t.value));q(),hh()}var ty=new ks,ny=0,ry=0,iy=0,ay=0,oy=1,sy=new z,cy=new z;function ly(e,t){let n=e.f,r=e.g.position,i=null,a=1e9;if(!e.leaving&&n.hunger<96)for(let e of Tv){let t=e.m.position.distanceToSquared(r);t<a&&(a=t,i=e)}let o=1.1+(e.stage===0?.4:0);i?(e.target.copy(i.m.position),o=2.6,Math.sqrt(a)<.5*e.scale+.15&&(Lv(e,i),kv(i))):!e.leaving&&r.distanceTo(e.target)<.8&&(e.idle-=t,e.idle<=0&&(e.target.copy(fv()),e.idle=dv(.5,3)),o=.35),n.hunger<20&&!i&&(o*=.6),cy.subVectors(e.target,r);let s=cy.length();if(cy.normalize().multiplyScalar(Math.min(o,s*1.5+.2)),e.vel.lerp(cy,Math.min(1,t*(i?2.6:1.2))),r.addScaledVector(e.vel,t),!e.leaving)r.x=jt.clamp(r.x,-cf.x,cf.x),r.y=jt.clamp(r.y,cf.yMin+(e.scale-1)*.4,cf.yMax),r.z=jt.clamp(r.z,-cf.z,cf.z);else if(Math.abs(r.x)>15){mv(n.id);return}let c=e.vel.length();if(c>.08){let n=Math.atan2(-e.vel.z,e.vel.x)-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n));let r=n*Math.min(1,t*3.2);e.yaw+=r,e.u.uBend.value=jt.lerp(e.u.uBend.value,jt.clamp(-r/Math.max(t,.001)*.12,-.6,.6),t*4);let i=Math.asin(jt.clamp(e.vel.y/c,-1,1))*.7;e.pitch+=(i-e.pitch)*Math.min(1,t*3)}else e.u.uBend.value*=.95;e.g.rotation.set(0,e.yaw,e.pitch,`YZX`),e.u.uTime.value+=t*(.7+c*.9),e.u.uAmp.value=jt.lerp(e.u.uAmp.value,.06+Math.min(c,3)*.05,t*3),e.u.uFreq.value=7;let l=e.g.scale.x,u=e.scale*(1+e.pulse*.12);e.g.scale.setScalar(l+(u-l)*Math.min(1,t*4)),e.pulse=Math.max(0,e.pulse-t*2.5);let d=r.y-lf;if(e.shadow.position.set(r.x,lf+.25,r.z),e.shadow.scale.set(2.4*e.scale*(1+d*.05),1,1.1*e.scale),e.shadow.material.opacity=1,e.pet&&(e.petPh+=t,sy.set(-Math.cos(e.yaw)*1.6*e.scale,.75*e.scale+Math.sin(e.petPh*2)*.15,Math.sin(e.yaw)*1.6*e.scale+.5).add(r),e.pet.position.lerp(sy,Math.min(1,t*2.5)),e.pet.rotation.y=e.yaw+(n.pet===`sao`?e.petPh*2:0),e.pet.rotation.z=Math.sin(e.petPh*3)*.15),e.trail&&!e.leaving&&(e.trailT-=t,e.trailT<=0&&Kv.length<160)){e.trailT=.12;let t=new V(Ev,e.trail);t.scale.setScalar(dv(.4,.8)),t.position.copy(r).add(sy.set(-Math.cos(e.yaw)*.7*e.scale+dv(-.15,.15),dv(-.2,.2),Math.sin(e.yaw)*.7*e.scale)),av.add(t),Kv.push({m:t,v:new z(0,.3,0),life:.8,shared:!0})}let f=Date.now();if(!e.leaving&&e.stage>0&&n.hunger>15&&f>n.nextCoin){let t=e.stage===2?20:5+Math.floor(sp(n.xp)/3);Av.filter(e=>!e.fly).length<25&&Pv(r.clone().add(sy.set(-.6*e.scale,-.2,0)),n.happy>70?Math.round(t*1.5):t),n.nextCoin=f+dv(35e3,65e3)*(e.stage===2?.7:1)}}function uy(){requestAnimationFrame(uy);let e=Math.min(.05,ty.getDelta());ny+=e,iv.update(ny,e);for(let t of K.fish)t.hunger=Math.max(0,t.hunger-jp/60*e),t.happy=Math.max(10,t.happy-(t.hunger<=0?.4:.1)/60*e);for(let t of[...uv.values()])ly(t,e);for(let t of gv.values())yv(t,e);for(let t of[...Tv]){let n=t.m;n.position.y>-3.6?(n.position.y-=e*.75,n.position.x+=Math.sin(ny*2+t.ph)*e*.15):(t.life-=e,t.life<=0&&kv(t))}for(let t of[...Av]){let n=t.m;t.fly?(t.fly+=e*2.2,n.position.y+=e*6,n.scale.setScalar(Math.max(.01,1-(t.fly-1))),t.fly>2&&(av.remove(n),Av.splice(Av.indexOf(t),1))):(t.landed||(n.position.y-=e*1.1,n.position.x+=Math.sin(ny*3+t.ph)*e*.2,n.position.y<=-3.55&&(t.landed=!0)),n.rotation.y=ny*1.5+t.ph,t.landed&&(n.position.y=lf+.38+Math.sin(ny*2+t.ph)*.04))}for(let t of[...Kv])t.life-=e*1.2,t.m.position.addScaledVector(t.v,e),t.v.multiplyScalar(.96),t.shared?t.m.scale.multiplyScalar(.97):t.m.material.opacity=Math.max(0,t.life),t.life<=0&&(av.remove(t.m),Kv.splice(Kv.indexOf(t),1));for(let t of uv.values())t.g.scale.x<t.scale*.95&&t.f.born>Date.now()-3e3&&t.g.scale.multiplyScalar(1+e*3);if($g()?(_1(e),v1()):sv.render(av,ov),iy+=e,ay++,ny-ry>1){ry=ny;let e=ay/iy;iy=0,ay=0,e<38&&oy>1&&(oy=Math.max(1,oy-.25),fy()),xh(),ng(),Wg(),V1(),k0();let t=Mf(K);t.n&&(t.fishIds.forEach(Hv),q(),hh(),Z(`Cánh Hải Vương đã hết hạn 7 ngày. Lên Đấu Trường để nhận cánh mới!`,{ms:4e3}));let n=document.getElementById(`dexBadge`),r=i0();n.textContent=r||``,n.style.display=r?``:`none`;let i=K.eggs.filter(e=>e.readyAt<=Date.now()).length,a=document.getElementById(`eggBadge`);a.textContent=i||``,a.style.display=i?``:`none`}}function dy(){oy=K.settings.low?1:Math.min(window.devicePixelRatio||1,1.5),fy()}function fy(){iv.resize(window.innerWidth,window.innerHeight,oy),g1()}window.addEventListener(`resize`,fy),rv.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),my(),setTimeout(()=>location.reload(),300)});var py=()=>Av.filter(e=>!e.fly).length,my=()=>{K.floorCoins=py(),q(!0)};document.addEventListener(`visibilitychange`,()=>{document.hidden?my():(Mp(),K.floorCoins=Math.max(0,K.floorCoins-py()),Fv(),hh()),Kp()}),window.addEventListener(`pagehide`,my),setInterval(my,15e3),qu.isNativePlatform()&&md.addListener(`backButton`,()=>{uh()||($g()?document.getElementById(`bQuit`).click():md.minimizeApp().catch(()=>md.exitApp()))}),window.addEventListener(`pointerdown`,()=>Kp(),{once:!0}),K.fish.forEach(e=>pv(e)),(K.deco||[]).forEach(e=>_v(e)),iv.setTheme(K.bg||`tantich`),Kf.v=_m[K.bg]?.buff||0,Qg(sv,lv),V1(),J1(),ph(lv),k0(),(km()?Gm({includeSave:!1}):Wm()).then(()=>{k0(),hh()}),dy(),uy(),kg();{let e=document.getElementById(`loading`),t=[`Đang thả cá vào hồ…`,`Mẹo: vào Đấu Trường Đại Dương leo bậc nhận thưởng mỗi ngày`,`Mẹo: cá vui sẽ nhả nhiều xu hơn`,`Mẹo: chạm hộp quà để nhập code`],n=0,r=setInterval(()=>{let e=document.getElementById(`ltip`);e&&(e.textContent=t[++n%t.length])},900);setTimeout(()=>{clearInterval(r),e?.classList.add(`out`),setTimeout(()=>e?.remove(),600)},3e3)}cv&&setTimeout(()=>ch(`<h2>Chào mừng tới Ngư Long Truyền Kỳ!</h2>
  <p>Bạn được tặng 3 chú cá. Chạm vào mặt nước để thả mồi, chạm vào xu để nhặt. Cá trưởng thành nhả xu cả khi bạn tắt game.</p>
  <p>Đủ xu thì bấm <b>Lai giống</b> để ghép một con đực với một con cái, ra giống cá mới.</p>`,[{label:`Bắt đầu`,cls:`btn-gold`}]),3400);export{Yu as n,pg as t};