var Globe=(()=>{var hc=Object.defineProperty;var Um=Object.getOwnPropertyDescriptor;var Om=Object.getOwnPropertyNames;var Fm=Object.prototype.hasOwnProperty;var Bm=(i,t)=>{for(var e in t)hc(i,e,{get:t[e],enumerable:!0})},zm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Om(t))!Fm.call(i,s)&&s!==e&&hc(i,s,{get:()=>t[s],enumerable:!(n=Um(t,s))||n.enumerable});return i};var Hm=i=>zm(hc({},"__esModule",{value:!0}),i);var fS={};Bm(fS,{open:()=>uS,ready:()=>hS,spots:()=>cS});var rf=0,Zc=1,of=2;var as=1,af=2,tr=3,Di=0,Xe=1,Fe=2,ls=0,er=1,Jn=2,Jc=3,jc=4,lf=5;var cs=100,cf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,Qc=204,th=205,xf=206,_f=207,yf=208,vf=209,Mf=210,Sf=211,bf=212,Ef=213,wf=214,oa=0,aa=1,la=2,zs=3,ca=4,ha=5,ua=6,fa=7,eh=0,Tf=1,Af=2,jn=0,nh=1,ih=2,sh=3,io=4,rh=5,oh=6,ah=7;var lh=300,hs=301,nr=302,Ha=303,ka=304,qn=1e3,Xn=1001,Hs=1002,We=1003,Rf=1004;var so=1005;var an=1006,Ga=1007;var Bn=1008;var dn=1009,ch=1010,hh=1011,ir=1012,Va=1013,zn=1014,Rn=1015,Sn=1016,Wa=1017,Xa=1018,us=1020,uh=35902,fh=35899,dh=1021,ph=1022,Hn=1023,fi=1026,mi=1027,qa=1028,Ya=1029,Ni=1030,Ka=1031;var $a=1033,ro=33776,oo=33777,ao=33778,lo=33779,Za=35840,Ja=35841,ja=35842,Qa=35843,tl=36196,el=37492,nl=37496,il=37488,sl=37489,co=37490,rl=37491,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,yl=37821,vl=36492,Ml=36494,Sl=36495,bl=36283,El=36284,ho=36285,wl=36286;var wr=2300,da=2301,sa=2302,Fc=2303,Bc=2400,zc=2401,Hc=2402;var Cf=3200;var Tl=0,Pf=1,kn="",Ye="srgb",Tr="srgb-linear",Ar="linear",me="srgb";var ra=7680;var If=519,Lf=512,Df=513,Nf=514,mh=515,Uf=516,Of=517,gh=518,xh=519,_h=35044;var yh="300 es",Tn=2e3,ks=2001;function km(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Rr("canvas");return i.style.display="block",i}var vu={},Gs=null;function Cr(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function Bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Bf(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Bf(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ji(...i){let t=i.join(" ");t in vu||(vu[t]=!0,Kt(...i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hf={[oa]:oa,[la]:ua,[ca]:ca,[zs]:ha,[aa]:aa,[ua]:la,[fa]:fa,[ha]:zs},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,pa=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Vm(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Al(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,t){if(t.constructor===Float32Array)return i;let e=Al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vf(i,t){if(t.constructor===Float32Array)return i;let e=Al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new N,Mu=new An,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],w=s[2],b=s[5],_=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*M+l*b,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+d*w,r[4]=c*m+h*M+d*b,r[7]=c*g+h*y+d*_,r[2]=u*x+f*v+p*w,r[5]=u*m+f*M+p*b,r[8]=u*g+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new jt,Su=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var ce=Wm();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Rr("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xm=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var qm=0,gc=new N,Ke=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=an,o=Bn,a=Hn,l=dn,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ui(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=lh;Ke.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,b=(h+u)/4,_=(d+x)/4,S=(p+m)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ym,t,Km)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yi.crossVectors(n,xn),yi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yi.crossVectors(n,xn)),yi.normalize(),Po.crossVectors(xn,yi),s[0]=yi.x,s[4]=Po.x,s[8]=xn.x,s[1]=yi.y,s[5]=Po.y,s[9]=xn.y,s[2]=yi.z,s[6]=Po.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],b=s[0],_=s[4],S=s[8],R=s[12],C=s[1],L=s[5],U=s[9],H=s[13],A=s[2],G=s[6],X=s[10],z=s[14],lt=s[3],K=s[7],tt=s[11],k=s[15];return r[0]=o*b+a*C+l*A+c*lt,r[4]=o*_+a*L+l*G+c*K,r[8]=o*S+a*U+l*X+c*tt,r[12]=o*R+a*H+l*z+c*k,r[1]=h*b+d*C+u*A+f*lt,r[5]=h*_+d*L+u*G+f*K,r[9]=h*S+d*U+u*X+f*tt,r[13]=h*R+d*H+u*z+f*k,r[2]=p*b+x*C+m*A+g*lt,r[6]=p*_+x*L+m*G+g*K,r[10]=p*S+x*U+m*X+g*tt,r[14]=p*R+x*H+m*z+g*k,r[3]=v*b+M*C+y*A+w*lt,r[7]=v*_+M*L+y*G+w*K,r[11]=v*S+M*U+y*X+w*tt,r[15]=v*R+M*H+y*z+w*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*u,M=a*f-c*d,y=a*u-l*d,w=o*f-c*h,b=o*u-l*h,_=o*d-a*h;return e*(x*v-m*M+g*y)-n*(p*v-m*w+g*b)+s*(p*M-x*w+g*_)-r*(p*y-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,M=e*l-s*o,y=e*c-r*o,w=n*l-s*a,b=n*c-r*a,_=s*c-r*l,S=h*x-d*p,R=h*m-u*p,C=h*g-f*p,L=d*m-u*x,U=d*g-f*x,H=u*g-f*m,A=v*H-M*U+y*L+w*C-b*R+_*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/A;return t[0]=(a*H-l*U+c*L)*G,t[1]=(s*U-n*H-r*L)*G,t[2]=(x*_-m*b+g*w)*G,t[3]=(u*b-d*_-f*w)*G,t[4]=(l*C-o*H-c*R)*G,t[5]=(e*H-s*C+r*R)*G,t[6]=(m*y-p*_-g*M)*G,t[7]=(h*_-u*y+f*M)*G,t[8]=(o*U-a*C+c*S)*G,t[9]=(n*C-e*U-r*S)*G,t[10]=(p*b-x*y+g*v)*G,t[11]=(d*y-h*b-f*v)*G,t[12]=(a*R-o*L-l*S)*G,t[13]=(e*L-n*R+s*S)*G,t[14]=(x*M-p*w-m*v)*G,t[15]=(h*w-d*M+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,v=l*c,M=l*h,y=l*d,w=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+y)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(u+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+M)*_,s[9]=(m-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ln.copy(this);let c=1/o,h=1/a,d=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,e.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Tn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ks)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Tn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ks)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new N,Ln=new pe,Ym=new N(0,0,0),Km=new N(1,1,1),yi=new N,Po=new N,xn=new N,Eu=new pe,wu=new An,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$m=0,Tu=new N,Ss=new An,ri=new pe,Io=new N,dr=new N,Zm=new N,Jm=new An,Au=new N(1,0,0),Ru=new N(0,1,0),Cu=new N(0,0,1),Pu={type:"added"},jm={type:"removed"},bs={type:"childadded",child:null},xc={type:"childremoved",child:null},Ue=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new On,n=new An,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(dr,Io,this.up):ri.lookAt(Io,dr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ri),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),bs.child=t,this.dispatchEvent(bs),bs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jm),xc.child=t,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new N(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ce=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Vm(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ce.workingToColorSpace(je.copy(this),t),Math.round(ie(je.r*255,0,255))*65536+Math.round(ie(je.g*255,0,255))*256+Math.round(ie(je.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ye){ce.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Lo);let n=fc(vi.h,Lo.h,e),s=fc(vi.s,Lo.s,e),r=fc(vi.l,Lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Vt;Vt.NAMES=Wf;var ji=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new N,oi=new N,yc=new N,ai=new N,Es=new N,ws=new N,Iu=new N,vc=new N,Mc=new N,Sc=new N,bc=new Te,Ec=new Te,wc=new Te,hi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),oi.subVectors(n,e),yc.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(oi),l=Dn.dot(yc),c=oi.dot(oi),h=oi.dot(yc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bc.setScalar(0),Ec.setScalar(0),wc.setScalar(0),bc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),oi.subVectors(t,e),Dn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),ws.subVectors(r,n),vc.subVectors(t,n);let l=Es.dot(vc),c=ws.dot(vc);if(l<=0&&c<=0)return e.copy(n);Mc.subVectors(t,s);let h=Es.dot(Mc),d=ws.dot(Mc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Es,o);Sc.subVectors(t,r);let f=Es.dot(Sc),p=ws.dot(Sc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ws,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Iu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Iu,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Es,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),No.subVectors(this.max,pr),Ts.subVectors(t.a,pr),As.subVectors(t.b,pr),Rs.subVectors(t.c,pr),Mi.subVectors(As,Ts),Si.subVectors(Rs,As),qi.subVectors(Ts,Rs);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-qi.z,qi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,qi.z,0,-qi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-qi.y,qi.x,0];return!Tc(e,Ts,As,Rs,No)||(e=[1,0,0,0,1,0,0,0,1],!Tc(e,Ts,As,Rs,No))?!1:(Uo.crossVectors(Mi,Si),e=[Uo.x,Uo.y,Uo.z],Tc(e,Ts,As,Rs,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new N,new N,new N,new N,new N,new N,new N,new N],Nn=new N,Do=new Kn,Ts=new N,As=new N,Rs=new N,Mi=new N,Si=new N,qi=new N,pr=new N,No=new N,Uo=new N,Yi=new N;function Tc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ne=new N,Oo=new ut,t0=0,tn=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_h,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Al(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.array)}};var Ir=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},e0=new Kn,mr=new N,Ac=new N,di=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Ac)),this.expandByPoint(mr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n0=0,wn=new pe,Rc=new Ue,Cs=new N,_n=new Kn,gr=new Kn,Ve=new N,Me=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(km(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(_n.min,gr.min),_n.expandByPoint(Ve),Ve.addVectors(_n.max,gr.max),_n.expandByPoint(Ve)):(_n.expandByPoint(gr.min),_n.expandByPoint(gr.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(t,c),Ve.add(Cs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;let h=new N,d=new N,u=new N,f=new ut,p=new ut,x=new ut,m=new N,g=new N;function v(R,C,L){c[R]=c[C]=c[L]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(U),a[R].add(m),a[C].add(m),a[L].add(m),l[R].add(g),l[C].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,C=M.length;R<C;++R){let L=M[R],U=L.start,H=L.count;for(let A=U,G=U+H;A<G;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let y=new N,w=new N,b=new N,_=new N;function S(R){b.fromBufferAttribute(s,R),_.copy(b);let C=a[R];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),w.crossVectors(_,C);let U=w.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,C=n.count;R<C;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new tn(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_h,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var on=new N,Dr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Al(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.data.array)}},Cc=new N,i0=new N,s0=new jt,Un=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s0.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r0=0,$n=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=er,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=th,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ei=class extends $n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ps,xr=new N,Is=new N,Ls=new N,Ds=new ut,_r=new ut,Xf=new pe,Fo=new N,yr=new N,Bo=new N,Du=new ut,Pc=new ut,Nu=new ut,Qi=class extends Ue{constructor(t=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _a(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Dr(n,3,0,!1)),Ps.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;zo(Fo.set(-.5,-.5,0),Ls,o,Is,s,r),zo(yr.set(.5,-.5,0),Ls,o,Is,s,r),zo(Bo.set(.5,.5,0),Ls,o,Is,s,r),Du.set(0,0),Pc.set(1,0),Nu.set(1,1);let a=t.ray.intersectTriangle(Fo,yr,Bo,!1,xr);if(a===null&&(zo(yr.set(-.5,.5,0),Ls,o,Is,s,r),Pc.set(0,1),a=t.ray.intersectTriangle(Fo,Bo,yr,!1,xr),a===null))return;let l=t.ray.origin.distanceTo(xr);l<t.near||l>t.far||e.push({distance:l,point:xr.clone(),uv:hi.getInterpolation(xr,Fo,yr,Bo,Du,Pc,Nu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function zo(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Ds.x-s*Ds.y,_r.y=s*Ds.x+r*Ds.y):_r.copy(Ds),i.copy(t),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(Xf)}var ci=new N,Ic=new N,Ho=new N,ko=new N,qs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(Ic);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=ko.dot(this.direction),l=-ko.dot(Ho),c=ko.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ic).addScaledVector(Ho,u),f}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,R,C,L,U,H,A,G,X,z,lt;if(y>=w&&y>=b?(R=l,U=d,G=p,lt=g,l>=0?(_=c,S=h,C=u,L=f,H=x,A=m,X=v,z=M):(_=h,S=c,C=f,L=u,H=m,A=x,X=M,z=v)):w>=b?(R=c,U=u,G=x,lt=v,c>=0?(_=h,S=l,C=f,L=d,H=m,A=p,X=M,z=g):(_=l,S=h,C=d,L=f,H=p,A=m,X=g,z=M)):(R=h,U=f,G=m,lt=M,h>=0?(_=l,S=c,C=d,L=u,H=p,A=x,X=g,z=v):(_=c,S=l,C=u,L=d,H=x,A=p,X=v,z=g)),R===0)return null;let K=_/R,tt=S/R,k=1/R,ft=C-K*U,At=L-tt*U,Z=H-K*G,gt=A-tt*G,xt=X-K*lt,Dt=z-tt*lt,St=xt*gt-Dt*Z,Lt=ft*Dt-At*xt,re=Z*At-gt*ft;if(s){if(St<0||Lt<0||re<0)return null}else if((St<0||Lt<0||re<0)&&(St>0||Lt>0||re>0))return null;let Nt=St+Lt+re;if(Nt===0)return null;let Pt=k*(St*U+Lt*G+re*lt);return(Nt>0?Pt<0:Pt>0)?null:this.at(Pt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new pe,Ki=new qs,Go=new di,Ou=new N,Vo=new N,Wo=new N,Xo=new N,Lc=new N,qo=new N,Fu=new N,Yo=new N,se=class extends Ue{constructor(t=new Me,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Lc.fromBufferAttribute(d,t),o?qo.addScaledVector(Lc,h):qo.addScaledVector(Lc.sub(e),h))}e.add(qo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Go.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Go,Ou)===null||Ki.origin.distanceToSquared(Ou)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=Ko(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Ko(this,o,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=y,_=y+1,S=y+2;s=Ko(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;s=Ko(this,o,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function o0(i,t,e,n,s,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:i}}function Ko(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Vo),i.getVertexPosition(l,Wo),i.getVertexPosition(c,Xo);let h=o0(i,t,e,n,Vo,Wo,Xo,Fu);if(h){let d=new N;hi.getBarycoord(Fu,Vo,Wo,Xo,d),s&&(h.uv=hi.getInterpolatedAttribute(s,a,l,c,d,new ut)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,l,c,d,new ut)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,l,c,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};hi.getNormal(Vo,Wo,Xo,u.normal),h.face=u,h.barycoord=d}return h}var Nr=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=We,h=We,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new pe,Bu=new pe,$o=[],zu=new Kn,a0=new pe,vr=new se,Mr=new di,Or=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),zu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Mr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Bu.multiplyMatrices(n,Ns),vr.matrixWorld=Bu,vr.raycast(t,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,qa,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new di,l0=new ut(.5,.5),Zo=new N,wi=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-p,w-v).normalize(),s[1].setComponents(c+o,f+h,g+p,w+v).normalize(),s[2].setComponents(c+a,f+d,g+x,w+M).normalize(),s[3].setComponents(c-a,f-d,g-x,w-M).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,g-m,w-y).normalize();else if(s[4].setComponents(c-l,f-u,g-m,w-y).normalize(),e===Tn)s[5].setComponents(c+l,f+u,g+m,w+y).normalize();else if(e===ks)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=l0.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new pe,ya=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(Hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ts=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ku=new pe,kc=new qs,Jo=new di,jo=new N,Ys=class extends Ue{constructor(t=new Me,e=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;ku.copy(s).invert(),kc.copy(t.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);jo.fromBufferAttribute(d,m),Gu(jo,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)jo.fromBufferAttribute(d,p),Gu(jo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gu(i,t,e,n,s,r,o){let a=kc.distanceSqToPoint(i);if(a<e){let l=new N;kc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fr=class extends Ke{constructor(t=[],e=hs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends Ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Ke{constructor(t,e,n=zn,s,r,o,a=We,l=We,c,h=fi,d=1){if(h!==fi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends pi{constructor(t,e=zn,n=hs,s,r,o=We,a=We,l,c=fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ti=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function p(x,m,g,v,M,y,w,b,_,S,R){let C=y/_,L=w/S,U=y/2,H=w/2,A=b/2,G=_+1,X=S+1,z=0,lt=0,K=new N;for(let tt=0;tt<X;tt++){let k=tt*L-H;for(let ft=0;ft<G;ft++){let At=ft*C-U;K[x]=At*v,K[m]=k*M,K[g]=A,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=b>0?1:-1,h.push(K.x,K.y,K.z),d.push(ft/_),d.push(1-tt/S),z+=1}}for(let tt=0;tt<S;tt++)for(let k=0;k<_;k++){let ft=u+k+G*tt,At=u+k+G*(tt+1),Z=u+(k+1)+G*(tt+1),gt=u+(k+1)+G*tt;l.push(ft,At,gt),l.push(At,Z,gt),lt+=6}a.addGroup(f,lt,R),f+=lt,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var en=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2));function v(){let y=new N,w=new N,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let R=[],C=S/r,L=C*(e-t)+t;for(let U=0;U<=s;U++){let H=U/s,A=H*l+a,G=Math.sin(A),X=Math.cos(A);w.x=L*G,w.y=-C*n+m,w.z=L*X,d.push(w.x,w.y,w.z),y.set(G,_,X).normalize(),u.push(y.x,y.y,y.z),f.push(H,1-C),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let C=x[R][S],L=x[R+1][S],U=x[R+1][S+1],H=x[R][S+1];(t>0||R!==0)&&(h.push(C,L,H),b+=3),(e>0||R!==r-1)&&(h.push(L,U,H),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=p,b=new ut,_=new N,S=0,R=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let A=U/s*l+a,G=Math.cos(A),X=Math.sin(A);_.x=R*X,_.y=m*C,_.z=R*G,d.push(_.x,_.y,_.z),u.push(0,C,0),b.x=G*.5+.5,b.y=X*.5*C+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let H=w+U,A=L+U;y===!0?h.push(A,A+1,H):h.push(A+1,A,H),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class i extends en{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new N,y=new N,w=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],y),f(e[b+2],w),l(M,y,w,v)}function l(v,M,y,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let R=v.clone().lerp(y,S/b),C=M.clone().lerp(y,S/b),L=b-S;for(let U=0;U<=L;U++)U===0&&S===b?_[S][U]=R:_[S][U]=R.clone().lerp(C,U/L)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let C=Math.floor(R/2);R%2===0?(u(_[S][C+1]),u(_[S+1][C]),u(_[S][C])):(u(_[S][C+1]),u(_[S+1][C+1]),u(_[S+1][C]))}}function c(v){let M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new N;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(y,1-w)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],w=o[v+4],b=Math.max(M,y,w),_=Math.min(M,y,w);b>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new N,M=new N,y=new N,w=new N,b=new ut,_=new ut,S=new ut;for(let R=0,C=0;R<r.length;R+=9,C+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),b.set(o[C+0],o[C+1]),_.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),w.copy(v).add(M).add(y).divideScalar(3);let L=m(w);x(b,C+0,v,L),x(_,C+2,M,L),x(S,C+4,y,L)}}function x(v,M,y,w){w<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new pe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ks=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends Ks{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Vu=new N,Wu=new N,Dc=new vh,Nc=new vh,Uc=new vh,Ai=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wu.subVectors(s[0],s[1]).add(s[0]),c=Wu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Dc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Nc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Uc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Nc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Uc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Dc.calc(l),Nc.calc(l),Uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function c0(i,t){let e=1-i;return e*e*t}function h0(i,t){return 2*(1-i)*i*t}function u0(i,t){return i*i*t}function br(i,t,e,n){return c0(i,t)+h0(i,e)+u0(i,n)}function f0(i,t){let e=1-i;return e*e*e*t}function d0(i,t){let e=1-i;return 3*e*e*i*t}function p0(i,t){return 3*(1-i)*i*i*t}function m0(i,t){return i*i*i*t}function Er(i,t,e,n,s){return f0(i,t)+d0(i,e)+p0(i,n)+m0(i,s)}var kr=class extends vn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends vn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends vn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends vn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends vn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends vn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,l.x,c.x,h.x,d.x),Xu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Ai,CubicBezierCurve:kr,CubicBezierCurve3:Sa,EllipseCurve:Ks,LineCurve:Gr,LineCurve3:ba,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:Wr,SplineCurve:Xr}),wa=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ea[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ns=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vr(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new kr(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ks(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ri=class extends ns{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ns().fromJSON(s))}return this}};function g0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=M0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return qr(r,o,e,a,l,c,0),o}function qf(i,t,e,n,s){let r;if(s===L0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qu(o/n|0,i[o],i[o+1],r);return r&&$s(r,r.next)&&(Kr(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($s(e,e.next)||Re(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&T0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?_0(i,n,s,r):x0(i)){t.push(l.i,i.i,c.i),Kr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=y0(is(i),t),qr(i,t,e,n,s,r,2)):o===2&&v0(i,t,e,n,s,r):qr(is(i),t,e,n,s,r,1);break}}}function x0(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Sr(s,a,r,l,o,c,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=Gc(f,p,t,e,n),v=Gc(x,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Sr(a,h,l,d,c,u,M.x,M.y)&&Re(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Sr(a,h,l,d,c,u,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Sr(a,h,l,d,c,u,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Sr(a,h,l,d,c,u,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function y0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$s(n,s)&&Kf(n,e,e.next,s)&&Yr(n,s)&&Yr(s,n)&&(t.push(n.i,e.i,s.i),Kr(e),Kr(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function v0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C0(o,a)){let l=$f(o,a);o=is(o,o.next),l=is(l,l.next),qr(o,t,e,n,s,r,0),qr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function M0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=qf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(R0(c))}s.sort(S0);for(let r=0;r<s.length;r++)e=b0(s[r],e);return e}function S0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function b0(i,t){let e=E0(i,t);if(!e)return t;let n=$f(e,i);return is(n,n.next),is(e,e.next)}function E0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if($s(i,e))return e;do{if($s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Yr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&w0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function w0(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function T0(i,t,e,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,A0(s)}function A0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function R0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Yf(i,t,e,n,s,r,o,a)}function C0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!P0(i,t)&&(Yr(i,t)&&Yr(t,i)&&I0(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||$s(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $s(i,t){return i.x===t.x&&i.y===t.y}function Kf(i,t,e,n){let s=ta(Re(i,t,e)),r=ta(Re(i,t,n)),o=ta(Re(e,n,i)),a=ta(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&Qo(i,e,t)||r===0&&Qo(i,n,t)||o===0&&Qo(e,i,n)||a===0&&Qo(e,t,n))}function Qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function P0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function I0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $f(i,t){let e=Vc(i.i,i.x,i.y),n=Vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=Vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wc=class{static triangulate(t,e,n=2){return g0(t,e,n)}},Zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),Ku(n,t);let o=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ku(n,e[l]);let a=Wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ss=class i extends Me{constructor(t=new Ri([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:D0,M,y=!1,w,b,_,S;if(g){M=g.getSpacedPoints(h),y=!0,u=!1;let it=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,it),b=new N,_=new N,S=new N}u||(m=0,f=0,p=0,x=0);let R=a.extractPoints(c),C=R.shape,L=R.holes;if(!Zi.isClockWise(C)){C=C.reverse();for(let it=0,pt=L.length;it<pt;it++){let q=L[it];Zi.isClockWise(q)&&(L[it]=q.reverse())}}function H(it){let q=10000000000000001e-36,rt=it[0];for(let at=1;at<=it.length;at++){let Ot=at%it.length,mt=it[Ot],Zt=mt.x-rt.x,Qt=mt.y-rt.y,ee=Zt*Zt+Qt*Qt,F=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(rt.x),Math.abs(rt.y)),ge=q*F*F;if(ee<=ge){it.splice(Ot,1),at--;continue}rt=mt}}H(C),L.forEach(H);let A=L.length,G=C;for(let it=0;it<A;it++){let pt=L[it];C=C.concat(pt)}function X(it,pt,q){return pt||Yt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(pt,q)}let z=C.length;function lt(it,pt,q){let rt,at,Ot,mt=it.x-pt.x,Zt=it.y-pt.y,Qt=q.x-it.x,ee=q.y-it.y,F=mt*mt+Zt*Zt,ge=mt*ee-Zt*Qt;if(Math.abs(ge)>Number.EPSILON){let kt=Math.sqrt(F),oe=Math.sqrt(Qt*Qt+ee*ee),vt=pt.x-Zt/kt,be=pt.y+mt/kt,zt=q.x-ee/oe,Wt=q.y+Qt/oe,P=((zt-vt)*ee-(Wt-be)*Qt)/(mt*ee-Zt*Qt);rt=vt+mt*P-it.x,at=be+Zt*P-it.y;let E=rt*rt+at*at;if(E<=2)return new ut(rt,at);Ot=Math.sqrt(E/2)}else{let kt=!1;mt>Number.EPSILON?Qt>Number.EPSILON&&(kt=!0):mt<-Number.EPSILON?Qt<-Number.EPSILON&&(kt=!0):Math.sign(Zt)===Math.sign(ee)&&(kt=!0),kt?(rt=-Zt,at=mt,Ot=Math.sqrt(F)):(rt=mt,at=Zt,Ot=Math.sqrt(F/2))}return new ut(rt/Ot,at/Ot)}let K=[];for(let it=0,pt=G.length,q=pt-1,rt=it+1;it<pt;it++,q++,rt++)q===pt&&(q=0),rt===pt&&(rt=0),K[it]=lt(G[it],G[q],G[rt]);let tt=[],k,ft=K.concat();for(let it=0,pt=A;it<pt;it++){let q=L[it];k=[];for(let rt=0,at=q.length,Ot=at-1,mt=rt+1;rt<at;rt++,Ot++,mt++)Ot===at&&(Ot=0),mt===at&&(mt=0),k[rt]=lt(q[rt],q[Ot],q[mt]);tt.push(k),ft=ft.concat(k)}let At;if(m===0)At=Zi.triangulateShape(G,L);else{let it=[],pt=[];for(let q=0;q<m;q++){let rt=q/m,at=f*Math.cos(rt*Math.PI/2),Ot=p*Math.sin(rt*Math.PI/2)+x;for(let mt=0,Zt=G.length;mt<Zt;mt++){let Qt=X(G[mt],K[mt],Ot);Lt(Qt.x,Qt.y,-at),rt===0&&it.push(Qt)}for(let mt=0,Zt=A;mt<Zt;mt++){let Qt=L[mt];k=tt[mt];let ee=[];for(let F=0,ge=Qt.length;F<ge;F++){let kt=X(Qt[F],k[F],Ot);Lt(kt.x,kt.y,-at),rt===0&&ee.push(kt)}rt===0&&pt.push(ee)}}At=Zi.triangulateShape(it,pt)}let Z=At.length,gt=p+x;for(let it=0;it<z;it++){let pt=u?X(C[it],ft[it],gt):C[it];y?(_.copy(w.normals[0]).multiplyScalar(pt.x),b.copy(w.binormals[0]).multiplyScalar(pt.y),S.copy(M[0]).add(_).add(b),Lt(S.x,S.y,S.z)):Lt(pt.x,pt.y,0)}for(let it=1;it<=h;it++)for(let pt=0;pt<z;pt++){let q=u?X(C[pt],ft[pt],gt):C[pt];y?(_.copy(w.normals[it]).multiplyScalar(q.x),b.copy(w.binormals[it]).multiplyScalar(q.y),S.copy(M[it]).add(_).add(b),Lt(S.x,S.y,S.z)):Lt(q.x,q.y,d/h*it)}for(let it=m-1;it>=0;it--){let pt=it/m,q=f*Math.cos(pt*Math.PI/2),rt=p*Math.sin(pt*Math.PI/2)+x;for(let at=0,Ot=G.length;at<Ot;at++){let mt=X(G[at],K[at],rt);Lt(mt.x,mt.y,d+q)}for(let at=0,Ot=L.length;at<Ot;at++){let mt=L[at];k=tt[at];for(let Zt=0,Qt=mt.length;Zt<Qt;Zt++){let ee=X(mt[Zt],k[Zt],rt);y?Lt(ee.x,ee.y+M[h-1].y,M[h-1].x+q):Lt(ee.x,ee.y,d+q)}}}xt(),Dt();function xt(){let it=s.length/3;if(u){let pt=0,q=z*pt;for(let rt=0;rt<Z;rt++){let at=At[rt];re(at[2]+q,at[1]+q,at[0]+q)}pt=h+m*2,q=z*pt;for(let rt=0;rt<Z;rt++){let at=At[rt];re(at[0]+q,at[1]+q,at[2]+q)}}else{for(let pt=0;pt<Z;pt++){let q=At[pt];re(q[2],q[1],q[0])}for(let pt=0;pt<Z;pt++){let q=At[pt];re(q[0]+z*h,q[1]+z*h,q[2]+z*h)}}n.addGroup(it,s.length/3-it,0)}function Dt(){let it=s.length/3,pt=0;St(G,pt),pt+=G.length;for(let q=0,rt=L.length;q<rt;q++){let at=L[q];St(at,pt),pt+=at.length}n.addGroup(it,s.length/3-it,1)}function St(it,pt){let q=it.length;for(;--q>=0;){let rt=q,at=q-1;at<0&&(at=it.length-1);for(let Ot=0,mt=h+m*2;Ot<mt;Ot++){let Zt=z*Ot,Qt=z*(Ot+1),ee=pt+rt+Zt,F=pt+at+Zt,ge=pt+at+Qt,kt=pt+rt+Qt;Nt(ee,F,ge,kt)}}}function Lt(it,pt,q){l.push(it),l.push(pt),l.push(q)}function re(it,pt,q){Pt(it),Pt(pt),Pt(q);let rt=s.length/3,at=v.generateTopUV(n,s,rt-3,rt-2,rt-1);Xt(at[0]),Xt(at[1]),Xt(at[2])}function Nt(it,pt,q,rt){Pt(it),Pt(pt),Pt(rt),Pt(pt),Pt(q),Pt(rt);let at=s.length/3,Ot=v.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Xt(Ot[0]),Xt(Ot[1]),Xt(Ot[3]),Xt(Ot[1]),Xt(Ot[2]),Xt(Ot[3])}function Pt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Xt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return N0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ea[s.type]().fromJSON(s)),new i(n,t.options)}},D0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-d),new ut(u,1-p),new ut(x,1-g)]:[new ut(a,1-l),new ut(h,1-d),new ut(f,1-p),new ut(m,1-g)]}};function N0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $r=class i extends Me{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new N,u=new ut,f=new N,p=new N,x=new N,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*s,y=Math.sin(M),w=Math.cos(M);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*y,d.y=t[b].y,d.z=t[b].x*w,o.push(d.x,d.y,d.z),u.x=v/e,u.y=b/(t.length-1),a.push(u.x,u.y);let _=l[3*b+0]*y,S=l[3*b+1],R=l[3*b+0]*w;c.push(_,S,R)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,w=y,b=y+t.length,_=y+t.length+1,S=y+1;r.push(w,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Zr=class i extends va{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fn=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(M,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rs=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new N,p=new ut;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,y=v+n+1,w=v+n+2,b=v+1;a.push(M,y,b),a.push(y,w,b)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zn=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new N,u=new N,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=o+M*a,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let R=S/e,C=s+R*r;d.x=-b*Math.cos(C),d.y=w,d.z=b*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(R+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&f.push(M,y,b),(g!==n-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,p=new N;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var os=class i extends Me{constructor(t=new Wr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ut,h=new N,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],w=o.binormals[M];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,S=Math.sin(_),R=-Math.cos(_);l.x=R*y.x+S*w.x,l.y=R*y.y+S*w.y,l.z=R*y.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),_=(s+1)*M+y,S=(s+1)*(M-1)+y;p.push(w,b,S),p.push(b,_,S)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($u(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($u(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function $u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function U0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Zf={clone:fs,merge:nn},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ta=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zs=class extends _e{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Aa=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:r=t,a=2*e-n;break;case Hc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:o=t,l=2*n-e;break;case Hc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+M*o[l+w]+y*o[d+w];return r}},Pa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ia=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},La=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*u+p*2,v=d[g],M=d[g+1],y=t*u+p*2,w=h[y],b=h[y+1],_=z0(n,e,v,w,s);r[p]=Jf(_,x,M,b,m)}return r}};function Jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function B0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function z0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Jf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=B0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ea(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new La(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break;case Fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ea(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ea(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Gm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=da;var Pi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=wr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="color";var Na=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="number";var Ua=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jr=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=wr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="vector";var Fa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new Fa,Ba=class{constructor(t){this.manager=t!==void 0?t:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jr=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oc=new pe,ju=new N,Qu=new N,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new N,ia=new An,Wn=new N,to=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(na,ia,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new N,tf=new ut,ef=new ut,Qe=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xc=class extends Qr{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends Js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},eo=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qc=class extends Qr{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Os=-90,Fs=1,Li=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Os,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Os,Fs,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Os,Fs,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Os,Fs,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Os,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Os,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},za=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",H0=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",k0="[^"+Sh.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",bh),V0=/(WCOD+)?/.source.replace("WCOD",k0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),X0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),q0=new RegExp("^"+G0+V0+W0+X0+"$"),Y0=["material","materials","bones","map"],Yc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H0,"")}static parseTrackName(t){let e=q0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Yc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var nf=new pe,no=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(sf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(sf),n}};function sf(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kc(r[o],t,e,!0)}}var $c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Eh(i,t,e,n){let s=K0(n);switch(e){case dh:return i*t;case qa:return i*t/s.components*s.byteLength;case Ya:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case Ka:return i*t*2/s.components*s.byteLength;case ph:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case $a:return i*t*4/s.components*s.byteLength;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case Za:case ja:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:case co:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case dn:case ch:return{byteLength:1,components:1};case ir:case hh:case Sn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case zn:case Va:case Rn:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Z0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,$g=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,y_=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:J0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:tg,alphatest_fragment:eg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:og,begin_vertex:ag,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:fg,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:_g,color_vertex:yg,common:vg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:bg,emissivemap_fragment:Eg,emissivemap_pars_fragment:wg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Hg,lights_pars_begin:kg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Kg,lights_fragment_begin:$g,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:Ex,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Ux,skinbase_vertex:Ox,skinning_pars_vertex:Fx,skinning_vertex:Bx,skinnormal_vertex:zx,specularmap_fragment:Hx,specularmap_pars_fragment:kx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Vx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Kx,worldpos_vertex:$x,background_vert:Zx,background_frag:Jx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:t_,cube_frag:e_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:f_,meshlambert_frag:d_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:y_,meshphysical_vert:v_,meshphysical_frag:M_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:E_,points_frag:w_,shadow_vert:T_,shadow_frag:A_,sprite_vert:R_,sprite_frag:C_},Rt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ti={basic:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:nn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:nn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:nn([Rt.points,Rt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:nn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:nn([Rt.common,Rt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:nn([Rt.sprite,Rt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:nn([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:nn([Rt.lights,Rt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ti.physical={uniforms:nn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Rl={r:0,b:0,g:0},P_=new pe,Md=new jt;Md.set(-1,0,0,0,1,0,0,0,1);function I_(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1,y=f(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new se(new Ti(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:fs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=ce.getTransfer(y.colorSpace)!==me,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new se(new fn(2,2),new ln({name:"BackgroundMaterial",uniforms:fs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ce.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Rl,Mh(i)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function L_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,U,H,A,G){let X=!1,z=d(L,A,H,U);r!==z&&(r=z,c(r.object)),X=f(L,A,H,G),X&&p(L,A,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(L,U,H,A),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,U,H,A){let G=A.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let z=L.isInstancedMesh===!0?L.id:0,lt=X[z];lt===void 0&&(lt={},X[z]=lt);let K=lt[H.id];K===void 0&&(K={},lt[H.id]=K);let tt=K[G];return tt===void 0&&(tt=u(l()),K[G]=tt),tt}function u(L){let U=[],H=[],A=[];for(let G=0;G<e;G++)U[G]=0,H[G]=0,A[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:A,object:L,attributes:{},index:null}}function f(L,U,H,A){let G=r.attributes,X=U.attributes,z=0,lt=H.getAttributes();for(let K in lt)if(lt[K].location>=0){let k=G[K],ft=X[K];if(ft===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor)),k===void 0||k.attribute!==ft||ft&&k.data!==ft.data)return!0;z++}return r.attributesNum!==z||r.index!==A}function p(L,U,H,A){let G={},X=U.attributes,z=0,lt=H.getAttributes();for(let K in lt)if(lt[K].location>=0){let k=X[K];k===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(k=L.instanceColor));let ft={};ft.attribute=k,k&&k.data&&(ft.data=k.data),G[K]=ft,z++}r.attributes=G,r.attributesNum=z,r.index=A}function x(){let L=r.newAttributes;for(let U=0,H=L.length;U<H;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){let H=r.newAttributes,A=r.enabledAttributes,G=r.attributeDivisors;H[L]=1,A[L]===0&&(i.enableVertexAttribArray(L),A[L]=1),G[L]!==U&&(i.vertexAttribDivisor(L,U),G[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let H=0,A=U.length;H<A;H++)U[H]!==L[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function M(L,U,H,A,G,X,z){z===!0?i.vertexAttribIPointer(L,U,H,G,X):i.vertexAttribPointer(L,U,H,A,G,X)}function y(L,U,H,A){x();let G=A.attributes,X=H.getAttributes(),z=U.defaultAttributeValues;for(let lt in X){let K=X[lt];if(K.location>=0){let tt=G[lt];if(tt===void 0&&(lt==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),lt==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){let k=tt.normalized,ft=tt.itemSize,At=t.get(tt);if(At===void 0)continue;let Z=At.buffer,gt=At.type,xt=At.bytesPerElement,Dt=gt===i.INT||gt===i.UNSIGNED_INT||tt.gpuType===Va;if(tt.isInterleavedBufferAttribute){let St=tt.data,Lt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,re=tt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Nt=0;Nt<K.locationSize;Nt++)g(K.location+Nt,St.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Nt=0;Nt<K.locationSize;Nt++)m(K.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Nt=0;Nt<K.locationSize;Nt++)M(K.location+Nt,ft/K.locationSize,gt,k,Lt*xt,(re+ft/K.locationSize*Nt)*xt,Dt)}else{if(tt.isInstancedBufferAttribute){for(let St=0;St<K.locationSize;St++)g(K.location+St,tt.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let St=0;St<K.locationSize;St++)m(K.location+St);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let St=0;St<K.locationSize;St++)M(K.location+St,ft/K.locationSize,gt,k,ft*xt,ft/K.locationSize*St*xt,Dt)}}else if(z!==void 0){let k=z[lt];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(K.location,k);break;case 3:i.vertexAttrib3fv(K.location,k);break;case 4:i.vertexAttrib4fv(K.location,k);break;default:i.vertexAttrib1fv(K.location,k)}}}}v()}function w(){R();for(let L in n){let U=n[L];for(let H in U){let A=U[H];for(let G in A){let X=A[G];for(let z in X)h(X[z].object),delete X[z];delete A[G]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let H in U){let A=U[H];for(let G in A){let X=A[G];for(let z in X)h(X[z].object),delete X[z];delete A[G]}}delete n[L.id]}function _(L){for(let U in n){let H=n[U];for(let A in H){let G=H[A];if(G[L.id]===void 0)continue;let X=G[L.id];for(let z in X)h(X[z].object),delete X[z];delete G[L.id]}}}function S(L){for(let U in n){let H=n[U],A=L.isInstancedMesh===!0?L.id:0,G=H[A];if(G!==void 0){for(let X in G){let z=G[X];for(let lt in z)h(z[lt].object),delete z[lt];delete G[X]}delete H[A],Object.keys(H).length===0&&delete n[U]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function D_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function N_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Rn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function U_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,M,f);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ds=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:ls});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===Bn&&(e.minFilter=an),new Li(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qf=256,O_=3,F_=20,Sd=256,bd=16,B_=3,z_=new N,H_=new Vt,rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Li(1,10,null),this._boxMesh=new se(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=z_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(H_));let m=new Li(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,kf(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===nr?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=td(t,!1,!1),n=Math.log2(t)-O_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=td(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hs||t.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k_(),this._integrationMaterial=G_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function td(i,t,e){return new ds(i,{minFilter:Bn,generateMipmaps:t,type:Sn,colorSpace:Tr,depthBuffer:e})}function po(i,t,e){return new ln({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Xe,blending:ls,depthTest:!1,depthWrite:!1})}function k_(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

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
	`)}function G_(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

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
	`)}function V_(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F_}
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
	`)}function ed(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nd(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ha||f===ka)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ds(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ha||f===ka,x=f===hs||f===nr;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new rr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new rr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Ha?u.mapping=hs:f===ka&&(u.mapping=nr),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function X_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Lr:Ir,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,R=0;S<v;S+=3){let C=_[S+0],L=_[S+1],U=_[S+2];w[R++]=C,w[R++]=L,w[R++]=L,w[R++]=U,w[R++]=U,w[R++]=C}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){let R=_+0,C=_+1,L=_+2;w[S++]=R,w[S++]=C,w[S++]=C,w[S++]=L,w[S++]=L,w[S++]=R}}y.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Y_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $_(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*d),_=new Pr(b,y,w,d);_.type=Rn,_.needsUpdate=!0;let S=M*4;for(let C=0;C<d;C++){let L=m[C],U=g[C],H=v[C],A=y*w*4*C;for(let G=0;G<L.count;G++){let X=G*S;f===!0&&(s.fromBufferAttribute(L,G),b[A+X+0]=s.x,b[A+X+1]=s.y,b[A+X+2]=s.z,b[A+X+3]=0),p===!0&&(s.fromBufferAttribute(U,G),b[A+X+4]=s.x,b[A+X+5]=s.y,b[A+X+6]=s.z,b[A+X+7]=0),x===!0&&(s.fromBufferAttribute(H,G),b[A+X+8]=s.x,b[A+X+9]=s.y,b[A+X+10]=s.z,b[A+X+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ut(y,w)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Z_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var J_={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[io]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function j_(i,t,e,n,s,r){let o=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let d=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,d),f=new eo(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let b=o.width,_=o.height;M.length>0&&a===null&&(a=new yn(b,_,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(b,_,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new pi(b,_),r===!0&&(c.format=mi,c.type=us)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){let C=M[R];C.setSize&&C.setSize(b,_),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===jn&&M.length===0)return!1;if(v=b,b!==null){let _=b.width,S=b.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=jn,!0},this.hasRenderPass=function(){return y},this.end=function(w,b){w.toneMapping=g,m=!0;let _=o,S=a;for(let R=0;R<M.length;R++){let C=M[R];C.enabled!==!1&&(C.render(w,S,_,b),C.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,d.defines={},ce.getTransfer(p)===me&&(d.defines.SRGB_TRANSFER="");let R=J_[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Ed=new Ke,wd=new pi(1,1),Td=new Br(1),Ad=new Pr,Rd=new xa,Cd=new Fr,id=[],sd=[],rd=new Float32Array(16),od=new Float32Array(9),ad=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Il(i,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),He(e,n)}}function sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),He(e,n)}}function ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;rd.set(n),i.uniformMatrix4fv(this.addr,!1,rd),He(e,n)}}function oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function hy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Ll(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ll(wd):r=Ed,e.setTexture2D(t||r,s)}function my(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ll(Td):r=Cd,e.setTextureCube(t||r,s)}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function _y(i){switch(i){case 5126:return Q_;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}function yy(i,t){i.uniform1fv(this.addr,t)}function vy(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function My(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function Sy(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function by(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ey(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wy(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ty(i,t){i.uniform1iv(this.addr,t)}function Ay(i,t){i.uniform2iv(this.addr,t)}function Ry(i,t){i.uniform3iv(this.addr,t)}function Cy(i,t){i.uniform4iv(this.addr,t)}function Py(i,t){i.uniform1uiv(this.addr,t)}function Iy(i,t){i.uniform2uiv(this.addr,t)}function Ly(i,t){i.uniform3uiv(this.addr,t)}function Dy(i,t){i.uniform4uiv(this.addr,t)}function Ny(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ll(wd):o=Ed;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Uy(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rd,r[o])}function Oy(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ll(Td):o=Cd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Fy(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ad,r[o])}function By(i){switch(i){case 5126:return yy;case 35664:return vy;case 35665:return My;case 35666:return Sy;case 35674:return by;case 35675:return Ey;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return Fy}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=By(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function ld(i,t){i.seq.push(t),i.map[t.id]=t}function zy(i,t,e){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),o=wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ld(e,c===void 0?new Ah(a,i,t):new Rh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ch(a),ld(e,d)),e=d}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);zy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hy=37297,ky=0;function Gy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hd=new jt;function Vy(i){ce._getMatrix(hd,ce.workingColorSpace,i);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ud(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gy(i.getShaderSource(t),a)}else return r}function Wy(i,t){let e=Vy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xy={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[io]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function qy(i,t){let e=Xy[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new N;function Yy(){ce.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function $y(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fo(i){return i!==""}function fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(Jy,jy)}function jy(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(i){return i.replace(Qy,tv)}function tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function md(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ev={[as]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function nv(i){return ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[nr]:"ENVMAP_MODE_REFRACTION"};function sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[eh]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rv[i.combine]||"ENVMAP_BLENDING_NONE"}function av(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sv(e),d=ov(e),u=Ky(e),f=$y(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(x=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ne.tonemapping_pars_fragment:"",e.toneMapping!==jn?qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Wy("linearToOutputTexel",e.outputColorSpace),Yy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=Ph(o),o=fd(o,e),o=dd(o,e),a=Ph(a),a=fd(a,e),a=dd(a,e),o=pd(o),a=pd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,M=g+m+a,y=cd(s,s.VERTEX_SHADER,v),w=cd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(w)||"",A=L.trim(),G=U.trim(),X=H.trim(),z=!0,lt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let K=ud(s,y,"vertex"),tt=ud(s,w,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+K+`
`+tt)}else A!==""?Kt("WebGLProgram: Program Info Log:",A):(G===""||X==="")&&(lt=!1);lt&&(C.diagnostics={runnable:z,programLog:A,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new sr(s,p),S=Zy(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Hy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var lv=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function cv(i){return i===Ni||i===co||i===ho}function hv(i,t,e,n,s,r){let o=new Ws,a=new Ih,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,R,C,L,U){let H=C.fog,A=L.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||G,X),lt=u[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let tt=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,k=tt!==void 0?tt.length:0,ft=0;A.morphAttributes.position!==void 0&&(ft=1),A.morphAttributes.normal!==void 0&&(ft=2),A.morphAttributes.color!==void 0&&(ft=3);let At,Z,gt,xt;if(lt){let ct=ti[lt];At=ct.vertexShader,Z=ct.fragmentShader}else{At=_.vertexShader,Z=_.fragmentShader;let ct=a.getVertexShaderStage(_),Gt=a.getFragmentShaderStage(_);a.update(_,ct,Gt),gt=ct.id,xt=Gt.id}let Dt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Lt=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Nt=!!_.map,Pt=!!_.matcap,Xt=!!z,it=Xt&&z.isPMREMTexture===!0,pt=!!_.aoMap,q=!!_.lightMap,rt=!!_.bumpMap&&_.wireframe===!1,at=!!_.normalMap,Ot=!!_.displacementMap,mt=!!_.emissiveMap,Zt=!!_.metalnessMap,Qt=!!_.roughnessMap,ee=_.anisotropy>0,F=_.clearcoat>0,ge=_.diffuseRoughness>0,kt=_.dispersion>0,oe=_.retroreflectivity>0,vt=_.iridescence>0,be=_.sheen>0,zt=_.transmission>0,Wt=ee&&!!_.anisotropyMap,P=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,V=F&&!!_.clearcoatRoughnessMap,ht=ge&&!!_.diffuseRoughnessMap,et=vt&&!!_.iridescenceMap,_t=vt&&!!_.iridescenceThicknessMap,yt=be&&!!_.sheenColorMap,Q=be&&!!_.sheenRoughnessMap,nt=!!_.specularMap,Mt=!!_.specularColorMap,D=!!_.specularIntensityMap,st=zt&&!!_.transmissionMap,I=zt&&!!_.thicknessMap,B=!!_.gradientMap,$=!!_.alphaMap,j=_.alphaTest>0,dt=!!_.alphaHash,Tt=!!_.extensions,ot=jn;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let wt=it?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,It={shaderID:lt,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:Z,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:xt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&L.instanceColor!==null,instancingMorph:Lt&&L.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:Pt,envMap:Xt,envMapMode:Xt&&z.mapping,envMapPMREM:it,envMapMaxLod:it?wt.length-1:null,envMapSize:it?wt[0].width:null,aoMap:pt,lightMap:q,bumpMap:rt,normalMap:at,displacementMap:Ot,emissiveMap:mt,normalMapObjectSpace:at&&_.normalMapType===Pf,normalMapTangentSpace:at&&_.normalMapType===Tl,packedNormalMap:at&&_.normalMapType===Tl&&cv(_.normalMap.format),metalnessMap:Zt,roughnessMap:Qt,anisotropy:ee,anisotropyMap:Wt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:ge,diffuseRoughnessMap:ht,dispersion:kt,retroreflection:oe,iridescence:vt,iridescenceMap:et,iridescenceThicknessMap:_t,sheen:be,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:Mt,specularIntensityMap:D,transmission:zt,transmissionMap:st,thicknessMap:I,gradientMap:B,opaque:_.transparent===!1&&_.blending===er&&_.alphaToCoverage===!1,alphaMap:$,alphaTest:j,alphaHash:dt,combine:_.combine,mapUv:Nt&&f(_.map.channel),aoMapUv:pt&&f(_.aoMap.channel),lightMapUv:q&&f(_.lightMap.channel),bumpMapUv:rt&&f(_.bumpMap.channel),normalMapUv:at&&f(_.normalMap.channel),displacementMapUv:Ot&&f(_.displacementMap.channel),emissiveMapUv:mt&&f(_.emissiveMap.channel),metalnessMapUv:Zt&&f(_.metalnessMap.channel),roughnessMapUv:Qt&&f(_.roughnessMap.channel),anisotropyMapUv:Wt&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:nt&&f(_.specularMap.channel),specularColorMapUv:Mt&&f(_.specularColorMap.channel),specularIntensityMapUv:D&&f(_.specularIntensityMap.channel),transmissionMapUv:st&&f(_.transmissionMap.channel),thicknessMapUv:I&&f(_.thicknessMap.channel),alphaMapUv:$&&f(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(at||ee),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!A.attributes.uv&&(Nt||$),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&at===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ft,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(ct=>ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:mt&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fe,flipSided:_.side===Xe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Tt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&_.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=u[_.type],R;if(S){let C=ti[S];R=Zf.clone(C.uniforms)}else R=_.uniforms;return R}function M(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new av(i,S,_,s),c.push(R),h.set(S,R)),R}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function uv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=a(u,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,f,p,x,m,g){let v=a(u,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||fv),n.length>1&&n.sort(f||gd),s.length>1&&s.sort(f||gd)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function dv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new xd,i.set(n,[o])):s>=r.length?(o=new xd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gv=0;function xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _v(i){let t=new pv,e=mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new pe,o=new pe;function a(c){let h=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,w=0,b=0,_=0,S=0,R=0,C=0;c.sort(xv);for(let U=0,H=c.length;U<H;U++){let A=c[U],G=A.color,X=A.intensity,z=A.distance,lt=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ni?lt=A.shadow.map.texture:lt=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=G.r*X,d+=G.g*X,u+=G.b*X;else if(A.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(A.sh.coefficients[K],X);C++}else if(A.isSunLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let tt=A.shadow,k=e.get(A);k.shadowIntensity=tt.intensity,k.shadowBias=tt.bias,k.shadowNormalBias=tt.normalBias,k.shadowRadius=tt.radius,k.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=k,n.sunShadowMap[p]=lt;let ft=tt.getViewportCount();for(let At=0;At<ft;At++)n.sunShadowMatrix[x+At]=tt.getMatrix(At),n.sunShadowCascade[x+At]=tt._cascadeData[At];x+=ft,p++}n.sun[f]=K,f++}else if(A.isDirectionalLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let tt=A.shadow,k=e.get(A);k.shadowIntensity=tt.intensity,k.shadowBias=tt.bias,k.shadowNormalBias=tt.normalBias,k.shadowRadius=tt.radius,k.shadowMapSize=tt.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=lt,n.directionalShadowMatrix[m]=A.shadow.matrix,w++}n.directional[m]=K,m++}else if(A.isSpotLight){let K=t.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(G).multiplyScalar(X),K.distance=z,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,n.spot[v]=K;let tt=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,tt.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[v]=tt.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=tt.intensity,k.shadowBias=tt.bias,k.shadowNormalBias=tt.normalBias,k.shadowRadius=tt.radius,k.shadowMapSize=tt.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=lt,_++}v++}else if(A.isRectAreaLight){let K=t.get(A);K.color.copy(G).multiplyScalar(X),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),n.rectArea[M]=K,M++}else if(A.isPointLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){let tt=A.shadow,k=e.get(A);k.shadowIntensity=tt.intensity,k.shadowBias=tt.bias,k.shadowNormalBias=tt.normalBias,k.shadowRadius=tt.radius,k.shadowMapSize=tt.mapSize,k.shadowCameraNear=tt.camera.near,k.shadowCameraFar=tt.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=lt,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=K,g++}else if(A.isHemisphereLight){let K=t.get(A);K.skyColor.copy(A.color).multiplyScalar(X),K.groundColor.copy(A.groundColor).multiplyScalar(X),n.hemi[y]=K,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==M||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=M,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=C,n.version=gv++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function _d(i){let t=new _v(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _d(i),t.set(s,[a])):r>=o.length?(a=new _d(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`,Sv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],bv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],yd=new pe,uo=new N,Th=new N;function Ev(i,t,e){let n=new wi,s=new ut,r=new ut,o=new Te,a=new Aa,l=new Ra,c={},h=e.maxTextureSize,d={[Di]:Xe,[Xe]:Di,[Fe]:Fe},u=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:vv,fragmentShader:Mv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(b,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===af&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=g!==this.type;H&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(G=>G.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,G=b.length;A<G;A++){let X=b[A],z=X.shadow;if(z===void 0){Kt("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let lt=z.getFrameExtents();s.multiply(lt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,z.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===tr){if(X.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new yn(s.x,s.y,{format:Ni,type:Sn,minFilter:an,magFilter:an,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new pi(s.x,s.y,Rn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We}else X.isPointLight?(z.map=new ds(s.x),z.map.depthTexture=new Br(s.x,zn)):(z.map=new yn(s.x,s.y),z.map.depthTexture=new pi(s.x,s.y,zn)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=fi,this.type===as?(z.map.depthTexture.compareFunction=K?gh:mh,z.map.depthTexture.minFilter=an,z.map.depthTexture.magFilter=an):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,S);let k=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let ft=0;ft<tt;ft++){let At=z.getCamera(ft);if(X.isPointLight){let Z=z.camera,gt=z.matrix,xt=X.distance||Z.far;xt!==Z.far&&(Z.far=xt,Z.updateProjectionMatrix()),uo.setFromMatrixPosition(X.matrixWorld),Z.position.copy(uo),Th.copy(Z.position),Th.add(Sv[ft]),Z.up.copy(bv[ft]),Z.lookAt(Th),Z.updateMatrixWorld(),gt.makeTranslation(-uo.x,-uo.y,-uo.z),yd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(yd,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(ft);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o)}n=z.getFrustum(ft),y(_,S,At,X,k,this.type)}z.isPointLightShadow!==!0&&this.type===tr&&v(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,L)};function v(b,_){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new yn(s.x,s.y,{format:Ni,type:Sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function M(b,_,S,R){let C=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=C.uuid,H=_.uuid,A=c[U];A===void 0&&(A={},c[U]=A);let G=A[H];G===void 0&&(G=C.clone(),A[H]=G,_.addEventListener("dispose",w)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,R===tr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=S}return C}function y(b,_,S,R,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let A=t.update(b),G=b.material;if(Array.isArray(G)){let X=A.groups;for(let z=0,lt=X.length;z<lt;z++){let K=X[z],tt=G[K.materialIndex];if(tt&&tt.visible){let k=M(b,tt,R,L);b.onBeforeShadow(i,b,_,S,A,k,K),i.renderBufferDirect(S,null,A,k,b,K),b.onAfterShadow(i,b,_,S,A,k,K)}}}else if(G.visible){let X=M(b,G,R,L);b.onBeforeShadow(i,b,_,S,A,X,null),i.renderBufferDirect(S,null,A,X,b,null),b.onAfterShadow(i,b,_,S,A,X,null)}}let H=b.children;for(let A=0,G=H.length;A<G;A++)y(H[A],_,S,R,C,L)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],C=b.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function wv(i,t){function e(){let D=!1,st=new Te,I=null,B=new Te(0,0,0,0);return{setMask:function($){I!==$&&!D&&(i.colorMask($,$,$,$),I=$)},setLocked:function($){D=$},setClear:function($,j,dt,Tt,ot){ot===!0&&($*=Tt,j*=Tt,dt*=Tt),st.set($,j,dt,Tt),B.equals(st)===!1&&(i.clearColor($,j,dt,Tt),B.copy(st))},reset:function(){D=!1,I=null,B.set(-1,0,0,0)}}}function n(){let D=!1,st=!1,I=null,B=null,$=null;return{setReversed:function(j){if(st!==j){let dt=t.get("EXT_clip_control");j?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),st=j;let Tt=$;$=null,this.setClear(Tt)}},getReversed:function(){return st},setTest:function(j){j?St(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(j){I!==j&&!D&&(i.depthMask(j),I=j)},setFunc:function(j){if(st&&(j=Hf[j]),B!==j){switch(j){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}B=j}},setLocked:function(j){D=j},setClear:function(j){$!==j&&($=j,st&&(j=1-j),i.clearDepth(j))},reset:function(){D=!1,I=null,B=null,$=null,st=!1}}}function s(){let D=!1,st=null,I=null,B=null,$=null,j=null,dt=null,Tt=null,ot=null;return{setTest:function(wt){D||(wt?St(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(wt){st!==wt&&!D&&(i.stencilMask(wt),st=wt)},setFunc:function(wt,It,ct){(I!==wt||B!==It||$!==ct)&&(i.stencilFunc(wt,It,ct),I=wt,B=It,$=ct)},setOp:function(wt,It,ct){(j!==wt||dt!==It||Tt!==ct)&&(i.stencilOp(wt,It,ct),j=wt,dt=It,Tt=ct)},setLocked:function(wt){D=wt},setClear:function(wt){ot!==wt&&(i.clearStencil(wt),ot=wt)},reset:function(){D=!1,st=null,I=null,B=null,$=null,j=null,dt=null,Tt=null,ot=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new Vt(0,0,0),R=0,C=!1,L=null,U=null,H=null,A=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,lt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=lt>=1):K.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=lt>=2);let tt=null,k={},ft=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Z=new Te().fromArray(ft),gt=new Te().fromArray(At);function xt(D,st,I,B){let $=new Uint8Array(4),j=i.createTexture();i.bindTexture(D,j),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<I;dt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,B,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(st+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return j}let Dt={};Dt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(i.DEPTH_TEST),o.setFunc(zs),rt(!1),at(Zc),St(i.CULL_FACE),pt(ls);function St(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Lt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function re(D,st){return u[D]!==st?(i.bindFramebuffer(D,st),u[D]=st,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Nt(D,st){let I=p,B=!1;if(D){I=f.get(st),I===void 0&&(I=[],f.set(st,I));let $=D.textures;if(I.length!==$.length||I[0]!==i.COLOR_ATTACHMENT0){for(let j=0,dt=$.length;j<dt;j++)I[j]=i.COLOR_ATTACHMENT0+j;I.length=$.length,B=!0}}else I[0]!==i.BACK&&(I[0]=i.BACK,B=!0);B&&i.drawBuffers(I)}function Pt(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let Xt={[cs]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};Xt[uf]=i.MIN,Xt[ff]=i.MAX;let it={[df]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(D,st,I,B,$,j,dt,Tt,ot,wt){if(D===ls){m===!0&&(Lt(i.BLEND),m=!1);return}if(m===!1&&(St(i.BLEND),m=!0),D!==lf){if(D!==g||wt!==C){if((v!==cs||w!==cs)&&(i.blendEquation(i.FUNC_ADD),v=cs,w=cs),wt)switch(D){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",D);break}else switch(D){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",D);break}M=null,y=null,b=null,_=null,S.set(0,0,0),R=0,g=D,C=wt}return}$=$||st,j=j||I,dt=dt||B,(st!==v||$!==w)&&(i.blendEquationSeparate(Xt[st],Xt[$]),v=st,w=$),(I!==M||B!==y||j!==b||dt!==_)&&(i.blendFuncSeparate(it[I],it[B],it[j],it[dt]),M=I,y=B,b=j,_=dt),(Tt.equals(S)===!1||ot!==R)&&(i.blendColor(Tt.r,Tt.g,Tt.b,ot),S.copy(Tt),R=ot),g=D,C=!1}function q(D,st){D.side===Fe?Lt(i.CULL_FACE):St(i.CULL_FACE);let I=D.side===Xe;st&&(I=!I),rt(I),D.blending===er&&D.transparent===!1?pt(ls):pt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let B=D.stencilWrite;a.setTest(B),B&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),mt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function at(D){D!==rf?(St(i.CULL_FACE),D!==U&&(D===Zc?i.cullFace(i.BACK):D===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),U=D}function Ot(D){D!==H&&(z&&i.lineWidth(D),H=D)}function mt(D,st,I){D?(St(i.POLYGON_OFFSET_FILL),(A!==st||G!==I)&&(A=st,G=I,o.getReversed()&&(st=-st,I=-I),i.polygonOffset(st,I))):Lt(i.POLYGON_OFFSET_FILL)}function Zt(D){D?St(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Qt(D){D===void 0&&(D=i.TEXTURE0+X-1),tt!==D&&(i.activeTexture(D),tt=D)}function ee(D,st,I){I===void 0&&(tt===null?I=i.TEXTURE0+X-1:I=tt);let B=k[I];B===void 0&&(B={type:void 0,texture:void 0},k[I]=B),(B.type!==D||B.texture!==st)&&(tt!==I&&(i.activeTexture(I),tt=I),i.bindTexture(D,st||Dt[D]),B.type=D,B.texture=st)}function F(){let D=k[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function oe(){try{i.texSubImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function vt(){try{i.texSubImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function Wt(){try{i.texStorage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function P(){try{i.texStorage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function E(){try{i.texImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function ht(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function et(D,st){d[D]!==st&&(i.pixelStorei(D,st),d[D]=st)}function _t(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function yt(D){gt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function Q(D,st){let I=c.get(st);I===void 0&&(I=new WeakMap,c.set(st,I));let B=I.get(D);B===void 0&&(B=i.getUniformBlockIndex(st,D.name),i.uniformBlockBinding(st,B,B),I.set(D,B))}function nt(D,st,I){let $=c.get(st).get(D);l[$]!==I&&(i.bindBufferBase(i.UNIFORM_BUFFER,$,I),l[$]=I)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,k={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new Vt(0,0,0),R=0,C=!1,L=null,U=null,H=null,A=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Lt,bindFramebuffer:re,drawBuffers:Nt,useProgram:Pt,setBlending:pt,setMaterial:q,setFlipSided:rt,setCullFace:at,setLineWidth:Ot,setPolygonOffset:mt,setScissorTest:Zt,activeTexture:Qt,bindTexture:ee,unbindTexture:F,compressedTexImage2D:ge,compressedTexImage3D:kt,texImage2D:E,texImage3D:V,pixelStorei:et,getParameter:ht,updateUBOMapping:Q,uniformBlockBinding:nt,texStorage2D:Wt,texStorage3D:P,texSubImage2D:oe,texSubImage3D:vt,compressedTexSubImage2D:be,compressedTexSubImage3D:zt,scissor:_t,viewport:yt,reset:Mt}}function Tv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Rr("canvas")}function v(P,E,V){let ht=1,et=Wt(P);if((et.width>V||et.height>V)&&(ht=V/Math.max(et.width,et.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _t=Math.floor(ht*et.width),yt=Math.floor(ht*et.height);u===void 0&&(u=g(_t,yt));let Q=E?g(_t,yt):u;return Q.width=_t,Q.height=yt,Q.getContext("2d").drawImage(P,0,0,_t,yt),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+_t+"x"+yt+")."),Q}else return"data"in P&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,E,V,ht,et,_t=!1){if(P!==null){if(i[P]!==void 0)return i[P];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt;ht&&(yt=t.get("EXT_texture_norm16"),yt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),V===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),V===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),V===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let nt=_t?Ar:ce.getTransfer(et);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=nt===me?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),V===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(P,E){let V;return P?E===null||E===zn||E===us?V=i.DEPTH24_STENCIL8:E===Rn?V=i.DEPTH32F_STENCIL8:E===ir&&(V=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zn||E===us?V=i.DEPTH_COMPONENT24:E===Rn?V=i.DEPTH_COMPONENT32F:E===ir&&(V=i.DEPTH_COMPONENT16),V}function S(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==an?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),x.register(P,E,E)}function C(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(P){H(P.target)}function U(P){A(P.target)}function H(P){P.removeEventListener("dispose",L),C(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function A(P){P.removeEventListener("dispose",U),C(P),lt(P)}function G(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?A(E):H(E))}p.clear(),d.clear()}function X(P){let E=n.get(P);if(E.__webglInit===void 0)return;let V=P.source,ht=f.get(V);if(ht){let et=ht[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(P),Object.keys(ht).length===0&&f.delete(V)}n.remove(P)}function z(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let V=P.source,ht=f.get(V);delete ht[E.__cacheKey],o.memory.textures--}function lt(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&H(V),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let _t=0;_t<E.__webglFramebuffer[et].length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[et][_t]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ht=P.textures;for(let et=0,_t=ht.length;et<_t;et++){let yt=n.get(ht[et]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ht[et])}n.remove(P)}let K=0;function tt(){K=0}function k(){return K}function ft(P){K=P}function At(){let P=K;return P>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function gt(P,E){let V=n.get(P);if(P.isVideoTexture&&be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let ht=P.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function xt(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,E);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function Dt(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function St(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){rt(V,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let Lt={[qn]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Hs]:i.MIRRORED_REPEAT},re={[We]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Nt={[Lf]:i.NEVER,[xh]:i.ALWAYS,[Df]:i.LESS,[mh]:i.LEQUAL,[Nf]:i.EQUAL,[gh]:i.GEQUAL,[Uf]:i.GREATER,[Of]:i.NOTEQUAL};function Pt(P,E){if(E.type===Rn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===an||E.magFilter===Ga||E.magFilter===so||E.magFilter===Bn||E.minFilter===an||E.minFilter===Ga||E.minFilter===so||E.minFilter===Bn)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Lt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Lt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Lt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===We||E.minFilter!==so&&E.minFilter!==Bn||E.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Xt(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),R(E));let ht=E.source,et=f.get(ht);et===void 0&&(et={},f.set(ht,et));let _t=Z(E);if(_t!==P.__cacheKey){et[_t]===void 0&&(et[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[_t].usedTimes++;let yt=et[P.__cacheKey];yt!==void 0&&(et[P.__cacheKey].usedTimes--,yt.usedTimes===0&&z(E)),P.__cacheKey=_t,P.__webglTexture=et[_t].texture}return V}function it(P,E,V){return Math.floor(Math.floor(P/V)/E)}function pt(P,E,V,ht){let _t=P.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,ht,E.data);else{_t.sort((D,st)=>D.start-st.start);let yt=0;for(let D=1;D<_t.length;D++){let st=_t[yt],I=_t[D],B=st.start+st.count,$=it(I.start,E.width,4),j=it(st.start,E.width,4);I.start<=B+1&&$===j&&it(I.start+I.count-1,E.width,4)===$?st.count=Math.max(st.count,I.start+I.count-st.start):(++yt,_t[yt]=I)}_t.length=yt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let D=0,st=_t.length;D<st;D++){let I=_t[D],B=Math.floor(I.start/4),$=Math.ceil(I.count/4),j=B%E.width,dt=Math.floor(B/E.width),Tt=$,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,j,dt,Tt,ot,V,ht,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function q(P,E,V){let ht=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=i.TEXTURE_3D);let et=Xt(P,E),_t=E.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+V);let yt=n.get(_t);if(_t.version!==yt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=ce.getPrimaries(ce.workingColorSpace),wt=E.colorSpace===kn?null:ce.getPrimaries(E.colorSpace),It=E.colorSpace===kn||ot===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=v(E.image,!1,s.maxTextureSize);nt=zt(E,nt);let Mt=r.convert(E.format,E.colorSpace),D=r.convert(E.type),st=b(E.internalFormat,Mt,D,E.normalized,E.colorSpace,E.isVideoTexture);Pt(ht,E);let I,B=E.mipmaps,$=E.isVideoTexture!==!0,j=yt.__version===void 0||et===!0,dt=_t.dataReady,Tt=S(E,nt);if(E.isDepthTexture)st=_(E.format===mi,E.type),j&&($?e.texStorage2D(i.TEXTURE_2D,1,st,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,st,nt.width,nt.height,0,Mt,D,null));else if(E.isDataTexture)if(B.length>0){$&&j&&e.texStorage2D(i.TEXTURE_2D,Tt,st,B[0].width,B[0].height);for(let ot=0,wt=B.length;ot<wt;ot++)I=B[ot],$?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,I.width,I.height,Mt,D,I.data):e.texImage2D(i.TEXTURE_2D,ot,st,I.width,I.height,0,Mt,D,I.data);E.generateMipmaps=!1}else $?(j&&e.texStorage2D(i.TEXTURE_2D,Tt,st,nt.width,nt.height),dt&&pt(E,nt,Mt,D)):e.texImage2D(i.TEXTURE_2D,0,st,nt.width,nt.height,0,Mt,D,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$&&j&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,st,B[0].width,B[0].height,nt.depth);for(let ot=0,wt=B.length;ot<wt;ot++)if(I=B[ot],E.format!==Hn)if(Mt!==null)if($){if(dt)if(E.layerUpdates.size>0){let It=Eh(I.width,I.height,E.format,E.type);for(let ct of E.layerUpdates){let Gt=I.data.subarray(ct*It/I.data.BYTES_PER_ELEMENT,(ct+1)*It/I.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,ct,I.width,I.height,1,Mt,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,I.width,I.height,nt.depth,Mt,I.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,st,I.width,I.height,nt.depth,0,I.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,I.width,I.height,nt.depth,Mt,D,I.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,st,I.width,I.height,nt.depth,0,Mt,D,I.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{$&&j&&e.texStorage2D(i.TEXTURE_2D,Tt,st,B[0].width,B[0].height);for(let ot=0,wt=B.length;ot<wt;ot++)I=B[ot],E.format!==Hn?Mt!==null?$?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,I.width,I.height,Mt,I.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,st,I.width,I.height,0,I.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,I.width,I.height,Mt,D,I.data):e.texImage2D(i.TEXTURE_2D,ot,st,I.width,I.height,0,Mt,D,I.data)}else if(E.isDataArrayTexture)if($){if(j&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,st,nt.width,nt.height,nt.depth),dt)if(E.layerUpdates.size>0){let ot=Eh(nt.width,nt.height,E.format,E.type);for(let wt of E.layerUpdates){let It=nt.data.subarray(wt*ot/nt.data.BYTES_PER_ELEMENT,(wt+1)*ot/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,nt.width,nt.height,1,Mt,D,It)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,D,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,nt.width,nt.height,nt.depth,0,Mt,D,nt.data);else if(E.isData3DTexture)$?(j&&e.texStorage3D(i.TEXTURE_3D,Tt,st,nt.width,nt.height,nt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,D,nt.data)):e.texImage3D(i.TEXTURE_3D,0,st,nt.width,nt.height,nt.depth,0,Mt,D,nt.data);else if(E.isFramebufferTexture){if(j)if($)e.texStorage2D(i.TEXTURE_2D,Tt,st,nt.width,nt.height);else{let ot=nt.width,wt=nt.height;for(let It=0;It<Tt;It++)e.texImage2D(i.TEXTURE_2D,It,st,ot,wt,0,Mt,D,null),ot>>=1,wt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),nt.parentNode!==ot){ot.appendChild(nt),d.add(E),ot.onpaint=wt=>{let It=wt.changedElements;for(let ct of d)It.includes(ct.image)&&(ct.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let It=i.RGBA,ct=i.RGBA,Gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,It,ct,Gt,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(B.length>0){if($&&j){let ot=Wt(B[0]);e.texStorage2D(i.TEXTURE_2D,Tt,st,ot.width,ot.height)}for(let ot=0,wt=B.length;ot<wt;ot++)I=B[ot],$?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Mt,D,I):e.texImage2D(i.TEXTURE_2D,ot,st,Mt,D,I);E.generateMipmaps=!1}else if($){if(j){let ot=Wt(nt);e.texStorage2D(i.TEXTURE_2D,Tt,st,ot.width,ot.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,D,nt)}else e.texImage2D(i.TEXTURE_2D,0,st,Mt,D,nt);M(E)&&E.mipmapsAutoUpdate===!0&&y(ht),yt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function rt(P,E,V){if(E.image.length!==6)return;let ht=Xt(P,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let _t=n.get(et);if(et.version!==_t.__version||ht===!0){e.activeTexture(i.TEXTURE0+V);let yt=ce.getPrimaries(ce.workingColorSpace),Q=E.colorSpace===kn?null:ce.getPrimaries(E.colorSpace),nt=E.colorSpace===kn||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,st=[];for(let ct=0;ct<6;ct++)!Mt&&!D?st[ct]=v(E.image[ct],!0,s.maxCubemapSize):st[ct]=D?E.image[ct].image:E.image[ct],st[ct]=zt(E,st[ct]);let I=st[0],B=r.convert(E.format,E.colorSpace),$=r.convert(E.type),j=b(E.internalFormat,B,$,E.normalized,E.colorSpace),dt=E.isVideoTexture!==!0,Tt=_t.__version===void 0||ht===!0,ot=et.dataReady,wt=S(E,I);Pt(i.TEXTURE_CUBE_MAP,E);let It;if(E.isDepthTexture){if(j=_(E.format===mi,E.type),Tt)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,j,I.width,I.height);else for(let ct=0;ct<6;ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,j,I.width,I.height,0,B,$,null)}else if(Mt){dt&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,j,I.width,I.height);for(let ct=0;ct<6;ct++){It=st[ct].mipmaps;for(let Gt=0;Gt<It.length;Gt++){let qt=It[Gt];E.format!==Hn?B!==null?dt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,0,0,qt.width,qt.height,B,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,j,qt.width,qt.height,0,qt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,0,0,qt.width,qt.height,B,$,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt,j,qt.width,qt.height,0,B,$,qt.data)}}}else{if(It=E.mipmaps,dt&&Tt){It.length>0&&wt++;let ct=Wt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,j,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(D){dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,st[ct].width,st[ct].height,B,$,st[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,j,st[ct].width,st[ct].height,0,B,$,st[ct].data);for(let Gt=0;Gt<It.length;Gt++){let he=It[Gt].image[ct].image;dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,0,0,he.width,he.height,B,$,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,j,he.width,he.height,0,B,$,he.data)}}else{dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,B,$,st[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,j,B,$,st[ct]);for(let Gt=0;Gt<It.length;Gt++){let qt=It[Gt];dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,0,0,B,$,qt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Gt+1,j,B,$,qt.image[ct])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_t.__version=et.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function at(P,E,V,ht,et,_t){let yt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),nt=b(V.internalFormat,yt,Q,V.normalized,V.colorSpace),Mt=n.get(E),D=n.get(V);if(D.__renderTarget=E,!Mt.__hasExternalTextures){let st=Math.max(1,E.width>>_t),I=Math.max(1,E.height>>_t);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,_t,nt,st,I,E.depth,0,yt,Q,null):e.texImage2D(et,_t,nt,st,I,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,et,D.__webglTexture,0,oe(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,et,D.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(P,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ht=E.depthTexture,et=ht&&ht.isDepthTexture?ht.type:null,_t=_(E.stencilBuffer,et),yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),_t,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),_t,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_t,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,P)}else{let ht=E.textures;for(let et=0;et<ht.length;et++){let _t=ht[et],yt=r.convert(_t.format,_t.colorSpace),Q=r.convert(_t.type),nt=b(_t.internalFormat,yt,Q,_t.normalized,_t.colorSpace);vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),nt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(P,E,V){let ht=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let _t=ht?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||_t.width!==E.width||_t.height!==E.height)&&(_t.width=E.width,_t.height=E.height,E.depthTexture.needsUpdate=!0),ht?St(E.depthTexture,0):gt(E.depthTexture,0);let yt=et.__webglTexture,Q=oe(E),nt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Mt=E.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===fi)vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,nt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,nt,yt,0);else if(E.depthTexture.format===mi)vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,nt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,nt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(P){let E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",et)};ht.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=ht}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)mt(E.__webglFramebuffer[ht],P,ht);else P.texture.mipmaps.length>0?mt(E.__webglFramebuffer[0],P,0):mt(E.__webglFramebuffer,P,0);else if(V){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=i.createRenderbuffer(),Ot(E.__webglDepthbuffer[ht],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,_t)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ot(E.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(P,E,V){let ht=n.get(P);E!==void 0&&at(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Zt(P)}function ee(P){let E=P.texture,V=n.get(P),ht=n.get(E);P.addEventListener("dispose",U),R(P);let et=P.textures,_t=P.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=E.version,o.memory.textures++),_t){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let nt=0;nt<E.mipmaps.length;nt++)V.__webglFramebuffer[Q][nt]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,nt=et.length;Q<nt;Q++){let Mt=n.get(et[Q]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let nt=et[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let Mt=r.convert(nt.format,nt.colorSpace),D=r.convert(nt.type),st=b(nt.internalFormat,Mt,D,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),I=oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,st,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)at(V.__webglFramebuffer[Q][nt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else at(V.__webglFramebuffer[Q],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,nt=et.length;Q<nt;Q++){let Mt=et[Q],D=n.get(Mt),st=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,D.__webglTexture),Pt(st,Mt),at(V.__webglFramebuffer,P,Mt,i.COLOR_ATTACHMENT0+Q,st,0),M(Mt)&&y(st)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ht.__webglTexture),Pt(Q,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)at(V.__webglFramebuffer[nt],P,E,i.COLOR_ATTACHMENT0,Q,nt);else at(V.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Q,0);M(E)?y(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Zt(P)}function F(P){let E=P.textures;for(let V=0,ht=E.length;V<ht;V++){let et=E[V];if(M(et)&&et.mipmapsAutoUpdate===!0){let _t=w(P),yt=n.get(et).__webglTexture;e.bindTexture(_t,yt),y(_t),e.unbindTexture()}}}let ge=[];function kt(P){if(P.samples>0){if(vt(P)===!1){let E=P.textures,V=P.width,ht=P.height,et=i.COLOR_BUFFER_BIT,_t=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(P),Q=E.length>1;if(Q)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let D=n.get(E[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,V,ht,0,0,V,ht,et,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ge.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let D=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function oe(P){return Math.min(s.maxSamples,P.samples)}function vt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function zt(P,E){let V=P.colorSpace,ht=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Tr&&V!==kn&&(ce.getTransfer(V)===me?(ht!==Hn||et!==dn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",V)),E}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=tt,this.getTextureUnits=k,this.setTextureUnits=ft,this.setTexture2D=gt,this.setTexture2DArray=xt,this.setTexture3D=Dt,this.setTextureCube=St,this.rebindTextures=Qt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=vt,this.dispose=G}function Av(i,t){function e(n,s=kn){let r,o=ce.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===ph)return i.RGB;if(n===Hn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===lo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===co||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Ml||n===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===El||n===ho||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Dh,g={},v=e.getContextAttributes(),M=null,y=null,w=[],b=[],_=new ut,S=null,R=null,C=new Qe;C.viewport=new Te;let L=new Qe;L.viewport=new Te;let U=[C,L],H=new za,A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let gt=w[Z];return gt===void 0&&(gt=new Xs,w[Z]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Z){let gt=w[Z];return gt===void 0&&(gt=new Xs,w[Z]=gt),gt.getGripSpace()},this.getHand=function(Z){let gt=w[Z];return gt===void 0&&(gt=new Xs,w[Z]=gt),gt.getHandSpace()};function X(Z){let gt=b.indexOf(Z.inputSource);if(gt===-1)return;let xt=w[gt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||o),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",lt);for(let Z=0;Z<w.length;Z++){let gt=b[Z];gt!==null&&(b[Z]=null,w[Z].disconnect(gt))}A=null,G=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),f=null,u=null,d=null,s=null,y=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Dt=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?mi:fi,Dt=v.stencil?us:zn);let Lt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new yn(u.textureWidth,u.textureHeight,{format:Hn,type:dn,depthTexture:new pi(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function lt(Z){for(let gt=0;gt<Z.removed.length;gt++){let xt=Z.removed[gt],Dt=b.indexOf(xt);Dt>=0&&(b[Dt]=null,w[Dt].disconnect(xt))}for(let gt=0;gt<Z.added.length;gt++){let xt=Z.added[gt],Dt=b.indexOf(xt);if(Dt===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=b.length){b.push(xt),Dt=Lt;break}else if(b[Lt]===null){b[Lt]=xt,Dt=Lt;break}if(Dt===-1)break}let St=w[Dt];St&&St.connect(xt)}}function K(Z,gt){gt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(gt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let gt=Z.near,xt=Z.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),H.near=L.near=C.near=gt,H.far=L.far=C.far=xt,(A!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),A=H.near,G=H.far),H.layers.mask=Z.layers.mask|6,C.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Dt=Z.parent,St=H.cameras;K(H,Dt);for(let Lt=0;Lt<St.length;Lt++)K(St[Lt],Dt);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,H,Dt)};function tt(Z,gt,xt){xt===null?Z.matrix.copy(gt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(gt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(gt.projectionMatrix),Z.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Z){return g[Z]};let k=null;function ft(Z,gt){if(h=gt.getViewerPose(c||o),p=gt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Dt=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,Dt=!0);for(let Nt=0;Nt<xt.length;Nt++){let Pt=xt[Nt],Xt=null;if(f!==null)Xt=f.getViewport(Pt);else{let pt=d.getViewSubImage(u,Pt);Xt=pt.viewport,Nt===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let it=U[Nt];it===void 0&&(it=new Qe,it.layers.enable(Nt),it.viewport=new Te,U[Nt]=it),it.matrix.fromArray(Pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Nt===0&&(H.matrix.copy(it.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Dt===!0&&H.cameras.push(it)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Nt=d.getDepthInformation(xt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<xt.length;Nt++){let Pt=xt[Nt].camera;if(Pt){let Xt=g[Pt];Xt||(Xt=new zr,g[Pt]=Xt);let it=d.getCameraImage(Pt);Xt.sourceTexture=it}}}}for(let xt=0;xt<w.length;xt++){let Dt=b[xt],St=w[xt];Dt!==null&&St!==void 0&&St.update(Dt,gt,c||o)}k&&k(Z,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let At=new vd;At.setAnimationLoop(ft),this.setAnimationLoop=function(Z){k=Z},this.dispose=function(){}}},Pv=new pe,Pd=new jt;Pd.set(-1,0,0,0,1,0,0,0,1);function Iv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Mh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lv(i,t,e,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)h(S[R],b,R,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(u(v,M,y,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){let C=_[R],L=x(C,!0);d(C,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,w){let b=v.value,_=M+"_"+y;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],R=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(R=!0);return R}return f(b,w,_)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let _=0,S=M.length;_<S;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let C=0,L=R.length;C<L;C++){let U=R[C],H=Array.isArray(U.value)?U.value:[U.value],A=Array.isArray(M[_])||Array.isArray(U.value),G=y;for(let z=0,lt=H.length;z<lt;z++){let K=H[z],tt=x(K,A),k=y%w,ft=k%tt.boundary,At=k+ft;y+=ft,At!==0&&w-At<tt.storage&&(y+=w-At),z===0&&(G=y),y+=tt.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Nv(){return Qn===null&&(Qn=new Nr(Dv,16,16,Ni,Sn),Qn.name="DFG_LUT",Qn.minFilter=an,Qn.magFilter=an,Qn.wrapS=Xn,Qn.wrapT=Xn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Pl=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([$a,Ka,Ya]),g=new Set([dn,zn,ir,us,Wa,Xa]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,b=null,_=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,H=null,A=null,G=null;this._outputColorSpace=Ye;let X=0,z=0,lt=null,K=-1,tt=null,k=new Te,ft=new Te,At=null,Z=new Vt(0),gt=0,xt=e.width,Dt=e.height,St=1,Lt=null,re=null,Nt=new Te(0,0,xt,Dt),Pt=new Te(0,0,xt,Dt),Xt=!1,it=new wi,pt=new ya,q=!1,rt=!1,at=new pe,Ot=new N,mt=new Te,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ee(){return lt===null?St:1}let F=n;function ge(T,O){return e.getContext(T,O)}let kt,oe,vt,be,zt,Wt,P,E,V,ht,et,_t,yt,Q,nt,Mt,D,st,I,B,$,j,dt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ct,!1),F===null){let O="webgl2";if(F=ge(O,T),F===null)throw ge(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(T){throw e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Yt("WebGLRenderer: "+T.message),T}function Tt(){kt=new X_(F),kt.init(),$=new Av(F,kt),oe=new N_(F,kt,t,$),vt=new wv(F,kt),oe.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),H=F.createFramebuffer(),A=F.createFramebuffer(),G=F.createFramebuffer(),be=new K_(F),zt=new uv,Wt=new Tv(F,kt,vt,zt,oe,$,be),P=new W_(C),E=new Z0(F),j=new L_(F,E),V=new q_(F,E,be,j),ht=new Z_(F,V,E,j,be),st=new $_(F,oe,Wt),nt=new U_(zt),et=new hv(C,P,kt,oe,j,nt),_t=new Iv(C,zt),yt=new dv,Q=new yv(kt),D=new I_(C,P,vt,ht,p,l),Mt=new Ev(C,ht,oe),dt=new Lv(F,be,oe,vt),I=new D_(F,kt,be),B=new Y_(F,kt,be),be.programs=et.programs,C.capabilities=oe,C.extensions=kt,C.properties=zt,C.renderLists=yt,C.shadowMap=Mt,C.state=vt,C.info=be}x!==dn&&(R=new j_(x,e.width,e.height,a,s,r));let ot=new Nh(C,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(T){T!==void 0&&(St=T,this.setSize(xt,Dt,!1))},this.getSize=function(T){return T.set(xt,Dt)},this.setSize=function(T,O,J=!0){if(ot.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=T,Dt=O,e.width=Math.floor(T*St),e.height=Math.floor(O*St),J===!0&&(e.style.width=T+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(xt*St,Dt*St).floor()},this.setDrawingBufferSize=function(T,O,J){xt=T,Dt=O,St=J,e.width=Math.floor(T*J),e.height=Math.floor(O*J),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===dn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,O,J,W){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,O,J,W),vt.viewport(k.copy(Nt).multiplyScalar(ee()).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,O,J,W){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,O,J,W),vt.scissor(ft.copy(Pt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){vt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){Lt=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,J=!0){let W=0;if(T){let Y=!1;if(lt!==null){let Et=lt.texture.format;Y=m.has(Et)}if(Y){let Et=lt.texture.type,Ut=g.has(Et),bt=D.getClearColor(),Ct=D.getClearAlpha(),Ht=bt.r,te=bt.g,ae=bt.b;Ut?(v[0]=Ht,v[1]=te,v[2]=ae,v[3]=Ct,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Ht,M[1]=te,M[2]=ae,M[3]=Ct,F.clearBufferiv(F.COLOR,0,M))}else W|=F.COLOR_BUFFER_BIT}O&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),D.dispose(),yt.dispose(),Q.dispose(),Wt.dispose(),zt.dispose(),P.dispose(),ht.dispose(),V.dispose(),j.dispose(),dt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Be),ot.removeEventListener("sessionend",Vn),Le.stop()};function wt(T){T.preventDefault(),Cr("WebGLRenderer: Context Lost."),L=!0}function It(){Cr("WebGLRenderer: Context Restored."),L=!1;let T=be.autoReset,O=Mt.enabled,J=Mt.autoUpdate,W=Mt.needsUpdate,Y=Mt.type;Tt(),be.autoReset=T,Mt.enabled=O,Mt.autoUpdate=J,Mt.needsUpdate=W,Mt.type=Y}function ct(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Gt(T){let O=T.target;O.removeEventListener("dispose",Gt),qt(O)}function qt(T){he(T),zt.remove(T)}function he(T){let O=zt.get(T).programs;O!==void 0&&(O.forEach(function(J){et.releaseProgram(J)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,J,W,Y,Et){O===null&&(O=Zt);let Ut=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=Lm(T,O,J,W,Y);vt.setMaterial(W,Ut);let Ct=J.index,Ht=1;if(W.wireframe===!0){if(Ct=V.getWireframeAttribute(J),Ct===void 0)return;Ht=2}let te=J.drawRange,ae=J.attributes.position,Ft=te.start*Ht,le=(te.start+te.count)*Ht;Et!==null&&(Ft=Math.max(Ft,Et.start*Ht),le=Math.min(le,(Et.start+Et.count)*Ht)),Ct!==null?(Ft=Math.max(Ft,0),le=Math.min(le,Ct.count)):ae!=null&&(Ft=Math.max(Ft,0),le=Math.min(le,ae.count));let De=le-Ft;if(De<0||De===1/0)return;j.setup(Y,W,bt,J,Ct);let Ee,ve=I;if(Ct!==null&&(Ee=E.get(Ct),ve=B,ve.setIndex(Ee)),Y.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*ee()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(Y.isLine){let $e=W.linewidth;$e===void 0&&($e=1),vt.setLineWidth($e*ee()),Y.isLineSegments?ve.setMode(F.LINES):Y.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else Y.isPoints?ve.setMode(F.POINTS):Y.isSprite&&ve.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))ve.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $e=Y._multiDrawStarts,Bt=Y._multiDrawCounts,rn=Y._multiDrawCount,de=Ct?E.get(Ct).bytesPerElement:1,Wi=zt.get(W).currentProgram.getUniforms();for(let Ze=0;Ze<rn;Ze++)Wi.setValue(F,"_gl_DrawID",Ze),ve.render($e[Ze]/de,Bt[Ze])}else if(Y.isInstancedMesh)ve.renderInstances(Ft,De,Y.count);else if(J.isInstancedBufferGeometry){let $e=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bt=Math.min(J.instanceCount,$e);ve.renderInstances(Ft,De,Bt)}else ve.render(Ft,De)};function xe(T,O,J,W){U!==null&&T.isNodeMaterial&&U.setObject(W,T),q===!0&&nt.setState(T,J,!1),T.transparent===!0&&T.side===Fe&&T.forceSinglePass===!1?(T.side=Xe,T.needsUpdate=!0,fr(T,O,W),T.side=Di,T.needsUpdate=!0,fr(T,O,W),T.side=Fe):fr(T,O,W)}this.compile=function(T,O,J=null){J===null&&(J=T),U!==null&&U.renderStart(T,O,J),b=Q.get(J),b.init(O),S.push(b),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),rt=this.localClippingEnabled,q=nt.init(this.clippingPlanes,rt),q===!0&&nt.setGlobalState(this.clippingPlanes,O),U!==null&&Mt.render(b.state.shadowsArray,J,O);let W=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let bt=Et[Ut];xe(bt,J,O,Y),W.add(bt)}else xe(Et,J,O,Y),W.add(Et)}),b=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(T,O,J=null){let W=this.compile(T,O,J);return new Promise(Y=>{function Et(){if(W.forEach(function(Ut){let Ct=zt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&W.delete(Ut)}),W.size===0){Y(T);return}setTimeout(Et,10)}kt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ke=null;function Ie(T){ke&&ke(T)}function Be(){Le.stop()}function Vn(){Le.start()}let Le=new vd;Le.setAnimationLoop(Ie),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(T){ke=T,ot.setAnimationLoop(T),T===null?Le.stop():Le.start()},ot.addEventListener("sessionstart",Be),ot.addEventListener("sessionend",Vn),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,O);let J=ot.enabled===!0&&ot.isPresenting===!0,W=R!==null&&(lt===null||J)&&R.begin(C,lt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,lt),b=Q.get(T,S.length),b.init(O),b.state.textureUnits=Wt.getTextureUnits(),S.push(b),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pt.setFromArrayCamera(O):it.setFromProjectionMatrix(at,Tn,O.reversedDepth),rt=this.localClippingEnabled,q=nt.init(this.clippingPlanes,rt),w=yt.get(T,_.length),w.init(),_.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&fe(Ut,O,-1/0,C.sortObjects)}fe(T,O,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(Lt,re),Qt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Qt&&D.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),q===!0&&nt.beginShadows();let Y=b.state.shadowsArray;if(Mt.render(Y,T,O),q===!0&&nt.endShadows(),(W&&R.hasRenderPass())===!1){let Ut=w.opaque,bt=w.transmissive;if(b.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(bt.length>0)for(let Ht=0,te=Ct.length;Ht<te;Ht++){let ae=Ct[Ht];Ro(Ut,bt,T,ae)}Qt&&D.render(T);for(let Ht=0,te=Ct.length;Ht<te;Ht++){let ae=Ct[Ht];En(w,T,ae,ae.viewport)}}else bt.length>0&&Ro(Ut,bt,T,O),Qt&&D.render(T),En(w,T,O)}lt!==null&&z===0&&(Wt.updateMultisampleRenderTarget(lt),Wt.updateRenderTargetMipmap(lt)),W&&R.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),j.resetDefaultState(),K=-1,tt=null,S.pop(),S.length>0?(b=S[S.length-1],Wt.setTextureUnits(b.state.textureUnits),q===!0&&nt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function fe(T,O,J,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ut=O.isArrayCamera?pt:it;if(!T.frustumCulled||T.intersectsFrustum(Ut)){W&&mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);let bt=ht.update(T),Ct=T.material;Ct.visible&&w.push(T,bt,Ct,J,mt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=O.isArrayCamera?pt:it;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let bt=ht.update(T),Ct=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),mt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),mt.copy(bt.boundingSphere.center)),mt.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(Ct)){let Ht=bt.groups;for(let te=0,ae=Ht.length;te<ae;te++){let Ft=Ht[te],le=Ct[Ft.materialIndex];le&&le.visible&&w.push(T,bt,le,J,mt.z,Ft,O)}}else Ct.visible&&w.push(T,bt,Ct,J,mt.z,null,O)}}}let Et=T.children;for(let Ut=0,bt=Et.length;Ut<bt;Ut++)fe(Et[Ut],O,J,W)}function En(T,O,J,W){let{opaque:Y,transmissive:Et,transparent:Ut}=T;b.setupLightsView(J),q===!0&&nt.setGlobalState(C.clippingPlanes,J),W&&vt.viewport(k.copy(W)),Y.length>0&&ys(Y,O,J),Et.length>0&&ys(Et,O,J),Ut.length>0&&ys(Ut,O,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ro(T,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Ft=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new yn(1,1,{generateMipmaps:!0,type:Ft?Sn:dn,minFilter:Bn,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Et=b.state.transmissionRenderTarget[W.id],Ut=W.viewport||k;Et.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let bt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Ht=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor(Z),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),Qt&&D.render(J);let te=C.toneMapping;C.toneMapping=jn;let ae=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),q===!0&&nt.setGlobalState(C.clippingPlanes,W),ys(T,J,W),Wt.updateMultisampleRenderTarget(Et),Wt.updateRenderTargetMipmap(Et),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let le=0,De=O.length;le<De;le++){let Ee=O[le],{object:ve,geometry:$e,material:Bt,group:rn}=Ee;if(Bt.side===Fe&&ve.layers.test(W.layers)){let de=Bt.side;Bt.side=Xe,Bt.needsUpdate=!0,pu(ve,J,W,$e,Bt,rn),Bt.side=de,Bt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Wt.updateMultisampleRenderTarget(Et),Wt.updateRenderTargetMipmap(Et))}C.setRenderTarget(bt,Ct,Ht),C.setClearColor(Z,gt),ae!==void 0&&(W.viewport=ae),C.toneMapping=te}function ys(T,O,J){let W=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Et=T.length;Y<Et;Y++){let Ut=T[Y],{object:bt,geometry:Ct,group:Ht}=Ut,te=Ut.material;te.allowOverride===!0&&W!==null&&(te=W),bt.layers.test(J.layers)&&pu(bt,O,J,Ct,te,Ht)}}function pu(T,O,J,W,Y,Et){U!==null&&Y.isNodeMaterial&&U.setObject(T,Y),T.onBeforeRender(C,O,J,W,Y,Et),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(C,O,J,W,T,Et),Y.transparent===!0&&Y.side===Fe&&Y.forceSinglePass===!1?(Y.side=Xe,Y.needsUpdate=!0,C.renderBufferDirect(J,O,W,Y,T,Et),Y.side=Di,Y.needsUpdate=!0,C.renderBufferDirect(J,O,W,Y,T,Et),Y.side=Fe):C.renderBufferDirect(J,O,W,Y,T,Et),T.onAfterRender(C,O,J,W,Y,Et)}function mu(T){let O=0;for(let J of T)J.texture!==null&&O++;return O}function fr(T,O,J){O.isScene!==!0&&(O=Zt);let W=zt.get(T),Y=b.state.lights,Et=b.state.shadowsArray,Ut=Y.state.version,bt=et.getParameters(T,Y.state,Et,O,J,b.state.lightProbeGridArray),Ct=et.getProgramCacheKey(bt),Ht=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let te=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=P.get(T.envMap||W.environment,te),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",Gt),Ht=new Map,W.programs=Ht,W.programVariants=new Map);let ae=Ht.get(Ct);if(ae!==void 0){if(W.currentProgram===ae&&W.lightsStateVersion===Ut)return xu(T,bt),ae}else bt.uniforms=et.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,J,bt),T.onBeforeCompile(bt,C),ae=et.acquireProgram(bt,Ct),Ht.set(Ct,ae),W.uniforms=bt.uniforms;let Ft=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),xu(T,bt),W.needsLights=Nm(T),W.lightsStateVersion=Ut,W.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.lightProbe.value=Y.state.probe,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=mu(b.state.lightProbeGridArray),W.currentProgram=ae,W.uniformsList=null,ae}function Im(T,O,J,W,Y){let Et=zt.get(T),Ut=Et.currentProgram.id+","+W+","+Y,bt=Et.programVariants.get(Ut);return bt===void 0?(bt=fr(T,O,J),Et.programVariants.set(Ut,bt)):(Et.currentProgram=bt,Et.uniformsList=null,Et.outputColorSpace=W,Et.toneMapping=Y),bt}function gu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=sr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function xu(T,O){let J=zt.get(T);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Lm(T,O,J,W,Y){O.isScene!==!0&&(O=Zt),Wt.resetTextureUnits();let Et=O.fog,Ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,bt=lt===null?C.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ce.workingColorSpace,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=P.get(W.envMap||Ut,Ct),te=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ae=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,De=!!J.morphAttributes.color,Ee=jn;W.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ee=C.toneMapping);let ve=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,$e=ve!==void 0?ve.length:0,Bt=zt.get(W),rn=b.state.lights;if(q===!0&&(rt===!0||T!==tt)){let Ae=T===tt&&W.id===K;nt.setState(W,T,Ae)}let de=!1,Wi=!1;W.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==rn.state.version||Y.isBatchedMesh&&Bt.batching===!1||!Y.isBatchedMesh&&Bt.batching===!0||Y.isBatchedMesh&&Bt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Bt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Bt.instancing===!1||!Y.isInstancedMesh&&Bt.instancing===!0||Y.isSkinnedMesh&&Bt.skinning===!1||!Y.isSkinnedMesh&&Bt.skinning===!0||Y.isInstancedMesh&&Bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Bt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Bt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Bt.instancingMorph===!1&&Y.morphTexture!==null||Bt.envMap!==Ht||W.fog===!0&&Bt.fog!==Et||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==nt.numPlanes||Bt.numIntersection!==nt.numIntersection)||Bt.vertexAlphas!==te||Bt.vertexTangents!==ae||Bt.morphTargets!==Ft||Bt.morphNormals!==le||Bt.morphColors!==De||Bt.morphTargetsCount!==$e||Bt.numLightProbeGrids!==mu(b.state.lightProbeGridArray)?de=!0:(Bt.outputColorSpace!==bt||Bt.toneMapping!==Ee)&&(Wi=!0):(de=!0,Bt.__version=W.version);let Ze=Bt.currentProgram;(de===!0||Wi===!0)&&(Ze=Wi===!0?Im(W,O,Y,bt,Ee):fr(W,O,Y),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Ze,Bt));let Co=!1,_i=!1,Xi=!1,ue=Ze.getUniforms(),qe=Bt.uniforms;if(vt.useProgram(Ze.program)&&(Co=!0,_i=!0,Xi=!0),W.id!==K&&(K=W.id,_i=!0),Co||tt!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(F,"projectionMatrix",T.projectionMatrix),ue.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ge=ue.map.cameraPosition;Ge!==void 0&&Ge.setValue(F,Ot.setFromMatrixPosition(T.matrixWorld)),oe.logarithmicDepthBuffer&&ue.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,_i=!0,Xi=!0)}if(Bt.needsLights&&(rn.state.sunShadowMap.length>0&&ue.setValue(F,"sunShadowMap",rn.state.sunShadowMap,Wt),rn.state.directionalShadowMap.length>0&&ue.setValue(F,"directionalShadowMap",rn.state.directionalShadowMap,Wt),rn.state.spotShadowMap.length>0&&ue.setValue(F,"spotShadowMap",rn.state.spotShadowMap,Wt),rn.state.pointShadowMap.length>0&&ue.setValue(F,"pointShadowMap",rn.state.pointShadowMap,Wt)),Y.isSkinnedMesh){ue.setOptional(F,Y,"bindMatrix"),ue.setOptional(F,Y,"bindMatrixInverse");let Ae=Y.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ue.setValue(F,"boneTexture",Ae.boneTexture,Wt))}Y.isBatchedMesh&&(ue.setOptional(F,Y,"batchingTexture"),ue.setValue(F,"batchingTexture",Y._matricesTexture,Wt),ue.setOptional(F,Y,"batchingIdTexture"),ue.setValue(F,"batchingIdTexture",Y._indirectTexture,Wt),ue.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(F,"batchingColorTexture",Y._colorsTexture,Wt));let In=J.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&st.update(Y,J,Ze),(_i||Bt.receiveShadow!==Y.receiveShadow)&&(Bt.receiveShadow=Y.receiveShadow,ue.setValue(F,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(qe.envMapIntensity.value=O.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Nv()),_i){if(ue.setValue(F,"toneMappingExposure",C.toneMappingExposure),Bt.needsLights&&Dm(qe,Xi),Et&&W.fog===!0&&_t.refreshFogUniforms(qe,Et),_t.refreshMaterialUniforms(qe,W,St,Dt,b.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ae=y,Ge=0;for(let si of b.state.lightProbeGridArray)si.texture!==null&&(Ae.textures[Ge]=si.texture,Ae.min[Ge]=si.boundingBox.min,Ae.max[Ge]=si.boundingBox.max,Ae.resolution[Ge]=si.resolution,Ge++);for(let si in Ae)Ae[si].length=Ge;qe.probesSH.value=Ae.textures,qe.probesMin.value=Ae.min,qe.probesMax.value=Ae.max,qe.probesResolution.value=Ae.resolution}sr.upload(F,gu(Bt),qe,Wt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(F,gu(Bt),qe,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(F,"center",Y.center),ue.setValue(F,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(F,"normalMatrix",Y.normalMatrix),ue.setValue(F,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Ae=W.uniformsGroups;for(let Ge=0,si=Ae.length;Ge<si;Ge++){let yu=Ae[Ge];dt.update(yu,Ze),dt.bind(yu,Ze)}}return Ze}function Dm(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Nm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(T,O,J){let W=zt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=O,zt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let J=zt.get(T);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,J=0){lt=T,X=O,z=J;let W=null,Y=!1,Et=!1;if(T){let bt=zt.get(T);if(bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(F.FRAMEBUFFER,bt.__webglFramebuffer),k.copy(T.viewport),ft.copy(T.scissor),At=T.scissorTest,vt.viewport(k),vt.scissor(ft),vt.setScissorTest(At),K=-1;return}else if(bt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Wt.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let te=T.depthTexture;if(bt.__boundDepthTexture!==te){if(te!==null&&zt.has(te)&&(T.width!==te.image.width||T.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Et=!0);let Ht=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?W=Ht[O][J]:W=Ht[O],Y=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?W=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[J]:W=Ht,k.copy(T.viewport),ft.copy(T.scissor),At=T.scissorTest}else k.copy(Nt).multiplyScalar(St).floor(),ft.copy(Pt).multiplyScalar(St).floor(),At=Xt;if(J!==0&&(W=H),vt.bindFramebuffer(F.FRAMEBUFFER,W)&&vt.drawBuffers(T,W),vt.viewport(k),vt.scissor(ft),vt.setScissorTest(At),Y){let bt=zt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,J)}else if(Et){let bt=O;for(let Ct=0;Ct<T.textures.length;Ct++){let Ht=zt.get(T.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,Ht.__webglTexture,J,bt)}}else if(T!==null&&J!==0){let bt=zt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,J)}K=-1};function _u(T){let O=zt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=oe.textureFormatReadable(T.format),O.__typeReadable=oe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,J,W,Y,Et,Ut,bt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){vt.bindFramebuffer(F.FRAMEBUFFER,Ct);try{let Ht=T.textures[bt],te=Ht.format,ae=Ht.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Ft=_u(Ht);if(Ft.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&J>=0&&J<=T.height-Y&&F.readPixels(O,J,W,Y,$.convert(te),$.convert(ae),Et)}finally{let Ht=lt!==null?zt.get(lt).__webglFramebuffer:null;vt.bindFramebuffer(F.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,O,J,W,Y,Et,Ut,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(O>=0&&O<=T.width-W&&J>=0&&J<=T.height-Y){vt.bindFramebuffer(F.FRAMEBUFFER,Ct);let Ht=T.textures[bt],te=Ht.format,ae=Ht.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Ft=_u(Ht);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),F.readPixels(O,J,W,Y,$.convert(te),$.convert(ae),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let De=lt!==null?zt.get(lt).__webglFramebuffer:null;vt.bindFramebuffer(F.FRAMEBUFFER,De);let Ee=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zf(F,Ee,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(le),F.deleteSync(Ee),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,J=0){let W=Math.pow(2,-J),Y=Math.floor(T.image.width*W),Et=Math.floor(T.image.height*W),Ut=O!==null?O.x:0,bt=O!==null?O.y:0;Wt.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Ut,bt,Y,Et),vt.unbindTexture()},this.copyTextureToTexture=function(T,O,J=null,W=null,Y=0,Et=0){let Ut,bt,Ct,Ht,te,ae,Ft,le,De,Ee=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(J!==null)Ut=J.max.x-J.min.x,bt=J.max.y-J.min.y,Ct=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,te=J.min.y,ae=J.isBox3?J.min.z:0;else{let ue=Math.pow(2,-Y);Ut=Math.floor(Ee.width*ue),bt=Math.floor(Ee.height*ue),T.isDataArrayTexture?Ct=Ee.depth:T.isData3DTexture?Ct=Math.floor(Ee.depth*ue):Ct=1,Ht=0,te=0,ae=0}W!==null?(Ft=W.x,le=W.y,De=W.z):(Ft=0,le=0,De=0);let ve=$.convert(O.format),$e=$.convert(O.type),Bt;O.isData3DTexture?(Wt.setTexture3D(O,0),Bt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Wt.setTexture2DArray(O,0),Bt=F.TEXTURE_2D_ARRAY):(Wt.setTexture2D(O,0),Bt=F.TEXTURE_2D),vt.activeTexture(F.TEXTURE0),vt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),vt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),vt.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let rn=vt.getParameter(F.UNPACK_ROW_LENGTH),de=vt.getParameter(F.UNPACK_IMAGE_HEIGHT),Wi=vt.getParameter(F.UNPACK_SKIP_PIXELS),Ze=vt.getParameter(F.UNPACK_SKIP_ROWS),Co=vt.getParameter(F.UNPACK_SKIP_IMAGES);vt.pixelStorei(F.UNPACK_ROW_LENGTH,Ee.width),vt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ee.height),vt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),vt.pixelStorei(F.UNPACK_SKIP_ROWS,te),vt.pixelStorei(F.UNPACK_SKIP_IMAGES,ae);let _i=T.isDataArrayTexture||T.isData3DTexture,Xi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ue=zt.get(T),qe=zt.get(O),In=zt.get(ue.__renderTarget),Ae=zt.get(qe.__renderTarget);vt.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ge=0;Ge<Ct;Ge++)_i&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,Y,ae+Ge),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(O).__webglTexture,Et,De+Ge)),F.blitFramebuffer(Ht,te,Ht+Ut,te+bt,Ft,le,Ft+Ut,le+bt,F.DEPTH_BUFFER_BIT,F.NEAREST);vt.bindFramebuffer(F.READ_FRAMEBUFFER,null),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||zt.has(T)){let ue=zt.get(T),qe=zt.get(O);vt.bindFramebuffer(F.READ_FRAMEBUFFER,A),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let In=0;In<Ct;In++)_i?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.__webglTexture,Y,ae+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,Y),Xi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,Et,De+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,Et),Y!==0?F.blitFramebuffer(Ht,te,Ht+Ut,te+bt,Ft,le,Ft+Ut,le+bt,F.COLOR_BUFFER_BIT,F.NEAREST):Xi?F.copyTexSubImage3D(Bt,Et,Ft,le,De+In,Ht,te,Ut,bt):F.copyTexSubImage2D(Bt,Et,Ft,le,Ht,te,Ut,bt);vt.bindFramebuffer(F.READ_FRAMEBUFFER,null),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Xi?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Bt,Et,Ft,le,De,Ut,bt,Ct,ve,$e,Ee.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Bt,Et,Ft,le,De,Ut,bt,Ct,ve,Ee.data):F.texSubImage3D(Bt,Et,Ft,le,De,Ut,bt,Ct,ve,$e,Ee):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,Ft,le,Ut,bt,ve,$e,Ee.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,Ft,le,Ee.width,Ee.height,ve,Ee.data):F.texSubImage2D(F.TEXTURE_2D,Et,Ft,le,Ut,bt,ve,$e,Ee);vt.pixelStorei(F.UNPACK_ROW_LENGTH,rn),vt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de),vt.pixelStorei(F.UNPACK_SKIP_PIXELS,Wi),vt.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),vt.pixelStorei(F.UNPACK_SKIP_IMAGES,Co),Et===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Bt),vt.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){X=0,z=0,lt=null,vt.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Uv=[[0,"#7d8a4a"],[1,"#86b84a"],[2,"#4f9438"],[3,"#8f8a3c"],[4,"#7d774a"]],Ov=[[0,"#a8d06a"],[1,"#a5d65a"],[2,"#3f9a3c"],[3,"#f0801c"],[4,"#c4501a"]],Fv=[[0,"#ffffff"],[.45,"#ffffff"],[1,"#ffc4dc"],[2,"#fff0b8"],[2.6,"#ff9a34"],[3.2,"#ff8a2a"],[3.6,"#ffffff"],[4,"#ffffff"]],Bv=[[0,"#a9c4ff"],[1,"#ffe9c8"],[2,"#ffdfae"],[3,"#ffc48a"],[4,"#a9c4ff"]],zv=[[0,"#8fabec"],[1,"#b9d2ff"],[2,"#bcd8ff"],[3,"#c9b8d8"],[4,"#8fabec"]],mo=(i,t,e)=>{let n=Math.max(0,i.findIndex(([a],l)=>t<=a||l===i.length-1)),[s,r]=[i[n],i[Math.max(0,n-1)]];if(!r||!s)return e;let o=s[0]===r[0]?1:Math.min(1,Math.max(0,(t-r[0])/(s[0]-r[0])));return e.set(r[1]).lerp(new Vt(s[1]),o)},Dl=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},go={value:1},Uh={value:0},Oh={value:new Vt},Id={value:new Vt},Ld={value:new Vt("#565c6b")};var mn={snow:go,leaves:Uh,flake:new Vt,sun:new Vt,air:new Vt,warm:0};function Fh(i){go.value=i<2?1-Dl(i/.9):Dl((i-3.05)/.95),Uh.value=i<2?Dl((i-.35)/.65):1-Dl((i-3.05)/.5),mo(Uv,i,Oh.value),mo(Ov,i,Id.value),mo(Fv,i,mn.flake),mo(Bv,i,mn.sun),mo(zv,i,mn.air),mn.warm=1-go.value}Fh(0);var Hv=`float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`,kv=`#include <begin_vertex>
vAt = position;
#ifdef USE_INSTANCING
vAt = (instanceMatrix * vec4(position, 1.0)).xyz;
#endif`;function Nl(i,t,e){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,{uSnow:go,uBare:t,uScale:{value:e}}),n.vertexShader=`varying vec3 vAt;
${n.vertexShader.replace("#include <begin_vertex>",kv)}`,n.fragmentShader=`uniform float uSnow; uniform vec3 uBare; uniform float uScale; varying vec3 vAt;
${Hv}
${n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float patchy = n3(vAt * uScale) * 0.6 + n3(vAt * uScale * 2.9 + 7.0) * 0.4;
    float lies = smoothstep(patchy - 0.07, patchy + 0.07, uSnow * 1.3 - 0.15);
    diffuseColor.rgb *= mix(uBare * (0.82 + 0.36 * n3(vAt * uScale * 11.0)), vec3(1.0), lies);`)}`},i.customProgramCacheKey=()=>"thaw",i}function Dd(i){return i.onBeforeCompile=t=>{t.uniforms.uSnow=go,t.fragmentShader=`uniform float uSnow;
${t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float white = clamp((vColor.r - 0.035) / 0.825, 0.0, 1.0);
    diffuseColor.rgb = mix(vec3(0.045, 0.17, 0.085) * (0.8 + 0.9 * white), diffuseColor.rgb, uSnow);`)}`},i.customProgramCacheKey=()=>"thaw-needles",i}function Nd(){let i=new _e({roughness:.85,flatShading:!0,envMapIntensity:.5});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uLeaves:Uh,uLeaf:Id}),t.vertexShader=`attribute vec4 twig; uniform float uLeaves; varying float vTint;
${t.vertexShader.replace("#include <begin_vertex>",`
    vec3 transformed = twig.xyz + (position - twig.xyz) * smoothstep(twig.w * 0.55, twig.w * 0.55 + 0.45, uLeaves);
    vTint = twig.w;`)}`,t.fragmentShader=`uniform vec3 uLeaf; varying float vTint;
${t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb = uLeaf * (0.72 + 0.6 * vTint) + vec3(0.06, 0.05, 0.0) * vTint;`)}`},i.customProgramCacheKey=()=>"leaves",i}var Ul="20262027",ei=2.8,Ol=6,Od=6,Fd=10.3,Bh=Ol/2,Hh=[[-1,0],[1,0],[-2,0],[2,0],[-2,1],[-1,1],[0,1],[1,1],[2,1],[0,2]].map(([i=0,t=0])=>[i*ei,.16+ei/2+t*(ei+.06)]),Bd=new Vt("#141b30"),zd=new Ce,zh=[],Ud=new Vt;function Gv(){let[i,t]=[ei/2-.05,ei/2-.17],e=new Ri([[-i,-i],[i,-i],[i,i],[-i,i]].map(([n,s])=>new ut(n,s)));return e.holes.push(new ns([[-t,-t],[-t,t],[t,t],[t,-t]].map(([n,s])=>new ut(n,s)))),new ss(e,{depth:.42,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3})}async function Hd(i){let t=new _e({color:"#c4101c",roughness:.32,envMapIntensity:.9}),[e,n]=[Gv(),new fn(ei-.3,ei-.3)],s=document.createElement("canvas");Object.assign(s,{width:64,height:64});let r=s.getContext("2d");if(r){let l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#ffffffff"),l.addColorStop(.4,"#ffffff55"),l.addColorStop(1,"#ffffff00"),r.fillStyle=l,r.fillRect(0,0,64,64)}let o=new es(s);(await Promise.all(i.map(async l=>{let c=new Image;c.src=l,await c.decode();let h=new Ke(c);return h.colorSpace=Ye,h.anisotropy=8,h.needsUpdate=!0,h}))).forEach((l,c)=>{let[h,d]=Hh[c]??[0,0],u=new Oe({map:l,color:Bd,toneMapped:!1}),f=new se(n,u);f.position.set(h,d,Bh+.09);let p=new se(e,t);p.position.set(h,d,Bh+.05),p.castShadow=p.receiveShadow=!0;let x=new Ei({map:o,color:"#ffc27a",transparent:!0,opacity:0,blending:Jn,depthWrite:!1}),m=new Qi(x);m.position.set(h,d,Bh+.8),m.scale.setScalar(ei*2.1),zd.add(f,p,m),zh.push({material:u,halo:x,at:0,to:0})})}var xo={group:zd,light(i){zh.forEach((t,e)=>{t.to=e<i?1:0})},step(i){let t=!1;return zh.forEach((e,n)=>{if(e.at===e.to)return;t=!0,e.at+=Math.sign(e.to-e.at)*Math.min(Math.abs(e.to-e.at),i/.9);let s=1-(1-e.at)**3,r=e.to===1?Math.sin(Math.PI*Math.min(1,e.at))*.7:0;Ud.setScalar(n===1?1.35:.88),e.material.color.copy(Bd).lerp(Ud,s).multiplyScalar(1+r),e.halo.opacity=.045*s+r*.5}),t}};function cn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");s&&e(s);let r=new es(n);return r.colorSpace=Ye,r.anisotropy=8,r}function Se(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507)+1831565813,t^=t>>>13,(t>>>0)/4294967296)}var Hi={door:null,doors:[],gone:[],added:[],open:null,panes:[],style:{wall:null,panes:null,door:null,paint:null,frame:null}},kh={side:.45,top:.3},Bi={width:1.05,height:1.35,sill:.95,step:2.5,posts:[0],rails:[.165]},Gd={width:.98,height:1.5,sill:.85,step:2.5,posts:[0],rails:[.17,-.17]},Vd={width:1.8,height:1.35,sill:.95,step:3.2,posts:[.18],rails:[]},Wd={width:1.4,height:1.55,sill:.8,step:2.9,posts:[],rails:[]},Vv={width:.85,height:1,sill:1.1,step:2.5,posts:[0],rails:[0]},zl=[Gd,Bi,Vd,Wd,Vv];function Hl(i){return i===null?Bi:i<1945?Gd:i<1963?Bi:i<1992?Vd:Wd}var Cn={width:1.1,height:2.15};function bn(i){let t=[];for(let e=0;e+8<i.length;e+=9)t.push(i.slice(e,e+9));return t}function _o(i){let[t,e,n,s,r,o]=[i[3]-i[0],i[4]-i[1],i[5]-i[2],i[6]-i[0],i[7]-i[1],i[8]-i[2]],[a,l]=[e*o-n*r,t*r-e*s],c=Math.hypot(a,l);return c<1e-4?null:[a/c,l/c]}function hn(i){let t=[];for(let e of bn(i.walls)){let n=_o(e);if(!n)continue;let s=h=>h.nx*n[0]+h.nz*n[1]>.99&&[0,3,6].every(d=>Math.abs(e[d]*h.nx+(e[d+2]??0)*h.nz-h.off)<.05),r=t.find(s);r||(r={nx:n[0],nz:n[1],off:e[0]*n[0]+e[2]*n[1],tris:[],from:1/0,to:-1/0,top:0,foot:1/0},t.push(r));let{nx:o,nz:a}=r,l=(h,d,u)=>[h*a-u*o,d],c=[l(e[0],e[1],e[2]),l(e[3],e[4],e[5]),l(e[6],e[7],e[8])];r.tris.push(c),r.from=Math.min(r.from,c[0][0],c[1][0],c[2][0]),r.to=Math.max(r.to,c[0][0],c[1][0],c[2][0]),r.top=Math.max(r.top,c[0][1],c[1][1],c[2][1]),r.foot=Math.min(r.foot,c[0][1],c[1][1],c[2][1])}return t}function Gn(i,t,e){return{x:i.off*i.nx+t*i.nz,y:e,z:i.off*i.nz-t*i.nx,nx:i.nx,nz:i.nz}}function Fl(i,[t,e]){return i.tris.some(([n,s,r])=>{let o=(l,c)=>(c[0]-l[0])*(e-l[1])-(c[1]-l[1])*(t-l[0]),a=[o(n,s),o(s,r),o(r,n)];return a.every(l=>l>=-1e-6)||a.every(l=>l<=1e-6)})}function Bl(i,t,e,n,s){return[-1,0,1].every(r=>Fl(i,[t+r*e,n])&&Fl(i,[t+r*e,s]))}function Xd(i){let[t,e]=[0,0];for(let n of i){let s=n.to-n.from;if(s<2)continue;let r=o=>Math.max(...n.tris.flat().filter(a=>Math.abs(a[0]-o)<.3).map(a=>a[1]));t+=Math.min(r(n.from),r(n.to))*s,e+=s}return e===0?3:t/e}function qd(i,t){return t?Math.min(i<8?3.1:4.6,Math.max(2.6,i/t)):2.9}function kl(i,t){let e=i.to-i.from;if(e<1.6||e>5.6||i.foot>.5)return!1;let n=t.filter(o=>o.nx*i.nx+o.nz*i.nz>.99&&i.off-o.off>1&&i.off-o.off<4.5),[s,r]=[Math.min(...n.map(o=>o.from)),Math.max(...n.map(o=>o.to))];return r-s>2.2*e&&i.from>s-.3&&i.to<r+.3}var Yd=.8,Kd=Cn.width+Yd,Gh=1.1,Wv=.15;function $d(i,t,e,n,s=1e-6){let r={...Gn(t,e,0),width:n};return i.some(o=>{let[a,l]=[o.x-r.x+(o.nx-r.nx)*Gh/2,o.z-r.z+(o.nz-r.nz)*Gh/2];return[r,o].flatMap(({nx:c,nz:h})=>[[c,h],[h,-c]]).every(([c,h])=>{let d=u=>(Math.abs(c*u.nx+h*u.nz)*Gh+Math.abs(c*u.nz-h*u.nx)*(u.width+Yd))/2;return Math.abs(a*c+l*h)<d(r)+d(o)-s})})}function Xv(i,t,e,n=[]){let s=i.map(r=>({wall:r,porch:kl(r,i),score:(r.to-r.from)*(r.nx*t+r.nz*e)})).filter(({wall:r,porch:o,score:a})=>o||a>1.2&&r.to-r.from>2.4).sort((r,o)=>Number(o.porch)-Number(r.porch)||o.score-r.score);for(let{wall:r}of s){let o=Zd(r,n);if(o)return o}return null}function Zd(i,t,e=()=>!0,n){let s=n??(i.from+i.to)/2,r=Math.max(0,(n===void 0?(i.to-i.from)/2:Math.max(i.to-n,n-i.from))-Cn.width);for(let o=0;o<=r;o+=.4)for(let a of[s+o,s-o])if(!$d(t,i,a,Cn.width)&&Bl(i,a,Cn.width/2+.2,.35,Cn.height+.25)&&e(a))return{...Gn(i,a,0),wall:i,u:a,width:Cn.width};return null}function Gl(i,[t,e],{others:n=[],within:s=()=>!0,middle:r}={}){let o=i.filter(l=>l.nx*t+l.nz*e>.94&&l.foot<.5).map(l=>({wall:l,porch:kl(l,i)})).filter(({wall:l,porch:c})=>c||l.to-l.from>2.4).sort((l,c)=>Number(c.porch)-Number(l.porch)||c.wall.to-c.wall.from-(l.wall.to-l.wall.from)),a=null;for(let{wall:l,porch:c}of o){if(a?.porch&&!c)break;let h=Zd(l,n,u=>s(Gn(l,u,0))&&[-.5,0,.5].every(f=>jd(i,l,u+f*Cn.width)),c?void 0:r);if(!h)continue;if(r===void 0)return h;let d=Math.abs(h.u-r);(!a||d<a.off-1e-6)&&(a={door:h,porch:c,off:d})}return a?.door??null}function Jd(i,t){let e=null,n=.3;for(let s of i){if(s.nx*t.nx+s.nz*t.nz<.94)continue;let r=t.x*s.nz-t.z*s.nx,o=Math.abs(t.x*s.nx+t.z*s.nz-s.off)+Math.max(0,s.from-r,r-s.to);o<n&&([e,n]=[{wall:s,u:r},o])}return e}function*qv(i){yield 0;for(let t=.1;t<=i;t+=.1)yield t,yield-t}var Yv=1.6;function jd(i,t,e){let n=Gn(t,e,1);return i.every(s=>{let r=s.nx*t.nx+s.nz*t.nz;if(Math.abs(r)<.1)return!0;let o=(s.off-n.x*s.nx-n.z*s.nz)/r;if(o<.05||o>Yv)return!0;let[a,l]=[n.x+t.nx*o,n.z+t.nz*o];return!Fl(s,[a*s.nz-l*s.nx,1])})}function Oi(i,t,e=Cn.width,n=[],s=!1){let r=Jd(i,t);if(!r||r.wall.foot>.5)return null;for(let o of qv(1.6)){let a=r.u+o;if(!$d(n,r.wall,a,e,s?Wv:void 0)&&Bl(r.wall,a,e/2+.12,.35,Cn.height+.15)&&jd(i,r.wall,a))return{...Gn(r.wall,a,0),wall:r.wall,u:a,width:e}}return null}var zi=(i,t,e,n)=>i.nx*t.nx+i.nz*t.nz>.94&&Math.hypot(i.x-t.x,i.z-t.z)<e&&Math.abs(i.y-t.y)<n,Vh=(i,t,e,n)=>Wh(i,{door:t,doors:[]},e,n,[])[0]??null;function yo(i,t,e){let[n,s]=[t-i.x,e-i.z];return{out:n*i.nx+s*i.nz,aside:Math.abs(n*i.nz-s*i.nx)}}var Fi=i=>i.filter(t=>t!==null);function Wh(i,{door:t,doors:e},n,s,r){let o=t&&Oi(i,t),a=[];for(let c of e)a.push(Oi(i,c,Cn.width,Fi([o,...a]),!0));let l=[o??Xv(i,n,s,Fi(a)),...a];return l.forEach((c,h)=>{let d=r[h]??Cn.width;c&&d>c.width&&(l[h]=Oi([c.wall],c,d,Fi(l.filter(u=>u!==c)),!0)??c)}),l}var kd=(i,t,e,n,s)=>n<Cn.height+.3&&i.some(r=>r.wall===t&&Math.abs(e-r.u)<(r.width+s.width)/2+.35);function Qd(i,t,e,n,s=Bi,r=Hi,o=t){let a=np(i.roofs),l=[],c=(u,f,p)=>{let x=Math.floor((u.to-u.from-.6)/s.step),m=u.foot>1.5?u.foot+Math.min(0,u.top-u.foot-s.height-kh.top-.1-s.sill):0;for(let g=0;m+g*e+s.sill+s.height<u.top;g++)for(let v=0;v<x;v++){let M=u.from+(u.to-u.from)*(v+.5)/x,y=m+g*e+s.sill,w=p()<(i.tyyp===10?.62:.12);if(!f||kd(n,f,M,y,s)||!Bl(f,M,s.width/2+kh.side,y,y+s.height+kh.top)||[-1,0,1].some(S=>{let R=Gn(u,M+S*s.width/2,y);return a(R.x+R.nx*.7,R.z+R.nz*.7).some(C=>C>y-.1&&C<y+s.height-.2)}))continue;let _=Gn(u,M,y+s.height/2);r.gone.some(S=>zi(S,_,.6,.6))||l.push({..._,lit:w,ground:g===0&&m===0})}},h=new Set(t),d=Se(i.etak);for(let u of o){let f=o===t?u:t.find(p=>p.nx*u.nx+p.nz*u.nz>.99&&Math.abs(p.off-u.off)<.06&&Math.abs(p.foot-u.foot)<.5);f&&h.delete(f),c(u,f,d)}for(let u of h)c(u,u,Se(`${i.etak} open`));for(let u of r.added){let f=Jd(t,u),p=u.y-s.height/2;if(!f||!Bl(f.wall,f.u,s.width/2+.1,p,p+s.height)||kd(n,f.wall,f.u,p,s))continue;let x=Gn(f.wall,f.u,u.y);l.some(m=>zi(m,x,s.width,s.height))||l.push({...x,lit:!0,ground:p<1.6})}return l}function tp(i){return i.flatMap(t=>t.to-t.from<1.2?[]:[[t.from,1],[t.to,-1]].flatMap(([e,n])=>{let s=Gn(t,e,0);if(i.some(l=>l!==t&&l.nx*t.nx+l.nz*t.nz>.95&&[l.from,l.to].some(c=>{let h=Gn(l,c,0);return Math.hypot(h.x-s.x,h.z-s.z)<.2})))return[];let o=Math.max(...t.tris.flat().filter(l=>Math.abs(l[0]-e)<.05).map(l=>l[1])),a=e+n*.08;return Fl(t,[e+n*.12,.6])&&o>1.5?[{...Gn(t,a,0),height:o}]:[]}))}function ep(i){let t=bn(i).flatMap((n,s)=>[[0,3],[3,6],[6,0]].map(([r,o])=>({tri:s,s:[n[r],n[r+1],n[r+2],n[o],n[o+1],n[o+2]]}))),e=(n,s,r,o)=>Math.hypot(n[s]-r[o],(n[s+1]??0)-(r[o+1]??0),(n[s+2]??0)-(r[o+2]??0))<.2;return t.filter(({s:n,tri:s})=>!t.some(r=>r.tri!==s&&(e(n,0,r.s,3)&&e(n,3,r.s,0)||e(n,0,r.s,0)&&e(n,3,r.s,3)))).map(({s:n})=>n)}function np(i){let t=bn(i);return(e,n)=>t.flatMap(s=>{let r=(h,d)=>((s[d]??0)-(s[h]??0))*(n-(s[h+2]??0))-((s[d+2]??0)-(s[h+2]??0))*(e-(s[h]??0)),[o,a,l]=[r(0,3),r(3,6),r(6,0)];return[a,l,o].every(h=>h>1e-6)||[a,l,o].every(h=>h<-1e-6)?[(a*s[1]+l*s[4]+o*s[7])/(a+l+o)]:[]})}function ip(i,t,e,n=e){let s=bn(i),r=[],o=[],a=np(i),l=(c,h,d,u)=>c[h]===d[u]&&c[h+1]===d[u+1]&&c[h+2]===d[u+2];for(let c of t)for(let h of s){let d=[[0,3,6],[3,6,0],[6,0,3]].find(([k,ft])=>l(h,k,c,0)&&l(h,ft,c,3));if(!d)continue;let[u,f,p,x,m,g]=[h[3]-h[0],h[4]-h[1],h[5]-h[2],h[6]-h[0],h[7]-h[1],h[8]-h[2]],v=Math.abs(p*x-u*g);if(v<=.5*Math.hypot(f*g-p*m,v,u*m-f*x))break;let M=[h[d[2]],h[d[2]+1]??0,h[d[2]+2]??0],y=[c[3]-c[0],c[4]-c[1],c[5]-c[2]],w=Math.hypot(...y);if(w<.3)break;let b=y.map(k=>k/w),_=[M[0]-c[0],M[1]-c[1],M[2]-c[2]],S=_[0]*b[0]+_[1]*b[1]+_[2]*b[2],R=[S*b[0]-_[0],S*b[1]-_[1],S*b[2]-_[2]],C=Math.hypot(...R);if(C<.05)break;let L=R.map(k=>k/C),U=v>.97*Math.hypot(f*g-p*m,v,u*m-f*x)?n:e,H=L.map(k=>k*U),A=k=>a((c[0]+c[3])/2+L[0]*k,(c[2]+c[5])/2+L[2]*k);if(A(.27).length>0||[.6,1.2].some(k=>A(k).some(ft=>Math.abs(ft-(c[1]+c[4])/2)<.6)))break;let[G,X]=[b[1]<-.1?0:U,b[1]>.1?0:U],z=[c[0]-b[0]*G,c[1]-b[1]*G,c[2]-b[2]*G],lt=[c[3]+b[0]*X,c[4]+b[1]*X,c[5]+b[2]*X],[K,tt]=[z.map((k,ft)=>k+(H[ft]??0)),lt.map((k,ft)=>k+(H[ft]??0))];r.push(...z,...lt,...tt,...z,...tt,...K),o.push([...K,...tt]);break}return{tris:r,edges:o}}function Xh(i,t){return i.flatMap(([e,n,s,r,o,a])=>{let l=Math.hypot(r-e,a-s);if(l<1.5||Math.abs(o-n)>.08*l)return[];let c=Math.floor(l/t);return Array.from({length:c},(h,d)=>{let u=(d+.5)/c;return[e+(r-e)*u,n+(o-n)*u,s+(a-s)*u]})})}var ps=i=>i.h<=13;function sp(i,t){if(i.tyyp!==10||!ps(i)||t.townHeat)return null;let e=bn(i.roofs).flatMap(o=>[[0,3],[3,6],[6,0]].flatMap(([a,l])=>[.3,.5,.7].map(c=>{let h=d=>(o[a+d]??0)*(1-c)+(o[l+d]??0)*c;return[h(0),h(1),h(2)]}))),n=Math.max(...e.map(o=>o[1])),s=i.size[0]*.18;return e.filter(o=>o[1]>n-.35).sort((o,a)=>Math.hypot(o[0]-s,o[2])-Math.hypot(a[0]-s,a[2]))[0]??null}var vo=[0,1,2,3],Pn=[[0,1],[1,0],[0,-1],[-1,0]],ms={street:.5,long:.3,porch:.4,step:.6,paved:1,roadLand:.8,gable:-.7},rp={paved:8,roadLand:15},Kv=45,lp=i=>{let t=i.northDeg*Math.PI/180;return[Math.cos(t),Math.sin(t)]};function ar(i,t){let[[e,n],[s,r]]=[Pn[t],lp(i)];return(Math.atan2(e*s+n*r,e*r-n*s)*180/Math.PI+360)%360}function cp(i,t){let e=n=>Math.abs((ar(i,n)-t+540)%360-180);return vo.reduce((n,s)=>e(s)<e(n)-1e-6?s:n)}function Mo({nx:i,nz:t}){let e=n=>Pn[n][0]*i+Pn[n][1]*t;return vo.reduce((n,s)=>e(s)>e(n)+1e-6?s:n)}var $v=new Map([["tn","t\xE4nav"],["pst","puiestee"],["mnt","maantee"]]),op=i=>i.toLowerCase().split(/\s+/).filter(Boolean).map(t=>$v.get(t)??t);function Zv(i,t){let[e,n]=[op(i),op(t)];return e.length===n.length&&e.every((s,r)=>s===n[r]||s.endsWith(".")&&n[r]?.startsWith(s.slice(0,-1)))}var Jv=i=>/^(.*\D)\s+\d+\S*$/.exec(i.trim())?.[1]??"";function hp([i,t],e,n){let[s,r]=[n[0]-e[0],n[1]-e[1]],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r||1)));return[e[0]+s*o,e[1]+r*o]}var up=i=>i.flatMap(t=>t.slice(1).map((e,n)=>[t[n]??e,e])),fp=(i,t)=>i.reduce((e,n)=>Math.min(e,t(n)),1/0),jv=([i,t],e)=>e.filter(([n,s])=>n[1]>t!=s[1]>t&&i<(s[0]-n[0])*(t-n[1])/(s[1]-n[1])+n[0]).length%2===1;function Qv(i,t){return jv(i,t)?0:fp(t,([e,n])=>{let s=hp(i,e,n);return Math.hypot(s[0]-i[0],s[1]-i[1])})}function tM(i,t,e){return fp(e,([n,s])=>{let[r,o,a,l]=[s[0]-n[0],s[1]-n[1],n[0]-i[0],n[1]-i[1]],c=t[0]*o-t[1]*r;if(Math.abs(c)<1e-9)return 1/0;let[h,d]=[(a*o-l*r)/c,(a*t[1]-l*t[0])/c];return h>=0&&d>=0&&d<=1?h:1/0})}function ap(i,[t,e],n){let s=null,r=1/0;for(let[a,l]of up(i.flatMap(c=>c.lines).map(n))){let c=hp([0,0],a,l),h=Math.hypot(Math.max(0,Math.abs(c[0])-t/2),Math.max(0,Math.abs(c[1])-e/2));h<r&&([s,r]=[c,h])}let o=s&&Math.hypot(...s);return s&&o?[s[0]/o,s[1]/o]:null}function qh(i,t,e=""){let n=hn(i),[s,r]=lp(i),o=M=>M.map(([y,w])=>[(y-i.x)*s+(w-i.y)*r,(y-i.x)*r-(w-i.y)*s]),[a,,l]=i.size,c=Jv(e),h=t.streets??[],d=(c?ap(h.filter(M=>M.name&&Zv(c,M.name)),[a,l],o):null)??ap(h,[a,l],o),[u,f]=[t.paved,t.roadLand].map(M=>up((M??[]).map(o))),p=M=>n.filter(y=>y.nx*Pn[M][0]+y.nz*Pn[M][1]>.94),x=vo.map(M=>{let y=p(M).reduce((w,b)=>w+b.to-b.from,0);return y?p(M).reduce((w,b)=>w+b.top*(b.to-b.from),0)/y:null}),m=x.filter(M=>M!==null),g=m.reduce((M,y)=>M+y,0)/m.length,v=new Set(n.filter(M=>kl(M,n)).map(Mo));return vo.map(M=>{let[y,w]=Pn[M],b=M%2===0?l/2:a/2,_=p(M).filter(R=>R.foot<.5).map(R=>R.off),S=_.length>0?Math.max(..._)-Math.min(..._):0;return(d?ms.street*(y*d[0]+w*d[1]):0)+ms.long*+(a>=l==(M%2===0))+ms.porch*Number(v.has(M))+ms.step*+(S>.6&&S<3)+(u?.length?ms.paved*Math.exp(-Qv([y*(b+2),w*(b+2)],u)/rp.paved):0)+(f?.length?ms.roadLand*Math.exp(-tM([y*b,w*b],[y,w],f)/rp.roadLand):0)+ms.gable*+(((x[M]??g)+(x[(M+2)%4]??g))/2-g>.25)})}function Vl(i,t,e="",n=hn(i)){if(i.tyyp!==10||!ps(i)||i.size[0]*i.size[2]<=Kv)return null;let s=qh(i,t,e);for(let r of[...vo].sort((o,a)=>(s[a]??0)-(s[o]??0))){let o=Gl(n,Pn[r]);if(o)return{side:r,bearing:ar(i,r),door:o}}return null}var sn=.36,Wl=Math.sqrt(1-sn*sn),ye=.42,eM=12.2;function dp(i){let[t,e,n]=i.size;return Math.max(eM,Math.hypot(t,n)/2/.68,e/.86)}var Yh=i=>Math.sqrt(1-i*i)+sn;function nM(i,t,e,n,s){let[r,o,a]=i,[l,c]=[Math.cos(n),Math.sin(n)];return[[-1,-1],[1,-1],[1,1],[-1,1]].every(([h=0,d=0])=>{let[u,f]=[h*r/2,d*a/2],p=Math.hypot(t+u*l+f*c,e-u*c+f*l)/s;return p<.9&&o/s<Yh(p)-.04})}function iM(i,t){let e=(n,s)=>{let[r,o,a]=[n.x-s.x,n.y-s.y,s.northDeg*Math.PI/180],[l,c]=[Math.cos(a),Math.sin(a)];return Math.abs(r*l+o*c)<s.size[0]/2&&Math.abs(o*l-r*c)<s.size[2]/2};return e(i,t)||e(t,i)}function Xl(i){let[t,e]=[Math.cos(i),Math.sin(i)];return[Math.sin(ye)*t-Math.cos(ye)*e,Math.sin(ye)*e+Math.cos(ye)*t]}function Kh(i,t=null){let e=i.size[2]>i.size[0]?90:0,n=hn(i),s=r=>{let[o,a]=Xl(-r*Math.PI/180),l=Vh(n,t,o,a);return l?l.nx*o+l.nz*a:0};return s(e)<0&&s(e+180)>0?e+180:e}function pp(i,t,e){if(e===void 0)return Kh(i,t);let n=t&&Oi(hn(i),t);return(n?Mo(n):cp(i,e))*90}var mp=i=>Vh(hn(i),null,...Xl(-Kh(i)*Math.PI/180));function gp(i,t,e,n=Kh(i)){let s=(i.northDeg+n)*Math.PI/180,[r,o]=[Math.cos(s),Math.sin(s)],a=[{building:i,x:0,z:0,turn:-n*Math.PI/180}];for(let l of t){if(l===i||l.etak!==""&&l.etak===i.etak||iM(l,i))continue;let[c,h]=[l.x-i.x,l.y-i.y],d=c*r+h*o,u=c*o-h*r,f=l.northDeg*Math.PI/180-s;nM(l.size,d,u,f,e)&&a.push({building:l,x:d,z:u,turn:f})}return a}var $h=3;function ni(i,t,e,n,s){if(t){let r=(o,a)=>{let{out:l,aside:c}=yo(o,e,n);return l>-s&&l<a&&c<s+.8};if(r(t,1/0)||t.others?.some(o=>r(o,$h+s)))return!1}return i.every(r=>{let[o,a]=[e-r.x,n-r.z],[l,c]=[Math.cos(r.turn),Math.sin(r.turn)];return Math.abs(o*l-a*c)>r.building.size[0]/2+s||Math.abs(o*c+a*l)>r.building.size[2]/2+s})}var ql=(i,t,e,n)=>i.every(s=>Math.hypot(s.x-t,s.z-e)>n*.8+s.height*.23);function Yl(i,t,e,n=[],s=1,r=[]){for(let[o,a,...l]of[[.74,.66,-.62,.62,-.45,.45,-.8,.8],[.74,.66,-1,1,-.25,.25,-1.2,1.2],[.56,.48,-.5,.5,-.8,.8,-1.1,1.1]])for(let[c,h]of l.flatMap(d=>[[d,o],[d,a]])){let[d,u]=[h*t*Math.sin(ye+c),h*t*Math.cos(ye+c)];if(ni(i,e,d,u,s)&&ql(r,d,u,s)&&n.every(f=>Math.hypot(f.x-d,f.z-u)>s+(f.gap??1)+1.5))return{x:d,z:u}}return null}var xp=i=>i*.24+.8;function sM(i,t,e,n){let[s]=t;if(!s)return[];let r=s.building.northDeg*Math.PI/180-s.turn,[o,a]=[Math.cos(r),Math.sin(r)];return i.flatMap(({east:l,north:c,height:h})=>{let[d,u]=[l*o+c*a,l*a-c*o],f=Math.hypot(d,u)/e,p=d*Math.sin(ye)+u*Math.cos(ye),x=d*Math.cos(ye)-u*Math.sin(ye);if(f>.88||p>0&&Math.abs(x)<e*.6)return[];let m=Math.min(h,e*.72,(Yh(f)-.08)*e),g=v=>f+v*.27/e<Math.sqrt(1-Math.min(0,v*.12/e-sn)**2)-.01;for(;m>2&&!(g(m)&&ni(t,n,d,u,xp(m)));)m*=.85;return m>2?[{x:d,z:u,height:m}]:[]})}function _p(i,t,e,n,s,r=[]){if(!e)return null;for(let o of[1.7,2.6,3.6])for(let a of[s+.9,-s-.9,s+2,-s-2]){let[l,c]=[e.x+e.nx*o+e.nz*a,e.z+e.nz*o-e.nx*a];if(Math.hypot(l,c)<t*.78&&ni(i,e,l,c,s)&&ql(r,l,c,s)&&n.every(h=>Math.hypot(h.x-l,h.z-c)>s+(h.gap??1)))return{x:l,z:c}}return null}function yp(i,t,e=null,n=null){let s=Se(`trees ${i[0]?.building.etak??""}`),r=n?4:Math.max(5,15-i.length),o=n?sM(n,i,t,e):[];for(let a=0;a<400&&o.length<r;a++){let l=s()*Math.PI*2,c=t*(.45+.42*s()),[h,d]=[c*Math.cos(l),c*Math.sin(l)],u=Math.min(t*.42,5+6*s())*(.8+.4*s()),f=h*Math.sin(ye)+d*Math.cos(ye),p=h*Math.cos(ye)-d*Math.sin(ye);f>-t*.15&&Math.abs(p)<t*.6||u/t>Yh(c/t)-.08||ni(i,e,h,d,xp(u))&&o.every(x=>Math.hypot(x.x-h,x.z-d)>(x.height+u)*.17)&&o.push({x:h,z:d,height:u})}return o}var Pe=-.8,vp={plain:512,penned:438};function rM(i,t){return cn(1024,192,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,1024,192),e.strokeStyle="rgba(60,34,8,0.75)",e.lineWidth=4,e.strokeRect(18,18,988,156),e.textAlign="center",e.textBaseline="middle";let n=t?vp.penned:vp.plain,s=104,r=()=>`400 ${String(s)}px 'Libre Caslon Text', Georgia, serif`;for(e.font=r();e.measureText(i).width>760&&s>40;)s-=4,e.font=r();let o=i;for(let a=[...i];e.measureText(o).width>760;o=`${a.join("").trim()}\u2026`)a.pop();e.fillStyle="rgba(255,244,214,0.9)",e.fillText(o,n,105),e.fillStyle="#1f0f02",e.fillText(o,n,102),t&&(e.shadowColor="rgba(255,244,214,0.9)",e.shadowOffsetY=4,e.fillStyle="#23160a",e.beginPath(),e.arc(912,96,54,0,Math.PI*2),e.fill(),e.shadowColor="transparent",e.strokeStyle="#ffffff",e.lineJoin=e.lineCap="round",e.lineWidth=2,e.translate(878,62),e.scale(2.8,2.8),e.stroke(new Path2D("M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19zM14.5 6.5l3 3")))})}var oM=[[0,Pe],[.99,Pe],[1.015,Pe+.01],[1.02,Pe+.03],[1.015,Pe+.055],[.985,Pe+.07],[.965,Pe+.085],[.962,Pe+.11],[.955,Pe+.2],[.94,Pe+.28],[.935,Pe+.315],[.95,Pe+.335],[.972,Pe+.35],[.978,Pe+.37],[.972,Pe+.392],[.95,-sn-.03],[.9,-sn-.025],[0,-sn-.035]];function Mp(i,t,e){let n=new Zs({color:"#94401f",map:t,roughness:.42,clearcoat:.9,clearcoatRoughness:.12,envMapIntensity:1.5}),s=new se(new $r(oM.map(([p,x])=>new ut(p,x)),128),n);i.add(s);let r=new se(new rs(0,.985,64),new Oe({color:"#0b0709"}));r.rotation.x=Math.PI/2,r.position.y=Pe-.002,i.add(r);let o=new se(new Fn(.944,.013,14,128),new _e({color:"#d9a441",roughness:.26,metalness:1,envMapIntensity:2.4}));o.rotation.x=Math.PI/2,o.position.y=-sn-.018,i.add(o);let a=new _e({color:"#f0c468",roughness:.42,metalness:.5,envMapIntensity:3.2}),l=.5,c=new se(new en(.952,.974,.18,48,1,!0,-l,2*l),a);c.position.y=Pe+.195,c.rotation.y=ye,i.add(c);let h="",d=!0,u=()=>{a.map?.dispose(),a.map=rM(h,d),a.needsUpdate=!0};return document.fonts.load("400 100px 'Libre Caslon Text'","Sinu aadress \u0161\u017E").then(()=>{h&&(u(),e())},()=>{}),{body:s,plate:c,write:(p,x=!0)=>{p===h&&x===d||(h=p,d=x,u())}}}function Sp(i,t,e){let n=t.clone();n.repeat.set(4.7,8);let s=(r,o,a,l,c)=>{let h=new se(new fn(r,o),c);return h.rotation.x=-Math.PI/2,h.position.set(0,Pe+a,l),h.receiveShadow=!0,h.renderOrder=-2,i.add(h),h};s(30,20,0,8.2,new Zs({color:"#5e4335",map:n,roughness:.6,clearcoat:.35,clearcoatRoughness:.45,envMapIntensity:.9})),s(4.2,4.2,.002,0,new Oe({color:"#000000",map:e,transparent:!0,opacity:.95,depthWrite:!1})).renderOrder=1}var Zh={least:2,most:20},bp={usual:4,said:3};var Kl=(i,{x:t,z:e})=>t*Pn[i][1]-e*Pn[i][0];function Jh(i,t,e,n=!1){let{from:s,to:r}=Ep(i,t,e,n);return Math.min(Zh.most,Math.max(0,Math.floor((r-s)/bp.usual)))}function So(i,t,e,n,s=!1){let{side:r,from:o,to:a}=Ep(i,t,e,s),l=Math.min(n,Zh.most,Math.floor((a-o)/bp.said+1e-6));return l>=Zh.least?{side:r,from:o,to:a,count:l}:null}function Ep({size:[i,,t]},e,n,s){let r=n%2===(i>=t?0:1)?n:(n+(s?3:1))%4,[o,a]=Pn[r],l=e.filter(c=>c.nx*o+c.nz*a>.94&&c.foot<.5).flatMap(c=>[c.from,c.to].map(h=>Kl(r,{x:c.off*c.nx+h*c.nz,z:c.off*c.nz-h*c.nx})));return{side:r,from:Math.min(...l),to:Math.max(...l)}}var gs=(i,t)=>Math.min(i.count-1,Math.max(0,Math.floor((Kl(i.side,t)-i.from)/(i.to-i.from)*i.count)));function $l(i,t,e,n=[]){let s=(t.to-t.from)/t.count,[r,o]=[t.from+e*s,t.from+(e+1)*s];return Gl(i,Pn[t.side],{others:n,within:a=>Kl(t.side,a)>r&&Kl(t.side,a)<o,middle:(r+o)/2})}function wp(i,t,e,n=0){let[s]=e,r=[];for(let o=0;o<t.count;o++){if(s&&o===gs(t,s))continue;let a=[...e,...r],l=$l(i,t,o,a);l&&r.push(n>l.width&&Oi([l.wall],l,n,a,!0)||l)}return r}function Tp(i,t,e,n,s=hn(i)){let r=Vl(i,t,e,s);if(!r)return null;let o=qh(i,t,e),a=(o[(r.side+3)%4]??0)>(o[(r.side+1)%4]??0),l=n<=Jh(i,s,r.side,a)?So(i,s,r.side,n,a):null;if(!l)return null;let c=$l(s,l,gs(l,r.door));return c?{side:l.side,bearing:ar(i,l.side),door:c}:r}function ki(i,t){let e=new Me;return e.setAttribute("position",new Jt(i,3)),t&&e.setAttribute("uv",new Jt(t,2)),e.computeVertexNormals(),e}function gi(i,t,e,n,s,r=!1){if(s.length===0)return null;let o=t(new Or(e,n,s.length)),a=new Ue;return a.rotation.order="YXZ",s.forEach((l,c)=>{a.position.set(...l.at),a.rotation.set(l.tip??0,l.turn??0,l.lean??0),a.scale.set(...l.size),a.updateMatrix(),o.setMatrixAt(c,a.matrix)}),o.castShadow=o.receiveShadow=r,i.add(o),o}function Zl(i,[t,e]){let n=[];for(let s of bn(i)){let[r,o]=_o(s)??[0,1];for(let a of[0,3,6])n.push((s[a]*o-(s[a+2]??0)*r)/t,(s[a+1]??0)/e)}return ki(i,n)}var Ap=["curtains","star","candles","plant","cat"];function Jl(i){return i<.5?"curtains":i<.68?"star":i<.84?"candles":i<.95?"plant":"cat"}function Rp(i){let[t,e]=[184,240];return cn(t,e,n=>{let s=Se(i),r=n.createRadialGradient(t*.55,e*.42,8,t*.5,e*.5,e*.72);r.addColorStop(0,"#fff0b8"),r.addColorStop(.35,"#ffcb62"),r.addColorStop(1,"#c8691c"),n.fillStyle=r,n.fillRect(0,0,t,e);let o="#5a2608";if(i==="star"){n.fillStyle="#fff6d8",n.strokeStyle="#d9481c",n.lineWidth=5,n.beginPath();for(let c=0;c<14;c++){let[h,d]=[c/14*Math.PI*2-Math.PI/2,c%2===0?54:24];n.lineTo(t/2+d*Math.cos(h),e*.4+d*Math.sin(h))}n.closePath(),n.fill(),n.stroke(),n.fillStyle=o,n.fillRect(t/2-1,0,2,e*.4-54)}if(i==="candles"){n.fillStyle=o,n.beginPath(),n.moveTo(18,e),n.lineTo(t/2,e*.62),n.lineTo(t-18,e),n.fill();for(let c=0;c<7;c++){let h=(c-3)/3,[d,u]=[t/2+h*68,e*.52+Math.abs(h)*e*.34];n.fillStyle=o,n.fillRect(d-3,u,6,22);let f=n.createRadialGradient(d,u-6,0,d,u-6,20);f.addColorStop(0,"#ffffff"),f.addColorStop(.3,"#fff3c0"),f.addColorStop(1,"rgba(255,220,130,0)"),n.fillStyle=f,n.fillRect(d-20,u-26,40,40)}}if(i==="plant"){n.strokeStyle="#3c3a12",n.lineWidth=7,n.lineCap="round";for(let c=0;c<11;c++){let h=-Math.PI/2+(c-5)*.27,d=62+s()*34;n.beginPath(),n.moveTo(t/2,e-46),n.quadraticCurveTo(t/2+d*.5*Math.cos(h),e-60+d*.8*Math.sin(h),t/2+d*Math.cos(h),e-46+d*Math.sin(h)+16),n.stroke()}n.fillStyle="#8a3414",n.fillRect(t/2-26,e-48,52,48)}if(i==="cat"){n.fillStyle="#26130a",n.beginPath(),n.ellipse(t*.5,e-38,38,58,0,0,Math.PI*2),n.ellipse(t*.5,e-108,27,25,0,0,Math.PI*2),n.fill();for(let c of[-1,1])n.beginPath(),n.moveTo(t*.5+c*26,e-112),n.lineTo(t*.5+c*23,e-148),n.lineTo(t*.5+c*5,e-128),n.fill();n.strokeStyle="#26130a",n.lineWidth=11,n.lineCap="round",n.beginPath(),n.moveTo(t*.68,e-14),n.quadraticCurveTo(t*.98,e-20,t*.88,e-66),n.stroke()}let a=i==="candles"?"214,96,64":i==="plant"?"236,214,170":"244,226,190";for(let c of[0,1]){let h=i==="curtains"?58:34;for(let d=0;d<h;d+=6){let u=c===0?d:t-d-6;n.fillStyle=`rgba(${a},${String(.55+.35*Math.abs(Math.sin(d*.42)))})`,n.fillRect(u,0,6,e)}}n.fillStyle=`rgba(${a},0.75)`,n.fillRect(0,0,t,24);let l=n.createLinearGradient(0,0,0,e);l.addColorStop(0,"rgba(90,30,0,0.38)"),l.addColorStop(.4,"rgba(90,30,0,0)"),n.fillStyle=l,n.fillRect(0,0,t,e)})}var lr={finish:null,cover:null,thatch:!1,floors:null,year:null,townHeat:!1};var jh=i=>i==="double"?1.5:1.1;function Cp(i,t,e,n,s,r,o,a,l=!0){let c=l?s.lit:s.dark,h=s.paint(e),d=s.shade(e),u=i.width,[f,p]=[u/4,u/2-.29],x=(w,...b)=>{r(s.box,w,b.map(([_,S,R,C=0,L=.13])=>o(i,[_,S,.05],L,R,C)))};x(n,[u+.32,2.42,1.35,0,.06]),x(h,[u,2.1,1.25,0,.11]),t==="panel"?(x(c,[.72,.5,1.92]),x(d,[.34,.8,.98,-.24],[.34,.8,.98,.24],[.05,.5,1.92,0,.15])):t==="plank"?(x(d,...[-.36,-.18,0,.18,.36].map(w=>[.03,2.05,1.25,w])),x(s.iron,[.75,.09,1.95,-.14,.15],[.75,.09,.55,-.14,.15])):t==="glazed"?(x(c,[.7,1.35,1.5]),x(h,[.06,1.35,1.5,0,.15],[.7,.06,1.28,0,.15],[.7,.06,1.74,0,.15])):t==="modern"?(x(c,[.16,1.75,1.28,.27]),x(s.steel,[.05,1.2,1.25,-.4,.18])):(x(c,[p,.8,1.72,-f],[p,.8,1.72,f]),x(d,[.05,2.1,1.25],[p,.6,.72,-f],[p,.6,.72,f])),t!=="modern"&&r(s.ball,s.brass,[o(i,[.05,.05,.05],.18,1.18,t==="double"?.1:.45)]);let m=u/2+.5;r(s.box,c,[o(i,[.16,.26,.16],.2,1.9,m)]);let[g,v]=[o(i,[u+.8,.2,1.1],.55,.1),o(i,[u+.7,.1,1],.5,2.68)];r(s.box,s.edge,a?[g,v]:[g],!0);let[M,y]=[o(i,[u+.8,.05,.4],.92,.22),o(i,[u+.76,.2,1.06],.52,2.82)];r(s.box,s.snow,a?[y,M]:[M],!0),l&&(r(s.square,s.glow,[o(i,[3,3,1],.35,1.9,m)]),r(s.square,s.pool,[{at:[i.x+i.nx*1.8,.17,i.z+i.nz*1.8],size:[5,5,1],tip:-Math.PI/2}]))}var Qh=["wood","upright","log","plaster","brick","stone"],tu=["panel","plank","glazed","modern","double"];var eu=["#f4efe4","#383e42","#8d9296","#5f412c","#3c5a45","#8e3328","#1f2124"],nu=["#b23a2e","#2f5a41","#33557f","#6b4630","#efe9dc","#2b2e36"];function jl(i,t,e){let n=Se(`style ${i.etak}`),[s,r,o,a,l]=[n(),n(),n(),n(),n()],c=t.year??1950,h=c<1945,d=ps(i),u=t.finish??(d?"wood":"plaster"),f=t.thatch?.7:c<1925?.25:0,p=u!=="wood"?u:s<f?"log":s>.6?"upright":"wood",x=d?h?t.thatch||r<.35?"plank":"panel":c<1992?r<.5?"panel":"glazed":"modern":"double",m=c>=1992?[5,5,3,4,0]:[0,0,1,2,3,1],g=c>=2004?[1,1,1,0,6]:c>=1992?[0,0,3,1]:[0];return{wall:e.wall??Qh.indexOf(p),panes:e.panes??zl.indexOf(Hl(t.year)),door:e.door??tu.indexOf(x),paint:e.paint??m[Math.floor(o*m.length)]??0,frame:e.frame??g[Math.floor(l*g.length)]??0,chimney:c>=1992?"pipe":a<.35?"white":"brick"}}var iu={wood:[3.2,1.2],upright:[3.2,2.4],log:[3.6,1.35],brick:[2,1.2],plaster:[4,4],stone:[3,3],limestone:[7,3.2]};function aM(i,t,e){let n=[],s=[],r=[],o=[];for(let a of bn(i)){let[l,c,h,d,u,f]=[a[3]-a[0],a[4]-a[1],a[5]-a[2],a[6]-a[0],a[7]-a[1],a[8]-a[2]],p=[c*f-h*u,h*d-l*f,l*u-c*d];Math.abs(p[1])/Math.hypot(...p)>.5?n.push(...a.map((x,m)=>m%3===1?x+e:x)):o.push(...a)}for(let[a,l,c,h,d,u]of t){if(Math.abs(d-l)>1.7*Math.hypot(h-a,u-c))continue;s.push(a,l,c,h,d,u,h,d+e,u,a,l,c,h,d+e,u,a,l+e,c);let f=Math.hypot(h-a,u-c)||1,[p,x]=[(u-c)/f,-(h-a)/f];p*(a+h)+x*(c+u)<0&&([p,x]=[-p,-x]);let[m,g]=[[p*.95,-.3,x*.95],[p*.35,.94,x*.35]];r.push(...m,...m,...g,...m,...g,...g)}return{snow:n,rim:s,bend:r,steep:o}}function su(i,t,e,n){let s=ep(t),{tris:r,edges:o}=ip(t,s,.05,.3),a=[...t,...r],{snow:l,rim:c,bend:h,steep:d}=aM(a,[...o,...s],e);if(l.length>0&&i(ki(l),n.snow),c.length>0){let u=ki(c);u.setAttribute("normal",new Jt(h,3)),i(u,n.snow)}return i(ki(a.map((u,f)=>f%3===1?u-.05:u)),n.boards),d.length>0&&i(ki(d),n.steep),o}var lM=new Vt;function ru(i,{keep:t}){let e=new Ce;e.position.set(i.x,0,i.z),e.rotation.y=i.turn;let[n,s]=[Math.cos(i.turn),Math.sin(i.turn)],r=(f,p)=>[i.x+f*n+p*s,i.z-f*s+p*n],o=(f,p)=>{let x=new se(t(f),p);return x.castShadow=x.receiveShadow=!0,e.add(x),x},a=(f,p,x,m=!1)=>gi(e,t,f,p,x,m),l=(f,p,x,m=0,g=0)=>({at:[f.x+f.nx*x+f.nz*g,f.y+m,f.z+f.nz*x-f.nx*g],size:p,turn:Math.atan2(f.nx,f.nz)}),c=-1,h=[];return{group:e,ct:n,st:s,toScene:r,solid:o,put:a,on:l,lamplight:(f,p,x,m)=>{let g=a(f,p,m);g&&h.push({mesh:g,at:x.map(v=>v.at)})},light:f=>{if(f!==c){c=f;for(let{mesh:p,at:x}of h)x.forEach((m,g)=>{p.setColorAt(g,lM.setScalar(Math.min(1,Math.max(0,(f*1.12-m)/.12))*.93+.07))}),p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}}}function ou({put:i,on:t,lamplight:e},n,s,r,o,a){let[l,c]=[a.width-.13,a.height-.15],h=a.posts.length===1&&a.posts[0]?(a.posts[0]+.5)*l:l,d=f=>t(f,[h,c,.05],.08,0,(h-l)/2);i(n.box,s,r.flatMap(f=>[t(f,[l+.28,c+.3,.1],.03),...a.posts.map(p=>t(f,[.07,c,.1],.08,0,p*l)),...a.rails.map(p=>t(f,[l,.07,.1],.08,p*c))])),i(n.box,n.dark,r.filter(f=>!f.lit).map(f=>t(f,[l,c,.05],.08)));for(let f of Ap){let p=o.filter(x=>x.pane===f);e(n.box,n.pane(f),p,p.map(({w:x})=>d(x)))}h<l&&e(n.box,n.pane("curtains"),o,o.map(({w:f})=>t(f,[l-h,c,.05],.08,0,h/2))),i(n.box,n.snow,r.map(f=>t(f,[l+.38,.13,.26],.13,-c/2-.17))),e(n.square,n.glow,o,o.map(({w:f})=>t(f,[4.2,4.2,1],.3)));let u=o.filter(({w:f})=>f.ground);e(n.square,n.pool,u,u.map(({w:f})=>({at:[f.x+f.nx*1.7,.16,f.z+f.nz*1.7],size:[5.4,5.4,1],tip:-Math.PI/2})))}function au(i,t,e,n,s=!0,r=Hi,o={building:i.building,posts:[],beams:[]},{homes:a=0,rowLeft:l,lit:c}={}){let{building:h,posts:d,beams:u}=o,{keep:f}=n,p=ru(i,n),{group:x,ct:m,st:g,toScene:v,solid:M,put:y,on:w}=p,b=ps(h),_=jl(h,t,r.style),S=Qh[_.wall]??"wood",R=n.paint(eu[_.frame]??eu[0]),C=f(new _e({color:e,map:n.finish(S),envMapIntensity:.6,roughness:.92,side:Fe})),L=M(Zl(h.walls,iu[S]),C);h.sokkel.length>0&&M(ki(h.sokkel),n.edge),h.fascia.length>0&&M(ki(h.fascia),n.edge);let U=su(M,h.roofs,b?.24:.35,n),H=hn(h),A=[{kind:_.door,paint:_.paint},...r.doors].map(q=>({kind:tu[q.kind]??"panel",paint:nu[q.paint]??nu[0]})),G=s?Wh(H,r,...Xl(i.turn),A.map(q=>jh(q.kind))):[],X=s?So(i.building,H,(Math.round(-i.turn*2/Math.PI)%4+4)%4,a,l):null,z=[...G,...X?wp(H,X,Fi(G),A[0]&&jh(A[0].kind)):[]],[lt,...K]=Fi(z),tt={...zl[_.panes]??Bi,step:Hl(t.year).step},k=h===i.building?H:hn(i.building),ft=qd(Xd(k),t.floors),At=s&&h.etak===Ul;At&&x.add(xo.group);let Z=At?[]:Qd(h,H,ft,Fi(z),tt,r,k),[gt]=z,xt=c==="home"&&X&&gt?q=>gs(X,q)===gs(X,gt):null,Dt=q=>Array.isArray(c)&&c.some(rt=>zi(rt,q,.6,.6)),St=xt??(Z.some(Dt)?Dt:null),Lt=St?Z.map(q=>({...q,lit:St(q)})):Z,re=Lt.filter(q=>q.lit).map(q=>{let rt=Se(`light ${h.etak} ${[q.x,q.y,q.z].map(at=>at.toFixed(1)).join(" ")}`);return{w:q,pane:s?Jl(rt()):"curtains",at:rt()}});if(ou(p,n,R,Lt,re,tt),(S==="wood"||S==="upright")&&y(n.box,R,tp(H).map(q=>w(q,[.2,q.height,.08],.03,q.height/2)),!0),y(n.box,R,d.map(([q,rt,at])=>({at:[q,rt/2,at],size:[.16,rt,.16]})),!0),y(n.box,R,u.map(({a:q,b:rt,nx:at,nz:Ot,length:mt})=>({at:[(q[0]+rt[0])/2-at*.1,(q[1]+rt[1])/2-.16,(q[2]+rt[2])/2-Ot*.1],size:[Math.hypot(mt,rt[1]-q[1]),.3,.12],turn:Math.atan2(at,Ot),lean:Math.atan2(rt[1]-q[1],mt)})),!0),s&&b){let q=Se(`ice ${h.etak}`);y(n.cone,n.ice,Xh(U,.42).filter(()=>q()<.55).map(([rt,at,Ot])=>{let mt=.18+.5*q()**2;return{at:[rt,at-.16-mt/2,Ot],size:[.05,mt,.05],tip:Math.PI}})),y(n.bead,n.bulb,Xh(U,.95).map(([rt,at,Ot])=>({at:[rt,at-.1,Ot],size:[.085,.085,.085]})))}z.forEach((q,rt)=>{let[at,Ot]=[A[rt]??A[0],rt>=G.length];if(!q||!at||(Cp(q,at.kind,at.paint,at.kind==="modern"&&_.frame===0?n.edge:R,n,y,w,rt===0||Ot,!Ot||!xt),rt>0||at.kind==="modern"))return;let mt=new se(f(new Fn(.2,.065,8,20)),n.green);mt.position.set(q.x+q.nx*.2,1.38,q.z+q.nz*.2),mt.rotation.y=Math.atan2(q.nx,q.nz),x.add(mt)});let Nt=s?sp(h,t):null;if(Nt){let[q,rt,at]=Nt;_.chimney==="pipe"?(y(n.box,n.steel,[{at:[q,rt,at],size:[.34,2,.34]},{at:[q,rt+1.08,at],size:[.56,.06,.56]}],!0),y(n.box,n.snow,[{at:[q,rt+1.15,at],size:[.5,.1,.5]}],!0)):(y(n.box,_.chimney==="white"?n.white:n.brick,[{at:[q,rt,at],size:[.75,2.2,.75]}],!0),y(n.box,n.brick,[{at:[q,rt+.92,at],size:[.88,.16,.88]}],!0),y(n.box,n.snow,[{at:[q,rt+1.17,at],size:[.9,.18,.9]}],!0))}let Pt=q=>{let[rt,at]=v(q.x,q.z);return{x:rt,z:at,nx:q.nx*m+q.nz*g,nz:-q.nx*g+q.nz*m}},Xt=new Map,[it,pt]=Nt?v(Nt[0],Nt[2]):[0,0];return{group:x,shell:L,fittings:{walls:H,doors:z,windows:Lt,storey:ft,kind:tt,row:X},style:_,smoke:Nt&&[it,Nt[1]+1.3,pt],door:lt?{...Pt(lt),others:K.map(Pt)}:null,mark(q){for(let[Zt,Qt]of Xt)Qt&&(Qt.visible=Zt===q);let rt=q===null?null:z[q];if(q===null||!rt||Xt.has(q))return;let[at,Ot,mt]=[rt.width+.62,2.62,.09];Xt.set(q,y(n.box,n.mark,[w(rt,[at,mt,mt],.2,Ot),w(rt,[at,mt,mt],.2,.3),w(rt,[mt,Ot-.3,mt],.2,(Ot+.3)/2,at/2),w(rt,[mt,Ot-.3,mt],.2,(Ot+.3)/2,-at/2)]))},light:p.light,paint(q){C.color.set(q)}}}var Pp=["#cdbda9","#b9b4ab","#c9b48f","#a9a49f","#b8a291"];function Ip(i,t){let e=Pp[Math.floor(Se(`neighbour ${i.building.etak}`)()*Pp.length)]??"#cdbda9";return au(i,lr,e,t,!1).group}var Lp={men:1,dog:!1,cat:!1,car:!1,sledge:!1};function tc(){let i=new Ce;return{g:i,add(t,e,n,s,r=0,o=0){let a=new se(t,e);a.position.set(...n),a.scale.set(...s),a.rotation.set(r,0,o),a.castShadow=!0,i.add(a)}}}function cM(i){let{g:t,add:e}=tc(),[n,s]=[i.paint("#b9823f"),i.paint("#7a4c22")];e(i.ball,n,[0,.42,-.14],[.3,.42,.36],-.42),e(i.ball,i.white,[0,.55,.1],[.19,.3,.17],-.2),e(i.ball,n,[0,1.02,.14],[.26,.25,.27]),e(i.ball,i.white,[0,.95,.38],[.13,.11,.19]),e(i.ball,i.iron,[0,1,.56],[.055,.045,.045]),e(i.ball,i.scarf,[0,.87,.5],[.05,.075,.03],.3),e(i.keep(new Fn(.19,.045,8,18)),i.scarf,[0,.8,.09],[1,1,1],Math.PI/2-.25),e(i.ball,n,[.12,.62,-.52],[.07,.3,.07],-.7,-.35);for(let r of[-1,1])e(i.ball,s,[r*.25,1,.08],[.07,.21,.13],0,r*.2),e(i.ball,i.iron,[r*.1,1.1,.36],[.034,.038,.03]),e(i.ball,n,[r*.13,.28,.16],[.075,.3,.085]),e(i.ball,i.white,[r*.13,.06,.23],[.09,.07,.13]),e(i.ball,n,[r*.27,.16,0],[.13,.17,.27]);return t}function hM(i){let{g:t,add:e}=tc(),n=i.paint("#59565c");e(i.ball,n,[0,.32,-.08],[.2,.34,.25],-.3),e(i.ball,i.white,[0,.4,.09],[.12,.2,.11],-.2),e(i.ball,n,[0,.76,.1],[.21,.185,.19]),e(i.ball,i.white,[0,.7,.26],[.085,.06,.06]),e(i.ball,i.scarf,[0,.725,.32],[.022,.016,.016]);let s=new Ai([[.1,.08,-.28],[.3,.2,-.38],[.38,.55,-.34],[.3,.85,-.3]].map(([r,o,a])=>new N(r,o,a)));e(i.keep(new os(s,14,.05,7)),n,[0,0,0],[1,1,1]);for(let r of[-1,1])e(i.cone,n,[r*.12,.97,.08],[.075,.17,.055],0,-r*.2),e(i.ball,i.brass,[r*.08,.79,.265],[.034,.036,.024]),e(i.ball,i.white,[r*.08,.05,.18],[.06,.05,.09]);return t}function Ql(i,t,e,n){let s=new Ri(t.map(([o,a])=>new ut(o,a))),r=new ss(s,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:3});return i.keep(r.translate(0,0,-(e/2-n)))}function uM(i){let{g:t,add:e}=tc(),n=[1,1,1],s=i.keep(new _e({color:"#b0392c",roughness:.32,metalness:.25,envMapIntensity:1.2}));e(Ql(i,[[-1.95,.42],[-1.95,.95],[-1.75,1],[.75,.98],[1.75,.84],[1.95,.7],[1.95,.42]],1.72,.1),s,[0,0,0],n),e(Ql(i,[[-1.72,1],[-1.45,1.48],[.05,1.5],[.78,1]],1.5,.08),i.dark,[0,0,0],n),e(Ql(i,[[-1.45,1.52],[-1.38,1.6],[0,1.6],[.1,1.52]],1.46,.09),i.snow,[0,.03,0],n),e(Ql(i,[[.95,.99],[1,1.04],[1.6,.94],[1.62,.89]],1.4,.04),i.snow,[0,.02,0],n);let r=i.keep(new en(.34,.34,.22,18));for(let o of[-.78,.78]){for(let a of[-1.22,1.2])e(r,i.iron,[a,.34,o],n,Math.PI/2),e(r,i.steel,[a,.34,o*1.02],[.55,1.02,.55],Math.PI/2);e(i.ball,i.lit,[2,.72,o*.72],[.06,.09,.16]),e(i.ball,i.scarf,[-2.02,.8,o*.78],[.05,.09,.13])}return t}function fM(i){let{g:t,add:e}=tc(),[n,s]=[i.paint("#c08a4e"),i.scarf],r=new Ai([[-.75,.05],[.4,.05],[.72,.16],[.8,.4],[.62,.52]].map(([l=0,c=0])=>new N(l,c,0))),o=i.keep(new os(r,24,.04,6));for(let l of[-.27,.27]){e(o,s,[0,0,l],[1,1,1]);for(let c of[-.5,.3])e(i.box,n,[c,.2,l],[.06,.3,.05])}for(let l of[-.26,-.09,.09,.26])e(i.box,n,[-.08,.37,l],[1.3,.05,.13]);let a=new Ai([[.62,.5,-.27],[1,.15,-.15],[1.15,.06,.05],[1,.15,.2],[.62,.5,.27]].map(([l,c,h])=>new N(l,c,h)));return e(i.keep(new os(a,20,.018,5)),i.iron,[0,0,0],[1,1,1]),t}var Dp={car:{make:uM,scale:1,gap:1.9,turn:-.35},dog:{make:cM,scale:1.45,gap:.8,turn:.35},cat:{make:hM,scale:1.5,gap:.7,turn:-.4},sledge:{make:fM,scale:1.5,gap:1,turn:.5}};function Np(i){let[t,e]=[i.getMonth(),i.getDate()];return t===11&&e>=30?"before":t===0&&e<=5?"after":null}var Up=`uniform float time; uniform float level; varying vec3 vN; varying vec3 vP;
float rnd(float n) { return fract(sin(n * 91.345) * 47453.5453); }
vec3 shell(vec2 p, float i) {
  float every = 2.2 + 0.35 * i;
  float turn = time / every + i * 0.37;
  float t = fract(turn) * every; float n = floor(turn) * 7.0 + i * 13.0;
  vec2 at = vec2(-0.7 + 1.4 * fract(i * 0.618) + 0.3 * (rnd(n) - 0.5), 0.36 + 0.30 * rnd(n + 1.0));
  float hue = rnd(n + 2.0);
  vec3 c = hue < 0.3 ? vec3(1.0, 0.66, 0.22) : hue < 0.52 ? vec3(1.0, 0.20, 0.26) : hue < 0.74 ? vec3(0.30, 0.62, 1.0) : hue < 0.88 ? vec3(0.28, 1.0, 0.55) : vec3(0.95, 0.40, 1.0);
  // it climbs first, a spark with a short tail
  float up = 0.5;
  if (t < up) {
    vec2 q = p - vec2(at.x, mix(-0.1, at.y, 1.0 - (1.0 - t / up) * (1.0 - t / up)));
    float tail = smoothstep(-0.16, 0.0, q.y) * step(q.y, 0.0);
    return vec3(1.0, 0.8, 0.5) * exp(-abs(q.x) * 260.0) * tail * 0.7;
  }
  t -= up;
  vec2 q = p - at + vec2(0.0, 0.07 * t * t);
  float d = length(q);
  // nothing of it is left, or none of it is here
  if (t > 1.7 || d > 0.55) return vec3(0.0);
  float fade = exp(-t * 1.35) * (1.0 - smoothstep(1.1, 1.7, t));
  float size = (0.26 + 0.14 * rnd(n + 4.0)) * (1.0 - exp(-t * 3.4));
  float turned = atan(q.y, q.x) + rnd(n) * 6.0;
  vec3 sum = c * 0.35 * exp(-t * 9.0) * exp(-d * d * 30.0);
  for (int k = 0; k < 3; k++) {
    float ring = float(k);
    float many = 22.0 - 6.0 * ring; float far = size * (1.0 - 0.31 * ring);
    float slot = 6.283 / many; float a = turned + ring * 0.4;
    float id = floor(a / slot);
    float off = a - (id + 0.5) * slot;
    // the same spark on both sides of where the angle starts again
    id = mod(id, many);
    vec2 s = vec2(d * cos(off) - far * (0.93 + 0.07 * rnd(id + n)), d * sin(off));
    // drawn out along its way while it is fast
    s.x *= s.x < 0.0 ? mix(0.16, 0.6, smoothstep(0.0, 1.2, t)) : 1.0;
    float flicker = 0.7 + 0.3 * sin(time * 31.0 + id * 5.0);
    sum += mix(c, vec3(1.0), 0.3 * exp(-t * 3.0)) * flicker * exp(-dot(s, s) * 16000.0) * 1.5;
    sum += c * exp(-dot(s, s) * 1500.0) * 0.28;
  }
  return sum * fade;
}
void main() {
  vec2 p = vec2(atan(vP.x, -vP.z), vP.y);
  vec3 c = vec3(0.0);
  for (int i = 0; i < 6; i++) c += shell(p, float(i));
  gl_FragColor = vec4(c * level * 2.0, 1.0);
}`;var ec=`varying vec3 vN; varying vec3 vP;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,dM=`uniform samplerCube room; varying vec3 vN; varying vec3 vP;
void main() {
  vec3 d = normalize(vP - cameraPosition);
  float b = dot(cameraPosition, d); float h = b * b - dot(cameraPosition, cameraPosition) + 1.0;
  vec3 front = cameraPosition + d * (-b - sqrt(max(h, 0.0)));
  vec3 a = refract(d, normalize(front), 1.0 / 1.33);
  vec3 back = front + a * (-2.0 * dot(front, a));
  vec3 o = refract(a, -normalize(back), 1.33);
  if (dot(o, o) < 0.01) o = reflect(a, -normalize(back));
  vec3 c = textureCube(room, o, 2.5).rgb;
  c = mix(c, vec3(0.035, 0.07, 0.17), 0.45) * 0.72 + vec3(0.02, 0.04, 0.10) * smoothstep(-0.4, 0.9, vP.y);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,pM=`uniform samplerCube room; varying vec3 vN; varying vec3 vP;
void main() {
  vec3 n = normalize(vN); vec3 d = normalize(vP - cameraPosition);
  float c = max(dot(n, -d), 0.0);
  float f = 0.035 + 0.965 * pow(1.0 - c, 5.0);
  vec3 r = reflect(d, n);
  vec3 seen = textureCube(room, r, 0.0).rgb;
  // at its very edge a ball bends all of the room into a thin line
  float edge = smoothstep(0.34, 0.0, c);
  vec3 bent = textureCube(room, vec3(-n.x, -n.y, -0.6), 1.0).rgb;
  float a = clamp(edge * 0.75 + max(max(seen.r, seen.g), seen.b) * f * 1.2, 0.0, 1.0);
  gl_FragColor = vec4((seen * f * 1.5 + bent * edge * 0.5) / max(a, 0.02), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,mM=`uniform float time; uniform float level; varying vec3 vN; varying vec3 vP;
float band(float a, float h, float shift, float speed) {
  float wave = 0.10 * sin(a * 3.0 + shift + time * speed) + 0.05 * sin(a * 7.0 - time * speed * 1.7 + shift);
  float foot = h - 0.18 - wave;
  float rays = 0.62 + 0.38 * sin(a * 34.0 + 5.0 * sin(a * 5.0 + time * 0.35) + shift);
  return smoothstep(0.0, 0.05, foot) * exp(-foot * (4.2 + 2.0 * rays)) * rays;
}
void main() {
  float a = atan(vP.x, -vP.z); float h = vP.y;
  float light = band(a, h, 0.0, 0.32) + band(a, h + 0.12, 2.1, 0.23) * 0.7;
  vec3 c = mix(vec3(0.10, 0.95, 0.50), vec3(0.45, 0.25, 0.95), clamp((h - 0.32) * 1.7, 0.0, 1.0));
  gl_FragColor = vec4(c * light * smoothstep(1.35, 0.3, abs(a)) * level * 0.75, 1.0);
}`,gM=`uniform float thick; uniform float warm; uniform float time; uniform bool still; varying vec3 vN; varying vec3 vP;
float rnd(vec2 n) { return fract(sin(dot(n, vec2(41.37, 289.13))) * 45758.5453); }
float flakes(vec2 p, float many, float speed, float big) {
  p.x += 0.035 * sin(p.y * 5.0 + time * 0.9 + many);
  vec2 q = p * many + vec2(time * speed * 0.22, time * speed);
  vec2 cell = floor(q);
  vec2 at = 0.22 + 0.56 * vec2(rnd(cell), rnd(cell + 17.0));
  float size = big * (0.45 + 0.55 * rnd(cell + 5.0));
  return smoothstep(size, size * 0.35, length(fract(q) - at)) * step(0.12, rnd(cell + 31.0));
}
/** The same without a sine, which phones are slow at: the powder asks for it a hundred times a pixel. */
float quick(vec2 n) { vec3 q = fract(n.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float soft(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(quick(i), quick(i + vec2(1.0, 0.0)), f.x), mix(quick(i + vec2(0.0, 1.0)), quick(i + 1.0), f.x), f.y);
}
float cloudy(vec2 p) {
  float sum = 0.0; float part = 0.57;
  for (int i = 0; i < 3; i++) { sum += part * soft(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; part *= 0.5; }
  return sum;
}
/** How far the water has turned. */
float turned(float gone) { return 5.2 * (1.0 - exp(-1.9 * gone)); }
/** Powder on the water's round, seen at the angle a: x how thick it is there, y how much light falls on it. */
vec2 powder(float a, float y, float gone) {
  a += turned(gone);
  vec2 q = vec2(a * 1.15, y * 3.0 - a * 0.5 - 1.6 * gone);
  q += 0.55 * vec2(cloudy(q * 0.9 + 5.0), cloudy(q * 0.9 + 11.0));
  float here = cloudy(q * 1.25);
  float edge = mix(-0.05, 0.80, smoothstep(0.08, 1.0, gone));
  float lit = clamp(0.42 + 3.2 * (here - cloudy(q * 1.25 + vec2(-0.10, 0.18))), 0.0, 1.0);
  return vec2(smoothstep(edge, edge + 0.40, here), lit);
}
/** The coarser snow that flies with it, drawn out by its speed. */
float flying(float a, float y, float gone) {
  a += 1.25 * turned(gone);
  float slow = 1.0 + 1.3 * (1.0 - smoothstep(0.0, 0.8, gone));
  float some = 0.0;
  for (int i = 0; i < 4; i++) {
    float k = float(i);
    vec2 q = vec2(a * (8.0 + 7.0 * k) / slow, y * (10.0 + 9.0 * k) - a * (3.4 - 0.8 * k) - gone * 6.0 + k * 7.3);
    vec2 cell = floor(q);
    float size = 0.07 + 0.19 * pow(rnd(cell + 9.0), 3.0);
    some += smoothstep(size, size * 0.3, length(fract(q) - 0.28 - 0.44 * vec2(rnd(cell + 1.0), rnd(cell + 23.0)))) * step(0.35, rnd(cell + 41.0));
  }
  return min(1.0, some);
}
void main() {
  // where the eye's ray passes the middle of the ball: flat, so that snow falls straight down
  vec3 d = normalize(vP - cameraPosition);
  vec3 off = cameraPosition - d * dot(cameraPosition, d);
  vec2 p = vec2(off.x, off.y);
  float gone = still ? 0.0 : 1.0 - thick;
  float torn = smoothstep(0.0, 0.26, gone);
  vec3 c = mix(vec3(0.075, 0.12, 0.27), vec3(0.02, 0.04, 0.115), smoothstep(-0.3, 0.8, p.y));
  // the drift, a hill of rounded shoulders
  float lumps = torn > 0.0 ? cloudy(p * vec2(4.0, 5.0) - vec2(0.0, gone * 9.0)) : 0.0;
  float top = 0.13 - 0.42 * p.x * p.x + 0.05 * sin(p.x * 4.3 + 0.9) + 0.018 * sin(p.x * 11.0) + torn * 0.9 * (lumps - 0.3);
  float deep = top - p.y;
  float drift = smoothstep(-0.008, 0.012 + 0.12 * torn, deep) * smoothstep(1.8 * torn - 0.12, 1.8 * torn + 0.04, deep + lumps * 0.8 + 0.08);
  vec3 snow = mix(vec3(0.50, 0.60, 0.86), vec3(0.10, 0.15, 0.32), smoothstep(0.0, 0.52, deep + 0.10 * p.x));
  snow *= 0.94 + 0.12 * rnd(floor(p * 190.0));
  // the light under it, seen best where the snow is thin
  vec2 l = p - vec2(0.0, -0.13);
  float near = exp(-dot(l, l) * 11.0);
  float wide = exp(-dot(l, l) * 5.0);
  c += vec3(0.75, 0.34, 0.09) * warm * wide * 0.5;
  snow = mix(snow, vec3(1.15, 0.56, 0.17), warm * near * 0.88);
  // and its chimney comes up out of it
  vec2 k = vec2(p.x - 0.13, p.y - (0.055 + 0.17 * smoothstep(0.1, 0.9, warm)));
  vec3 brick = vec3(0.24, 0.075, 0.05) * (0.75 + 0.35 * step(0.16, fract(k.y * 46.0))) * (k.x < 0.0 ? 1.0 : 0.62);
  brick = mix(brick, vec3(0.62, 0.70, 0.92), smoothstep(0.034, 0.040, k.y + 0.006 * cos(k.x * 55.0)));
  float stack = smoothstep(0.036, 0.032, abs(k.x)) * smoothstep(0.058, 0.052, k.y) * step(-0.2, k.y) * step(0.02, warm);
  c = mix(c, brick, stack * (1.0 - torn));
  c = mix(c, snow, drift);
  float fall = flakes(p, 24.0, 2.1, 0.15) * 0.55 + flakes(p + 3.1, 15.0, 1.9, 0.17) * 0.75 + (flakes(p + 7.7, 9.0, 1.7, 0.16) + flakes(p + 1.3, 5.5, 1.5, 0.13)) * 0.95;
  c = mix(c, vec3(0.80, 0.86, 1.0), min(1.0, fall) * (1.0 - 0.35 * drift));
  // the night goes while the powder is thickest, so nobody sees it go
  float hidden = still ? smoothstep(0.0, 1.0, thick) : 1.0 - smoothstep(0.14, 0.34, gone);
  if (gone > 0.0 && gone < 1.0) {
    float a = asin(clamp(p.x / sqrt(max(0.05, 1.0 - p.y * p.y)), -1.0, 1.0));
    // thrown up from the drift, it reaches the top of the ball in a third of a second
    float plume = 1.5 * soft(vec2(p.x * 3.4 + 2.0, gone * 5.0)) + 0.5 * soft(vec2(p.x * 11.0, p.y * 6.0 - gone * 30.0));
    float reach = smoothstep(0.0, 0.45, gone * 12.0 * (0.55 + 0.6 * plume) - 0.62 - p.y);
    float last = 1.0 - smoothstep(0.80, 1.0, gone);
    vec2 behind = powder(3.1416 - a, p.y, gone); vec2 before = powder(a, p.y, gone);
    for (int i = 0; i < 2; i++) {
      vec2 it = i == 0 ? behind : before;
      vec3 white = mix(vec3(0.055, 0.09, 0.23), vec3(0.52, 0.62, 0.92), it.y * it.y * 0.8 + it.y * 0.2) * (i == 0 ? 0.7 : 1.0);
      white = mix(white, vec3(1.15, 0.52, 0.15) * (0.35 + 0.65 * it.y), warm * wide * 0.75);
      float grains = flying(i == 0 ? 3.1416 - a : a, p.y, gone) * (i == 0 ? 0.6 : 0.95);
      white = mix(white, vec3(0.86, 0.91, 1.0), grains);
      float much = max(it.x * (i == 0 ? 0.8 : 0.94), grains * (1.0 - smoothstep(0.35, 0.9, gone))) * reach * last;
      float all = much + hidden * (1.0 - much);
      c = mix(c * hidden, white, much) / max(all, 0.001);
      hidden = all;
    }
  }
  gl_FragColor = vec4(c, hidden);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Op(i,t,e){let n=new Zn(1,96,64),s=(p,x,m)=>{let g=new se(p,x);return g.renderOrder=m,i.add(g),g},r={room:{value:t}};s(n,new ln({uniforms:r,side:Xe,depthWrite:!1,vertexShader:ec,fragmentShader:dM}),-1);let o=s(n,new ln({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:ec,fragmentShader:pM}),5),a={time:{value:0},level:{value:0}},l=p=>new ln({uniforms:a,transparent:!0,depthWrite:!1,side:Xe,blending:Jn,vertexShader:ec,fragmentShader:p}),[c,h]=[l(mM),l(Up)],d=s(new Zn(.97,64,48),c,0),u={thick:{value:1},warm:{value:0},time:{value:0},still:{value:e}},f=s(new Zn(.985,64,48,0,Math.PI*2,0,Math.acos(-sn)),new ln({uniforms:u,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:ec,fragmentShader:gM}),3.5);return{hit:p=>p.intersectObject(o).length>0,sky(p,x,m){d.material=m?h:c,a.level.value=p,a.time.value=x,d.visible=p>0},flurry(p,x,m,g){u.warm.value=x,u.time.value=m,u.thick.value=p,f.rotation.z=g,f.visible=p>.001}}}function xM(i,t,e){return cn(512,512,s=>{let r=256/(e*Wl);s.fillStyle="#ffffff",s.fillRect(0,0,512,512);let o=4e3;s.shadowOffsetX=o;for(let[a,l]of[[3.2,.5],[.9,.75]]){s.shadowColor=`rgba(38,56,104,${String(l)})`,s.shadowBlur=a*r;for(let c of i){let[h,,d]=c.building.size;s.save(),s.translate(512/2+c.x*r-o,512/2+c.z*r),s.rotate(-c.turn),s.fillRect(-h/2*r,-d/2*r,h*r,d*r),s.restore()}}s.shadowColor="rgba(38,56,104,0.6)";for(let a of t)s.shadowBlur=a.height*.16*r,s.beginPath(),s.arc(512/2+a.x*r-o,512/2+a.z*r,a.height*.15*r,0,Math.PI*2),s.fill()})}function _M(){let i=Se("grain"),t=cn(256,256,e=>{let n=e.createImageData(256,256);for(let s=0;s<n.data.length;s+=4){let r=110+i()*145;n.data[s]=n.data[s+1]=n.data[s+2]=r,n.data[s+3]=255}e.putImageData(n,0,0)});return t.colorSpace=kn,t.wrapS=t.wrapT=qn,t.repeat.set(9,9),t}var yM=null,Bp=()=>yM??={grain:_M(),spruces:[0,1,2].map(vM),needles:Dd(new _e({vertexColors:!0,roughness:.9,side:Fe,envMapIntensity:.5})),...MM(),leaves:Nd(),birch:new _e({color:"#8d8078",roughness:1}),bark:new _e({color:"#3a2a22",roughness:1}),trunk:new en(.5,.7,1,7)};function zp(i,t,e,n,s,r){let o=r(new rs(0,Wl*1.01,128,72)),a=Se(`snow ${n}`),[l,c,h]=[a()*6,a()*6,a()*6],d=o.attributes.position;if(d){for(let p=0;p<d.count;p++){let[x,m]=[d.getX(p),-d.getY(p)],g=Math.hypot(x,m)/Wl,v=Math.sin(x*5+l)*Math.sin(m*4.2+c)+.5*Math.sin((x-m)*8+h),M=0;for(let w of i){let[b,_]=[x*e-w.x,m*e-w.z],[S,R]=[Math.cos(w.turn),Math.sin(w.turn)],[C,,L]=w.building.size,U=Math.hypot(Math.max(0,Math.abs(b*S-_*R)-C/2),Math.max(0,Math.abs(b*R+_*S)-L/2));M=Math.max(M,.28*Math.exp(-U/.7))}let y=v*.02*Math.max(0,g-.4)+M/e+.05*Math.max(0,g-.86)+.0015;if(s){let w=(b,_)=>{let{out:S,aside:R}=yo(b,x*e,m*e);S>0&&(y=Math.min(y,(.1+(Math.max(0,R-1.1)+Math.max(0,S-_))*.4)/e))};w(s,1/0),s.others?.forEach(b=>{w(b,$h-1)})}d.setZ(p,y),g>.995&&d.setZ(p,-.04)}o.computeVertexNormals()}let u=r(xM(i,t,e)),f=new se(o,r(Nl(new _e({color:"#f1f5ff",map:u,bumpMap:Bp().grain,bumpScale:.6,roughness:.72,envMapIntensity:.55}),Oh,9)));return f.scale.setScalar(e),f.rotation.x=-Math.PI/2,f.receiveShadow=!0,f}function vM(i){let t=Se(`spruce ${String(i)}`),e=9,n=15,s=[],r=[],o=[.035,.15,.1],a=[.86,.91,1],l=(h,d,u,f)=>{s.push(h,d,u),r.push(...o.map((p,x)=>p+((a[x]??1)-p)*f))};for(let h=0;h<e;h++){let d=h/e,u=.2+.8*((h+1)/e),f=u-.21*(1-d*.35),p=.235*(1-d)**.85+.03,x=t()*6,m=Array.from({length:n*2},(v,M)=>{let y=x+M/(n*2)*Math.PI*2,w=p*(M%2===0?.92+t()*.2:.6+t()*.12);return{x:Math.cos(y)*w,z:Math.sin(y)*w,y:f+(M%2===0?-.012:.022)+t()*.012}}),g=m.map(v=>({x:v.x*.55,z:v.z*.55,y:u-(u-v.y)*.62,snow:t()<.66?t()*.22:.7+t()*.25}));m.forEach((v,M)=>{let y=(M+1)%m.length,[w,b,_]=[m[y],g[M],g[y]];if(!w||!b||!_)return;let S=M%2===0;l(0,u,0,.25),l(_.x,_.y,_.z,_.snow),l(b.x,b.y,b.z,b.snow),l(b.x,b.y,b.z,b.snow),l(_.x,_.y,_.z,_.snow),l(v.x,v.y,v.z,S?.6:0),l(_.x,_.y,_.z,_.snow),l(w.x,w.y,w.z,S?0:.6),l(v.x,v.y,v.z,S?.6:0)})}let c=new Me;return c.setAttribute("position",new Jt(s,3)),c.setAttribute("color",new Jt(r,3)),c.computeVertexNormals(),c}function MM(){let i=Se("leafy"),[t,e,n]=[[],[],[]],s=new Zr(1,0).attributes.position,r=new On,o=new N;for(let h=0;s&&h<760;h++){let[d,u,f]=[i()*Math.PI*2,i()*2-1,.45+.55*i()**.5],p=Math.sqrt(1-u*u),x=[Math.cos(d)*p*.25*f,.64+u*.32*f,Math.sin(d)*p*.25*f],[m,g]=[.017+.022*i(),i()];r.set(i()*3,i()*3,i()*3);for(let v=0;v<s.count;v++)o.fromBufferAttribute(s,v).multiplyScalar(m).applyEuler(r),t.push(x[0]+o.x,x[1]+o.y,x[2]+o.z),e.push(...x,g)}let a=new Me;a.setAttribute("position",new Jt(t,3)),a.setAttribute("twig",new Jt(e,4)),a.computeVertexNormals();let l=(h,d,u,f)=>{let p=new en(f,u,h.distanceTo(d),5).toNonIndexed();p.applyQuaternion(new An().setFromUnitVectors(new N(0,1,0),d.clone().sub(h).normalize())),p.translate((h.x+d.x)/2,(h.y+d.y)/2,(h.z+d.z)/2),n.push(...p.attributes.position?.array??[])};l(new N,new N(.01,.9,0),.02,.004);for(let h=0;h<16;h++){let[d,u]=[.3+.036*h,h*2.4],f=.24*(1-(d-.3)*1.1),[p,x]=[new N(0,d,0),new N(Math.cos(u)*f,d+f*.8,Math.sin(u)*f)];l(p,x,.008,.002);for(let m of[.45,.7])l(p.clone().lerp(x,m),p.clone().lerp(x,m).add(new N(Math.cos(u+(m<.5?1:-1))*f*.4,f*.42,Math.sin(u+(m<.5?1:-1))*f*.4)),.004,.0015)}let c=new Me;return c.setAttribute("position",new Jt(n,3)),c.computeVertexNormals(),{crown:a,twigs:c}}function ic(i,t,e){let{spruces:n,needles:s,bark:r,trunk:o,crown:a,twigs:l,leaves:c,birch:h}=Bp(),d=t.filter((p,x)=>x%3===1),u=t.filter((p,x)=>x%3!==1),f=d.map((p,x)=>({at:[p.x,0,p.z],size:[p.height*1.15,p.height*1.02,p.height*1.15],turn:x*1.9}));gi(i,e,l,h,f,!0),gi(i,e,a,c,f),n.forEach((p,x)=>{let m=u.filter((g,v)=>v%n.length===x);gi(i,e,p,s,m.map((g,v)=>{let M=g.height*(.92+v*7%5*.05);return{at:[g.x,0,g.z],size:[M,g.height,M],turn:v*2.4+x}}),!0)}),gi(i,e,o,r,u.map(p=>({at:[p.x,p.height*.08,p.z],size:[p.height*.035,p.height*.2,p.height*.035]})))}function Hp(i,t,e,n,s){let r=-(e.x*e.nx+e.z*e.nz),o=r+Math.sqrt(Math.max(0,r**2+(n*.9)**2-e.x**2-e.z**2)),a=1.5;for(;a<o&&ni(t.slice(1),null,e.x+e.nx*(a+.5),e.z+e.nz*(a+.5),.7);)a+=.5;a=Math.min(a,o);let l=new se(s.box,s.path);return l.scale.set(1.3,.16,Math.max(.5,a-1)),l.position.set(e.x+e.nx*(a+1)/2,.1,e.z+e.nz*(a+1)/2),l.rotation.y=Math.atan2(e.nx,e.nz),l.receiveShadow=!0,i.add(l),a}function kp(i,t,e,n,s,r){let o=e*.84,a=Math.atan2(n.nz,n.nx),l=[];for(let h=a-1.25;h<a+1.25;h+=.42/o){let[d,u]=[o*Math.cos(h),o*Math.sin(h)];r&&Math.hypot(r.x-d,r.z-u)<2.6||ni(t,n,d,u,.7)&&l.push({x:d,z:u,turn:Math.PI/2-h})}let c=(h,d)=>l.map(({x:u,z:f,turn:p})=>({at:[u,h,f],size:d,turn:p}));gi(i,s.keep,s.box,s.picket,[...c(.5,[.16,1,.06]),...c(.74,[.46,.1,.05]),...c(.32,[.46,.1,.05])],!0),gi(i,s.keep,s.box,s.snow,c(1.04,[.2,.09,.12]),!0)}var nc=3.45;function Gp(i,t,e){let n=new Ce;n.position.set(i,0,t);let s=(a,l,c,h)=>{let d=new se(a,l);d.position.y=c,d.scale.set(...h),d.castShadow=l!==e.lit,n.add(d)},r=e.keep(new en(.5,.8,1,10));s(r,e.iron,1.6,[.13,3.2,.13]),s(e.box,e.lit,nc,[.3,.42,.3]),s(e.cone,e.iron,3.82,[.34,.3,.34]),s(e.cone,e.snow,3.9,[.33,.24,.33]);let o=new Qi(e.haze);return o.position.y=nc,o.scale.set(4.6,4.6,1),n.add(o),n}var Fp=["#b23a2e","#2f6a8f","#e0a526","#3f7a4c"];function lu(i,t=0){let e=new Ce,n=(s,r,o,a,l=0)=>{let c=new se(s,r);c.position.set(...o),c.scale.set(...a),c.rotation.x=l,c.castShadow=!0,e.add(c)};n(i.ball,i.snow,[0,.55,0],[.68,.62,.68]),n(i.ball,i.snow,[0,1.35,0],[.48,.46,.48]),n(i.ball,i.snow,[0,1.98,0],[.34,.34,.34]),n(i.keep(new Fn(.33,.09,8,20)),i.paint(Fp[t]??Fp[0]),[0,1.68,0],[1,1,1],Math.PI/2),n(i.cone,i.keep(new _e({color:"#e8782a",roughness:.8})),[0,1.98,.5],[.07,.4,.07],Math.PI/2);for(let s of[-.12,.12])n(i.ball,i.edge,[s,2.08,.3],[.05,.05,.05]);return n(i.keep(new en(.24,.24,.36,16)),i.edge,[0,2.42,0],[1,1,1]),n(i.keep(new en(.4,.4,.05,16)),i.edge,[0,2.25,0],[1,1,1]),e}function cu(i){let t=new Ce,e=i.keep(new _e({color:"#c9bfb4",roughness:1})),n=(s,r,o,a,l=e,c=0,h=0)=>{let d=new se(i.ball,l);d.position.set(s,r,o),d.scale.set(...a),d.rotation.set(c,0,h),d.castShadow=!0,t.add(d)};n(0,.34,-.12,[.27,.33,.38],e,-.3),n(0,.72,.18,[.18,.18,.22]);for(let s of[-1,1])n(s*.08,1.08,.08,[.055,.27,.035],e,-.15,-s*.16),n(s*.14,.76,.32,[.028,.034,.028],i.iron),n(s*.13,.1,.22,[.08,.09,.2]);return n(0,.3,-.5,[.12,.12,.12],i.snow),t}var SM=({middle:[i,t]},{x:[e,n],z:[s,r]})=>[e-i,n-i,s-t,r-t],Vp=(i,t)=>{let{high:e,low:n=0,ridge:s}=t,[r,o,a,l]=SM(i,t),c=[[r,l,o,l],[o,l,o,a],[o,a,r,a],[r,a,r,l]].flatMap(([u,f,p,x])=>[u,n,f,p,n,x,p,e,x,u,n,f,p,e,x,u,e,f]);if(!s)return c;let[h,d]=[(r+o)/2,(a+l)/2];return[...c,...s.along==="x"?[o,e,l,o,e,a,o,s.high,d,r,e,a,r,e,l,r,s.high,d]:[r,e,l,o,e,l,h,s.high,l,o,e,a,r,e,a,h,s.high,a]]};function Wp(i,t,e){let{keep:n}=e,{middle:[s,r],blocks:o,pane:a,kinds:l=[],panes:c,bits:h,trees:d=[],mouth:u,seed:f}=t,p=ru(i,e),{group:x,toScene:m,solid:g,put:v,lamplight:M,light:y}=p,w=([k,ft,At])=>[k-s,ft,At-r],b=k=>`${k.color} ${k.finish??"upright"}`;for(let k of new Set(o.map(b))){let ft=o.filter(gt=>b(gt)===k),At=ft[0]?.finish??"upright",Z=n(new _e({color:ft[0]?.color,map:e.finish(At),envMapIntensity:.9,roughness:.75,side:Fe}));g(Zl(ft.flatMap(gt=>Vp(t,gt)),iu[At]),Z)}su(g,i.building.roofs,.35,e);let _=n(new en(.5,.5,1,20)),S={snow:e.snow,glass:e.dark},R=h.map(k=>({...k,at:w(k.at)})),[C,L]=[R.filter(k=>k.of==="lit"||k.shines),R.filter(k=>k.of!=="lit"&&!k.shines)];for(let k of new Set(L.map(ft=>ft.of)))for(let ft of[!1,!0])v(ft?_:e.box,S[k]??e.paint(k),L.filter(At=>At.of===k&&!!At.round===ft),!0);let U=Se(`light ${f}`),H=c.map(k=>({...k,x:k.x-s,z:k.z-r,lit:!!k.lit,ground:!1})),A=H.filter(k=>k.lit).map(k=>({w:k,pane:Jl(U()),at:U()}));[{...a,posts:[],rails:[],frame:"#1f2124"},...l].forEach((k,ft)=>{let At=Z=>(Z.kind===void 0?0:Z.kind+1)===ft;ou(p,e,e.paint(k.frame),H.filter(At),A.filter(({w:Z})=>At(Z)),k)}),d.length>0&&ic(x,d.map(([k,ft,At])=>({x:k-s,z:ft-r,height:At})),n);for(let k of new Set(C.map(ft=>ft.of))){let ft=k==="lit"?null:U(),At=k==="lit"?e.lit:n(new Oe({color:k,toneMapped:!1}));for(let Z of k==="lit"?[!1]:[!1,!0]){let gt=C.filter(xt=>xt.of===k&&(k==="lit"||!!xt.round===Z));M(Z?_:e.box,At,gt.map(()=>({at:ft??U()})),gt)}}let[X,z,lt]=w(u),[K,tt]=m(X,lt);return{group:x,shell:null,fittings:{walls:[],doors:[],windows:[],storey:3,kind:Bi,row:null},style:jl(i.building,lr,Hi.style),smoke:[K,z,tt],door:null,paint:()=>{},mark:()=>{},light:y}}function Xp(i,t,e,n){let s=null,r=0,o={yaw:t,tip:.13,step(l){return s?!1:(o.yaw+=r*l,r*=Math.exp(-l*2.6),Math.abs(r)<.01&&(r=0),r!==0)}};i.addEventListener("pointerdown",l=>{s||l.button!==0||(s={id:l.pointerId,x:l.clientX,y:l.clientY,at:l.timeStamp},r=0,i.setPointerCapture(l.pointerId))}),i.addEventListener("pointermove",l=>{if(s?.id!==l.pointerId)return;let c=(l.clientX-s.x)*.0085,h=Math.max(1,l.timeStamp-s.at)/1e3;o.yaw+=c,o.tip=Math.min(.62,Math.max(.02,o.tip+(l.clientY-s.y)*.004)),r=.6*r+.4*c/h,s={id:l.pointerId,x:l.clientX,y:l.clientY,at:l.timeStamp},n()});let a=l=>{s?.id===l.pointerId&&((!e||l.timeStamp-s.at>80)&&(r=0),s=null,n())};return i.addEventListener("pointerup",a),i.addEventListener("lostpointercapture",a),o}var sc=[];function qp(i){let t=(l,c=.9)=>new _e({color:l,roughness:c,side:Fe}),e=(l,c)=>new Oe({color:l,map:i,transparent:!0,opacity:c,blending:Jn,depthWrite:!1}),n=new Map,s=new Map,r=l=>{let c=s.get(l)??t(l,.6);return s.set(l,c),c},o=new Map,a={pane(l){let c=o.get(l)??new Oe({map:Rp(l),toneMapped:!1});return o.set(l,c),c},paint:r,shade(l){let c=new Vt(l);return r(`#${c.multiplyScalar(c.r+c.g+c.b<.12?2.6:.55).getHexString()}`)},finish(l){let c=n.get(l)??bM(l);return n.set(l,c),c},snow:Nl(t("#eef4ff",.8),Ld,.9),edge:t("#4a4450"),boards:t("#b08a66"),steep:t("#6e3f38"),lit:new Oe({color:"#ffb84f",toneMapped:!1}),dark:t("#2a3550",.25),glow:e("#ffb04a",.3),pool:e("#ff8a1f",.55),bulb:new Oe({color:"#ffe2a6",toneMapped:!1}),ice:new _e({color:"#d9ebff",roughness:.15,transparent:!0,opacity:.85}),brick:t("#8f4f3b"),white:t("#d9d4c8"),steel:new _e({color:"#8d949c",roughness:.35,metalness:.7}),brass:new _e({color:"#d9a441",roughness:.3,metalness:.8}),picket:t("#8d7d70",.95),iron:t("#1c1f27",.55),haze:new Ei({color:"#ffa550",map:i,transparent:!0,opacity:.42,blending:Jn,depthWrite:!1}),green:t("#2f5a41"),scarf:t("#b23a2e"),path:t("#a9b7d2",1),mark:new Oe({color:"#ffc861",toneMapped:!1}),box:new Ti(1,1,1),square:new fn(1,1),ball:new Zn(1,16,12),bead:new Zn(1,6,4),cone:new Hr(1,1,6,1)};sc.length=0;for(let l of[a.lit,a.bulb,a.haze])sc.push({color:l.color,full:l.color.clone(),yule:l===a.bulb});return a}function bM(i){let t=Se(i),e=cn(512,256,n=>{if(n.fillStyle="#f4f4f4",n.fillRect(0,0,512,256),i==="wood"){let s=36.57142857142857;for(let r=0;r<7;r++){let o=r*s,a=n.createLinearGradient(0,o,0,o+s);a.addColorStop(0,"#8d8d8d"),a.addColorStop(.13,"#ffffff"),a.addColorStop(1,"#d2d2d2"),n.fillStyle=a,n.fillRect(0,o,512,s),n.fillStyle="rgba(70,70,70,0.55)",n.fillRect(Math.floor(t()*500),o,2,s)}}else if(i==="upright")for(let s=0;s<16;s++){let r=Math.round(222+t()*26);n.fillStyle=`rgb(${String(r)},${String(r)},${String(r)})`,n.fillRect(s*32,0,32,256),n.fillStyle="rgba(60,60,60,0.6)",n.fillRect(s*32+10,0,2,256),n.fillStyle="#ffffff",n.fillRect(s*32,0,10,256),n.fillStyle="rgba(60,60,60,0.35)",n.fillRect(s*32,0,1,256)}else if(i==="log")for(let r=0;r<5;r++){let o=r*51.2,a=n.createLinearGradient(0,o,0,o+51.2);for(let[l,c]of[[0,"#5d5d5d"],[.1,"#b9b9b9"],[.4,"#ffffff"],[.75,"#cfcfcf"],[1,"#5a5a5a"]])a.addColorStop(l,c);n.fillStyle=a,n.fillRect(0,o,512,51.2);for(let l=0;l<9;l++)n.fillStyle=`rgba(60,60,60,${String(.08+t()*.12)})`,n.fillRect(t()*512,o+6+t()*(51.2-14),40+t()*120,1.5)}else if(i==="brick"){let[s,r]=[64,21.333333333333332];n.fillStyle="#c9c4be",n.fillRect(0,0,512,256);for(let o=0;o<12;o++)for(let a=-1;a<8;a++){let l=Math.round(190+t()*65);n.fillStyle=`rgb(${String(l)},${String(l)},${String(l)})`,n.fillRect(a*s+o%2*(s/2)+2,o*r+2,s-4,r-4)}}else if(i==="limestone"){n.fillStyle="#a9a49c",n.fillRect(0,0,512,256);for(let s=0;s<256;s+=256/10){let r=-t()*40;for(let o=r;o<512;){let[a,l]=[26+t()*58,196+t()*59];n.fillStyle=`rgb(${String(Math.round(l))},${String(Math.round(l*.98))},${String(Math.round(l*(.9+t()*.1)))})`,n.fillRect(o+1.5,s+1.5,a-3,256/10-3),o+=a}}}else for(let s=0;s<260;s++){let r=Math.round(t()*60);n.fillStyle=`rgba(${String(r)},${String(r)},${String(r)},0.035)`;let o=i==="stone"?40:18;n.fillRect(t()*512,t()*256,6+t()*o,4+t()*o)}});return e.wrapS=e.wrapT=qn,e}var Gi={flat:.35,up:.45},Yp={from:1.9,to:4.6},EM=90,xs=i=>[[i[0],i[1],i[2]],[i[3],i[4],i[5]],[i[6],i[7],i[8]]],ac=i=>{let[t,e,n]=xs(i);return[[t,e,n],[e,n,t],[n,t,e]]},oc=i=>Math.abs((i[3]-i[0])*(i[8]-i[2])-(i[5]-i[2])*(i[6]-i[0]))/2,rc=(i,t)=>Math.hypot(i[0]-t[0],i[2]-t[2])<.2&&Math.abs(i[1]-t[1])<.2,Eo=({a:i,b:t,nx:e,nz:n,length:s},r,o)=>({along:((r-i[0])*(t[0]-i[0])+(o-i[2])*(t[2]-i[2]))/s,off:(r-i[0])*e+(o-i[2])*n}),Zp=(i,t)=>{let{along:e,off:n}=Eo(t,(i.a[0]+i.b[0])/2,(i.a[2]+i.b[2])/2);return Math.abs(i.nx*t.nx+i.nz*t.nz)>.94&&Math.abs(n)<.15&&e>0&&e<t.length};function wM(i){let t=new Set(i.filter(n=>oc(n)>.02)),e=[];for(let n of t){t.delete(n);let s=[n];for(let r of s)for(let o of t)ac(r).some(([l,c])=>ac(o).some(([h,d])=>rc(l,h)&&rc(c,d)||rc(l,d)&&rc(c,h)))&&(t.delete(o),s.push(o));e.push(s)}return e}function Jp(i,[t,,e]){let n={off:1/0,y:0};for(let s of i){let[[r,o,a],[l,c,h],[d,u,f]]=xs(s),p=(l-r)*(f-a)-(h-a)*(d-r),[x,m]=[((t-r)*(f-a)-(e-a)*(d-r))/p,((l-r)*(e-a)-(h-a)*(t-r))/p];if(x>=0&&m>=0&&x+m<=1)return{off:0,y:o+x*(c-o)+m*(u-o)};for(let[g,v]of ac(s)){let[M,y]=[v[0]-g[0],v[2]-g[2]],w=Math.min(1,Math.max(0,((t-g[0])*M+(e-g[2])*y)/(M*M+y*y||1))),b=Math.hypot(g[0]+M*w-t,g[2]+y*w-e);b<n.off&&(n={off:b,y:g[1]+(v[1]-g[1])*w})}}return n}function jp(i){let t=bn(i.walls),e=wM(bn(i.roofs));if(e.length<2)return[];let n=Math.max(...e.flat().flatMap(s=>[s[1],s[4],s[7]]));return e.flatMap(s=>{let r=s.flatMap(xs),o=s.reduce((m,g)=>m+oc(g),0);if(o<3||o>EM||Math.min(...r.map(m=>m[1]))<Yp.from||Math.max(...r.map(m=>m[1]))>Math.min(Yp.to,n-.1))return[];let a=[],l=[],[c,h,d,u]=[Math.min(...r.map(m=>m[0])),Math.max(...r.map(m=>m[0])),Math.min(...r.map(m=>m[2])),Math.max(...r.map(m=>m[2]))],f=([m,,g])=>m>c-Gi.flat&&m<h+Gi.flat&&g>d-Gi.flat&&g<u+Gi.flat;for(let m of t){if(xs(m).filter(f).length<2)continue;let g=_o(m);if(!g)continue;let[v,M]=g,y=xs(m).map(S=>{let{off:R,y:C}=Jp(s,S);return{up:S[1]-C,near:R<Gi.flat&&Math.abs(S[1]-C)<Gi.up}}),[w,b]=[Math.min(...y.map(S=>S.up)),Math.max(...y.map(S=>S.up))],_=w>-Gi.up&&b-w>.1;for(let[S,[R,C,L]]of ac(m).entries()){let[U,H]=[y[S],y[(S+1)%3]],A=Math.hypot(C[0]-R[0],C[2]-R[2]);if(A<.25||!U?.near||!H?.near||Math.abs(U.up-H.up)>.15)continue;let G=((L[0]-R[0])*(C[0]-R[0])+(L[2]-R[2])*(C[2]-R[2]))/A**2,X=L[1]>R[1]+(C[1]-R[1])*G;if(X!==_)continue;let z=(C[0]-R[0])*M-(C[2]-R[2])*v>0;(X?l:a).push({a:z?R:C,b:z?C:R,nx:v,nz:M,length:A})}}let p=l.filter(m=>!l.some(g=>Zp(m,g)&&g.a[1]+g.b[1]<m.a[1]+m.b[1]-.01));if(p.length===0||a.length===0)return[];let[x]=[...s].sort((m,g)=>oc(g)-oc(m));return x?[{x:(x[0]+x[3]+x[6])/3,z:(x[2]+x[5]+x[8])/3,roof:s,outer:a,inner:p,area:o}]:[]}).sort((s,r)=>r.area-s.area)}function wo(i,{x:t,z:e}){let n=i.map(s=>({part:s,off:Jp(s.roof,[t,0,e]).off})).sort((s,r)=>s.off-r.off)[0];return n&&n.off<Gi.flat?n.part:null}var lc=({outer:i,inner:t},e)=>[...i,...t].some(n=>{let{along:s,off:r}=Eo(n,e.x,e.z);return e.nx*n.nx+e.nz*n.nz>.94&&Math.abs(r)<.3&&s>0&&s<n.length});function bo(i,t){return i.flatMap((e,n)=>{let s=i[(n+1)%i.length]??e,[r,o]=[t(e),t(s)],a=r/(r-o),l=r<0==o<0?[]:[[e[0]+(s[0]-e[0])*a,e[1]+(s[1]-e[1])*a,e[2]+(s[2]-e[2])*a]];return r<0?l:[e,...l]})}var TM=i=>{let[t,...e]=i;return t?e.slice(1).flatMap((n,s)=>[...t,...e[s]??n,...n]):[]};function Kp(i,t){return bn(i).flatMap(e=>{let n=[xs(e)];for(let s of t){let{a:r,b:o,length:a}=s;if(xs(e).some(h=>Math.abs(Eo(s,h[0],h[2]).off)>.15))continue;let l=h=>Eo(s,h[0],h[2]).along,c=h=>h[1]-(r[1]+(o[1]-r[1])*l(h)/a);n=n.flatMap(h=>{let d=bo(bo(h,l),u=>a-l(u));return[bo(h,u=>-l(u)),bo(h,u=>l(u)-a),bo(d,c)].filter(u=>u.length>2)})}return n.flatMap(TM)})}function $p({a:i,b:t}){let[e,n]=[[i[0],0,i[2]],[t[0],0,t[2]]];return[[...e,...n,...t],[...e,...t,...i]]}var AM=i=>[i[0],i[1],i[2],i[6],i[7],i[8],i[3],i[4],i[5]];function hu(i,t,e=t){if(t.length===0)return{building:i,posts:[],beams:[]};let[n,s]=[t.flatMap(l=>l.outer),t.flatMap(l=>l.inner)],r=e.filter(l=>!t.includes(l)).flatMap(l=>l.inner).filter(l=>n.some(c=>Zp(l,c))),o=[],a=({a:l,b:c,nx:h,nz:d},u)=>{let[f,p]=[l[0]+(c[0]-l[0])*u-h*.1,l[2]+(c[2]-l[2])*u-d*.1];s.every(m=>[m.a,m.b].every(g=>Math.hypot(g[0]-f,g[2]-p)>.45))&&o.every(m=>Math.hypot(m[0]-f,m[2]-p)>.6)&&o.push([f,l[1]+(c[1]-l[1])*u,p])};for(let l of n){let c=Math.min(.5,.1/l.length);if(a(l,c),a(l,1-c),l.length<4.6)continue;let h=s.flatMap(d=>[d.a,d.b]).map(d=>Eo(l,d[0],d[2]).along/l.length);a(l,h.filter(d=>d>.25&&d<.75).sort((d,u)=>Math.abs(d-.5)-Math.abs(u-.5))[0]??.5)}return{building:{...i,walls:[...Kp([...i.walls,...s.flatMap($p).flat()],n),...r.flatMap($p).flatMap(AM)],sokkel:Kp(i.sokkel,n)},posts:o,beams:n}}function Qp({outer:i,inner:t}){let[e]=[...i].sort((o,a)=>a.length-o.length);if(!e)return null;let n=o=>(e.a[0]-o.a[0])*e.nx+(e.a[2]-o.a[2])*e.nz,[s]=t.filter(o=>o.length>1.5&&o.nx*e.nx+o.nz*e.nz>.94).sort((o,a)=>n(o)-n(a)),r=s??[...t].sort((o,a)=>a.length-o.length)[0];return r?{x:(r.a[0]+r.b[0])/2,y:0,z:(r.a[2]+r.b[2])/2,nx:r.nx,nz:r.nz}:null}function tm(i,{base:t,net:e,floors:n,cellars:s,year:r}){return!t||!e||n!==1||s||!r||r<1990||e/t>.74?null:i.find(({area:o})=>e/(t-o)>.74&&e/(t-o)<.9)??null}var RM={windows:40,doors:3,open:3},CM=({x:i,y:t,z:e,nx:n,nz:s})=>({x:i,y:t,z:e,nx:n,nz:s}),To=i=>{let t=e=>Math.round(e*10)/10;return{...CM(i),x:t(i.x),z:t(i.z)}},PM=(i,t)=>zi(i,t,.6,.6);function uu({doors:[i]},t,e){return i&&!t.door&&(t.doors.length>0||e!==void 0)?{...t,door:To(i)}:t}function em({low:i,doors:[t]},e,n,s=null,r=RM.open){let o=wo(i,n);if(!o)return null;let a=e.open??[],l=a.filter(g=>wo(i,g)!==o),c=e.door&&!(s&&PM(e.door,s))?e.door:null,h=c&&!lc(o,c)?c:null,d=Kd+.1,u=s&&!e.doors.some(g=>zi(g,s,d-.05,1))?To(s):null;if(l.length<a.length)return{...e,open:l,door:h??u};if(a.length>=r)return null;let f=Qp(o),x=(f?[0,1,-1,2,-2].map(g=>({...f,x:f.x+f.nz*g*d,z:f.z-f.nx*g*d})):[]).find(g=>lc(o,g)&&!e.doors.some(v=>zi(v,g,d-.05,1))),m=x&&(!t||lc(o,t)||t.nx*x.nx+t.nz*x.nz>.7);return{...e,open:[...a,{x:o.x,z:o.z}],door:h??(m?x:null)??u}}var im=i=>i.tyyp===10?1:.65;var Ao={sloped:.4,level:.12,step:.15},fu=.1,cc=.2,$t=(i,t)=>i[(t+i.length)%i.length],gn=(i,t,e)=>(t[0]-i[0])*(e[1]-i[1])-(t[1]-i[1])*(e[0]-i[0]),un=i=>[i.x,i.z];function cr(i){return i.reduce((t,e,n)=>t+e[0]*$t(i,n+1)[1]-$t(i,n+1)[0]*e[1],0)/2}function IM(i){let t=i.map((r,o)=>o);cr(i)<0&&t.reverse();let e=[],n=(r,o,a,l)=>gn(o,a,r)>=-1e-7&&gn(a,l,r)>=-1e-7&&gn(l,o,r)>=-1e-7,s=r=>{let[o,a,l]=[$t(t,r-1),$t(t,r),$t(t,r+1)],[c,h,d]=[$t(i,o),$t(i,a),$t(i,l)];return gn(c,h,d)>1e-7&&!t.some(u=>u!==o&&u!==a&&u!==l&&n($t(i,u),c,h,d))};for(;t.length>3;){let r=t.findIndex((o,a)=>s(a));if(r<0)break;e.push([$t(t,r-1),$t(t,r),$t(t,r+1)]),t.splice(r,1)}return t.length===3&&e.push([$t(t,0),$t(t,1),$t(t,2)]),e}function LM(i){let t=[],e=null;for(let n=0;n+8<i.length;n+=9){let[s=0,r=0,o=0,a,l=0,c]=i.slice(n,n+6);s===a&&o===c&&r>l?((e??=[]).push({x:s,y:r,z:o}),n+=9):e&&(t.push(e),e=null)}return e?[...t,e]:t}function DM(i){let t=[];for(let s=0;s+2<i.walls.length;s+=3)t.push({x:i.walls[s]??0,y:i.walls[s+1]??0,z:i.walls[s+2]??0});let e=LM(i.fascia).flatMap(s=>{let[r,o,a]=[0,0,0];s.forEach((h,d)=>{let u=$t(s,d+1);r+=(h.y-u.y)*(h.z+u.z),o+=(h.z-u.z)*(h.x+u.x),a+=(h.x-u.x)*(h.y+u.y)});let l=Math.hypot(r,o,a)*(Math.sign(o)||1);if([r,o,a]=[r/l,o/l,a/l],!(o>.15))return[];let c=o>.97?[0,.12,0]:[r*.08,o*.08,a*.08];return[{ring:s.map(h=>({x:h.x-c[0],y:h.y-c[1],z:h.z-c[2]})),slope:[-r/o,-a/o]}]}),n=(s,r)=>Math.hypot(s.x-r.x,s.z-r.z);return e.map(({ring:s,slope:r},o)=>({slope:r,ring:s.map((a,l)=>{let c=(Math.hypot(...r)<.25?Ao.level:Ao.sloped)*im(i),h=f=>[$t(s,l-1),$t(s,l+1)].reduce((p,x)=>{let[m,g]=[[f.x-a.x,f.y-a.y,f.z-a.z],[x.x-a.x,x.y-a.y,x.z-a.z]],v=Math.hypot(m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0])/(Math.hypot(...g)||1);return p+Math.min(v,Math.abs(v-c))},0),d=t.filter(f=>n(a,f)<.95&&Math.abs(a.y+r[0]*(f.x-a.x)+r[1]*(f.z-a.z)-f.y)<.06).sort((f,p)=>h(f)-h(p))[0],u=e.some((f,p)=>p!==o&&f.ring.some(x=>n(a,x)<.06&&Math.abs(a.y-x.y)<.06));return{spot:-1,...d&&h(d)<(u?.12:.4)?d:a}})}))}function sm(i){let t=[...i];for(let e=0;e<t.length&&t.length>2;e++){let[n,s,r]=[$t(t,e),$t(t,e+1),$t(t,e+2)];n.spot!==s.spot&&n.spot!==r.spot||(t.splice((e+1)%t.length,1),e=-1)}return t}function NM(i){let t=[];for(let{ring:e,slope:n}of i)for(let s of e){let r=t.findIndex(l=>Math.hypot(l[0]-s.x,l[1]-s.z)<.12);s.spot=r<0?t.push(un(s))-1:r;let[o,a]=$t(t,s.spot);Object.assign(s,{x:o,z:a,y:s.y+n[0]*(o-s.x)+n[1]*(a-s.z)})}for(let e of i)e.ring=sm(e.ring).flatMap((n,s,r)=>{let o=$t(r,s+1),[a,l]=[o.x-n.x,o.z-n.z],c=Math.hypot(a,l),h=t.flatMap(([d,u],f)=>{let p=((d-n.x)*a+(u-n.z)*l)/c**2;return r.some(x=>x.spot===f)||p*c<.12||(1-p)*c<.12?[]:Math.abs((d-n.x)*l-(u-n.z)*a)/c<.12?[{k:p,c:{spot:f,x:d,z:u,y:n.y+(o.y-n.y)*p}}]:[]});return[n,...h.sort((d,u)=>d.k-u.k).map(({c:d})=>d)]}),cr(e.ring.map(un))>0&&e.ring.reverse()}function _s(i,t,e,n){for(let s of i){if(s===t)continue;let r=s.ring.findIndex((o,a)=>o.spot===n.spot&&$t(s.ring,a+1).spot===e.spot);if(r>=0)return{face:s,i:r,a:$t(s.ring,r+1),b:$t(s.ring,r)}}return null}function UM(i){for(let t of i)for(let e=0;e<t.ring.length&&t.ring.length>5;e++){let[n,s,r,o]=[$t(t.ring,e),$t(t.ring,e+1),$t(t.ring,e+2),$t(t.ring,e+3)],a=-cr([n,s,r,o].map(un));if(a<=0||a>1.2||Math.hypot(o.x-n.x,o.z-n.z)>1.2)continue;let[l,c,h]=[_s(i,t,n,s),_s(i,t,s,r),_s(i,t,r,o)];if(!(!l||l.face!==c?.face||l.face!==h?.face||s.y-l.b.y<.2||r.y-h.a.y<.2)){for(let d of[t,l.face])d.ring=d.ring.filter(u=>u.spot!==s.spot&&u.spot!==r.spot);e=-1}}}function nm(i){for(let t of i)for(let e=0;e<t.ring.length&&t.ring.length>3;e++){let[n,s,r]=[$t(t.ring,e-1),$t(t.ring,e),$t(t.ring,e+1)],[o,a,l]=[un(n),un(s),un(r)],[c,h]=[Math.hypot(o[0]-a[0],o[1]-a[1]),Math.hypot(l[0]-a[0],l[1]-a[1])],d=Math.abs(gn(o,a,l));if(gn(o,a,l)>=0||d>1.6||d/(c*h)>.6||(o[0]-a[0])*(l[0]-a[0])+(o[1]-a[1])*(l[1]-a[1])<=0)continue;let[u,f]=[_s(i,t,n,s),_s(i,t,s,r)],p=y=>y!==null&&Math.abs(y.a.y-(y===u?n.y:s.y))+Math.abs(y.b.y-(y===u?s.y:r.y))<.2;if(p(u)||p(f))continue;let x=f??u;if(!x)continue;let m=f?n:r,g=$t(x.face.ring,x.i),[v,M]=x.face.slope;x.face.ring.splice(x.i+1,0,{...m,y:g.y+v*(m.x-g.x)+M*(m.z-g.z)}),t.ring.splice(e,1),e=-1}for(let t of i)t.ring=sm(t.ring)}function OM(i,t){let e=s=>{let r=(o,a)=>(a===s?t[o]:i[o]?.[a])??0;return r(0,0)*(r(1,1)*r(2,2)-r(1,2)*r(2,1))-r(0,1)*(r(1,0)*r(2,2)-r(1,2)*r(2,0))+r(0,2)*(r(1,0)*r(2,1)-r(1,1)*r(2,0))},n=e(-1);return Math.abs(n)<1e-9?null:[e(0)/n,e(1)/n,e(2)/n]}function FM(i){let t=new Map;for(let e of i)for(let n of e.ring)t.set(n.spot,[...t.get(n.spot)??[],{face:e,c:n}]);for(let e of t.values()){e.sort((s,r)=>s.c.y-r.c.y);let n=[];for(let s of e){let r=n.at(-1)?.at(-1);r&&s.c.y-r.c.y<=.95?n.at(-1)?.push(s):n.push([s])}for(let s of n){let r=(s.at(-1)?.c.y??0)-(s[0]?.c.y??0);if(r<.005)continue;let o=[[1,0,0,0,.001],[0,1,0,0,.001]];for(let{face:u,c:f}of s){o.push([u.slope[0],u.slope[1],-1,-f.y,1]);let p=u.ring.indexOf(f);for(let[x,m]of[[$t(u.ring,p-1),f],[f,$t(u.ring,p+1)]]){let g=_s(i,u,x,m);if(g&&Math.abs(g.a.y-x.y)<=.95&&Math.abs(g.b.y-m.y)<=.95)continue;let v=Math.hypot(m.x-x.x,m.z-x.z);o.push([(m.z-x.z)/v,(x.x-m.x)/v,0,0,100])}}let a=(u,f)=>o.reduce((p,x)=>p+x[u]*x[f]*x[4],0),l=OM([0,1,2].map(u=>[a(u,0),a(u,1),a(u,2)]),[0,1,2].map(u=>a(u,3))),c=s.reduce((u,{c:f})=>u+f.y,0)/s.length,h=s.map(({c:u})=>({...u})),d=(u,f,p)=>{s.forEach(({c:x},m)=>Object.assign(x,{x:(h[m]?.x??0)+u,z:(h[m]?.z??0)+f,y:p}))};if(l&&Math.hypot(l[0],l[1])<1.2&&s.every(({c:u})=>Math.abs(l[2]-u.y)<.95)&&s.every(({face:u,c:f})=>Math.abs(f.y+u.slope[0]*l[0]+u.slope[1]*l[1]-l[2])<.15)){if(d(...l),s.every(({face:u})=>rm(u.ring.map(un))))continue;s.forEach(({c:u},f)=>Object.assign(u,h[f]))}r<.3&&d(0,0,c)}}}function rm(i){return cr(i)>=0?!1:i.every((t,e)=>i.every((n,s)=>{if(s<=e+1||e===0&&s===i.length-1)return!0;let[r,o]=[$t(i,e+1),$t(i,s+1)];return gn(t,r,n)*gn(t,r,o)>=-1e-9||gn(n,o,t)*gn(n,o,r)>=-1e-9}))}function BM(i,t,e,n,[s,r]){let[o,a]=[(e.x+n.x)/2+s*.1,(e.z+n.z)/2+r*.1],l=null;for(let{ring:c,slope:h}of i){if(c===t.ring)continue;let d=c.filter((x,m)=>{let g=$t(c,m+1);return x.z>a!=g.z>a&&o<x.x+(a-x.z)/(g.z-x.z)*(g.x-x.x)}).length%2===1,u=$t(c,0),[f,p]=[e,n].map(x=>u.y+h[0]*(x.x-u.x)+h[1]*(x.z-u.z));!d||f+p>e.y+n.y||l&&f+p<l.a.y+l.b.y||(l={a:{...e,y:f},b:{...n,y:p}})}return l}function zM(i,t,e,n,s){let r=(u,f,p)=>({x:u.x+(f.x-u.x)*p,y:u.y+(f.y-u.y)*p,z:u.z+(f.z-u.z)*p}),o=_s(i,t,e,n),[a,l]=o?[e.y-o.a.y,n.y-o.b.y]:[0,0];if(o&&Math.abs(a)<.04&&Math.abs(l)<.04)return{drops:[],open:!1};let c=[0,1];if(o&&a*l<0&&c.push(a/(a-l)),!o){let[u,f]=[[e.x+s[0]*.1,e.z+s[1]*.1],[n.x+s[0]*.1,n.z+s[1]*.1]];for(let{ring:p}of i)p!==t.ring&&p.forEach((x,m)=>{let g=$t(p,m+1),[v,M]=[gn(un(x),un(g),u),gn(un(x),un(g),f)];v*M<0&&gn(u,f,un(x))*gn(u,f,un(g))<=0&&c.push(v/(v-M))})}c.sort((u,f)=>u-f);let h=!1;return{drops:c.slice(1).flatMap((u,f)=>{let p=c[f]??0;if(u-p<.001)return[];let[x,m]=[r(e,n,p),r(e,n,u)],g=o?{a:r(o.a,o.b,p),b:r(o.a,o.b,u)}:BM(i,t,x,m,s);return g&&x.y+m.y-g.a.y-g.b.y<.02?[]:(g||(h=!0),[{a:x,b:m,low:{...x,y:g?Math.min(x.y,g.a.y):0},low2:{...m,y:g?Math.min(m.y,g.b.y):0}}])}),open:h}}function HM(i,t){let e={walls:[],wallAo:[],roofs:[],fascia:[]},n=(s,...r)=>{for(let o of r)s.push(o.x,o.y,o.z)};for(let s of i){let{ring:r,slope:o}=s,a=Math.hypot(...o)<.25,l=r.map((p,x)=>{let m=$t(r,x+1),g=Math.hypot(m.x-p.x,m.z-p.z)||1,v=[(p.z-m.z)/g,(m.x-p.x)/g],{drops:M,open:y}=zM(i,s,p,m,v),w=M.reduce((b,_)=>Math.max(b,_.a.y-_.low.y,_.b.y-_.low2.y),0);return{a:p,b:m,drops:M,n:v,eaves:y?(a?Ao.level:Ao.sloped)*t/Math.hypot(1,o[0]*v[0]+o[1]*v[1]):Math.min(Ao.step,w)}}),c=p=>r.map((x,m)=>{let[g,v]=[$t(l,m-1),$t(l,m)],M=g.n[0]*v.n[1]-g.n[1]*v.n[0],y=Math.max(g.eaves,v.eaves),[w,b]=Math.abs(M)<.2?g.eaves>=v.eaves?[g.n[0]*y,g.n[1]*y]:[v.n[0]*y,v.n[1]*y]:[(g.eaves*v.n[1]-v.eaves*g.n[1])/M,(v.eaves*g.n[0]-g.eaves*v.n[0])/M],_=Math.hypot(w,b);return _>p*y&&([w,b]=[w/_*p*y,b/_*p*y]),{x:x.x+w,y:x.y+o[0]*w+o[1]*b+fu,z:x.z+b}}),h=[2,1,.5].map(c).find(p=>rm(p.map(un)))??c(0),d=h.map(un),u=IM(d),f=Math.abs(cr(d));if(Math.abs(u.reduce((p,x)=>p+Math.abs(cr(x.map(m=>$t(d,m)))),0)-f)>.02*f+.05)return null;for(let[p,x,m]of u)n(e.roofs,$t(h,p),$t(h,m),$t(h,x));l.forEach(({a:p,b:x,drops:m},g)=>{if(m.length===0)return;for(let R of m){let C=[R.low,R.low2,R.b,R.low,R.b,R.a];n(e.walls,...C);for(let L of C)e.wallAo.push(Math.min(.84+.16*Math.min(1,L.y/.75),.76+.24*Math.min(1,(Math.max(R.a.y,R.b.y)-L.y)/.9)))}let v=(R,C)=>({x:R.x,y:R.y+C,z:R.z}),[M,y]=[$t(h,g),$t(h,g+1)],[w,b]=[v(M,-cc),v(y,-cc)];n(e.fascia,M,w,b,M,b,y);let[_,S]=[v(p,fu-cc),v(x,fu-cc)];n(e.fascia,w,_,S,w,S,b)})}return e}function om(i){let t=DM(i),e=()=>{NM(t),t=t.filter(s=>s.ring.length>2)};e(),UM(t),nm(t),FM(t),e(),nm(t);let n=t.length>0?HM(t,im(i)):null;return n?{...i,...n}:i}function kM(){let i=Se("dusk"),t=cn(96,96,n=>{let s=n.createLinearGradient(0,0,0,96);for(let[r,o]of[[0,"#0b1836"],[.34,"#1d356b"],[.56,"#5674ad"],[.66,"#c79a8c"],[.7,"#7f86ab"],[.76,"#2b3b63"],[1,"#141c36"]])s.addColorStop(r,o);n.fillStyle=s,n.fillRect(0,0,96,96),n.fillStyle="#16233f";for(let r=-4;r<100;r+=2)n.fillRect(r,68-3*Math.sin(r/9)-i()*3,5,14)}),e=cn(1024,1024,n=>{n.imageSmoothingQuality="high",n.drawImage(t.image,0,0,1024,1024);let s=(o,a,l,c,h)=>{let d=n.createRadialGradient(o,a,0,o,a,l);d.addColorStop(0,`rgba(${c},${String(h*.8)})`),d.addColorStop(.82,`rgba(${c},${String(h)})`),d.addColorStop(.93,`rgba(${c},${String(h*.75)})`),d.addColorStop(1,`rgba(${c},0)`),n.fillStyle=d,n.fillRect(o-l,a-l,2*l,2*l)};n.globalCompositeOperation="lighter";for(let o=0;o<46;o++){let a=["255,176,92","255,206,140","255,150,80","190,205,255"][Math.floor(i()*4)]??"255,176,92";s(i()*1024,640+(i()-.5)*70,7+i()*15,a,.1+i()*.28)}n.globalCompositeOperation="source-over";let r=(o,a,l,c)=>{let d=c>l?n.createLinearGradient(o,0,o+l,0):n.createLinearGradient(0,a,0,a+c);d.addColorStop(0,"rgba(38,30,34,0)"),d.addColorStop(.3,"rgba(38,30,34,0.92)"),d.addColorStop(.7,"rgba(38,30,34,0.92)"),d.addColorStop(1,"rgba(38,30,34,0)"),n.fillStyle=d,n.fillRect(o,a,l,c)};r(196,0,64,1024),r(764,0,64,1024),r(0,300,1024,56);for(let o=0;o<7;o++){let a=(o-3)/3,[l,c]=[318+a*74,628-(1-Math.abs(a))*96];s(l,c,40,"255,140,50",.1),s(l,c,14,"255,186,104",.85)}});return e.wrapS=Hs,e}function GM(){let i=Se("sill"),t=cn(1024,512,e=>{e.fillStyle="#c39471",e.fillRect(0,0,1024,512);for(let n=0;n<900;n++){let s=i()*512,r=i()<.6;e.strokeStyle=r?`rgba(28,14,8,${String(i()*.3)})`:`rgba(236,190,150,${String(i()*.2)})`,e.lineWidth=.6+i()*2.2,e.beginPath();let o=i()*1024-200;e.moveTo(o,s),e.bezierCurveTo(o+150,s+i()*8-4,o+320,s+i()*8-4,o+260+i()*420,s+i()*6-3),e.stroke()}});return t.wrapS=t.wrapT=qn,t}function am(i,t,e){let n=kM(),s=GM(),r=new ji,o=(p,x=1,m)=>{let g=new Oe({color:p??"#ffffff",...m&&{map:m},side:Fe,toneMapped:!1});return g.color.multiplyScalar(x),g},a=(p,x,m,g,v,M,y=0,w=0)=>{let b=new se(new fn(p,x),m);b.position.set(g,v,M),b.rotation.set(w,y,0),r.add(b)};a(14,14,o(null,1.5,n),0,1.6,-5),a(12,12,o("#1d1714"),6,0,0,Math.PI/2),a(12,12,o("#1d1714"),-6,0,0,Math.PI/2),a(12,12,o("#6b4a36"),0,0,6),a(12,12,o("#2a1d16"),0,5,0,0,Math.PI/2),a(12,12,o("#4a2f1f"),0,e,0,0,Math.PI/2),a(5,1.4,o("#d98f55",1.1),0,.2,5.6);let l=new ds(256,{type:Sn,generateMipmaps:!0,minFilter:Bn}),c=new Li(.1,30,l);a(1.1,1.5,o("#ffb668",6),5.2,3.2,2.4,-2),a(.4,1.8,o("#bcd0ff",3),-5.2,2.4,1.2,1.8);let h=r.children.slice(-2),d=()=>{for(let x of h)x.visible=!1;c.update(t,r);for(let x of h)x.visible=!0;let p=new rr(t);i.environment=p.fromScene(r,.03).texture,p.dispose()};d();let u=n.clone();u.repeat.set(3,1),u.offset.set(1,0);let f=new se(new fn(45,15),new Oe({color:"#c4c4d0",map:u,toneMapped:!1,depthWrite:!1}));return f.position.set(0,1.25,-7),f.renderOrder=-3,i.add(f),i.environmentIntensity=.5,{cube:l.texture,grain:s,reflect:d}}var lm=i=>Math.atan2(Math.sin(i),Math.cos(i));function cm(i,t){let e={at:0,to:0,v:0},n={at:0,to:0,v:0};return{globe:()=>e.at,rest:()=>e.to,ground:()=>n.at,from(s,r){if(e.to=e.at-lm(s+e.at-i),n.at=lm(n.at+r),t)for(let o of[e,n])Object.assign(o,{at:o.to,v:0})},step(s){let r=!1;for(let o of[e,n])o.at===o.to&&o.v===0||(r=!0,o.v+=(-5.5*5.5*(o.at-o.to)-2*5.5*o.v)*s,o.at+=o.v*s,Math.abs(o.at-o.to)+Math.abs(o.v)<.002&&Object.assign(o,{at:o.to,v:0}));return r}}}var xi=7250,Vi=.955,VM=3.2;function hm(i,t,e){let n=Se("flakes"),s=new Float32Array(xi*3),r=new Float32Array(xi*3),o=new Float32Array(xi),a=Float32Array.from({length:xi},()=>(n()-.5)*4.5),l=-sn+.004,c=Float32Array.from({length:xi},()=>.32+1.25*n()**4);for(let w=0;w<xi;w++){let b=n()*Math.PI*2,_=l+n()*1.25,S=Math.sqrt(n())*Math.sqrt(Math.max(0,Vi*Vi-_*_));s.set([S*Math.cos(b),_,S*Math.sin(b)],w*3),o[w]=.03+.1*n()+.03*(c[w]??0)}let h=new Me,d=new tn(s,3);h.setAttribute("position",d);let u=new ts({color:"#ffffff",size:.06,map:t,transparent:!0,opacity:.95,depthWrite:!1,sizeAttenuation:!0});h.setAttribute("grain",new tn(c,1)),u.onBeforeCompile=w=>{w.vertexShader=`attribute float grain;
${w.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * grain;")}`};let f=new Ys(h,u);f.frustumCulled=!1,f.renderOrder=4,i.add(f);let p=0,x=0,m=0;h.setDrawRange(0,0);let g=w=>{let b=w*3,_=n()*Math.PI*2,S=.5+.42*n(),R=Math.sqrt(n())*.97*Math.sqrt(Vi*Vi-S*S);s.set([R*Math.cos(_),S,R*Math.sin(_)],b),r.set([0,0,0],b)},v=0,M=0,y=0;return{tint(w,b){u.color.copy(w),u.size=b},fill(w,b){x=Math.min(xi,w),(x<p||b===0)&&(p=x),m=(x-p)/Math.max(.1,b),h.setDrawRange(0,Math.floor(p))},storm(){M=Math.max(M,e?.3:.95);let w=e?.2:.75;Math.abs(y)<w&&(y=y<0?-w:w)},burst(){if(!e){M=1.1,y=1.7;for(let w=0;w<xi;w++){if(n()<.3)continue;let b=w*3,_=n()*Math.PI*2,S=.82*Math.sqrt(n()),[R,C]=[S*Math.cos(_),S*Math.sin(_)];s.set([R,l+n()*Math.max(.05,.42-.5*S*S),C],b);let L=.4+2.6*n()**1.6;r.set([R*.9+(n()-.5)*1.1,L,C*.9+(n()-.5)*1.1],b)}}},step(w){v+=w;let b=Math.exp(-w/VM);M*=b,y*=b;let _=1-Math.exp(-w*3.2),S=M*.34,R=p<x;if(R){let C=Math.floor(p);p=Math.min(x,p+m*w);for(let L=C;L<Math.floor(p);L++)g(L);h.setDrawRange(0,Math.floor(p))}for(let C=0;C<Math.floor(p);C++){let L=C*3,U=s[L]??0,H=s[L+1]??0,A=s[L+2]??0,G=r[L]??0,X=r[L+1]??0,z=r[L+2]??0,lt=H<=l+5e-4&&X<=0;if(lt&&M<.2)continue;R=!0;let K=a[C]??0,tt=Math.sin(4.1*H+1.1*v+K)+Math.cos(3.3*A-.8*v-K),k=Math.sin(3.7*A+.9*v-K)+Math.cos(3.9*U+.7*v+K),ft=Math.sin(3.5*U-1*v+K)+Math.cos(4.3*H+.8*v+K),At=y*y*w,Z=Math.max(0,Math.sqrt(U*U+H*H+A*A)-.6)*M*2.2;G+=(-A*y+tt*S-U*Z+Math.sin(v*1.1+C)*.012-G)*_-U*At,X+=(k*S+(lt?M*.5:0)-Math.max(0,H)*Z-X)*_,z+=(U*y+ft*S-A*Z+Math.cos(v*.9+C*1.7)*.012-z)*_-A*At,U+=G*w,H+=(X-(o[C]??.1))*w,A+=z*w;let gt=Math.sqrt(U*U+H*H+A*A);if(gt>Vi){let xt=Vi/gt;U*=xt,H*=xt,A*=xt;let Dt=(G*U+X*H+z*A)/(Vi*Vi);Dt>0&&(G-=Dt*U,X-=Dt*H,z-=Dt*A)}H<l&&(H=l,G=X=z=0),s[L]=U,s[L+1]=H,s[L+2]=A,r[L]=G,r[L+1]=X,r[L+2]=z}return R&&(d.needsUpdate=!0),R},shake(w,b,_,S){let R=w*(e?.35:1);M=Math.min(1.5,M+R);let C=b===0?Math.sign(y)||(n()<.5?-1:1):Math.sign(b);y=Math.max(-1.7,Math.min(1.7,y+C*R*1.25));for(let L=0;L<xi;L++){let U=L*3,H=(s[U+1]??0)<l+.02?1+4.6*n():.5*n();r[U]=(r[U]??0)+((n()-.5)*2.4+b*Math.cos(S)*.25)*R,r[U+1]=(r[U+1]??0)+(H+Math.abs(_)*.15)*R,r[U+2]=(r[U+2]??0)+((n()-.5)*2.4+b*Math.sin(S)*.25)*R}}}}function um(i,t,e,n){let o=new Float32Array(42),a=n(new Me),l=new tn(o,3);a.setAttribute("position",l);let c=n(new ts({color:"#cfd8ea",size:.17,map:t,transparent:!0,opacity:.34,depthWrite:!1,sizeAttenuation:!0})),h=new Ys(a,c);h.frustumCulled=!1,h.renderOrder=3,i.add(h);let d=0,u=f=>{d+=f*.16;for(let p=0;p<14;p++){let x=(p/14+d)%1;o[p*3]=e[0]+Math.sin(x*5+p)*.22*x+x*x*1.5,o[p*3+1]=e[1]+x*4.2,o[p*3+2]=e[2]+Math.cos(x*4+p*2)*.2*x}l.needsUpdate=!0};return u(0),u}function dm(i,t,e){let n=!!e&&(e.words!==""||e.from!=="");return t<=i?{x:i*(n?.6:.5),y:t*.53,side:t*.86}:n&&t<i*1.6?{x:i/2,y:t*.64,side:i*.8}:{x:i/2,y:t*.62,side:i*.97}}function fm(i,t,e){let n=[];for(let s of i.split(/\s+/).filter(Boolean)){let r=n.at(-1);if(r!==void 0&&e(`${r} ${s}`)<=t){n[n.length-1]=`${r} ${s}`;continue}let o="";for(let{segment:a}of e(s)<=t?[{segment:s}]:new Intl.Segmenter("et").segment(s))o&&e(o+a)>t&&(n.push(o),o=""),o+=a;n.push(o)}return n}function WM(i,t,e){let n=fm(i,t,e),s=Math.max(0,...i.split(/\s+/).map(e));for(let r=t*.95;r>Math.max(s,t*.4);r-=t*.05){let o=fm(i,r,e);if(o.length>n.length)break;n=o}return n}var XM=.17;function pm(i,t,e,n,{words:s,from:r}){let o=e>t,a=s.length>40,l=o?t*.84:n.x-n.side/2-t*.06,c=n.y-n.side/2-e*.025,h=o?c-e*XM:e*.7,d=g=>i.measureText(g).width,u=t*(o?a?.05:.062:a?.02:.026),f=[],p=0;for(let g=0;g<12&&(i.font=`400 ${String(u)}px 'Libre Caslon Text', Georgia, serif`,f=WM(s,l,d),p=f.length*u*1.3+(r?u*1.35:0),!(p<=h));g++,u*=.93);let x=o?t/2:t*.04,m=o?c-p:(e-p)/2;Object.assign(i,{textAlign:o?"center":"left",textBaseline:"top",fillStyle:"#f5efe2",shadowColor:"rgb(13 12 24 / 0.7)",shadowBlur:u*.4});for(let g of f)i.fillText(g,x,m),m+=u*1.3;r&&(Object.assign(i,{font:`500 ${String(u*.72)}px 'Instrument Sans Variable', system-ui, sans-serif`,fillStyle:"#e3b358"}),i.fillText(r,x,m+u*.35,l))}var du=27,mm=30,gm=14,ii={s:1.25,times:3,wide:.075,high:.1,roll:.13},qM=1.65,YM=3.4,xm=219.3;function KM(){return cn(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)})}var _m=(i,{open:t})=>[...new Set((t??[]).flatMap(e=>wo(i,e)??[]))];function $M(i){let t=new Qs("#a9c4ff",2.3);t.position.set(-2.6,2.7,-1.5),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-1.15,right:1.15,top:1.15,bottom:-1.15,near:.5,far:7}),t.shadow.bias=-5e-4,t.shadow.normalBias=.006,t.shadow.radius=5;let e=new Qs("#ffd2a6",.7);e.position.set(2.6,1.5,3);let n=new jr("#8fabec","#5a5268",.75);return i.add(t,t.target,e,n),()=>{t.color.copy(mn.sun),t.intensity=2.3+.9*mn.warm,e.intensity=.7+.7*mn.warm,n.color.copy(mn.air),n.intensity=.75+.55*mn.warm}}function ym(i){let t;try{t=new Pl({antialias:!0})}catch{return null}let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.shadowMap.enabled=!0,t.shadowMap.type=as,t.shadowMap.autoUpdate=!1,t.toneMapping=io,t.toneMappingExposure=1.05;let n=t.domElement,s=new ji,r=am(s,t,Pe),o=$M(s),a={at:0,to:0,rate:1},l=new Ce;l.rotation.order="ZXY",s.add(l);let c=KM(),h=qp(c),{body:d,plate:u,write:f}=Mp(l,r.grain,()=>{Pt()}),p=new Ce;s.add(p),Sp(p,r.grain,c);let x=Op(s,r.cube,e),m=hm(l,c,e),g=new js("#ffab55",0,0,2),v=new js("#ffa04a",0,0,2),M=new Ce;l.add(M),M.add(g,v);let y=[],w=(I,B)=>{B&&(B.group.removeFromParent(),y.push(...B.trash));let $=new Ce;I.add($);let j=[],dt=Tt=>(j.push(Tt),Tt);return{group:$,trash:j,keep:dt,kit:{...h,keep:dt}}},b=null,_=null,S=null,R=null,C=null,L=null,U=[],H=0,A=null,G=I=>(b=w(M,b),b.group.scale.setScalar(1/I),b.group.position.y=-sn,b),X=(I,B,$,j,dt=null)=>{S=w(b?.group??M,S);let Tt=yp(I,B,j,dt);return S.group.add(zp(I,Tt,B,$,B<du?j:null,S.keep)),ic(S.group,Tt,S.keep),{yard:S,trees:Tt}},z=(I,B,$,j,dt)=>{B.position.set($,0,j),B.rotation.y=dt,I.group.add(B)},lt=()=>{let[I]=A?.placed??[];!b||!A||!I||(_=w(b.group,_),R=A.hand?Wp(I,A.hand,_.kit):au(I,A.facts,A.color,_.kit,!0,A.changes,A.opened,A),_.group.add(R.group),R.mark(C))},K=()=>{if(!A)return;let{placed:I,radius:B,main:$}=A,j=R?.door??null,{yard:dt,trees:Tt}=X(I,B,$.etak,j,A.trees),ot=(ct,Gt,qt=0,he=0,xe=0)=>{ct.userData.power=Gt,ct.intensity=Gt,ct.position.set(qt/B,he/B-sn,xe/B)};ot(g,0),ot(v,0);let wt=[];if(j&&B<du){let ct=Hp(dt.group,I,j,B,dt.kit),Gt=Math.max(2.4,ct*.62);for(let qt of[-2.3,2.3]){let[he,xe]=[j.x+j.nx*Gt+j.nz*qt,j.z+j.nz*Gt-j.nx*qt];if(!(Math.hypot(he,xe)>B*.8||!ni(I,j,he,xe,.6))){dt.group.add(Gp(he,xe,dt.kit)),ot(g,.1,he,nc,xe),wt.push({x:he,z:xe});break}}ot(v,.07,j.x+j.nx*1.4,2,j.z+j.nz*1.4)}U=[],H=0;let It=B<mm?tt(dt,A,j,wt,Tt):null;j&&B<du&&kp(dt.group,I,B,j,dt.kit,It)},tt=(I,{placed:B,radius:$,yard:j=Lp},dt,Tt,ot)=>{let wt=null,{men:It,...ct}=j,Gt=Yl(B,$,dt,Tt,1,ot),qt=[];for(let[xe,ke]of[[0,0],[1.35,-.5],[-1.35,-.5],[2.7,-.5],[-2.7,-.5],[.7,-1.9],[-.7,-1.9],[2.05,-1.9],[-2.05,-1.9]]){if(!Gt||qt.length===It)break;let[Ie,Be]=[Gt.x+xe*Math.cos(ye)+ke*Math.sin(ye),Gt.z-xe*Math.sin(ye)+ke*Math.cos(ye)],Vn=Math.hypot(Ie,Be)<$*.84-.7&&ni(B,dt,Ie,Be,.65)&&ql(ot,Ie,Be,.65)&&Tt.every(fe=>Math.hypot(fe.x-Ie,fe.z-Be)>1);if(qt.length>0&&!Vn)continue;let Le=lu(I.kit,qt.length);Le.scale.setScalar(1-.09*qt.length),z(I,Le,Ie,Be,ye),qt.push({x:Ie,z:Be})}H=qt.length,H<It&&U.push("men"),Gt&&It>0&&Tt.push({...Gt,gap:.4+.6*It});for(let xe of["car","dog","cat","sledge"]){if(!ct[xe])continue;let{make:ke,scale:Ie,gap:Be,turn:Vn}=Dp[xe],Le=(xe==="car"?null:_p(B,$,dt,Tt,Be,ot))??Yl(B,$,dt,Tt,Be,ot);if(!Le){U.push(xe);continue}let fe=ke(I.kit);fe.scale.setScalar(Ie),z(I,fe,Le.x,Le.z,ye+Vn),Tt.push({...Le,gap:Be}),xe==="car"&&(wt=Le)}let he=Yl(B,$,dt,Tt,1,ot);return he&&Gt&&z(I,cu(I.kit),he.x,he.z,Math.atan2(Gt.x-he.x,Gt.z-he.z)*.6+ye*.4),wt},k=()=>{if(!A)return;A.placed=gp(A.main,A.all,A.radius,A.turn);let I=G(A.radius);for(let B of A.placed.slice(1))I.group.add(Ip(B,I.kit));lt(),K(),L=R?.smoke?um(I.group,c,R.smoke,I.keep):null},ft=()=>{let I=R?.fittings.doors[0];return I?Mo(I):null},At=I=>!A||!R||(A.front=Math.round(ar(A.main,I))%360,A.changes=uu(R.fittings,A.changes,A.front),A.turn===I*90)?!1:(A.turn=I*90,k(),!0),Z=({areas:I=null,...B})=>{if(C=null,B.hand){let{main:Be,changes:Vn,front:Le,homes:fe,rowLeft:En,hand:{radius:Ro,turn:ys}}=B;return A={...B,radius:Ro,low:[],opened:{building:Be,posts:[],beams:[]},placed:[],turn:ys,guessed:null},k(),{changes:Vn,front:Le,homes:fe,rowLeft:En}}let $=om(B.main),j=dp($),dt=jp($),Tt=B.guess,ot=Tt&&B.homes?Tp($,Tt.around,Tt.address,B.homes):null,wt=ot??(Tt?Vl($,Tt.around,Tt.address):null),It=Tt&&!ot?void 0:B.homes,ct=wt&&To(wt.door),Gt=ct?{...B.changes,door:ct}:B.changes,qt=I&&!Gt.open?tm(dt,I):null,he=(qt&&em({low:dt,doors:[wt?.door??mp($)]},Gt,qt,ct))??Gt,xe=hu($,_m(dt,he),dt),ke=wt?.bearing??B.front;A={...B,homes:It,changes:he,main:$,radius:j,low:dt,opened:xe,placed:[],turn:pp(xe.building,he.door,ke),guessed:ct,...ke!==void 0&&{front:ke}},k();let Ie=wt||It&&ke===void 0?ft():null;return Ie!==null&&At(Ie),{changes:{...A.changes,style:{...A.changes.style,frame:R?.style.frame??null}},front:A.front,homes:It,rowLeft:It&&A.rowLeft?!0:void 0}},gt=I=>{G(gm);let{yard:B}=X([],gm,"clearing",null);z(B,lu(B.kit),2.2,4.6,ye),z(B,cu(B.kit),-1.6,6.2,ye+.7),oe=I},xt=new Qe(24,1,.1,30),Dt=5,St=new no,Lt={w:0,h:0},re={sky:0,festive:!1,whirl:!1},Nt=0,Pt=()=>{V===0&&(V=requestAnimationFrame(nt))},Xt=Xp(n,-ye,!e,Pt),it=cm(-ye,e),pt=()=>Xt.yaw+it.globe()+.17+(e?0:.24*Math.sin(E*.34-.5)),q={x:0,y:0,side:390},rt={...q},at=()=>{Dt=1/(Math.tan(xt.fov*Math.PI/360)*rt.side/Lt.h)+.35,xt.setViewOffset(Lt.w,Lt.h,Lt.w/2-rt.x,Lt.h/2-rt.y,Lt.w,Lt.h),xt.updateProjectionMatrix()},Ot=()=>{let[I,B]=[n.clientWidth||390,n.clientHeight||844],$=i.getBoundingClientRect();Object.assign(q,{x:$.left+$.width/2,y:$.top+$.height/2,side:Math.max(B*.3,Math.min($.width,$.height))}),!(I===Lt.w&&B===Lt.h)&&(t.setSize(I,B,!1),Object.assign(Lt,{w:I,h:B}),xt.aspect=I/B,Object.assign(rt,q),at(),n.classList.contains("drawn")&&t.render(s,xt))},mt={x:0,y:0,vx:0,vy:0},Zt=ii.s,Qt=0,ee={at:1,to:1,rate:7},F=!1,ge=0,kt={thick:1,wanted:1},oe="",vt=!0,be=!1,zt={level:0,wanted:0},Wt=[],P={yaw:NaN,roll:0},E=0,V=0,ht=0,et=Math.min(window.devicePixelRatio||1,2),_t=[],yt=0,Q=I=>{if(_t.push(I),_t.length<10)return;let B=_t.sort(($,j)=>$-j)[5]??0;_t=[],!(B<45||et<=.5)&&(et=Math.max(.5,et*.65),t.setPixelRatio(et))},nt=I=>{if(V=0,document.hidden)return;ht!==0&&Q(I-ht);let B=Math.min(.04,ht===0?.016:(I-ht)/1e3);ht=I,E+=B;for(let[fe,En]of[["x","vx"],["y","vy"]])mt[En]+=(-210*mt[fe]-15*mt[En])*B,mt[fe]=Math.min(.16,Math.max(-.16,mt[fe]+mt[En]*B));let $=Math.abs(mt.x)+Math.abs(mt.y)+Math.abs(mt.vx)+Math.abs(mt.vy)>.002;Zt=Math.min(ii.s,Zt+B);let j=Math.sin(Math.PI*Zt/ii.s)**.8,dt=Math.PI*2*ii.times*(Zt/ii.s);Zt<ii.s*.8&&dt>(Qt+.5)*Math.PI&&(m.shake(.5,Qt%2===0?1:-1,1,pt()),Qt++);let Tt=$||Zt<ii.s,ot=Tt?mt.x+j*ii.wide*Math.sin(dt):0,wt=Tt?-mt.x*1.1-j*ii.roll*Math.sin(dt-.5):0,It=it.step(B);M.rotation.y=it.ground();let ct=Xt.step(B)||It;Math.abs(pt()+it.ground()-P.yaw)+Math.abs(wt-P.roll)<.01||(t.shadowMap.needsUpdate=!0,Object.assign(P,{yaw:pt()+it.ground(),roll:wt})),l.rotation.set(0,pt(),wt);let Gt=Math.abs(wt),qt=-Pe*(Math.cos(Gt)-1)+1.02*Math.sin(Gt)+(Tt?Math.max(0,mt.y)+j*ii.high:0);p.position.set(-ot,-qt,0);let[he,xe]=[ee.to-ee.at,Math.hypot(q.x-rt.x,q.y-rt.y,q.side-rt.side)],ke=he!==0||xe>0;if(ke){let fe=e||Math.abs(he)<.002&&xe<.3?1:1-Math.exp(-B*ee.rate);ee.at+=he*fe;for(let En of["x","y","side"])rt[En]+=(q[En]-rt[En])*fe;xt.zoom=ee.at,at()}xt.position.set(-ot,-.08-qt+Dt*Math.sin(Xt.tip),Dt*Math.cos(Xt.tip)),xt.lookAt(-ot,-.08-qt,0);let Ie=kt.wanted-kt.thick;if(kt.thick+=Math.sign(Ie)*Math.min(Math.abs(Ie),B*(Ie>0?2.2:1/YM)),(kt.wanted===1||re.whirl)&&m.storm(),Ie<0&&yt===0?yt=et:Ie===0&&kt.thick===0&&yt>0&&(et<yt&&t.setPixelRatio(et=yt),[_t,yt]=[[],0]),zt.level+=(zt.wanted-zt.level)*(1-Math.exp(-B*2.4)),x.flurry(kt.thick,zt.level*(e?1:.86+.14*Math.sin(E*2.1)),E,wt),kt.thick===1&&(Wt.forEach(fe=>{fe()}),Wt=[]),kt.wanted===0&&kt.thick<.42&&(zt.wanted=0),kt.wanted===0&&kt.thick<.35&&f(oe,vt),a.at!==a.to){let fe=a.to-a.at;a.at+=Math.sign(fe)*Math.min(Math.abs(fe),a.rate*B),Fh(a.at),m.tint(mn.flake,.06+.035*Math.min(1,mn.warm*1.4)),o(),h.ice.opacity=.85*mn.snow.value}let Be=F&&kt.thick<=.62?1:0;ge+=Math.sign(Be-ge)*Math.min(Math.abs(Be-ge),B*.7),R?.light(ge);let Vn=xo.step(B);for(let fe of[g,v])fe.intensity=Number(fe.userData.power??0)*(.02+.98*ge);for(let fe of sc)fe.color.copy(fe.full).multiplyScalar((.06+.94*ge)*(fe.yule?1-.8*mn.warm:1));Nt+=Math.sign(re.sky-Nt)*Math.min(Math.abs(re.sky-Nt),B*.6),x.sky(Nt,e?re.festive?xm:0:E,re.festive);let Le=m.step(B);L?.(B),b&&(b.group.visible=kt.thick<1||t.shadowMap.needsUpdate),t.render(s,xt);for(let fe of y)fe.dispose();y=[],n.classList.contains("drawn")||n.classList.add("drawn"),Le||ct||Tt||ke||!e||kt.wanted===1||Ie!==0||ge!==Be||a.at!==a.to||Vn||Nt!==re.sky?Pt():ht=0};document.addEventListener("visibilitychange",()=>{ht=0,Pt()}),n.addEventListener("webglcontextrestored",()=>{r.reflect(),t.shadowMap.needsUpdate=!0,Pt()}),t.setPixelRatio(et);let Mt=i.firstElementChild;e?Mt?.remove():n.addEventListener("animationend",()=>{Mt?.remove()},{once:!0}),i.append(n),Ot();let D=new ResizeObserver(()=>{Ot(),Pt()});D.observe(i),D.observe(n),window.addEventListener("scroll",()=>{Ot(),Object.assign(rt,q),at(),Pt()},{passive:!0});let st=(I,B)=>{let $=n.getBoundingClientRect();St.setFromCamera(new ut((I-$.left)/$.width*2-1,1-(B-$.top)/$.height*2),xt)};return{place(I){let B=Z(I);return oe=I.label,vt=!1,kt.thick=kt.wanted=0,f(oe,!1),t.shadowMap.needsUpdate=!0,Pt(),B},mood(I){I.festive!==void 0&&I.festive!==re.festive&&(Nt=0),Object.assign(re,I),Pt()},fill(I,B){m.fill(I,B),Pt()},zoom(I,B,$){ee.to=I,ee.rate=B,$!==void 0&&(ee.at=$),Pt()},where(I,B,$){if(!R)return null;let j=R.group.localToWorld(new N(I,B,$)).project(xt),dt=n.getBoundingClientRect();return[dt.left+(j.x+1)/2*dt.width,dt.top+(1-j.y)/2*dt.height]},storm(I){f(I,!1),kt.wanted=1,zt.wanted=0,m.shake(.8,-.4,1,pt()),Pt()},clear(I){b||(gt(I),t.shadowMap.needsUpdate=!0),kt.thick>.9?m.burst():m.shake(.5,.4,1,pt()),kt.wanted=0,zt.wanted=R&&!e?1:0,Pt()},ready(){zt.wanted=1,Pt()},async show(I,B){if(kt.thick<1&&await new Promise(j=>{Wt.push(j)}),B.aborted)return{changes:I.changes,front:I.front,homes:I.homes,rowLeft:I.rowLeft};let $=Z(I);return oe=I.label,be=I.gift&&Np(new Date)!==null,ge=0,t.shadowMap.needsUpdate=!0,Pt(),$},pen(I){vt=I,Pt()},name(I){oe=I,Pt()},shake(I,B,$){let j=Math.min(1,Math.max(0,I));m.shake(j,B,$,pt()),Pt()},swing(){e?m.shake(1,0,1,pt()):Zt=Qt=0,Pt()},push(I,B,$){e||(mt.vx-=I*$*1.5,mt.vy-=B*$*1.5,Pt())},near(I){ee.to=I?qM:1,Pt()},part(I,B){return st(I,B),St.intersectObject(u).length>0?"plate":x.hit(St)||St.intersectObject(d).length>0?"globe":null},touch(I,B){if(!R?.shell||!b)return null;st(I,B);let[$]=St.intersectObject(b.group).filter(({object:ct})=>ct===R?.shell||ct.castShadow);if(!$?.face||!R.group.children.includes($.object))return null;let{x:j,y:dt,z:Tt}=R.group.worldToLocal($.point),{x:ot,z:wt}=$.face.normal,It=Math.hypot(ot,wt)||1;return{x:j,y:dt,z:Tt,nx:ot/It,nz:wt/It,wall:$.object===R.shell}},fittings:()=>R?.fittings??null,low:()=>A?.low??[],roomy:()=>!!A&&A.radius<mm,yard(I){A&&(A.yard=I,K(),t.shadowMap.needsUpdate=!0,Pt())},lacking:()=>U,men:()=>H,style:()=>R?.style??null,guessed:()=>A?.guessed??null,change(I,B=A?.homes,$=!1){if(!A)return{changes:I,front:void 0,homes:void 0,rowLeft:void 0};let[j,dt]=[ft(),A.turn],Tt=R?.fittings.row??null;if($&&B&&B!==A.homes&&I.door&&j!==null&&R){let ct=hn(A.opened.building),Gt=So(A.main,ct,j,B,A.rowLeft),qt=R.fittings.doors.slice(1,1+I.doors.length).filter(xe=>xe!==null),he=Gt?.side===j?$l(ct,Gt,gs(Gt,I.door),qt):null;he&&(I={...I,door:To(he)}),A.guessed&&(A.guessed=I.door)}let ot=()=>[R?.door,...R?.door?.others??[]].map(ct=>ct&&[ct.x,ct.z,ct.nx,ct.nz].map(Gt=>Gt.toFixed(2)).join(" ")).join(),wt=ot();I.open!==A.changes.open&&(A.opened=hu(A.main,_m(A.low,I),A.low)),A.changes=I,A.homes=B,lt();let It=ft();return Tt&&It!==null&&(A.rowLeft=Tt.side===(It+3)%4||void 0),It!==null&&(It!==j||(A.front!==void 0||B)&&It*90!==A.turn)&&At(It)?(it.from(Xt.yaw,(A.turn-dt)*Math.PI/180),e||m.shake(.5,Math.sign(it.ground()),.6,pt())):ot()!==wt&&K(),It!==null&&B&&A.front===void 0&&At(It),t.shadowMap.needsUpdate=!0,Pt(),{changes:uu(R?.fittings??{doors:[]},A.changes,A.front),front:A.front,homes:A.homes||void 0,rowLeft:A.homes?A.rowLeft:void 0}},roomFor:()=>A?Jh(A.main,hn(A.opened.building),A.turn/90%4,A.rowLeft):0,rooms(I){xo.light(I),F=I>0,Pt()},season(I,B){a.to=I,a.rate=Math.abs(I-a.at)/Math.max(.05,B),Pt()},light(I){A&&(A.lit=I,lt(),t.shadowMap.needsUpdate=!0,Pt())},mark(I){I!==C&&(C=I,R?.mark(I),Pt())},paint(I){A&&(A.color=I),R?.paint(I),Pt()},picture(I,B,$=null){let j=()=>n.getContext("webgl2")?.isContextLost()??!0;if(!A||j())return Promise.resolve(null);let dt={size:{...Lt},seen:{...rt}};m.shake(.8,.4,1,pt());for(let qt=0;qt<55;qt++)m.step(.04);R?.light(1),R?.mark(null),x.flurry(0,0,0,0),x.sky(1,be?xm:E,be),f(oe,!1),l.rotation.set(0,Xt.yaw+it.rest(),0),M.rotation.y=0,p.position.set(0,0,0),t.shadowMap.needsUpdate=!0;let Tt=(qt,he,xe,ke)=>{t.setPixelRatio(ke),t.setSize(qt.w,qt.h,!1),Object.assign(Lt,qt),Object.assign(rt,he),Object.assign(xt,{aspect:qt.w/qt.h,zoom:xe}),at(),xt.position.set(0,-.08+Dt*Math.sin(Xt.tip),Dt*Math.cos(Xt.tip)),xt.lookAt(0,-.08,0),t.render(s,xt)},ot=dm(I,B,$);Tt({w:I,h:B},ot,1,1);let wt=$?document.createElement("canvas"):n,It=$&&Object.assign(wt,{width:I,height:B}).getContext("2d");It&&(It.drawImage(n,0,0),pm(It,I,B,ot,$));let ct=new Promise(qt=>{wt.toBlob(qt,"image/jpeg",.93)}),Gt=j()||$&&!It;return f(oe,vt),R?.mark(C),Tt(dt.size,dt.seen,ee.at,et),Pt(),Gt?Promise.resolve(null):ct}}}var hr=(i,t,e,n)=>[...i,...t,...e,...i,...e,...n],ZM=[...hr([-6,0,4],[6,0,4],[6,3.2,4],[-6,3.2,4]),...hr([6,0,-4],[-6,0,-4],[-6,3.2,-4],[6,3.2,-4]),...hr([6,0,4],[6,0,-4],[6,3.2,-4],[6,3.2,4]),6,3.2,4,6,3.2,-4,6,6.2,0,...hr([-6,0,-4],[-6,0,4],[-6,3.2,4],[-6,3.2,-4]),-6,3.2,-4,-6,3.2,4,-6,6.2,0],JM=[...hr([-6,3.2,4],[6,3.2,4],[6,6.2,0],[-6,6.2,0]),...hr([6,3.2,-4],[-6,3.2,-4],[-6,6.2,0],[6,6.2,0])];var vm=(i={})=>({etak:"999001",ehr:"199900001",ads:"EE99900001",tyyp:10,als:"2024",x:500250,y:6500250,h:6.2,northDeg:0,roofFaces:2,size:[12,6.2,8],walls:ZM,wallAo:[],sokkel:[],roofs:JM,fascia:[],footprint:[],...i});var Mm="data:image/webp;base64,UklGRmoxAABXRUJQVlA4IF4xAACQ/wCdASqAAYABPlUmkEUjoiOUafWcOAVEsbdHgZ2iqdSvZxViqax6Ae5Cn5j7Dx/9L/r/5b09ON++z3v+C/afx441PO39vzNej/Nr/zv/L7U/1F7A/7B9QfzYebL6hPQF/nn+k6630V/Lx9qf92v21zBGZVzx/neLfo5+o7ZuIf4DwR+6L9TjH4CntDh1wHd0xQKuz+UvoE+T//u+dL7A9hP9hQObApKSPhsL6Eq6sOdez07Eqv7w4p0jrYIq5BO8DFmNnWNML2VEGdrTYcbH1ptZqksw7fd6ZSXZ4YKRB/VHxyXbMvyjL2AjI86a+oyO2kSfd1K66us1KpuHOO4+htWl19IsfYpvuhO+KbltymZSlMv7CIJVOFjzINhLZ03Q+DAprpd+xLkP76gDc1MpPdSCnsDQzny1ReZUineCQEU9FfVRBrKEcUhqaDnt83Xdq+BEKwpVnCLNyfvv/VvZKKY9lV0SKGjdze5WSYU9AyLc3e4RXcnMT8soixuJ9kbVN2jV5fwZ8ICSyjGfmP//1lGXTP/8IzLfVuPNL8k5MYVVUis7xaHeU3Z6kT9u9f5dSyCK275M9O/L6O47FfS01RCt6wp28H2F5gbJpMb8Pf/ko0HXGVJrhx0gqG/P/2hWf/5TMbkWUKF1+6Fjnkm+P1eXO4Yh0QdwkVjaomzMPPhk0q66OrXfq6Yml4f2hUHisKBsITsr8R+rqAHNjaP++s35fVcxYD48kz+xZRlzz5Zjn4tYEiD/Q3vtAF6iwI2xGvYGyXtFNfsJ6cnbqSBX/vMr2vcfHTkGCwKuUkLWcQx3DmX3V1vFaj8NV4wUiJ8ZReobdCjqZx9Nj1tiHDmb00bUFDMM/kTJuwnNi57u+1iHyD/0EEg+JXQ5Jp2d+9qVXnMhn7ArzPJEufAnJ+Vc4F8xEYo7xIk9nviWfoh9ojFr9pNfCsRUX+xCF2KSXRtsySoTH9SGL3t2EF41BTUo66GNcbnRDz9ip3iLU4Luh/kziXp3s3Ar+o9TA3tptAVbkWhDdnLoluCapRFk74bKOfkD1k1+zo9lhBevbJEo3v1F0nDO4zD+24LZO1aDKmzt6M1On6xF6PAhzFZ8ByQNPXzWS8vyq5AXPo7dw73NxGwFCq2293EaAdKYjLVzigmHpjK+dZBgpalPOErfCw8PvJGVMLun5kOvjgPhKcs+2ij/jDxI+SmLTR/xb0B6CJZ4PWhN1icqnByVEh7izenhpiymtcQMbydk7HhsGBcaXEAj3b3IAe2IaDy9gGXSvoVHZlNDBwbCPYFYKiV5amrFSuZMwW5hoFMhKK4RQ5RQSMn+6Pxv0XlpXrAUYtE2+VuqTOOsjckdIBKIR3ZX2x+Q1oJnhPtpruryAt1H8Pcmmj1VOP0WAs/Uxk7PDrduBLhA8xSh+U2PrMNLjB7bbAXOdVlqA9xFsGEhFz66tA+mnqMwo2oeW9cT9xlkOoBSfxg57LxBv8E31liHfHjYLoUhMv+03konZ0y7zJXo+4ocp0hQqgK45yQNVttuBk+M1f1sc3HwC+nBLqJdy8kfxQoeJ8MDAcdYFD323RC69ukvMExqevRDp3X7QWkOOl80GwtSs/uyi6dDKsZPOaz+QEuaiiPR76vc0JCOpCH82+W5yGHClGTL49Sq3Axooxt3IN6O4nxKsL/sOWcl9TJE49i5KwYCl3qsf9lr3p8DA5gHwMittMCe/P3p1erdh8jzPOnR/hUnstAdbyW9B5gtzLu+eKvg9387L36y1ujSyyyv92/uq/GVav1/QAxfm7NYE9Gitvvb9LWQjZ/sXuDG5+aJRe9IMYhyhE+IGsiIoIE9vFp3uO0ELcI7Rh1ksPMo78/ZY0YnxrhB9xA5slAQVft4/9v0O7IY+3QxJ0qvOdC3enGcg/LdMkjjsD/cSqeHs6Mo8D6qMZcTM0f7zMFMSRs1gbxPN2vO/X72KXabY5o31xbQzmasRaYlY0NNb6sKUbWxNFcSCT2r4YNGYNF/N3nLWsDdpksWxwAOFokngz1YAwhAuS4P+hhmLWEf0Sx38vyPHSkvuGoOkqBnQwuFg4Hv3rUkvvDgmrtwo2HGnwtT0hxe1XdC8HWzgkS0pBBJVqVZk+dLB5Kde+zJ7rUMpZe3iI5wU0AD4lU6eF53vfJUAHyP01H87hUJLtZwS5Y0aWg4y4wZKK4+xrtvJJmprhsAjVtT/kcSbZM8YHfXL4pvIhCzw3rBwU7qByuE1+cc44Vaz2ltAP7FEkYESxj9ZSCbc4s9d2eGxCDzp+pOx/BhWC4zUQTgYFMIf9QERQBBJi+1NCTMHkKSG8J+AsJyGXMewXwbuezvcXZOKkASDrkWpM+/UDTc4UKZCPoix6n8DXFkBbL+w/pXykmgY1MjtF9wIfE6yb+7JJK43wApEdRE1RLEHNVyENoz8HYuEOWy4yaBsVxp8d3i4fpT3DG+m4uM+HRyt7LMgKZNGhGX30tfPxqXsDSy1iUbD0OTx+f5Ya1BvjbAPWJ804cBtDqFz4m8Rj2c6IjiKw68vcNrCZKNILfV8hixH26bq2GExZ0I8PHE6pmZv//mDW39Y+RWaaBwL1FFvRz7EMblxmNgb6A86G5TZ/sPQYvI7mXFxQNEaU/4qwqWW39hkRvsty54yW4g9WcdnbVzQqNjft7nTEx9weRAMT2jVg/EqsfkvR3gAVQYy2KQSxHFpCrGI5ykHMYnFLN1nW3DRAh1tZWsS+p4/yJ0ktIAAP7THuee7GaHd9tpXuq737B41Pk2KHqA54M8ITnQzPLUHTA6qNDbzv3Y7ktBzVf6j73ZfJZNAA/1BucO9rdHOffOwbJRHGl/Ny7Ao/uf/X+gM8qgeTYZogfvDAvgJN9hx77uuOQ6noH8mDlmoHLhAomdf3qWOnszRZQAVrp+kTJq6C+7keetUNadJTLoYHux5YwBPAw3IIIV7WcFe1Wb6v0jyX/hLIUO6FU31EBtecoz5HqBbsswZj2zYmzAE5fTZ4/z50AYVKeEgQCfxAczmHqGzmmU2EEfytYW9b+V5IH024iAI0FEOcqJgZDrAVutSdlmIh1tFhzhvw08MFfAkrV+C2VuzuLGQBv+D+se4dIeKEqUHjeMDplVPZTH7cKrYZcqwAwZRBQOI2/Xwv6nXs8/cjV7Mfy4M8ThomwfrxayfpdT1MtX1KNwrs3or/eywd6r7WSjzCEd5IFhRm/z/wkGPzxBa6WjWQr7aQsG/7whc8cuzLUcTV0zzexLP/SWOVIZPzdrt1Vvk3fu3NWbduYPsHdqIvGwMn6apdk7oV4QDbihpqZw54fwVQC60gxBtcZk8ur7kWVMsGopSRgQD0I7bIHYgtLLy8gsy0JCVtQsOGzNGRat1ZNbZz09VvjBjlHCvpqBlk7+uaXa1yAYxT8MZphwrQynxTrsGgmW7ylu74XGqCb3NwZvH0GgRkSKOu0EzXAGt1RYhoMOKClEBb74sxzTPlya+STNHe3yQWdjiuuc7GULi9WLC4DBqSk1+Kwf/d4Jb+J9JIOdbPFyNuaItixsUwYU7/LFUhJ4gKxc+qMwK4ZLJZ20kVH6LaWXUp/z+Cf/zole6UZ2lqjt6ZeSJGvM04HAFJtn24VSK1fI8f7Y2ATYdXV4ALDvpD0uaTULgDbZCrEJK12hmE2qoYB6o31BgJra8FPgoKArYR0pyqNSqAsopxXkUdxU/cp3H65Rl2DtlbJWN819v53OQ0MR6nOQhD0QW4ERJFl1RtW3QjgDTa6eSnPARYAfIIoVeB81xgNkgYYCweCfNZHor2qo+m0laLWZlj6zoHATntRZdwy3zhsvhCw/TgDniuHwi+xzlDsfnfxl9ufGJkHgTtWc62J5ZEFrGyRenDKjoyfOn07OW/EP6WCT73GAW7Kn3LHym1uca2kIZRO85BmB3QkwmUPRmP+lMG5VZulHJHdykNMh8+n+HKx62f45geO9hsljHPWAGOIAU3kfY6LCjftkQhtQyB71B1ZAsH3osjcTWKRcyVaGyTMqS+UctolY8UXpYY7bZ40xntWn7e8YQMTLcosbsSQUpyDcVUExsdVtQKn7q3PqcUyNhSj8NmrA27YMUxEDzOEEWdwZlWuyE6eA6JKSnzP+zbxd6kZQQLkM5cCtSH1lPpm0nVlqL465oQnaShqi67K099kdQYXprsYWUraXA1Y34ptRWGx+PIaqCDFtiwUQrVYptYn2W7k+Org2Ex+fKUCFmMa9i4Fk6lXjsWATwK/LCDt5k/Z3My9q1pxSJk8rsEWyPC6cFGr0Gc40Wj95yll5hDVyRbeoUZclaH+QGae5Lw9IVETYKJDNIPskwHCn1DBKRuHaSO/IzIump2IDdvonepVMfQNHJPXNBP3SwMtLvztCLv1oeQKC5hd4DjPoKsHzOEkotKsQ3ALAGTPtuOZy/gA5jSDVD7YPwhFwOiOgOqS8xWNGbhNIv53xXBl8aeA0h4Ys02QUNKw5G/fdJnrS5F80JhSHKumzDKtooO2P7cHRybafy7oM81iszm67Gs88axUbN4ouJDlyWtA0kRn273oFL7xcLZLqtSe0HitkTfC/xYd+zFpYxQEPndQsp4i5A0oAS4+/iRD5JAt+FQXrnA7aLSWYpQJ63tOc4pb91Q68ID8q8fg3/5hK2IcZWaajlwX/VtgabIXpvQiLy3ysci6XHRC6uMjpuOjE2ydHw1lYytKOGyS0BNCiSP0zlrzqOFKh6I10WyC7ftKTo5MAsCS0xLbop9uM8+igXlE+6fDK/OD531cvqzqOmx+ro9zlGmFgtZAWQMFndqMP0jKJFKmAh8BwGI9rcClr982FbJzJ8/kfRVB6UCbE2l03QQkcKnkV+KvV6FGbMhpv8mXu2JIa5TzumA42amX6JIOswcW3NYK7qTPKj0mNrY1gwGFf36euGl3VwvUdTKN+CnZYZl8wJXNzyqy8LC18z01mFibXoVBDq2taoEe+aTiS+NxmiIPn8XKL9xL9/Vr7JIBOPEdpNRbl3ePCm4C5pjtqG/O+LWpNTPw24ICAe+a90mpOEIX7xnO6fn8JLfKb/V3ClT2l3Vuds9S38Om7HUE1vlOlvArsi1HLU2xJJjp8jOVUQyUfi7cgJDnSMffbrQP5s0SWAZPky4DA6n3vNKIwG3CdHQYHdJdc9qprrIQA2zIB5H+7r3dIP/vYfN9l1cLXa0/2IaKC0uZb2caIqnc16f7CSqJ4xGGdXJj7fSW5d5UBkUejBbOjaUUdOpoY06XOK5ttrP4Sw9g5a2JCNrfBXH3rb473L6Yf1sG2iD6iZpy2e1KtQgR8ttGiRoDl66KamaWPcH51yBCjVgA+hQUPLPobpSLp+3NoLkMSZbt7jlbfml3SBfSm1bafgf7dpQV7NvI4qsfdb2sPvBfa1+/6/dGLsqIdgQXVLTqaJqC4JrTGtGy7Uxjhiw+cVBWIX97ukMXVNVKuXPt1P68pGYHBq/iwmij8C7v79WcZPWrci8WFkLQ9eiO2Z/UTcN9WOdDzjS0Y0ddaG5BGYQwt8lb5xenryS3LZUkiMU2u6VXRH+wYggPCsEPtY0hxmWAnv0C7wnM/jwuLM2tLGHrUbfv0ZLRXdkXozuaBJCJfP6QXDsl3OEQ6fxg4TPdGP1QKY15FomiqKsF+6hYENc/xAKllnUCD2YEiuGFlqu7Q9qsq1yP1Cg/Ou0Nw5+jRRrwRq3RwZ68Q0yTXwQcdwU/JQyT/0dEUKc2rqU2Au+y05eExjxDl3Kbx0NfHpF1Bf3HX8TvmbnChVViHAxYHJxrdBEpyUX/fMKY1Y+ilJN914TYEJZVZzws3Q3dT/RAnC/x0kWPsaRtMsviQbM6vAB7bu2vQFUwodCdgU8uhOFoXMghAYEkOVNhLz+PR2AAqiNpm4MzBFDmN6fTUHmPUEbEwx/MyDR8sbUS/16z3fzLvaTxtX2oDYl6pj9VdgfEOPpuwsA66Sp2bCU7X/4++54oU3PLynKG5c7w8+GGdjEpJn7DyH4KNXVjcvjRWrz6awGA2RU+QttpFbhdTJYnDygVnUh36DHOVY3JnL5GWIC6/pSgedXTlcEdfhj+4I9oDMo4to5vaXSuqqqEwZw99Vv+Dd4X0ZznLYY/Bfbag7jX48TNrZyUrrFKMsV2CUX0Gmhg3but5DwKt1hFFv6Uuvh17WUXV/OQNrk9cHDQcVAplEN+UCRJa19segyLj5FplZU1KI9fD7dXWunfUabGDJx7hHW638Y23fYWEZgFG12H6f47uC0/h+66I3GWkZJZ8ClYX6164xoxeJKF6UyX6QTPP9agFhAfx/QlEJocvAk1ffHzJMzIFeFObMulfWVLnOnFIphYMUKB1JiilcYCO5zdGlqqA7X0pjDjmpzuXEIXud+o4GTAAfS7wZJC6PhOOVicPN22vOX49BXVG0RFOi9Ud0cevB9sxCwxLOTWIBuju11jdV4WtVxnQaxTDPc1iXRwKOGsqHNaf9hiEuujZviRqu0ytI9HW2vzenMYEAcCC3O7XJaWn6+9Z0i+YbyBxQvZiAMwiSLmswF4vzzJpFsJ4Ti0tL2SBY+5QRF38Tdz2TojxBSJdGR13k8V4AdhH4YiLhGuLMo40Zosq4MR+g31v6afdephdakdY/JS9LiUSdmkOxZI/4tdB/YSvQy6JRM1OFARdpn6OrPXh9kS6KAfWmnCzoLU5JN2njqQklK9fGnAdtvCskUUwbV9BNo9Za3ksD0E3P/WM6Xu0EyoXag/uAtzeBpYCeQyKyfNGK0Ux0ZfpOGrfkxWkv03xcVLx8NRJMxTFWo8na3SUqfrJ3AzUqBQr67YXPTafhf2OflV3R3M75TP4NXtY1m6HIkEzuYB/qWMhNPyrznGw/tt4J7c6cTpn7NRq3+BW8N29jasYyo99fwv4TzKzjlQCN8hjsgaArv/3Hnn20PXRzrOTGPtg1HZ6PKZW+ZO47BAPLFnMBXn23bntOGXPMjrRM3nTJAygHF3gXuWDLETQuVSzHJ8qRzxtHPeD5PSBN5SFLjSsanG3tBioEV9wGL9kXNV8Mtgp1MLg+xahFeZDVSrHZ3ug2/HozgBSSMCvfMOux8KkNG0SeyU+LyQ09Ir6CRxrdoeUkBGKiQN0d3jXOYIFNx3XwzIy6g5Mlg4+oXifmT2q1Jixns/ePn64LvDy25vAVquGuD0vxH3k52zNxCXedJoqBAwBV5Ku+sixsm5BAIyiLJOhdENlLBIDXANOQuatPb+rtNLm3FR+S5RnfzKwCSYnoCbAL9GiYlaewpxnijF9wUyO5WLBPjXl/uUbJfgQzYfDs7h3mggkSx2ZKbyf6m6DgHluXs8BEyIXYcEcaoSTBM5DAPz9Tk4JE6qTRsLJm3U0rvpE/8XNwwhTR+qRFAYXPuk7FYfQdxyN4D1+62YzzoLOisoteKdNIWwWs/i/5CXofSRiICSjwpdT5+290zZrxXsC5zI9moBMnuT4pjoQdcgPxND4oIuiZgIy/0BmjxU0nwwHVXhBk9e6cdtd2dwvRAvJf2yfpSuZoV8C5PsI2VSIHaNjyMiTxW8bERieQQ3wf3mKIlOnYHjoij7jCSRDwlfL4k8AoXFTPj0JV6psd232PA+PI1aLwzV4SfmVVN0sa5Iw91zQk/7CDLC+U6BFD6o70WIQA20UFxD4i+JD0A6yLvCSGnMmBTlLKB1kQdUKX0wwZ+R/1ZPDDue5Kx80tFHi5B2tkTaIk/gfJSCaBeeNK8dKZ+RnNTVc+G5BOa2Beg+KdmwGZ3tCV2ckoN6Fzb0HdtoZV6NcdRbzjEIZP7bRvAt5abbOuAoLGEyrTHuGJOK7nrOV8VyOMJD7LP1rQmM45qIalr7ICV0NOZ70rIbHIoPsbkBdJWRV6vaOKuPfHgvn44famEdAKxhpPllhxBIWdY68U9ZnKL5/ujuOHq+GhtlJTAuO2vhFQu/uU916Jfm3saBMy/MuEzzVAWc0FFhkUd04+IgZ//grg2xuOsQIbxt8ikL3P52p7jyzOAuFWN4EFy8O7twLrhfKnVK/9ThPHkyuetYASPAAQJZraVX3rXgEHxbc5u0lWI8Rr0k/ikb97yPQVBxNY5mfxKBvYGLaXmEPUVa7EIhX37Kujq/jpqKkZYAWdIh8A9CRVdrPs5BoDB2GDKy2KOobTRxj0tf3HQl6XP3reKwrAZW36/vxmfSDXBW+k36hzd5Wxhx77+mLW3651fjsmQKa53det947EeYSTL5lh2xPgfE18b3j6eN1C3Eb9lJUb/At17MV5+/NtVv2Tpr6YA2H/yxIxW8gNWh5vUV5EPwNNow+ozxChCdSIzvGX5CcWga3ISaDD+itCwiNfk0hwrEhutnA7drqvB1MqCRzC6Ux+dNbteXdFL9OM/d/gHMUarpLDgUo9ZS7UvQ9kg0ndSFTTepJ27NbEwXmu+YrMWOEn/Tu9OYwwfX6E272KgAP2xJZrWuE2BXPkgQ5tqqNTGmk0AZt4uRI8gIlTujGGt2L5R8mLhED9lEJ57nY1wY8ydyOugN+lyg7iIJveQPKOmv01nyJuYzYX+Unq2nvnvhs2YIKuDJQapiUW5gn727aYyfWbTQi+VnCElOpx9pmjTndLo1nNtzl/s+HtUWDkcLCqDjFlQRZY7gfaybXzPxcla+AD56Ds6jUkFX4OFZWFqEtwp6jqTyQfROA3Ba6b0i6qK1kgfyll/RnnaJbtCYcGmOcIxmxA9geYMVb9c9ryJuj8oC3f/86CQS3rf2a9GlDQ6b4t8y/oa1vdhY6pwOSHw7zW9i0vkMyoGqEJL+YFzL8juK78NlIbXgQ0OpdZcUIrbnEYe5u2V38BFJ48eHcVPmstrZpZttwV9sOCmzb3iIxsTRsBhOYNzUK47qhgzuY3mmcvCoEel5k0lPvMkpJtuK1D+LvkyuRJssm5O9mAPZpw2BrV+7yqCn+oDKyTpggL6zWVXva6TaIRZjV7oqpHcLmu6g+MMIHIUo/x9jrXMFOIjvV0UjnVMe7YybmTsLW7Vdoe5raopXq9TePNaS8c0OEL9FVyYmpCFV3qQ8/HPsW+uTF9ZZcyIJ2mYNfQcIuGXd5ncRFLAqRN7jvkt1jlJkuKvUtR7nb/be1/kzJFd0fSme5Utr7HUfCSveRC0IbGWMYHGGgBCxX4+EusykOryWNwiqp3nPbEvFZ2HDq0/mb+QqkUGRahylOEC2PgorifppoYixbUgC6mRUTPc3Y3oXj6JTwDIdbxjUrXmWk+8SnEq0KDM5uqS/uS63WenOfTg3PLWh34oLi2mX3f8XbRoc6l9pm9ZW1H7BDbEkWr+b8i7k/tqiGkwufQdHollWKk6qLv0fxR9IJhdPJM6s6J5oOWpZkl10P84esDro1ptlDM4p8RDI9D3IBAi5uBWN0acPp/K1IWWBK3tdCdBimns6XQrs8jD+m3/fmqedX/NqfY4mqMKvStm80Urz5DYYYkx545pYZ+O7BAoji8Zde0gn+H3x7n8wA/a7oStaJtKjAv8IAqnhMkAqKHTTGdlJg4GK6hSYruJFgp+u6MwCL31qlZm1XIcuVIjb+2V0FXKd5deVr//wxS81Xif0v3zmNVkFG8ioNU8C10PXQhNFBlmXPIM5i1VRZV6dq1OH2Oj9atZ3g0iewGx0AN8l9lCmgM0Tmv3fV9o9L02vfZF3iY0H97FVm2VDuCSROL4QuiXwX8TRZHsKQXxZMbNdrzUZkzJ14nEp9uHpQlejcla+1al19Dr3ZxZb5Neiqt8UKQT2t/a+J0zkuspgtKsPzE0hG/u+u4nqQPgZczVLr3+3at20X2bl1qYS18N/T8TPgWjnFI29MONSvH9QZkGKtg/hk+Ali0fDfY8hSUa52QVtp9G1TxNJ73TrLjMAW+gQFCbel5+jRcgWEnEZ3mwBWdYV/Mo429e4O3PmL0dZuO67Cc8Zu02oecdjLrT0SUi8TAlGCCC2wDVlhw8d8VxkiM3isza8c/tfYKuJTjyimcJz8LCdRpL9Pe27gRAdw2UaFW11WTxvxJ1toBQ0Tu85ULZyB0G3pN6Ovxed3eZkfwRTKkKkZ7j/J2ug34nr8F/95KM8+8T41vS3BbSR3udtWEM2/Lu7WloJVj0a7h8yKzvImnZY6QsDxAxZoPdHQziLYx9WEDikhp4t7C6fFBJ7rd12eLmehQQZkpFzfsPEU6mGc6l7ZwwBTFGrS9A2qomYHJrasEHkhHFNK2IwJvoWiJranMYgfW/fN2/SYi3OdwjVwr5zLwj+/QMPrx4cCL1ty22bpIp+AbOYTbcBd23ZjEZMwykZmVNanlFok1wL+QLfvsXBk7cZ+KyxWLFLfJ/ZLpttiNzd7SAhuvLMPOo6e4x34a9SjE7slH0kSdr1OujlbCTUsxJoM1jK3UoMfiDJf9JtoJ9v/R0PBgUaMeS+2Hya5sdJdwYUmRrSmw0/KFPuB25JC/TSQ2lalseOgcxQQIEq6h4BY9xB+u9BOBXSfiVWb8Kr1w+U669fGtxeBlZlR7q40bJeRO3JQ+KGLqJr+KtxnpZ/QoBb4kMxXlaKphNVAaC47pNK4vQafAvO6aL9DumZl5Sed6FrVIybS7QG41s82zSHrhAV2uS4PXe7SI5+OcQyHDbYgoio5sEMGt+lnmU57wrpFN9IwtVdM8n+5v81+IljPlsnbDrycmkBEwNO8DExE+bp+aoePlxj/ZYlQVUj2lGUp2kWDvv8Ubv7+b45scqJk1zMGGffGUOWFCJ7D+i8APxq+R9hF7oBLaiie7uZdrl7CYUxU91HaxypTaEMGi9cByb3KKf9Lvk3DE4TDi51sxRqf3kGbhPy5XPNaKE0IwkgNs4UHn4jawfkr954pwtfuPGqw+936mzNFuqY+T3XWX+EWfDkfgXUDUQH/NjQp4Kq1YqkQLtQDfR9xS+Y9oH3tQxc1BP+dEzF8REKoJl+IWrtAVfY7AHc/GI105w6RDMJ2fBYnBwkESvbgvkQDnf4r5nZlmc+aEGhjkGzVUuudJ4D1dKZ8z6+KD8+0sfRD25GjS0iP0JMxM7uDdfgfmKzz9KHmEyjsZGjYGze3PJCRUZAViFvnAfjlQj1cMFs+amrcJCkAfsTJigAvzK8efVHzUIgRezg5TrAYcbF/IUozAfG0tde+DByXH8UTydinSGNMhAXt8JKhZUs6Uv4NjktolcanPhF/OELAL8wPy7sV8nbWFQsuoHgT9IrmK2Q8qz/HJbVHaPgZ62pH7T08KQO8VgyuMn3jMltZDBRJIA9T5s4JTWg/phxzo+h7tcAi2XrAnxAtgxD5hIOOj0Eamn+Ugz4RYiOT7pgppzZfVai2nHiYXPumo/H/e8j4TyNiASCJeCDQgSVzyDP5G0RqVsMlsWYIgltAwrAyAJF2d65RHkx1G3V7xe3gNwFRdr/GVH0u/E41SxW15YCrnK28bXXRZQAQWZsOEMoyg4rcKK2gTuX5wIcetcgCQzxKndZKkVpwEBjMTEwuy8LvGxzhBwWW8RWcVTbcSdqGI5nVXS/Q5WnFb9bOxjW+Ot8KoBcUhc2sz8pOTVMp1lEzevRnJFy0iosRZLjS+9aL/wYCF1Ff/nmEQJAS7yhYjOJve8KQJt0iv5vwdFwi0sG2LL1sR/6dh/S880PSlWpiK3Pv5RAmPT4lr1qAJ+eqIqhvgjofQR4vqX4aESJjMZXp5h58dr8HhahG88D8hfLGADZuEuePmknnUz0rbd6eux1Cf8S2UP9pmNXtaVKxn6XK8qv+K9J2dKeCOSA5smXI8lOe/uOT3tuMb8QEr5odiV/NGZe+0n0OA9uKKBjBM7NxovkUf7kJN/HrjtXfCxqdIPegsrdQbNuIG/Bvvsg696KfnSU0f2whIBgEwW7bOslgD/5IPdxLzUiv8xCjdqlazjeY3YR4t2QI3s0n64UfqtC6lrj882ZYPBbyAqgBR9wtKYJKrN9ZlLi2kS1fXFUVCKTbOorpYnC8V/UmyWcCH35EiK+PCPwcKTQDB707vlEY6cGTwkl0vIHhwDoAKE4OkNdpf4C0l8e4lFAMI0v/HSCePipoI3esjo/K2BvVXDl32Mx0HlAShHoLq5sqZhhs9z49MLKGH37y2TMCruJ0t3samNkK+tU8Y280ANvm+uiNZNJRKQQThy6k685RXb46D1nLcl0tOA53/f2EXLIKjR8cW9HHQPsghQUAVrnRt0IgBCzhwtyHPd5lrmvvj4MAVyO6nGZLOt7iBA9zKG0nRdqbDezECvmFOTtQEiggKXisHzN83v+MahUX2N9yxp8jq11eRfqoY9fH8KrsoIGVDZ8r8YqjKzIFxVq1VJEUCLHacV0c7hTOSVUDvGJZCQ4N0g02/6E1p4byWT8cfIqLwuWLgYYP7OhAYBN8AAz816Icmq6OTaX4MI4iBgnfkgU6WFttBEWMw3qGht3PyfRJ7fxzJQ/2fI2PJ2WiZR+rLp7ho7Flrc3a0/Lat5Q9sLPs4RnLKXtxCjaoqrV7d+MztSesrQ+movzjY4VKhZE+LOPFA5yhx29jLClDQXqJgayzacwWeI8kU6YeZbW4eWMEROasVAxT2OmJcoALNqh7ZAmleZwM8k5f15B5/q0Spiy2+7Apxa07DmAYjdfHtqUPqH/BiDR7NedgIdfArgbFksrDBIaYG9Vqgwx1RAORsO87igney29TIvsoNHPEK286PoosV6eBO7VPa3L40ASoRQQ0fIZceW4YhhRl1FwQFOaMI5bOpm31k7jZPxb5saQh++GSnSLKsdJQ38aMLrSkukMWo0ocPh1I32wOJaQEnCB3mFPbBv6YIYBgN7Fg/2A86B3e/wDa+7WiDN0hw5xtvZcKOg7Y1NPSh4M0Omx6RJeJZVR8yzfag3aY3DNfttYaYPwtcxiYcQskgu7i2Y8BV8cdlUy6OYpPuZljghrHivQZGuwZj2xNhLAeUv7Oq2vL//IEOl1xtrNss7L13Mre0qjXw9l5h1svbeNLU34IBpP++sjtJc3cEQ83jqUuaVtjXQEBh6qF2i4EGk0aO34wXb+vzt3nCzvqfYp49Ps/X3VsuObQ7Jnon9az7lNwJZqtqmoWLNAIYEzzuTQAp947GOmzKvgdByvdbJCVn4pczm/mXv4jRnSuwmN6FPPFT7tjujJtU717ZT5Nn5xuLQaoIvQyxaoHKSd9okTSTWfLnhDZfH4X/BAs9kE0J1owP8kFV8qtVRnYGFFeV9Uu3YrAV4bUWj3cvXz7c7YiA8AFcC4IB4GmHyx6H5JDiapPzhRaWTpMpkZn/ujVPbMBFVebbOs+a2RD9UiyTHT8Joyblh7vAmqJX58glgi3o4/u0WRx4cN11IY7osqDKfVue49G5qCtr3DsGc1LXdIyoV48xHb5rOLGQX+V0os5KwcJYimVAueu4wYAetJ3SqK6SyXB0uoPS2fih9l3iDMV+IqgsO3FqDA0+xfi6kJ4ou45JHM86+W02czJ36JCWe3CDdhjjMeXbUvsjfm9T8bvrn8MmcgCOQC61a21oVIUApY7q7C4WTKVVtoHO6F0iUd3dQZHN96DdCEOIy4xvXzcSAneVkbk17o56PnQCkDmlnpyKzVQUhWXB2lUdfwhqcnLdA9+i91vdaEOWJCZFonTZmXkDSKNSgr6KMqcB12iMiJ8OISXvalV9VS8oCOe+F/QzXc77a5ViHs2jZ1xN9COPD35bvaADTdew+cNXARCxLPeU6EzsVtde33fa1Z+y6L3G5GAcjlcr2d4EbLuypnEkuMEoCVF3bf4tW2+SJod6UMXza+QR0HXVnr1acG65W/YzabyQw9t23Xqf0LIdpjFF09mqnZLXrbqjblTKMzyN4AnRP4F0bTLl0E+7qWDhrbIvMw1wDcoW75w5nHGhfnrzeKOouuLVjc33WrEFj4V8kmpF975Vmr6ccozxR450y+1q/rgNF38++6qB4LChIrp7rCJriXHbsMp1oRb1g+T3k/LquffW2kkbt3Bng94MdM+fB4k11KGNvb/5vHqHKXoZHN4ioWXsnFw3Xw8PSG5BQ3DiV5RF0vZOA5quXTwDciC8eEvShWeq4GarUom0KTLehevsPsWCUY+WLGGyEUirnCfN6czD0QzqZwCswlq7/NoAWIf4j5IkQc4awhjzroya68qo7S7Q/S78lgOGW1wxt4PHAHlPWycy7gT6Z3M2KiWge6cGXNgaixDVu5PHv65Ax3hwU6/zMVy1Eox+IReHpo0FNOcI69mHNGySmwt2iOR9MUP1BaEyMnw1h+ZuwvOzrvVeuhTM9ktB4bDQ6AbJ5I2d9fRYcKsgZT88x9Ng7UmnT9NnnScCKRRHC/7EFg1gPS9WvJ5Xnkj30ETo1or4fpbdcnS8q4VoHqDu+i2VlIkLVY4aQtVfeHyjmt6nJpghR+8J10VUSipPLzBDg0/S50/imnHdeYzi8JZzw3jhV50kmwd5Raizhp1ZxcGLi9iIawfYAikwrqCoZna7Dtz4TOkIuJz/0dYlpLR53V8PMUcgXtLl6wBSluT78C9T9BfwZFP/PEDPcA48jHf/6caFRFumeMYaQW/iYH0ECYixfRC3DyOECp/ODukx2vjx7Ip6a2n0Xq7cyVqZxMJblqKvkKC0bXogy2UIgMeVNcrsYnNzLcgboQ+KpZXUCVDdpFJumX0/OfA+WX8NRZUP3wfO/mwjdKrrY/dCPfXQH/3uMtTXxrSIHMNTYzIETujf/ZokrA1Gf5qcYQReHs2u1is3RZ5NTRH45+MUa2bxXNaugYDN2HOJNO5hyL3W8+fWjXBE+jkz6G9PgIp4t5kCAELfsnQpvVJPu/gnLBa7SkRa2Z85Y+GHfQG5LLoYxDBAx0hjCce8TqMPp9itJ7u+umpm54M2luX4+ScISOCIESzKk8zF4YTTl+jWIzP0bZvqErwex2U+2q3I5MxMb7KUTCmeRJLzCzyt3agoXNWASHgjhgIliwtmcdpC736aTjDvz6okssFluzKyhTIx5gDW6zho7+8jnfNX04rnb2MrI5wvZHJeh7l9JVIV8CKUYgtltMLrXriee2ET8rx+7ngh9kky6gSiPJvnxUUO2u7q5YEvodkRElZOHwSOR++ukgvVx7+Jkh6aDaM9PUSPv32dKUdGayLDS/Ff0/rtobqzXSDFhYlfNgfRVQ5vBvwJ/UofeoGz4s3L9ipOdaccFlY5dB9tmPbo2rGIQuwD6hSlIif/y5MpNeNAXJ2vkHj22jS5XBhPaxjj/DWw3scnWQDh9wvSRkhXFoPaJ8s3z2Ye1InGAFMfLt4yFyrkcbhzmBhQdiwKHdB7GaSc4Y0kxpq9FbE6p1bP4u9LCLVVQFGDLFrhc3kvUIvbTfuDJ602D0wc/5vWgunqgvw6oA9D7s8wZbRACN3+/TA/gv7ljxdGV7YQ+4sruTttYIt7V9qbWBcen5zYiF+WJmddUbEXEa/mgyUUsdQAedI7bQEE01sSRMuvs7E+BVd2AV+Dgdfz5F2OYOnoZjlgY4Xm7WXJk6QxgHLZd3lUIFaYM8QHfcpvujhFGpENo80Ls5Ej/PcSi59koe+MuQvKiUaS9ZYCNdplrDXVu+7B4qzmC+/RDaFFtoYg1n0uFcznpJRqy7sxx1hlTA3aRu8eZcBrt0BOISI/gTnqaFdQOBhbmX1fO+sNiB/kADUc0zojT2/YpjUBTPiz2tAE+XAPaYlBmV4eBHU1Ynv6nq3h+LnskyIz0OIlPE/SUxbs4aBWEFpI+dG7AcnzIFzuVm6RcwuNKWRvUYtvm8t47go93c4moR0rnCzDlEZ1hEw+uT2EG4A6I83k+pKvURkPH7wVtkY0uXKMnKVgl71u2p5iC73sraTvKHL4uQXdvCCsm7Z9yPHncReR64qykyGeP0G+plApLyIpHDt5mhA0o9x1lHZHc7qhHrlKJh3T9L1TmnGlliXygHfDnYBz4GirZk3A2XjU8/7PKkbjngIJMfZPNSQAaTv7lKKWhUQ6aQ7B9XcOO+MDD6+xrrzk0JeqXeV/WqEsYXmjmA0G02iDrKMnWKDv544I8Y7Z5v/BHrTIS3ChNoePNYhkXaJSU2tNN5NMnhcBZxzP6rEefHhrQq9oQvdShd3lORETUIYLT5nZyUK/1ql82tBf/mk38K+XfGhbzrQVwjRaKdunhwg0b68jJY2wUkIcmoM0TQtjEQzZhCcd+hOgM1AKYKKYA1vEOYjKQvv3v4f6VDztf0kB7b+saYUDI4CcSTvmfKuj+bWqThfNAtDdzYiVaZE1B/2qfGyjEv5c0mLM/PVQbUwtGCA/KPcf5nQWDqFP+UjjykkCskEv7OGhk7SrSa0E2UE7d1Ep/xd2GLFhmbLkY8JX4nIO8KGnZlz3leFShukbMEGnSDxvTWKB2Y08m/KSKoSeZO+ur+bd7H3XrsG3AK05cZYz38QSpqVB/NBala9Ly8j9GzaPxcgXFrzSQRuyFiLzi8REGXpNnU8MhjA6fuz5inpG4AdbWIU2bsM7+vsac+DIu0wqmoAsAJPzEhZfL71YC1LkS1rIcDK8xbhxgTDFFzZXIBpvzndbCqKS712bXSvWB2G1pyZE9KqfhNAozNTmROtmWwJvCodRNNYaLVh5dR+cWsYjWOykfo6k8Iw2Mq4zaAk3U9EWfki1/q+0H1GN0U5EdWV+y5UHaIQ0Qr7aqH3PQZWY7pI05d9f4VcGPBI8KlZhF0UZBAtULM//yCKEm37KKoIvqQlmsbAZ+l14+V6CaGJ7+q30HfTYsyWKV8iYL7i7tonHPotSabrY/ZGdoOD5FNqKTub0RwvpB/tgv12xX8CF5wM1jiWtXhFhQT20xbKyDb9mZiTETVCSGLP8MhjGSwvmTXpk0A+ZgA7vESKskQ4pJquwPE4LgBs+qZ0BtWnb3XWecefTCXS/6AAAA==";var Sm="data:image/webp;base64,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";var bm="data:image/webp;base64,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";var Em="data:image/webp;base64,UklGRloZAABXRUJQVlA4IE4ZAACwnQCdASqAAYABPlUqkUajoqgjJLQZoQAKiWUm//OpBL8AHP18v0SVoSw2KAd7SxnRjFx7wrdn313MNWd5sXPH/S/w/s6/63sC8xr9hOoB5oPNA9L3oL/1X/JddT6JfTPeVLqp/DIIQFYQIGdT+C6afFxtpvzlGERx3MXsHJwVhXtJp/AXoElIqId7z9ZyYRv9mvKSh/7V/0lrfR5TqDB6q/zuYhi+PgoiKJAo5ednUS5VzCmmRKotxun9chKHtvxjVBReNSyKHNERY/9PUw406BVmUzzcHPSnQ8y3C/rATGhRRzhuN3phB+q9N6n8E3XZQibn2v3dVVG88JyhSAxux1RcF1mwuwoCl8Gv/sVxS1dQ7AxMmHOVgbo1UKk98f3jHOGJW9vKAe0rlBMsgTqB5ben6fUka0XsBkUNZ0GMR4wPVaZxNXMWM76GyviNvunrmgGsrGhBaVmXQV11QQUXcDFGTry1cnk4eRqLCATAwMv4NaBFGu8LtWBaasKnZVvbNRXIXVbAL/ZvY1S6MnKNthMOXD2LjtFmJvPhxsjjVvhrA+HOUYELpyzqEQuAn6vuq5Ynm3HYPYky8u7FI/ubKlQ9sF8JeLFQ3+toTs07JsyPmTUVsspp0Txl9XbyE8WzX7AwGWjXd2Q3TZJj1L72hsWlerSoxc+nV0ymZnb5iW5+Tdmqk8ESBGwKTFJy/SAtHUr5XIszcUaLiJQuBlBFFact8Sbejjr8E/DVMzEw3SLR+JCvgE3SfEQCJIfQEH2BndEynNYFqel9IMuh7qC5XQs7wXoFUuA1QnPNP7hxV+uN25G9Vpq+9fvJXv9Zd+0Lvhr9jMnBhI0RhFJThUXjhQAIwLqx9SqplMgAibr672aRGy4rXIR5y0qeSFQFy722VoO7aa2cfw9CUYiIStSA4KHjD+ZHrD3RQVGGi/4qiYxMQURm8LR16OY6MxWOWksNPSe+3WbCJVVHYYo2J4ht5He9J3BpbPCf9GkRohIh0SvkOdgoRqIIORO8dOyTE0uG0IJ1NdCPLkH3MGcXFO7ItdJtTkIs1oH9+PzvzoFtvkpe1XnCLu7AZotjV//J2jCAZoBXpJ5LQGIdxthwwHPeL+tnoa0wBOI+EUDOBrDfoJqAU/n1e+lPCPrv1gmbvDzMtOSAQS8u1W7OJcuVIcqKtUL5lP1wu12UWwsY4e3aVpAG+OeERZbhEigh4UVBf+1MdTj14eQMlfuhc5Xv8V2Eg0sAOSESTebdiBaSaDB0xlNwaOQvoaPGC2E+e93wanw5o4YhdkAejDGs1jF1auB+kZ79e9AvenWS+7NHPXp89QH4mK2hV5oZbpozBJgWR0fKnLaVJm7LioUGzJ7OUcduTqNatb6ajUt/VGq8kreGNu842ZwtAxWYs0/s4pGdL9bBeJeFsscIZB0q4inJVvbiSuFDHnMuvPjmlAP8IR5HNECYndwknxPtoEsrS18f+KYGAIbx/8k6PYEHOWxSU9ACo9UENsi57qp0n3QxAKIrsKLbsCldF/BTCltsF/wqHKJkXm2lm8+ItDn0hMIFnVuK+gJdeQbOjioSjmpL1mXdl0BnTnsLIRisotDcAfiflGhf3r0tJBbW72TCD1CLL2NleIn9BxpqCmdIya5umNu/70cCcAj+vvVkdDZr5ElopWsQmjQ6VXVfCrRWBlntboZd634VY/t4AP7+Mf+wH/RTN/2zn9kn7dr0foLSOtlvJCJAz4m6JjJYA0Wbro0RQ3Dhh5bj66+VKxMu+n4aROqHu9hbzolesQJ3/JzTfwfRCDLnSWYfUJ1F7OkMZmZZXosKdHpjdCZYQO3UoSXqz/M0sWG9v5CyFPWIsG7oretrqEY5fuCKm2oganwcJE9+X9L8J0P8UTzXjlDgFnNAbRfFWSSn7mkNdTepQLN8mfdSNxh12xiwhKaAa2K2YLKp/rcGySeyKhgBOsdqxLfyvLr9F08N40T5chxQYzC9JfQB4kfAokmId327BOrJwfWLSSYGuoT0dSCbFhSGubyUhvWrDmRr4VF5KyoKHlMnqxtzbJNP/vzFfqYEMb4NNxOFfEIKFGlaMwyxOw7BMlcill49UxR7ewCCnZm22P14kk9zLKbznHynbgATJWC8jTpg1KC0PrlKPkmtoI8cVk0mKbSVy070p8mrTwbYi1edm0Sku+GiPgGDRgwCzrLwG3Vj9jw78m+p0IDRnCSAQcPjy0KzqHhIhu0mW1BwdOOvwgCv1lX0EXnP+82oFcQrnhNkUcIDXrmBD47EOWlZt1yvSEZZHLxxnizfGiYBEntEPNSwlKAt98xfUNAHxU0uJ2AZTX13FokuJO9rFIWEJu/iCm41mWQcw2cua65aLlGWZQPDcX86B6WmXt9mWKstDu9X1iTh+mX1pmK/3DpUPk4Lxa0V1FpXrUQ8MfKl1O5cgmqWWGaYorMSRmfntmPL2UX54YKIbqBl+pJI+4Eg+rEmwvMGSEMb1urKEU6wMjizNm10IrQPn5SyEJhsc/s9HDk34Q+5aXXkzsjWQBslMOOmblke5alhJ66WgQ+4RmLZ3m96kAsn5B2Ik25b4a7gxe56pnaAPk/QHLYTEYtEhsHYWe6xUXkiMY2acltYnoSd4i10Bjg+OOHbb7ADxT4wm4fgC+R5rZs3kFc+wA6GKh5I8jyKXqS44l+v2ijzYDsspTOKc0G+BV12tPil2/IP0yzTYp2HOOKx16eNMnQBRRrtDRhDvyLBsuc+eFYhqbAV1D+EJ5oY7CBwPO36J3Yq2blevaLi0tRpaSOKJiseqogXRGei46t6xNwIMGDDr2hMh5tFue10tXqCFPou4SOOsdmvCjbg2KDvCND6onzVosVtO72Z1fHSSes+ujXE/65HlAMs9w9er/q2kusH49svUQVnlBs7MYD+OKZChMAN2fwa4wXKOnVhfSsDPcwGmzMeJ5rmuAMCX+9BI03+F1YInoa35ujxq5SfpGe2HbkJP8HkMKjNMt7ePRgxIR0aQKzLLADXEUFEhqVMP5eYh0D9uVr7SxUZCg/swDNrHF0/3ELY6HotjSsiLNi3Z830bQd1X6M5pC7/bgDN7SOoGxNNZ/4Lt2tXqA9bTNXLxGPSelHYCVLIja6eGzIVcLprhCwwMnH78D5WpjHONS/zUigUsHlcNCUxfpjBH7d3ZhSwm6XKzeVsKybGGcO2XCeEt3Rl+mhwYsftbMJ6xV2/Ap5u5hmsOfYXzu6mVDPthT4LFdGQICXTGMiKWkdXe5t72ZlSCpdSboo/q+IzXrdapEFvtEHZambRSEK93U8UYzYyggv2yH3gY12/ecIgn0m44T5uVNdyZOwIx4/iEuHnqj4KUes50ztceF+CSUaDWk4653SWaEY9lS7kNLr5oZazV2zKRa6Wu8j8kL0jb3XjYr2SVOb1/dkHLVAkeVzJQ1zD44zGgGGBIoeavSicfFkoRtf31oO83c5U1y0K3cSXfnF3+O6wQKCZVisjoIY3pWQlng1LBjDjbwRzlzenX7e2yGCvR/aWRZaOcgWcD0rM0lvJQZdzGJN+VfA4yC6gQkKPD2HWK8+64WU2cau4FafUP+16N0HjIc2krzff98w9Ts55yUUHX145AXau5ov5i8il0M5lPDxEhwyYogRUMpJcPrqDvn91SlGWgq3RD+DnWk+FLNUs8rtj0oE/kvIGqJfx1pjWcuZ71K+I8/NX6+WlbEpFO4z1T2hAzNbVxaIPb1jjhIgsvgQpLSd6Pj3ay51FnCu33+D1RsmeuqFLTJlgRm4+wRulzUqZH3XvlpZL+yFHlj2v4OpSQ6UKH60wneKndDVPRDSCVZRfk8o/Km9/yhaf8SjA6FjhfYys/hNd+san6aRbmg4rOpEIunOBXgGy3+zOaS/rWbsimVOhV3w7NTPAT0Rdc+/V3M8WDCbKz251uB0XytGyRfVdhMH2qYYhCaqfvUE+F1GW6a1EBV7e+c0DIOl5e1DOdv65DKEfTYNnBpqe8MM0oicX9CZJMlwJ4ut9nfUvD+0r8ykqY5+Kk3fh2aS1QL/vdZp8CxtRYAJEnPD6Z56VJhbxH1ZOeOHbVED9xnRD9NihycBLvuqvlQ/rAYWEw4fa8W/XGu+0uWb2ugz/no8bjX3ye1W+i9NfOxfclqJgpyVJEdAqk0UK13N9FrwkS1ty5Zw88wl3MN7KyupYmRXUGBQ54tLFwiuk+Ur6DN3dB4ie+Ol2l8QWp3OrsrrvO+28OSY+1HiwYH2qrq6fO3+e4qAcc3XcSRwreQV+wFn1bn76iFQDCEq6RKS18611/Le92TxI1+50+DL1cFCRLPBqqhGil8b5BgAoNl57XZqmWXKs5vqtg5Hm9gi8WtGiIUuf8sX7TPXkNOFnxbpn7i9kIV6SB6qXI/SNOLhGEbZbTzJafUdQfdKls4f2amxf5Nx1QD2C/dshRYle+kBf7VG2FRWkxMo03Ahc0raRVTve5AGNg0XFlF5GVOY10C89dZd7AA/fYj/51QB4j3UMWH85DH7iJOtB8YLTEG7CoRSD2v1NYSlSwa7ULR8UA45Tkc6/79x6pz85lSzkrUjZ1UiQQGRxS3jKwg77ZrcBowpOpPZ4nRTUkf5HDF9t8l0+e3PmtdEQCyRL9cq/C8ZCZoK834mHhxePochqAoKFhnjcetPTEIE9m4sj9VYtOFRDVtCD1k+9rkMFHR4PHEVBq4Szj89dI/mkZgBtClvDexHKxXjWYGPJz3mt+p5srV1XO2ALcvORQ3zNCKAmTn8HvNoypcehgtyNZu/droP7pPUWAZDFFC90gSd3KHdJMoAGZo2ZhB6gIlKH3elDThVwQThuOJD80UxbTl8q4zmQx+tT+lBTsT0Sq1I4HdsjqicVFMwmjf9huhuGbsP3udgURvEdlZ/bVOxMcee6c7EP56vN5zm+fTRVrskaH9PuZLQCWw9+buCbPmGTcjnTMTPKs1Bkqu+S4/59q/HVJVKHLk2uXN++iqJkM+4Qp0I6Hd5b9KvHjHy6dUzEI91JW3xA16al09UMfYFJqSxPYjAkMr5u5CMxCck9pJUaIk2vxHhm7PEqU6TOi42qzqNhGDUsaxbsrypiQndRezPE/g8aVhfran0Lai1yxDvqQXWoWkopN6cNlTk70obKhj3+lwvvcA03I+fPFdBpMVWC3XzLCxq5Yjccv1aAJ9sgYNCADm6T9JSNr5BTt59avfA2MIgiN2Ce54qeQ8/5dGSD+Sb9hVTmCXWnCNz2VfrjKn3Rb+5w9FVAC3Ww1KwWC335OoH4UBNA25mRxUaOv081Wtk69SiM7A9Iqv11aWwWVOceqySQhXbL3HGAF4/2onbK4/gC5sUAiVRL9quqC+D8dLB/Xdq8byyKzwXd7x6k1RjLJOmM52PJjNcMzaXtVeRa+l/Fk2+u/YWZ3JH594yJECr8McvHv2oDS6Q5FFn7/TrmbJZ+L2sOjxDXAxn1zr65EbZi7rvXtVRUpfLpdTeE4vv4pMeBLjiRPxc1uowApJQ5q0js0gQZcfO4+Kpffqgv60l4IXWdhE3Pkf0hn7wmmwEbPWiso/LudYrNSIdsoj6dBRcRxjDbbm25pCaXhjWtLAbtC+GKWy0mDQFwi94NS3fKDz+FRKCGrSBWQ57ugscQff1S6rXMX8D51G/0WMB0RP2TBoV55rbIkVg1MFJ1PnV64yxEehbYqr7IA9JBgWBzTaSc/a+BSYEa4wwB+xFerFk0BwiQPpjZg6q9h40skt2O53IymIIudMAiTiiF3Fk0MvKjv59dS4C9wHeSo9NNPw3Izo1T/JToRDiydpOpVpEzEcTru4jXgjnxfuSFWsI8BftTW0ubXtYPBiZeAfZwW5g6AXd9Kdb6iw7lB7cDW6KQ+1T1paJjzym0WTdS9sss6Tw5EFW+cEoCF829eCnBPQ6+dBVaqRsKvq/a8t9ePLIUyL7iGvb73n0YgjaIAaGqIcRrfntU1wY0Sc9Fl/01kn0OyGWDntkXDIv7fEPCN+Z1oMpfXGRWHqeK9I+KzNqZ9rQYi4whBKcHCj6vvvlrpSalf3IhHFA4gDuJT5lXCor0Iih/v6RqXw9zKOu8Nr90eckmc6GczETsJ2n9q8LSc8yBNQEazmvWGZ/XCTN6vf1GA/9475BLBipnsNjyx5KDoo/kIBRpk9leVXDvI0M4mBQsDcW05O5ZjJDPf2G0hLlJ2GaaeMeeGzEg/N6zPsYHM3iZD+96ySwcgZe46Q1vz4nN4oLH/giV0XhotYn7lChDusL24ujR+hw4IhGG/3vjCy1ViIpc1rE8OSpjkSLZYoyRizX9X9zDFx917/MFWTbtZY41WQNLcKxAiGtxX6gpRCcBDk8PCYeQ9ftCRbCbm86fm9NjB2WTimgjs9zudHSI+Oqcgy0tPp2tXYriUSowPvY1lTJHSLsTr/fgdmape2f0+sAAS+tGGHD+4CifgDwmdYYXVB4ivknm4qSejxskFu3SfEIhp3+GRDS9gJqZXaPtG5GHOPWibKsAxMo+CvDpgGkMtTI6Lna5VSlP2VVdfAvg7sc9jzNl63ISmQYQbkAzt5gf1ecKpjpn4BVf5tIVzHW1N77YhfkgPAHRshIRGEA51CABMNTUBkMMawZyeVF+RPmtPZET9wuEZcGL3H5rjTUcZIjZjQzhdPYwsdy6Cg5lyG/ggnvWZX3hRYB/V+HJNqdhzEPv5BbQPr1+RjeJhHoCm3lf1OYjZ0PmwlFgYjIO2oDL1t2Oz7WQ5DFezqII+ON/5/e/LvHQlvJ/4oyhQC9/b3LASj+TkpkDkpNobt4i2JyAxfjZeg9TnjaZLlEwZQEuSa5MlVCBBjgQbTWhHOyGF5hALpN8CJuGv+6cnA5ZmFps0BnJ/1D+kCIS0T6L60Rbzz8TX8wyNc0y4MNb/Wf9hbOxxIPEBiJmXhAnPW9ONOibthDIz1MmKYBmX+6QgxBXaWKqtpg/uhELaoXhDuYI6bsE/wR/jUj1tSvv797jNWaSHAAl1/FVpaRpiSWoL+1wz6RlbyjCetPXec3AGdAm/oLcKzyqAM/veKgR052y9GAejvemPF7lJebiBINviyYuUBQbXjDPt8vPTOvRAPGZUs+2TVD0bsN43RhS1nG9Oc7+Pp/ntiR+VgVm7qQ2abJDn8XrOZvxuPacM5d+BRCQuyPpOT9+gQRdMBeFLBwRICPMHLuWx/peJBvIM7LhUl5x3MzfTi2JYvKnrgqP2Mw7KkBVX2FcYdJKJ2DjA0QpNREm95bKfYcnl0Jp2s8ZNjB4Bk8krLiTxk+w5xbFS4oeOXkJUYTngur0QilHj6e5tPcbyYP+nSBPKpwHlfxUmrT5cZ+z3JpLkr8RmX/4rgU3HSF+vB62xbmBuqB0ClIjZ1nnkO+g9TlGudPpAaLqS77eG9HxU5rX/OML0UZlEctPL5SbeMYFNqvXIPPiKyGdFgewudqsueISYdTQzCbOtPEXb5Z5NrPk7Y13w5t4dW4ny/VdYnBWlEe62UzkoFfhiqlRfU8WetJZJIi96NHA3tU8TPmKzzNIEaduMBa8qSTdqcd3eQg/HRZp72RkrZ2DQPH+M3CTUmw2rCtFpsMBB5ZPkxpDzLhwRPB4Ub+eF6DakfXBcgARERjp+7OH2+ssxhNlfkReGJn6nLw/LmpHHdoiL/ioVCCarnvbRov7eMhyJEUVF/bLU6uEOpSw87rYGVtsWI3S1QehWMwyvddY0s/huAsEHxsNQjzw63g3rMcPi+Fs8ABqjGMzoTShJVWfTLIgQr4g3dfI8xMqL7wEeDaPeY7rQHdQ9Eb0IP/fLZ7j+Gj/BfdJcpPyIk/C/Qb7u9urgpbi6s/jrckbH1exQiG0JG/3hlOMaKd1tn9DfKdRLMNWj1g0EWIU43Z3SzFK1ctww80Im+ATdwSwVMJh9zZAyKlrZTyE4yucUsbFdLTQlHuB6NKCROV7+8lRCZ3d74b0tIm2cxsXL1+7ZnqaG0138smQgIuaiiENTTYyVO8MD7QFMCusTefrrPhkuZXpAwk3eKdtBESuhlY4nAClUZDyySrVeUnMvcQhFg4uJ3LjXNyw6HacDumLmk+5fyDFF3UUJm2lvZQ6lZebGgc/KynfrKAhYRMchpp3jAcoOvIxWwVFj1R9xK8Fy+shZ4qkPev//aI59aW/kHvG5T78ZWTD8a/sY6QiXy2E+lwivvc0S0xlJJzqN80rP0/OGH5HUd7s3hSW6/BsVLhD+0C4PgrKncfc/3pJoKgzuH/Y7G9UqgwpGhRPPAt0ekYFJIMT1nuBLwgacBmGalPjJyEv2nwiNttA9QMzqL+32g8PJzEu9tGNI/vIG+BMgpPbsTOdN7vTjgEBRF3fnD8jEZHMb69JJnp4evf/B7mnSy1HgagFMax+OKQAMvin3IPSQJDxGaFwgGSTMG7EFpD4Zi7j5e8zxmyKuEzVWxMm0iQZEVUbBm87GXqLkBuK97iBC2dWDLmQx+M4RPhB50BbxAgME2Rh4Z1Bxy8cwK8dY/2/ZYnVx5p8cfxSyQAjXBkm+vQRA1ULhHzlMMfrjAGJLKglK+/SA45WV3QAEEb2aaS0hOEgp0HQAKssITj9NMicP2P0W1RR9a2/VfddZPDXgcjzGyZxHVD0CXk6Yz2N+VM1ULraxJwwu/Sj+zneaUhDAAAA";var wm="data:image/webp;base64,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";var Tm="data:image/webp;base64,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";var Am="data:image/webp;base64,UklGRkIlAABXRUJQVlA4IDYlAADwvQCdASqAAYABPlUokUYjoqQhpjTaeIAKiWNuNlza1TyhQ6K0MqG31s1mQSjr3MKvy+dY8SmJ+ec1fqO9H+0H04+Yv+wfUJ8y3mq+mv+q+iJ1VHpI9NdkE3bjul/2f985wacSch/MfwD/K9bXcLwAvyj+t/6rg2QDfWP9d/VX/G88/tF7AHDf0Bf6P/qPRp0xvXnsJfr7/1uyH6Ogd5OX7RYyhWAMHBrWp1IXZXvript8Edo+dT3pJQ9PpvseD+bRsVvIPpsap0Pq0ljBPrWp0Z0tAu6c1uWdf4qeDR3k8grWNpCDDBe8HS7FE1o+jLHYi+Lmed4Ae6kcLl5z44dAv6X1o5tZ+ZsGjHKTa+psRQMGtOOAaLa2+mD3mlCecqqayu16DWPbG7J5g/fiXFjhnBks6DMN03c2a9IksYCB4D4BBdfFgTJUrjy9Bizf/S5R2x6c30dLCEiBhuRK2P6/xEI25SoEllfdO9qIeful8aiEd7g/epYbXb/Izz8v1Sjs8KEwdtxeZCGzywsdV0R7WvKJk2YRCHAos5n7fif7Y2ZaqjL3Z3cHyzvaY1lKZusJrxGvc7kvTvA+r0WbMMh865A9t+twRIEgAFC0sjS+kl7/y/t3dNXiWlPldvwbK/nyPS8xxwjIeIRGxMyJjmkuVhoyE6El33YnsQn3mmfvZK+VteX4aImSf2CkMTfvQ3/ovq5UIkyZgZ+lX5+A8HLh8fawaAPHdA4LrQwRS4YDUpxo7TCT0hh9u9qrM06ztAxWRtVJf7TL5sJqFxjnZXDHPvPANK3lGkADqMvs8UkO3p5AirqWKM8f8QX9Q1lcNniAluXBFC7Krt7xPw/l7rKBr0JcRRUzp2e1rZAAIzApJssT6h/UWdRcbeGOlStE9D6+GVcjdHMOkd0GZwk93r5R634vEeKGiV9/fcvNul939MYRGXId3YGWU5oow3Wukrgt6vFdPTe8754yn98Z+4mCZgGwX1msfflkQtZU0snngtdyQZ7WsSTjPfh1//iD0yBqAWNtEDLI7BkAUnRI98lSG2o/7CpCWQa6kXnVUZIqtaveS0Haj4+k/c23hDinDVCJwyKv5gu6axIPyX5qyV//nzHeeZcna4BMEGJs+CMykvJXLWyZzPZmSRFxYAzEr0jFeKLX2u0ESZqFc9k6nj7+LaAi+UzTbcqSBEar9aOWKe4Ijm0S05toL4iCtFpfzAxZV3Pb3MX4Hv2OLyPmFvgmI/zMT0Q2DIBf86PEKQxKQ0OenX9kN5PXCHfWkpb8pgIdw0Flnvl7rcnu+G7uHzxR93Lj84+4eMP+kmx9Od5L2WuXFQf6CcN//uhOGYFYYybIsJf/TEDML7fpiTdLF9438UuCbzHrVCCA6TFceEfI52nV7x97O5YJRNKd+HELocvYB83GDugi6nD0LTWi5eOmIwZgcOWM/t8alVh6RfKkd8Z9Ero1KUlYDvAf4mJS3J1yCXCEeDyBCl9q0DBDHTi/YQFtiZwJC2L71XDKXKFfiZBgc6lwhF3DskTfqkl128Vk1ithbSxfi2bR4cQFH/wXwLeNoUBamRFbF8LBbXwOhv6gixYvi7+nB50ZJLbiN+P4KSkb2uSi2GBB9wDeaBSgzShcd8HkSxHZtIHDt9vx2KPZ1xTPCqNb3ItdjOqBq0BEaUkDSYqbUqawIyTzpxpPNBF3kpWzGvRsFYaIAT0v1tAOiZxPAtO/9vIsIvA6XA+MXQwWuduqeYVv719I7m+j+j38Etv/4phVhEs+aU6YggCMwnKAuXcKej5fX1IYdJbM691IYbHYpAhmJHCpHf4mrOo9oWDHoCNj2qtIvOzzI/+VhZa/M+LDfAms7avKa3OtaJC7a22LGqnHg3SG8DRRQWif/YhFe71ChZPjCHZ5Vez71rg8xG5gumM2OO0M7WyXiH0pkziJSYRbmP9qSjqkW9vSnNvXbwQfyPqK8LW6Hr/UDXPHARLfOsoD59eeevoYZmsZvlIMkWxhj3cie5SjO95AbOBq/y9GMWUbq+bJiwvlPwrkaDTwAP784LHwCuaQ/ukzpa3bHrVKjiiWasvy+pAd17a2caGis72rEDQVIKQlrzul7wSjOdEIWrDEAlnqNoPiV9nJb7g7AdXOe57Z35JSMuvQ1DlAc2wITw8JRLcCrWHOCHjMBOsaaO/ItEvbDtAGLSEmnIaFdaxWS7NmmlGIBRao98SmS/GBn9BTPTN7px4oc2+gll7U4uDCGt0Go6uD7ZmuTWAy4itBXVvKezVxIgkQlqzPbR5ijKK4EcAekVR4bWDaD10x3hSSwqkhz4Dre5EW34g6EjUhXncKZAanOjUHYi+utirVkRVp9Jt6nAKw1Vry0cDDGQ9lCkw3Md9AnPfzFN+ySYHo5xtTB1sNl+H4uRDvo/Kl431T4zS+V1mngwceIlaICzvOdsPyEqMxhfmpUiNMqkpqAhUkV+22+rP7odj4LsHRQ6gCgwUz3ZMd5OIRwGNyD1FfetFvbRA22KDOTPYQozeJvw76Exa+8Sqq8ErD7esuyQGIKsSFs48/ByqNL7QpdXAFJPMmf42lj46YA5VB/rm/iiLUcePAwN1BrGsy226IGC4AWXu8BoGeUNPlePslyrmECxa0tGXa+8cgD6sXEvGSaalJ4U0PdSYtRByvVLMSPiSJqB5iL8PzEXJWMVFTDl33MEKGT36JoK+SQmD1It4okE9oe8FDZDyUafqzJtWqhJk6IX/Al+Y5dYSJEd2va/SSrdmePooeomZh9/bQMch1ojyenm7Gus1yHmd+alQb5ZEutAV51T/R+Z8LlTjWE78Ge2WQQ4mZEcR+S6G+WlqTJEu8OjJ1yXGOS1uskAV0g8h3QpzSe7H2h3NtF0W0k30i4Xub6xVFpoqgatSsgwHoQO+V0ka4/0ah/Yfr7wOtxwEbR4oSGQJ57zp3iKNHxLsBKmD8l/i5qrph8Epvdynht+Kk/pz/pN9ONsM7/gYyrumX/FdSlYpHspJO69HRWpTUKuhCrUDl3kFKUyfLm63t+DAdOu00RdLYB9Qd3IvM4u5LB2VDsWQBH4DmeuQfUs9f0J749SklYTB4jULhHbpdA6YjeJBncF7+gIZdIShZd8hSeNGpOFzoksGYay8AibS5w2tKULhb7xjePfyWVNeNvksdNg0P80bkLrQxWq3QdVz2GBXaU6lJ3k7Gvu8f2AefeiWM11tyR6hTECsWZyf7ONUccqYfL9Y0HCIBKodIGhjuIc6OcNXyCO2w4lXbBA+M6VJDM9al60IYZcktQ3sEH4Snd28kcGtlC0CPHsEqXL7Z5JQXoW/BZmrRYy7mHb2GSWn2k6Zsoo/vGgd3SZjFk8ch/QLl+Pizqjia3/mOdUCMH/3xXpT8csH/n3unj9yWfwS/eT/8f85hvguu0eLb+9h2KWlr2VZ6O0TI/hG/lh//C/Bj4jlihhpokrEIqaRk4oWbQkyO1EatL9XRW1099qfGr5sXc2xrHaRZvMeB2bDT/08hyEfv9+mGvRf5Pt5HQLvwgIL9ppOZNiavezpl8GP9ZZOZ7IiOPW7iTSkUfkKfgW4a++/Nb0WXwCf3mGoVnWFKON0PlOpwTEj7EZISLPzbllekTS2/TYiOakOrufrbnpY2clE3yMWgN/1uevNcsMsf0tkMdtrZW4ec7r1a4YxfCc0BPcgaZVCqJW1tcFmFrvMHtYFQdWWglme4B7jKMs5uAcRVR8353McLFzx2R6g0blllgH+InNSB+vAI4KgYzNT091kn2wTj0HCOwsvlGQAOtwCYBFiXYBU60R1o75HVYO3NQhZnyltC/wa2RzN8sryTV+I2reSSb4bAYu2a0CDB7tFEalwhq/SSBFNPoBEilQSCxfZtEqkK6mOAVfabw6rizo/b5Gq0NSFZPbrIcyv1mYrnuaJ1AY6rAiXIHHGzb4686mQ4zzGeSe4qeOqSTiNsM2YJVn8wikAdOM2/gQD4vr1GJALLXkVy03EQEaytwIfr8jA7Csr9zNB/UfG4xVdaYqFVOpJBhOzHveuC7DsEPEyLhyswjhSr1Bd42uOPMwCfXQNnqNDAwXh7EoTtfEhlrSbnz4U1YhO2truEHiN3jhtJ1wZYbmuPypoS8lLM19BouTxIRpKeXZEKp2fMC+JDs96G4PFXZMbuBtl5G62oGDrS0W6b/zCAqErTwykLh1wSo9V2w9foG6fcYDAZbzDu89si+5KhPfny2p06b6gcZ0rxDGRyhX7Bf/jaBzIgd/iHl8XaIWGCDVirWDBMHErEcVBo2p1lXw8cBIOZDhCt2gYP5ynvNnRVtaPVHjizgbe9gPrpnMO2WMY58vMThKws5u43LrrpUjecwXTrJoOg0/YXmdknUBxQoCfHngWTq0Mpr+tDqJuXQUrCdAoEEv8XNdMUuAmF6raG/WdUeXJ9OeNDf1QTt0yAW1GLK7XalJBH2uW/x1OFBd1czEUrYAmy58ko0vR6VCBpnKZWuN+HKxsJhX2ykbdQtJfIMP//vwpBx7+cPy7U0E9MTYXmNUCtL4Z3i9eLyRmOiJFYSllR64TqQFLqum7vTnDOuRgW4M662JFicRMwRtTkCirIyTsY9voqAiIg8lFVKu2VWUKQAhjbce9B1OP3EebRMpbgEUhSkH4yGPsShQsK3vVSYyFHwdM5KBnVn1e0ZT/rMwmPWaczpd3gUQ7bSCX3Fgw6O0hBEfzRXOiSGjlS+mK/T594Gfn1ehMRLc/lRBl34aPPcy56aMhmTvT1at9ol22PVD2OM8oJWSPW+dPkuG6NYNbB8ufgWw15kRkKfH21SdNFS/N44Ke1Ee6NY3DCQdumQGX8OnROLzxdgKZSdeOwUj+P4La/XKkjsnf8pn8TGffuMb99smhT/RH+IfhsvbaCN2NPFZD4qfNOvuCfhkJM0K/uV8IKsWB1JBwFn9yPO0739en/Npj1Q0Mdb/Xnrl7A+N93NA6tr8CG/VFtM8fNOlvUn7uzA3CHx5DRZDa5nxiIlBq5gN5vRS86vF5CnE7a+V/oCLTZkafZv6Fp5sR+p8VU6vuTD8N0CkDGpq7AqZkI2DT6fmHls1+K4q6PAnyV751iadGQyOV//nvx/gVwX5hvV9qYqxGbOIgjHq3aEm+ULiWKQmD+8jJnVI+iZgDfU2fpcm0Mc0bDxtioMlmG8iNw0T/9C0MO/TiH7p+sFdZI+kZQ/rK0v1hFsii5R8lGcn8IwTvsPlr/SYwtgK42cnp75CejdbNWy2v8CSsrp3rgSuTvhyrMrA45VQtzx5nbib+Oj5q0L77sjmqO/UEQ7NWCWzP8ieyDDLO/6WWdyv+NnBx7geedWCOnLYY/sm3PbBrpdRdtyuhCcodi3dlMaDLG8U0WUEvp2Z2E32bzYs59KZnu0dB+1f3Z/YSeMM5cINbro4b2KMKBaaYEJ5/9MMMXnhUZ6P+0GeH6CYw9gbnhJgB3TsiVUkbt6baag+k11YDhxuBNWH21W0ew8PZfHrhbgFoz50tkDPe8COGVl6k8M34JLm0X5RBuE+HQevzmpFfJtWEPaDUSSlejwUFOYkA0k1Ywqakz63sstSBPEfpzNlCoH1JIW4e8DYB9BcnvdqnO/kPn5VOsxRGGUgDKf7fvQ0UGcE+odw+1K4tX6KffGKJxdE+n+kMkM6YwfK248A4NmIFgMq+8FdpPQo7lHYtVjmyLBGJ+a3WK6+dvuQf7BENf4iebiVTYeebxJ2C6pIT8c4q32byZU67VxEB7phJXVutolTJ5hWKGwBoTeeEsoNw4GSjlNr3HAd8TUTsUCipyM3QDf59i0wJGSH/5lDC/7sFBoSy0FJ4KQCdbqbFkGwNYrCs2ivUPS2yNtPny8TSdhDTAE8WU37f1GqqktrLedmmOsY5Oh4Lbf+XTXjhF3fmCW3wbF6LiA301sYYT8G5Pb41nFTnJJzt0txsu0yLkZt/pzu/56KNO7+QFQ9K7YwlRKSGGYpybWurlLBwpwhBcy+w4Rog/K1ZwBmJpS3CQ2pWaJ3fxmB0KhHbBWD1rreFC6O4+Zpcf77LxTmnh9Y9yA4V7LFlrgHfYi1tPCIXzRTWK+y4YPTLB8Tjmk3Wg0/ZxfsXjtpu/DDrA6DpAKlTab6pE234VuSbZAEyVWvdRFLXM7LM34K3+D2C9xbSowBr8lrkNEGGwS4Wt+By7TZ3onluRHCpAk4p5P+zUwAVsW2O/CAM3IA9VCvmOodZscIQLLsxJWjZ9TzmGzzXf6DrwmjJkPbnre49AUWkGDSvcvB56J3Ranh3yOEur6/+oH/RkOdv1Ey34ZxPTT0BkcN4TAkMVB/2CTe65JawoCdNw48x8S6uwx7DfkRKd+oVEWRhSsA1DqIWrEO2WNV38kGF1M4o9gdtyqkXGS5juqen8SwwfMsJ1R4FJGiAHcN76gs9pBDKzqtSTFwPxjsbB3QVcmBoo1S2rliJWrHg9xBl8XXBirzQIhjEUpQO4MMlqI+vquxltdHt/uSg3oly5/BsmDsRN8sRhW51r1N51YF73PbnKy2JHE6raDrNgrGkSdYcmuaifmcIc+LZuw2m7CGpkxcQBUIwRPX6UiKCsf3PQQViY/FUGi++S5Yqgp8kCSOyoZQ8uOnG9G/+7l3I+r2CKfd1MVetu0tNbWYwf53zZ1u9Lyxo6hl7j9J2+3BZEN9PRtQVxWHIU18SAIFXOIW71EPQF3mi0MHc6S5xqsXnc1LxYysslf1BKBcixxlH7oG0vy2H6dGSftDvj5gOu7out8l2BdLmUVCVphBShaLu4nVQstEaf4pOG9o7L7K8GtZAJ4JF3D2/8JdMHs4KoowQVaTUQf+ZlqiQoWTlYXFCGKNF+khIZWeroNyyexTq75f0PdMcl8brlSf4+cj8/zTfV1b9lZyisIW/n/lEsRwaJd5CFiDaPVOm8l2dHFl38lzk8/zpIYdKb5Jx29EoFg1ypH/fMKlTx7d1ndU8mzx+lIhu3UbS4U8NwTXdLCIjAcDuMxQDc2XmUyiHFB2j11Cd3ETFkrtM2nssAoWD9VJ47DPeQ02iN9G5mHxYrKJLqMPH8346vtOV7ifaB33ZeS0UyWUwy1QB8ph7NC7mfyaZqFsUF/uK1DrfVqwDhiAZB7FpLAnU2ysGnn2qGsF4X3Gf2RunJJOCo+TswvoIMe8GKcQkG9vfE/tRC4V50fPP5Vg6eccMvMciQQrbeSQ700AmcbqwllqVGyqXYPO8hnAk3m/WE7PGp6faQwWMlH4nxOE8HiCxZ9gSwGAAHxtdW1Ym8wLeDryRgOxFU40+y4GN1QtvZK8vsUr3HkerE/K8PvIq7nOlrjw81dNGCGepYWQQEW7ftLHU21weL/a4rSUcVbu+qsltQEAlX9pC2jhsjR5/MW0/L4CUfpJ0RMzsPvEJJwo7mx2jWuZbB0kwl8gFuQBxg6BexGPJjHLRGNqyztCDsjaGvkI/xkdVRZ+TYDXDaQCtOsjbGxHLhIw0K3wB+uC+4hoZGiHS79hAx1WFSiO3qs7voFGnr8+pJHxuYwEyyioZDgPJcLL+UJpAbbeeLN5n7fmRUH+LKZdDzYmGikxomMCRv4cqETjErbs7UZc0C2XC0fUcyv7NoLCc3cwHF18ViXe8ZpKAlYxPWfjwP/FQlr0CeUnVpJmPHVVTe6rXSsGcgJl6DKTB/4/67LnZAvG9glA24IR/z/x6d6WNAsTCVM6kqY70ucyt58VXvEUagN3rNrOpb9YZflS2CQCFMlupxqQ0nKvqtOztEnYc04gB2trt5pI8z3DSMnjo8MBpFOp+qRQ1HhzWo7rz6gMtnAWlASS6a2EpRnGZ4MNzdL/Za45jm4EeXxysXPBze169PfIxPIvBajEv7RGCZrvvSPahkEt3HGXf5Rjw/omt5k1ZoaTm+Ko+LV+mimOGAc1p7bBz//dqtfX7Tvq6EaPOeqA9/SXcjJuzlQlQt5Zj5cAfDhvtFt2HjWgSsu7yoCyfJkjHDSpm9vBj3BKGMvcIBDHo7YNL1z/gaH+NlWUo4ao5lJNdx4T3Zf2hG34Sj0jn/RtL1MKE9btEXW+TgYhRXvPk/1OW/M8TLnarFxd93Flk8eLlyrEUaD+pT/t7KdgaBy79Ea2aM6ZguyVnq3OJOOt57rCfZJbRKKWmtmt/eaG38biwIJBnIOEu3Wxsln6aWy5i6Q2D11zuj+x1FgNjrLMNCBC/OWmbTOnBEGwfsp0+qXN6z+YjLX464JogMZyYztdkeXOaPqwWduH87z51Ck/CHhEb3x6XVICY4ISz+IpdoGVcytccqNLex/rqNTMj20dQ9t0K0QX5wLccbdIpoRtdEdEr+rIceKKTPbBTYxmrOaMl2RyOJ+N2MqzxWSRBTzstWal0boI9BPkzlRXocJh34aJzznAje3nZkVIUgjZQDJdf0CJbkSwtRV9ATHnK3r43Rpm1b3RguDuUV80TCl67ZdOu4Z5MQap4K1W1P+5U9KV67Mqjpg6icW2jcLZhOoxttHjfwAJa+YERiRA3J2767IVi2wlR7RbhzT2IRBcI7SW7GioF6xd60d9V8isjdM8wbDqWq2lKB/UQoLQfh9yJEauASpfqlcR12aViPZuispsBRB0H7Ktilv8Y2502pdblZn961EJGcIyH+JpRLzzgSBlSF0a4lVXMCEJD2p0nYP6AIQtek3DVr4qYNmbNGaOKOXD9LkqdeD9W4VDnmNtJGLb8nw1OG1+ZGKx/a5BQ3jFWL3bgJGjBlDmIr2qoyEJAS9DRJjRXkTiiG16U7ceQUzLjEay/I7WRf04N8eufDdciNlU0e6+IxqV3StwW75srwWrm3skF1XzEYCSpK+iZWBc+y0EBpIdU0fYFAddb/kY8lXlMh4lu2q9ruyqCj9B/GaX8fFX5y2t8BZv3BxqlIw+xLyXjaJA3Ch7fGomPzRoQHQ65roNlucJEPuNmD/CX/2HWZ8PoL/svLSzh052mkB0ccxxyfi6du1Hf5Mdl3piZqvqZtetNT+uXY0TqKtBxH+XWh6HN4YAVfeKjUOJmr02ujRE00tSxyBzcQ5b5d4/EG67142scjORNp4woI5pTjy9W7jr1sk7AwxO7ZsGYfw0ojxy6fsoKqYuoAzcQ6orK4cDAuiFubdypPqBDKaAD2FF4JtbQ+cACCntHtGbOT3ONQTjQ0q/dVdTFHmYtIyfA8kQ8DExAaieNHWvfao382SJ8CCW/vykdQgrUHsrSJG6TmmZi6BNWqhm4OIlu5I5e8vI/oyojGk3+rTR39uteTn2VREhC+rvT/ecXfd/VG6v4VvcLLfyNjyuWPUeTpn5OvbvDQbyWS9JYkKC13gKeem95LRBBX5hBzWcal805MGb0+J4rVuNE/o1NPMe5wT1/VWxqZHEidASG6Tg6LWcggS7/FqLdWM4GmyB/hUN/yyi6YL3RA0da5hjNnBpbbeSBRkyTfYrq1AYQHePUqkuUlBtB+xZ7n2V6NUmWpfqS9GZF4tQyD55pIpSGOt0iKFYwT7to7OzizK4sizQKGcG1MXu91bxVYSmlOPv4XrGYLlz3/SxPdG5n8h5oGM/4eoRqF+1cJxOK2XeIwbQsJTi8W/8WM+M7V32yrIrmP1fM06CNgwfw//Ja0BGmbbKgoOEF1tPmmtmkd2D/t6whrYepPhrY3QFB6GoZKtw86wxxc65Y+Q7uT5pf1+z2B4N7lh2Sc713yYrOllIf6mHQ6G6POMj1dFvfT4QrmiAuZ/CFO+Ys4HWC5ktzmR4l8ZUjynhcQ6zg6J2491jTVw6o+wFfQRSnPz/R6PkCGtUvRwfNY7h0qzZe4NcmxTjKnroVV1nhBRs+6gpyCFoEafYVxvNWg/8MjSYTHvceA7c0pIzg0wy5TS8wE5yh2USG0St6FGSkjtnfvD5wwnB8FtmOIQBPpVuXS2+Nh5JndMrasDG0Czsc3iFhU5n/MW2T5HDMOIdkfkU5WvM+xXVLHQbWy5lI0G5OXSoK5m+rem9FFHBeKKteXgXnLgjNzCSt8XnQ6P57nugaHQgpaLQJVLKs3Bx7DrncNgeUxqjMMDG15laYctf76ZAP5UC/zOqZr8M1Bfkkp2Ks9oswwn+L2KFy7AQysMKQ+uZ7XIHy5YvuV+Kd03XZ64rclrbGB1h+1zExrRWYRV5do6purr2vkHbiqzjiOuCMMZB8lM7OpuQYJr+Kr8wT0oOnchw+MhxQGEt3/AyDLt/4N1O455WIbXgxMFXUM8pVJN+/Cb9W0hGzfjiviN8HlVX/4aGRaz5EGyNgIZBEjQ8YS6pQy9GFks6Nh2GLrskL8MTNaQjl7c+P4pkpFdVnWkEOKi4FYmW6CSMwNN6WY9JzIw4h+kDoh9WMnNsVhYfs5Uf2gO64277Qlzed8RX+UImFOu6uJ5ODJZOz/1sbPSycW3ExX6TKKuGsZtA3UIg9nzJ+NMAoErajPmoDVLGzsefRzVsrWFxwDonRZOHuoCGXvHTJDHZ0p/1TqgfX4sR3fQhAxReNkZbOsp75RzUaXBMfBE0Dv27k3lh16YVDXCh6bDr+/KVQe+qjlnWoNgjxoyDZF3nqxzsAQjCdAVBMHoFKHpwC4BkrJfgpA1VDhS/NCEJvcCdWBCJcGomiC4RNIn3jLsubF+beEL7eObFlHLif+VCZaURkjLdVnM/V7JxNlAwYwTHgptHkpsseY4VD5LJduous/9JWBotHWHpaeeLAPFyIiPLaQ2bLxZITMjsge1lSWq/lInfGmMfUUNsiQwtTgT56dD4hyx/WrB37aUnRsE3SF9NIA6yjpqcWjU0be33XkC6WGJQmtpbCa3xdz2e81WkPrc4zvoLTLSpo3HHrWPNK5IjBNMMEoMM2shR5jfWtBVpQjGtcLtuujdxICEEuEbQJ/ogBGcw9irJpwmp7juMitC9qaupf/T65rp0OaI2uCVRfmOO8gAJx+JKfhUGbJNQvlyj9fm75bPb+104UuR5pA32QCBIyJEc+dOxl5Wbd/fVm9X/P2GhVbZPnh7HnASheyfAB0zcMS8yEgG1dQSS+JoZAdUzGwfr4ErnZPCpYa8S2SgfKllkF+f9cwU3gbQD09gvEneAgQ5KPkIrpF9zPkZPfOb/QO8W/g+b1bPtDyh7K6bu4Ib7b9eYqdl18vLmYnejtMRTAvOB4V07Xd1QVMbNG3lQ+nTU63spFkLuHPc2Pnev5D16TyBg7NDCrH2dltY9U8F4nWmgrHQ6QBUEp4vKVXSq/wLfOnTUgZvIgy+gp2rspTLLh2Fk4wihZWVVgpBxHhjVR38bKLuD8ZqOsdvk8LOPxifbyTFvEOTTdcsFiNs1kkMgL1WUhCprGLY3KKPsMB21dXm7Zc+5qdAlmzK3dSzjsVry3vIz0PuXlHOwYys2MCh3G7YL7E5JXhytogNit6vLjW6Rx4eZWYAcHO1CB0Ve5LzdrJUiC2mQP8y74zgi01zkdcLAXF6BGdEsBYVa2bKq8U49NoRq83nM5hl+wbqYwDnPXO97+eXsyKwqJmd/9uDl9yTPcjQEHoYR4zrlOFl9pKheJa2ngJPRn6qQYGNC3Zgd93F8CMYVAPs2ej/gIoAdWFLhYwnQ31pmpcro5IgBBBorU16R5KBZw5lI1QX2gYVRmxFDSFZzx4/5n1IXOIr9TDAToylEd6PacwgCy1/YYvWdrkdKiswNqP33cPNriNL/FnSecvHtvE2lTPJOEg+Vmhl/aG3L09C5rAi7I8kKM7nRFQfjv8GDBM+0Uz2j3D+fcK7keV4YpS7UPZJVTPjHaDBJLO4zaYupTyc1GDrNtIL7KyJui2GR8DvGx2Y8vzopOCJ2mvb610SoFXeXPYXWr7ahhFmCYR8RGBwHrZuRUraQUQljFnI843MxCtTUN40WEM0jVBEwPtsPJxDaVhSHPDEmmvOVeXiLxHdZiRN1OkrXSZSx6VcDJDXI00c8XQbqrJZuj/Qxapi9rIElRH7nhsSJ2PLOtMsBA4rcLzOU/i8QPrk6mqJY3sJMqr6Hl7iWn9Ox5ivfsnLxMtud41xhd00PU6ajS3sFVXLweqcis7dHc7GPk1/eRjcR83eQNT8c8r5FQa9X1dL6PM7pcpncp+Ksy2m8+z0nGkE+IvYp5Hcyl5OxkCRW9LYZD/QXt8mzMoq+o68MboAqrgHhPwmfenTh8pX5E8kdkWYgk1tX5FkoNrJcqwSMds4ou/0rI5g+gnBqdzF5T3rtPWIBUHz4n8M9hvALVB83rmVtgpcNUIa2FcayO0020DweR0YuAXRQjbXSloz80xaPg1q4GCSMs0t8HcFZ7XhFJFeYTXzwWSlKP6C+/EwGKq8StAPpvc7+hgtKhvWhY5SCTCI0DF2EdxLXYF/6NzfTbzYwmHeWx9W3eSrpzEvFvpcjMW2AcXl6NPLB/U/uNZxcSlVibxgrJq4MhJK7BqaOyKPXLvQ75l55my63H2aCkgZOBPoGeblnERzJD2aPTT1SdX1HYMEgLnkffJsyJThSRgSUnD8QP3pK32heJ8Kh9D3yaiZyTLpmJ4NSJELVnGsyYoQqHMs/i2ea+aFndT2VwG7N+q4/Kav/XnSIL4h/G43XwxSveQm6bLBY/YH8tH1SfBqc6nhZRXATS49YktMCQ0UQhRaSfmJZsvgsNUBQvtOhC8jAoADnnwtpI5ttymy4aqo5zLqv/hIvRLomnMMNnTkqRr94ROdeYuDcpN0sy6cP0n4AaemSO11cjU4wuYVwrP0x2b9gAA";var Rm="data:image/webp;base64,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";var Cm="data:image/webp;base64,UklGRoQiAABXRUJQVlA4IHgiAACQ2gCdASqAAYABPlUmjkUkoiMWmkUoSAVEsrdFvtR/5c9sF64F8flg3UajfWn/3kLX0Uthys6+d/McN4JJjKHfin8v/vvPG6J87Xqe/tvqJ/4n+veoz1Y+ZXzcP+B6/N6z9DfzqL4h+YeUn592P/n3Xy4f/kdzN3XzsIesoXmjQUgDcrkBeGiJdGO96PkbidSXrb5tfGgIuoIJXWX9Z7dc6WXFnCn2E75nfq9akMMrmRFx3hnv5XIPeAX2s8eeT0E/7vq1OOgMnWvEYGWd0BGhaOeXKVhSzoxV6ehs1+luRDqvUWJFVsjBU13p4ZT2s4QkNyIqqknAjSK7qC25Pai0eqOxkDtCgRUlrVyGgsKAAnCO0xlZuGjJjaPCABeg2L2kS/nClX8u5B8hqJmYIf3rCs4gokpEFBqEu3F9vk3SkWIObKWsWB0b7+afJippx4onxdyIdiQcezt2hWKX2sJzbEd0tvFX4lQjgB3js80ii1yr9vYHgHwLr8gZkm3DXXL3GwtoiRTgcKFS/oK05+ecTJYCbK8TbkrqsxhY6PF/fhc9c6EL18E1sZvXYJC6+LpkkW39aeZNGRV8rRthers11I6v9pOlLHiapTjOTeW6kBMO5JIAeWiLdCud8MuJ5kz6ic8/UWqJ8Nb7YQakidX7qv2yMGJCsMq3TaKGsgxA4egdJshuH3mLFUZ6VmPod/qMhiYGvkmqXZv84yBnWafoheDbWYiK9hORsJDF0hRX1djqENcCFMPrh5O5o0ihQQbLxZ6Z1zVFe6+9017r+lG3nUIyI+dJoAGzlu/qDENHKlOVIIFZbo2cGmsOer3dfN1BLwFl2tNwc2inI30cQd1o+3tAvZBvem8MPK7MJdYReYsxs3zpc06MQZZooEyJ3+cR4XlohSyuxOqHYDlrUZW2NiFTfhwWeRw4Yi205SScXO+RnAMfolbEA6nvV0Gm5Y7IzJJjZtECyyDEqIghuWcHiWKCP3DPpFGHLbDmYqlQQITUr7VKJbQ0EHquFURp87KJgrH1DGJlKayN0ILdla/Q8KlHwbzqEYVTfgssawORuaM2dcSzG/bPkJCzsoTJ1J1LyUxdkwUmDTxVIF5LiAwOO2Q+v2j0nmsfIaJv4e9fV+Hx4MtG+aN/xyhn3he8pp1rNN4E0doQeZw9ea20qukKodP0ACGn7o5Szjwas5zJOMzKBOZ8y58+shKXhzfZgyv7ll5GPMcd70QhOTzXSQvUfw6cBOgEqzyYdDelCNfhXDYTM5VdUgdUhj1z3CapUi8xtL88RzTZqS8vV3vG0u1TX5lj/YQpvOUD1QjwDYSL70oPMZreyrMPyGrVkNUwUcPL7cHEczGItVlbOS3th03cqzwqu7d5KAdZJ0kv8yHNmNTokaRVHnWdUVeX4NvQ+8dw0QC+tjOQJn8qzOd1FiFFzJ9dwNSIUgrXejfxQyHo16N3X2EXf9tJ3O8XsKHXMvDJ0kpChxWd9mDgTGef+acAL22CwaHllBlVcQllzWFzl22yVaKsSFgFSyz+7f6HT1afoYPuynXxptm0czjV5G+BoA4DB4mD1ZKhnLTfZ1Cxc4HyT77muuYDgrLegZt9+vLnrSujWEYS5oeUBjWmUZGwCcJ8OCBwsqz+2lZ+dKnHHxAdzt3bPUK7IB91UtacRzNAWq5DbhHNUj68g6fsi/pWdry5B3k1WkKyoERHRpQ6BnW5a9PFKayAcROrCRcwlaeavi1p7xhA5GYaPc3uLZBs6P6I3qhXun0h/Izir5xIv+GT9KsNZZ1n+HyJA9cqS7PuyX2L+XuBpIuZgrPegkyL4t2voyixBUKIg0x45MagWETkQITD/dWcAc6YgZW08f6dUH2/I8jJjjMxkkt1o4iHisfBYrwHKR5S2mspfcwZzzWaUUVirnVYtf60kXhfVxrq+o288bNSdlWTaVr1bb/n1HjUp3zUwV/XBHs4BhLgupKPMv8pfQXJPCy2r/0GBBEkMF31MYVsRXkvtE1Blf4qUW+K7nEy+ipWj8989+Tzz3j2gSwtjIzYbXZUkf1GXmlwGxEoKQnRaz7Sn1pjB7HkzgDhiOnKAVnTsFg0FpeYpr3Lr5ZXOfDZYJiUPGCygkdfc+Idn/DanYQxD5GyTic/CzzFfNgqra3+hJotaYyfq1N05itlFpTASnpXxdbTZX3ArVoVCQm2asHy07pInAQV6LRnrcjLQozEwZKmWaTRt/1e8n2f8ZhXONkSl8uH1baWib6uZ0AtIIGzO5B1H4As9oF8KkE859FjdGIWy4HImoreSvhksQzLC/ePvmCgYFpW7gPYvqYFjaWJwc/I4RhdJhaRzWyMhnH36xcqAAD+/AU7tij3KP5z/n9/9b/vv+++kv/+UuT/NL/wBnTf9vbeE4cn0VLSSpa/PP9tlUoLWvPRfzllFODX+BQ6ZQ2wPQt4H7llFV4h7cuURNko0RG/QCLflvhLEdnMU+SeCytMn9ncGQp1sTiwBJeltYQFXcwDEd8Dm7uS8pp5xzwmQkmig/KeZ3prFVSampPLH8kfnRvQl64QAjSElQsWaWtqs3nRmRht/rW7zu468kiLFfzq4nSGJZuHJseQTlhxWg/Y9A0G1/ZnKrWV5R/RDUEuJeY84PZ759eU206ItdxDun68f8jxyRtjmckj3t6UO8gPMDvwAxSuYiDg/1gR+4/uevoVl5GQMiCzleWymmqcUCDWKuvI8B2TYEV18a8fn9u13i1IcIDYrVSRjbAAAAAAykqaH5HnHAYzzSE4/XCHM+bz7SjdLfx1X76ZZPhrIQBwdDztx5K6cKxlEesUvDavBbZzVOZQp63WTSTeoaB5DumkXdipJot0vaBQst0sScbXhAEAm7b8x4MpYA07bJV2n7RCK5BXd92MQPcV11+tVawWOyzIxitBlzM2SaRGMp7PybexW9S+6Ab8/uGus/39Lyv+Op4lor07957nRNl/URBBl/mQpm3xsN6XzHnObsDnJ2kjrsTdLIoEKZtIPVIs1Kfngqg3bLmJQSn4/IYalhL5pLGDAQgsLe3pjH7KuRH204e0r7NVf76g88AyG6wNyRxbgXnFSmXUAqMVdP7BldDN2U/WBqp7C/Id5s9EQMn9f/qf/7Y+1O9/20whxUS1mt1uOT4YXoeYmqgHb4V8qg3gW90pib7hg0OWTOVuAxNWLEAQcohLrZsbHPW6i6+9dWWJqwadmv+Txz6UA/kqo9Pe1iTqsWixvcszuWxl5mSuz05Y1zawPNx2ZTuUdYfaJEcwzUCvhbgG39pXvDBxIbSogcI3Cj40IxWaAI+IXOHn7+3+6V2v5mMwFhdV8V44fPZ2t4FniJGMeyoWEsgH6My58ACHeh3Vf+LWxTBw/evaThJp8uBbxWrwQy8xD/LUJL0b0/8Ie272TWXnovy14B7SCAL7JvXZb7ylDFFTBDyoAs+yJTf6NzrJw1/OIOMkcG42y0cDkP5G4Ao7APkNJKC6YLA3dxpzKfwU6ayUwuRjHkhySeYuemAkGM39D9Hs3P4UiHIVcu6grS+5NtXse5wDlJDcSZ/tCVo3rITK1dYhNCv2KbDg5x4qMDloIaRFx/zK6XyWBF5T0Bq2sBdMG0ezR2TEfyCdAPXSCfR4YnuPSdybFfKKAhidpPt1jM/9eDtV1YJt8UuM2RV9Bexb7ImE2Dk/+QiSlpvfks6BdAVAOLjHGCuci5EN9/CJMkfT5c5sEIgDpa0zT1RVWVu0/sucWyxSZsNahm3/CcUDrCScwFpG4MM+p9FNRAZoA93+4zu2332guvQoxbFvDGiK4Bfdi4sqUA1bQAJPABGtGgqwWPukUfvAhzotRvgAATOrMHAEPombBqPqzAuV6ilCHxlq07rS8oYr5r9Fehojpvb0RdTJRFY4JxbS2aHsiSrml2OPgjwC5xwvAgB+hiwEPnhjWKmRbQqDxOPHDdWZADHUDD8f0FdVd8Qlm+LNC9Bu8bo0UsqxNWouSBExa0Y4RT/adyvjJ3Y2RBk9t7ZDsdiyIthKVu454auhUU4Iyh6G1FVcSfXZvPNzHWhfflOufoMWVFyuTsSywMcRGNIcKnaThC8alGnYIB/yZOtH9P7S28gphA66qm/AtCaVtgTYIhWtFzIlPsSybdk1i/8w357a6e2muqCKgRGeSb+g5wf0takevT79qEpiYizrik/DNPGsW2TiRyn3dxwsL4E/qiWGGoK+E7oeRRWWUG2nZjETnd6K5rHK1G91THmSK8YK5aPG76nkVPwLTfaT6XJ5fhLbzWHTObQKWtB4pKYT6imwOFvywRAEbyXjtG8+3sMB5Jt1SzrsC2myHcw9R/52419R6Kgzg0ZMFkA/UuS7KqHEsEeQrAvRxxrMJocN/zcUZwgT/BbbC7f7m1dgSPxf94WkkFMuEqoS50TIbRrgZ3S28iN+bT7qHfD/mtUOf3E7hWt/5C/0s3E04WCrkKBVl1qpUQyAcP4usNq1jsK8db1vfBhAKbJTAbarX8h7GmqUVzjCIs5Sj21KPWZvf3IynmyXmHPz5GhosULpcak5gIDTR7dWMy3I2BSwJ1+zKxp1Urw/AZOx6zA3plwRNM7P/YlFMJkZEQ20fsU4F7EpjCCf1LovGTqQ9nVZCPtIrLY/KpSRPz5bHYHtDOSgtoA+vBQE8JzeBq2hol/OpM2Bh6dMXM3zG3jcl1lCxrmrXWBtnhDOHEaiA8BPEFxgzwBr3Rg+AqgPbvoKPsdQRsvDK6iWEfw/YLfiwG8YEs/pBIxUCq5A6XU//AGJFZsisSPYetQ2QVTA97Q59WbiqG3ZACOg80zEtjqHd0go5SRco5yLidecOL63qflD5aRbozNX1beoYAAXLNhox/zQ6q+UytrutnyRNQOvcdkDnkAVWmoXJOIGaVAu4BJrBbcFQzbi+hUMntX+5ZpvMUgD6KROF7UAFTR7x53YUdfeP4c3mMm0I0z2k7a0/gz8WE7zN/WArkgIOll2pYzRBWhgMGlIKrJcCGslYDHLhnz6xqpcUc+VgX8YovSHZ2AE0ZwB9AyQALz8uPxpyve8beHhQf8CZ+shhylXL1sGZLfTqftkKV6UXNTWDlQTkYec1MuHSy2jWFz1TVo2Z8SyvqS4L/dXdrNzv849fO3uyPnKJMCUCEKSVzP/OaePZVHTZD2D7pdfmPbG0/c8D2jwVeGQVQrdnjwWUmMSb1Gkcmc1Zy8V5dfTk+XARrM+D4cKDXCdy4WZb8VC6O8yVeszIDZPsaHsnvvXeru1COPwaWqg0pn1BvXwxYDV9clBnZ0gKW8pEpHRiMPG0xyFsISKyyFPzMbElZz93qxenkAZfZLBbI0mB5HbW+gTEOU5/GkofoGtPUegD0llc/JCUB6tghENygWEkC6dfH6PYuDAyZRr7RfPr2umP1++5R7uL+1zCqpKEg7PNXTU8yY2WF8YaPt5vN4lzKfY/CzNVRZzMJMPVlosLUEd4xETIdc40QSC0tEtAwptkqsNf+oACSZdeO1eQ5tCUQ4Zro91Z/bjoTHHXTGnorfroRicL0eYDv2sZy06hXCyVhnPNoklcYujjRtnfIMSHm+sbgUZTobVRqSR7P5EcBL5OKPhY7MIrjL7ENqsaP0kNUlm8PHpEym+7eAJghcE0Po7zTRcLkyYWrOMKdni8D0XQgigEi/JQzWIILnMPyGGhx3agwIK7wr+PEkoM0q5BwaQaP3znKUxgCWAMdJ/U3+Lj2jXRCRA85TtIWPdEtOeJ8+t+sdT8rBnIL1TC64A2wE/fOGl4bCKCyw3HjY40DKbHQtzBEaqfvbbDbqX92xtmMdeH71YQLOZKK4QsKkHR0BN4tAFJcRJXwjsBpecyUUiXRoc25w1O6RR7flWqsXQH5JUdya4ZpyrUx5rUQ3PuQQfyAM3cn8aIEAgxEUP1H27Bn6+Iz4MfYarbPDFKRV8YH1B6dkWdflS0SFghRTpA8C9/BRCZATROmjc7NM0yFSaZFyBnXRv+8Sl3Wigg0ftl9l8tZKhZqT1TF7yny8mur1mEZ6haArKaVsZheVf+WYf7MYUTPiBda+pWmx3fzi4ZLj92HzGl4zLa+ncSpTzS5/cVnr37HSYUmtanCFAFY9QtXTUIQfwevG4Q0yA99MpQeV5vxJo9R6Dqj6+IT8ox4NkxE2A4GekxFxuivt+wyKnBzx9yWzSpOAnSCc3p6zcZLcoiF8tAGY4BDHm3aIrnGjnbKkkCSnPBnyyaBwluihZ2vse9KToTrl8FUBJcKRX0iueJJXey/Y0C3dCkxSXGtXJ5jbIMHUhJCy6YC5i3VZ60bDliJqW6UfopeEW3U9BS0QzCm3AVXiNu4aGN/VyUVYy1uEGn08P1Zv3vw0lz9p1OQn42uv9IgktiipCcVtcvFum8RO07FSfaj7L6xet45KSqAyS4DSDpRRtiLox9HkY34Z+sv6/OIDvc7avxc6MDQ5OjQX7SEmLYdfKHp4vGPoUXrJ5+6xsOYKOW7ADpztbRX5+s8mEfoxWaBA+/OFH6Nuts3IhMHKpxbZcsc3d7NzssHQ8+qQRd2szkvkhfKEs/Mhd7w14R2NrhlbtC/reNVN0FEvH15JIyIrVeh38YxCNwCFyZNCzcgnFJjOSJZ57SL/GJadrRdvABU15MtrZwOmqzabcnx/WNCo0AC9r+spDvtnTkXqvl1sOwrL/oGcR01cbNZWNLs+tpKQFqvfGvPyy7U/dFskpht/lYGuhRvD2GRxRwSelRIK7AlN9alHit0byNczMS/ECVyKSS1ugPUcMw3L21LOufg9JB/Ufc+Rzyu+63PVuPBBQogSOG1DNddpXa4j8ji4wEzxJtibHkhFV6GthjwxqbSDz0JMtp8UGLKGXP4SFmVG96L1X0+NGs+NkVoGmY3XRu4LK85S7Q8L3rGXjKqCxbv+55TM9bQUyuq2gp7GXhCeVpL4dUEjp4AruRwDqqKY4f+5sYzTlhztFsCd2hL29mTl9o4Sops4ftsgsx39tRTIkoSNPwGIu5tLc0ZPCe0kTD206WkPArwoTs/ej/iLmMatV+N4JD+MCiSDA4tSCrLj8MUdIIr8BTWJcjQuqml5bd4Y3SAs/RtCeVBANl8yMVUXfzCIMromd8gJggTpxo7Zc3w2g3O0PT55o7eerr4ZOJeAkLnPtFuYe/DJj8/nfFftfdhei8nSr93lcd9QufZnehm6ymAt4CES3BHVf3g+yW4ZJ4Mo54a8u2I8hL60yKbvWouPnrkdNO2gvJCPcdurzdLqMwhO0PTh+Q4J7kpIhZz5s9zglM4uY5V9wMjLbc3xgZ+wdlUgYj3nJo+ysXAPiNwm5pN/N3+yYJjlQ6B2KfrXwGE6fMIojwLAcgn9J9IPQMlumz1tYVDKZgdHCwT1c82uVtubD7/w+nJrlNz+J5m1O06BuQpPEO9vDv2WsXqgu5X2X2njcn1XJfigVs51ZyUqu2FA9BQRW1Zc9pygaNQxq6saL4vH/88uNCgVrq3ZGl57kLpaSF9OIDRvlefBDIRPVS5ySPyOCUggva0DswLDEgnQF0uUQiYf9n80sW1oDsU7zqVi7Oj9c61+CtUZF43/L2q1SEDz8+UyLB4TinbLV6iPrPRDnxFyQXLtIb+yhX92V5ZklnUN6YjdSwPLE8Owr2ZkrDiZvE034OPVtzYU84LrSZWNYxDnMrP9x1aOmZ1D9JBKWAbLXE/+FM0KeDLZXOsFRuAXsckPwYHkT3s5mL4rqk1mXPsnTvEI6mPiQBW0KCOMJ4T+03YqaoU8+8DEJGfxfuF3w+6RtjH7pkjdOQ5m+TSEqj8t+g/a259wnnfGImqBylMeGiJKh0kMGOH2/q/WcImV6zePZa6pfIvvWo7bDmYoyWswvAf4MPaIYF4VSjUO8lWfUt+Ygxwoahyq9g32vCoXvlkUxRpHRul4GR375/MXxThZzl5RZFuCn/2ZSyXgqRnQCELzMWWHV62LHHju5/o27QZ6V9OMahTSq3WN/+IgjN5vzYkasxkD2CLINFowC1xXFrVNM36FW58zKdE06ntaQWsvPTOj84TbatoHyViELZ5aUJIYFyn3LbzsJYY5gIKx2wLZShJo42wO2fP5sQQLPlrIBf3xCgrO+DEHkSJ6rdM1QnSRkYOwx+5MJLnffVcMnZ8aXQcMAfgeBCodhQ57+l6PZSZNuRDiOYGUeUxpatVJDM7PfWtvuU304YfOAiUUR5ZqMEE/QheHB2P2H/3vjyen1ZJWq5uf3IUrUaTrOBOtAUfEkswW3Gt4hEQ4YF9z4ZyT3sMkhVTfnzOe6PVxp33mnK0Ci4v8ksLP7UXJhsQlSSGr+T4zdePqoZgyZT4dlZWEiHB//Z2ZKdr0I711t46+WIJShs4rYanog6JSROwXW+RXB6zG0lBO/p1F77rm3q5avlRewsvzTpfcaTFX9bmMHZNy0S1SBD5bAR5bA+FMxKIpTti9EL1zQIOP889vyNi3fJOVYKnT4uF4NpiQyLEc9tzbbYDmkuVwHTNKsL0MvVmO+v+FF8vTLorzzDiqg/B9IG71Ptk06sOkZk2uMxzXU6A/rMGeq6J+2X7J55wdk2ThVVXeOvvxOm8j+/F0BnDxezb/+ELx76QueFOMRCJDFd7Ilb27GZwSOObc4zmoQsouy6n3PYPl5KmcCqVR0u/E2BW1BZMp7MjDpsCcT8EenZH58SrzsRSlGDyWm6CgcaTACwCGecITeBvAv/HzXJLIHrHM2wDwfdsTQz97FqvHQeBpu0TNJRmN5aeVSqPOZedFuyHHDkFJqfNOmLoASM1ftRxoKB15sefTdJuIL3us1GiZHzPO4Ek9tT6azR9sy8GcpwNi0TFrIbs0SCC01m2CP9KchmfVK1NT0d4/h4tQAZ2u4tZ9p5+LcauV9NqMd9pWm7GOVHU/k8TRgfkrI2a6ci0E933HBRM5voF46z4qaGzRpEixZPw6DQ1nPGOKgFElWuKC1AE6RIKyoGG4H5dQ0X4Ie0j++U2nfzXhWmOKqcTsfdDjbIqSIqNJGcvfxaO/hIWZ3fdvk1VEYPwAmyPxinIndYUCTYCu9a0hCT4N3O/iWdA6jcW7UOcoxRp6vmQCZOM/vBr30s559ZmwYpHx7Nl3Nd2E+vJ8XWYdj96/VjOQb5nC8Cs6f4ym9N5N0pMdLA3yWLlZBl1TMnszyrMwNWTp++N+5LC4BPQPGyDfD6J8YegaRhwT6WT2xbyDrDfAAs8xm1HqR3pccbLwTphrbUjLP56I/PjAliUbUBht6EVcRcsOzUK4xQSwUVitNPNZxtJ1zmw/JBoVgXQZ2bOs18JwTKRdOooqpjsEcNJgt+weCXiqtjXeR3b/Avjai/v3CGS5/KpEYVV6y2YQGW8xu6gLBxhPyvzuz5hb/EF8ohy4CTpZa+CLPgzr+UYm7WF9b6cU8G5xJrl7r0d8jKOENB6t5HHpDO/Qdtk2QRxq8XShFnuwV1RIA5bD828aKaqs4/14uq0Eo1YJ8AQoxX/aQyYaWSpBAzmuHATwDCjqdLv5u/NMYMta7OAOPMc0tFUigxqxD2YlP62fqGqYL0EPg6oZCOdDgUO33QA2wNmu/il/6631ofVYaqKwmIdbmYXwu5rCr2yM1ye2b3KiU3jZSfb5Zo5Oz+WtqnJmDxUd+rjCicLZFP31wFQQpIDW9CXafX8QCgv8s11MiIKBLnp1E0bKjca+xzc1OLzX3ME0hqkqMJ7xgo+jYPMoz058yDXck7vr3xGAWGjH9kW6YQtuaQGxyn/5x2MfePXEJwYUmzVGOUa2k98SC0VpZVaukzjF7+qHQq9vXrck5s3aMX92XEx8Xd5T+Bsqa7rv/afxqCpAoB1vjBDcHulzzezwKmFXKzhBp+64Lqj1QEYp1vqbhQX8WuGc9B2EvOxOrCM6MVjcqRxomRtHutcQ7LQIs2jilRH0n3I7Ts9Yohjn4WCGXjeW0Grq+wYX5N5CR4c8Q2jg4JPkW4EZ9cMlBWKeoqg4tbUJyzgL7aiWiz0OvI7R5N/jucY0Klgs+M+veAosM1leqvM6uxakMgG0l2Pbs4bKwUZqg/yV3sZyqef7hDjsvS6u4JuAc13gBJe5YysIEZLeYRkzLP41/5iKtr6Gv064FZJSG8OWfisldUdF4lNujaIKzZDjPycHG9UEobbaQKNdBoB+dF1maVfDTIZVvFs8um0xhv6VZQwOZ9APorKmeVyro395mt5sGg0d8dVeYmyeDgDCP2CmSYXqHtQZudyqO8Hbd9FSag5hON5cl4KR0YIeWGkuIxPeb3E9Ya4tsOMm1bea9wNTRI/iANOIX596ClqhjvtW9vT/Qwn4aHHKDirMyBxb+AQyMJ0eERTxYvFZ22WD8owBXr0Z+XKwD7YbuGej3qtzIFCicDNY+iGBuLt2MFFkwtOUmy+jBRF5FGmMipbd1/SZmlzFbAl9sU9MntVxo3EepEpgMRf2pfqXMwpnqD+ryr6KSQgAMTKXfAH9N09byHJE9rNXsAcXaI/9FahgFk7IE/AAwuUhwkLMvj12znignrn++BnGOC0N5ES35f34EYpI4W9moS+1WtGMDZ7DDAQgPVhCUZ8xQrdfow9g0/NbrQby/k+ec9iNGuy3/PkKs4/v8vO9ggnqsCL1rvDCAvv4hpmIwoKUz9CViXpLFqc/cXjfDxSeeZjB6Tu1Qif6mKMjsT/TIzEUfdzoQezm/jsWoaBvAFxTWb+C+3ZHzyAU0eCSKadP7vqUo64Bin1vkDb+FVl9Pga9Ir30Xlqd8/jzHKvT1Wyokwb3QYPOFS6MMxr5WVFPNAEM8hST0ufb8syz0o/+iwJxt6kfza6t2AfBVdnX+8b65yhHWmuNwlGEUSHC+Ww4TPvutnPTj9xZPEbnZrnyxKcuVeJmLUVkjrnlZGyWHBtJw0NvG/ecDgpmL8wxbP/NQ4NmecdQjmrui+0chwqS7i2U5BKorW40oJuH9O56QWdK0tgQ8OYblqeeTy1/h42D0qBdIPrvdG43nUHMhXtbnRRY/W0S22fu6g2ing1fz0fWiJDaR9rNH3IxYiUFelB2sQMgfvgBSvKVJvq6a/+Mmq2R9NXdiHQyMkzVHUFzGy91o8tRhiUgnKRx/wt5ElDWNn+EbRGOQu/S+zDilfwjuyWaismJJR+f3qoZ3nlJmrTuipR7lHd4xlfSqmrc/VO9itF+eGQjiT86P/a3qduj3rKBHl6hNMbPwz1E2cnxnODaxBiu6rtLr2VK0KzLiwZcRwTbmU63R/W71YEvl1JFMGvU7d3h7zjQeuMdePd+H3Gj9ou+eQ6Bo5iRlsreeZk0WfLigQxotvSodN/I9lN0pAk3+mWarY3gIBgy5EA7FMvRU8pbt457Ht8J1TeMxpqoExBFXZPx8ZzHTyQ8HN7jRTzQzk/N8TkYV+EnRIbBm1HBaa5vcZbnp0xOvHudRruvcjs9R6W+Si2bUrcEBw8A0V3DDNTlGjB/m1VEJRZXt0yziJC58JGEZ3RhzWRsesQACKXjH8m7QcVd+aBVZ6xXz97D/MMSQ7nVIkO0cqq/XJuSBlnfTmPWdlwyI87cdjYYQdbvN1syilMAkVKyalqjCAHIBHsnghT7gphcf9H/gYy2wioeJwRk/Gb8pQ7PyjjDmNGk/j5N4o0Gi1X7saq4/zVsxVP4NAJ+atSjA70wJjglikrcdmOv3JuxEn5iYruKZRMWKlM1bfGuWzoEG080ks9uzHmFB4L8I4hiXhfWvbgt4AtmjuBWsN5rfeaE0ZJPCrQpB6+ES/6WvkvUjfoicUVxkQJ9ngAAA";var Pm="data:image/webp;base64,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";var ur=(i,t,e,n)=>[...i,...t,...e,...i,...e,...n];function lS(){let[i,t,e,n]=[ei*2.5+.12,Ol/2,Od,Fd],s=[...ur([-i,0,t],[i,0,t],[i,e,t],[-i,e,t]),-i,e,t,i,e,t,0,n,t,...ur([i,0,-t],[-i,0,-t],[-i,e,-t],[i,e,-t]),i,e,-t,-i,e,-t,0,n,-t,...ur([i,0,t],[i,0,-t],[i,e,-t],[i,e,t]),...ur([-i,0,-t],[-i,0,t],[-i,e,t],[-i,e,-t])],r=t+.75,o=[...ur([i,e,r],[i,e,-t],[0,n,-t],[0,n,r]),...ur([-i,e,-t],[-i,e,r],[0,n,r],[0,n,-t])];return vm({etak:Ul,h:n,size:[2*i,n,2*t],walls:s,roofs:o})}var cS=Hh.map(([i,t])=>({x:i,y:t,z:Ol/2+.5})),hS=Hd([Mm,Sm,bm,Em,wm,Tm,Am,Rm,Cm,Pm]);function uS(i,t){let e=ym(i),n=lS();return e?.place({main:n,all:[n],label:t,color:"#9c2a24",lit:[],gift:!1,facts:{...lr,finish:"wood",cover:"tin",year:1938,floors:2},changes:{...Hi,style:{...Hi.style,wall:0,paint:1,frame:0}},yard:{men:0,dog:!1,cat:!1,car:!1,sledge:!1}}),e}return Hm(fS);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
