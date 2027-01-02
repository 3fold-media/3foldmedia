(()=>{var Vu=0,Pl=1,Ou=2;var is=1,ku=2,Xs=3,Cn=0,Gt=1,Wt=2,ai=0,Zs=1,Dl=2,Ll=3,Ul=4,Ci=5;var ss=100,zu=101,Gu=102,Hu=103,Wu=104,Yu=200,Ii=201,Ju=202,Qu=203,Fl=204,oi=205,Xu=206,Zu=207,Ku=208,ju=209,$u=210,ed=211,td=212,nd=213,id=214,io=0,so=1,ro=2,Ps=3,ao=4,oo=5,co=6,lo=7,Nl=0,sd=1,rd=2,Jn=0,Bl=1,Vl=2,Ol=3,kl=4,zl=5,Gl=6,Hl=7;var Wl=300,ci=301,qi=302,$r=303,ea=304,Ds=1e3,On=1001,ho=1002,Rt=1003,Bo=1004;var Yl=1005;var Ft=1006,ad=1007;var In=1008;var on=1009,Jl=1010,Ql=1011,Ks=1012,Vo=1013,qn=1014,fn=1015,Nt=1016,Oo=1017,ko=1018,rs=1020,Xl=35902,ta=35899,Zl=1021,na=1022,Pn=1023,kn=1026,Qn=1027,zo=1028,Go=1029,Pi=1030,Ho=1031;var Wo=1033,ia=33776,sa=33777,ra=33778,aa=33779,Yo=35840,Jo=35841,Qo=35842,Xo=35843,Zo=36196,Ko=37492,jo=37496,$o=37488,ec=37489,oa=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,cc=37814,lc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,vc=36495,Ac=36283,yc=36284,ca=36285,Mc=36286;var br=2300,uo=2301,eo=2302,Ml=2303,Sl=2400,bl=2401,El=2402;var od=3200;var Sc=0,cd=1,li="",nn="srgb",zn="srgb-linear",Er="linear",gt="srgb";var to=7680;var ld=519,hd=512,ud=513,dd=514,Kl=515,fd=516,pd=517,jl=518,$l=519,eh=35044;var th="300 es",gn=2e3,Ls=2001;function rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ap={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ap.Float16Array=Float16Array);function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=Us("canvas");return i.style.display="block",i}var iu={},Fs=null;function _r(...i){let e="THREE."+i.shift();Fs?Fs("log",e,...i):console.log(e,...i)}function gd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=gd(i);let e="THREE."+i.shift();if(Fs)Fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=gd(i);let e="THREE."+i.shift();if(Fs)Fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xn(...i){let e=i.join(" ");e in iu||(iu[e]=!0,Je(...i))}function xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[io]:io,[ro]:co,[ao]:ao,[Ps]:oo,[so]:so,[co]:ro,[lo]:lo,[oo]:Ps},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qc=Math.PI/180,fo=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function cp(i,e){return(i%e+e)%e}function Xc(i,e,t){return(1-t)*i+t*e}function bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||c!==d||l!==f||u!==m){let p=c*d+l*f+u*m+h*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let x=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);x=Math.sin(x*y)/w,o=Math.sin(o*y)/w,c=c*x+d*o,l=l*x+f*o,u=u*x+m*o,h=h*x+v*o}else{c=c*x+d*o,l=l*x+f*o,u=u*x+m*o,h=h*x+v*o;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-o*f,e[t+2]=l*m+u*f+o*d-c*h,e[t+3]=u*m-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new F,su=new kt,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],x=s[6],y=s[1],w=s[4],M=s[7],T=s[2],S=s[5],g=s[8];return r[0]=a*v+o*y+c*T,r[3]=a*p+o*w+c*S,r[6]=a*x+o*M+c*g,r[1]=l*v+u*y+h*T,r[4]=l*p+u*w+h*S,r[7]=l*x+u*M+h*g,r[2]=d*v+f*y+m*T,r[5]=d*p+f*w+m*S,r[8]=d*x+f*M+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new ze,ru=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zn]:{primaries:e,whitePoint:n,transfer:Er,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var at=lp();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Us("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hp=0,Ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jc(s[a].image)):r.push(jc(s[a]))}else r=jc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var up=0,$c=new F,Kt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Ft,a=In,o=Pn,c=on,l=i.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Di(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Wl;Kt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],v=c[2],p=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(f+1)/2,T=(x+1)/2,S=(u+d)/4,g=(h+v)/4,A=(m+p)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=g/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=A/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xt=class extends mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,m,v,p)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,m,v,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=m,x[11]=v,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,v=l*h;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,v=l*h;t[0]=d-v*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,v=o*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=v-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,fp)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),vi.crossVectors(n,cn),vi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),vi.crossVectors(n,cn)),vi.normalize(),wa.crossVectors(cn,vi),s[0]=vi.x,s[4]=wa.x,s[8]=cn.x,s[1]=vi.y,s[5]=wa.y,s[9]=cn.y,s[2]=vi.z,s[6]=wa.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],x=n[14],y=n[3],w=n[7],M=n[11],T=n[15],S=s[0],g=s[4],A=s[8],C=s[12],R=s[1],D=s[5],N=s[9],q=s[13],O=s[2],z=s[6],k=s[10],U=s[14],X=s[3],G=s[7],K=s[11],oe=s[15];return r[0]=a*S+o*R+c*O+l*X,r[4]=a*g+o*D+c*z+l*G,r[8]=a*A+o*N+c*k+l*K,r[12]=a*C+o*q+c*U+l*oe,r[1]=u*S+h*R+d*O+f*X,r[5]=u*g+h*D+d*z+f*G,r[9]=u*A+h*N+d*k+f*K,r[13]=u*C+h*q+d*U+f*oe,r[2]=m*S+v*R+p*O+x*X,r[6]=m*g+v*D+p*z+x*G,r[10]=m*A+v*N+p*k+x*K,r[14]=m*C+v*q+p*U+x*oe,r[3]=y*S+w*R+M*O+T*X,r[7]=y*g+w*D+M*z+T*G,r[11]=y*A+w*N+M*k+T*K,r[15]=y*C+w*q+M*U+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],x=e[15],y=c*f-l*d,w=o*f-l*h,M=o*d-c*h,T=a*f-l*u,S=a*d-c*u,g=a*h-o*u;return t*(v*y-p*w+x*M)-n*(m*y-p*T+x*S)+s*(m*w-v*T+x*g)-r*(m*M-v*S+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],x=e[15],y=t*o-n*a,w=t*c-s*a,M=t*l-r*a,T=n*c-s*o,S=n*l-r*o,g=s*l-r*c,A=u*v-h*m,C=u*p-d*m,R=u*x-f*m,D=h*p-d*v,N=h*x-f*v,q=d*x-f*p,O=y*q-w*N+M*D+T*R-S*C+g*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*q-c*N+l*D)*z,e[1]=(s*N-n*q-r*D)*z,e[2]=(v*g-p*S+x*T)*z,e[3]=(d*S-h*g-f*T)*z,e[4]=(c*R-a*q-l*C)*z,e[5]=(t*q-s*R+r*C)*z,e[6]=(p*M-m*g-x*w)*z,e[7]=(u*g-d*M+f*w)*z,e[8]=(a*N-o*R+l*A)*z,e[9]=(n*R-t*N-r*A)*z,e[10]=(m*S-v*M+x*y)*z,e[11]=(h*M-u*S-f*y)*z,e[12]=(o*C-a*D-c*A)*z,e[13]=(t*D-n*C+s*A)*z,e[14]=(v*w-m*T-p*y)*z,e[15]=(u*T-h*w+d*y)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,m=r*h,v=a*u,p=a*h,x=o*h,y=c*l,w=c*u,M=c*h,T=n.x,S=n.y,g=n.z;return s[0]=(1-(v+x))*T,s[1]=(f+M)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+x))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(m+w)*g,s[9]=(p-y)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),c=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let l=1/a,u=1/o,h=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=gn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===gn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ls)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===gn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ls)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new F,Sn=new ut,dp=new F(0,0,0),fp=new F(1,1,1),vi=new F,wa=new F,cn=new F,ou=new ut,cu=new kt,sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cu.setFromEuler(this),this.setFromQuaternion(cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pp=0,lu=new F,vs=new kt,jn=new ut,Ta=new F,pr=new F,mp=new F,gp=new kt,hu=new F(1,0,0),uu=new F(0,1,0),du=new F(0,0,1),fu={type:"added"},xp={type:"removed"},As={type:"childadded",child:null},el={type:"childremoved",child:null},tl=!0,nl=!0,hn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new sn,n=new kt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new ze}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(du,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(pr,Ta,this.up):jn.lookAt(Ta,pr,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(jn),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),As.child=e,this.dispatchEvent(As),As.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xp),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=e}};hn.DEFAULT_UP=new F(0,1,0);var Dt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),x=this._getHandJoint(l,v);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=cp(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=il(a,r,e+1/3),this.g=il(a,r,e),this.b=il(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return at.workingToColorSpace(Zt.copy(this),e),Math.round(et(Zt.r*255,0,255))*65536+Math.round(et(Zt.g*255,0,255))*256+Math.round(et(Zt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=nn){at.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(Wi),bn.s===0&&(bn.h=Wi.h),Wi.s===0&&(Wi.h=bn.h);let n=Xc(bn.h,Wi.h,t),s=Xc(bn.s,Wi.s,t),r=Xc(bn.l,Wi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new je;je.NAMES=Md;var zt=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new F,$n=new F,sl=new F,ei=new F,ys=new F,Ms=new F,pu=new F,rl=new F,al=new F,ol=new F,cl=new ft,ll=new ft,hl=new ft,Rr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),$n.subVectors(n,t),sl.subVectors(e,t);let a=En.dot(En),o=En.dot($n),c=En.dot(sl),l=$n.dot($n),u=$n.dot(sl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,m=(a*u-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return cl.setScalar(0),ll.setScalar(0),hl.setScalar(0),cl.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(ll,r.y),a.addScaledVector(hl,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),$n.subVectors(e,t),En.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),Ms.subVectors(r,n),rl.subVectors(e,n);let c=ys.dot(rl),l=Ms.dot(rl);if(c<=0&&l<=0)return t.copy(n);al.subVectors(e,s);let u=ys.dot(al),h=Ms.dot(al);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ys,a);ol.subVectors(e,r);let f=ys.dot(ol),m=Ms.dot(ol);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ms,o);let p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return pu.subVectors(r,s),o=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(pu,o);let x=1/(p+v+d);return a=v*x,o=d*x,t.copy(n).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mr),Ca.subVectors(this.max,mr),Ss.subVectors(e.a,mr),bs.subVectors(e.b,mr),Es.subVectors(e.c,mr),!ul(Ap,Ss,bs,Es,Ca)))return!1;Ai.subVectors(bs,Ss),yi.subVectors(Es,bs),Yi.subVectors(Ss,Es);let t=[0,-Ai.z,Ai.y,0,-yi.z,yi.y,0,-Yi.z,Yi.y,Ai.z,0,-Ai.x,yi.z,0,-yi.x,Yi.z,0,-Yi.x,-Ai.y,Ai.x,0,-yi.y,yi.x,0,-Yi.y,Yi.x,0];return ul(t,Ss,bs,Es,Ca)?(Ia.crossVectors(Ai,yi),t=[Ia.x,Ia.y,Ia.z],ul(t,Ss,bs,Es,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new F,new F,new F,new F,new F,new F,new F,new F],_n=new F,Ra=new Hn,Ss=new F,bs=new F,Es=new F,Ai=new F,yi=new F,Yi=new F,mr=new F,Ca=new F,Ia=new F,Ji=new F,Ap=[1,0,0,0,1,0,0,0,1];function ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Lt=new F,qa=new ce,yp=0,bt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.array)}};var Cr=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mp=new Hn,gr=new F,dl=new F,Wn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(dl)),this.expandByPoint(gr.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sp=0,mn=new ut,fl=new hn,_s=new F,ln=new Hn,xr=new Hn,Bn=new F,Pa=new F,Da=new F,wt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?Ir:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,ln.min),Da.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(Da)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pa.addVectors(ln.min,xr.min),Da.addVectors(ln.max,xr.max),ln.expandByPoint(Pa),ln.expandByPoint(Da)):(ln.expandByPoint(xr.min),ln.expandByPoint(xr.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Bn.fromBufferAttribute(o,l),c&&(_s.fromBufferAttribute(e,l),Bn.add(_s)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,c[C]=new F;let u=new F,h=new F,d=new F,f=new ce,m=new ce,v=new ce,p=new F,x=new F;function y(C,R,D){l[C]=l[R]=l[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),h.sub(u),d.sub(u),m.sub(f),v.sub(f);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(N),x.copy(d).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(N),o[C].add(p),o[R].add(p),o[D].add(p),c[C].add(x),c[R].add(x),c[D].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,R=w.length;C<R;++C){let D=w[C],N=D.start,q=D.count;for(let O=N,z=Math.min(e.count,N+q);O<z;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new F,T=new F,S=new F,g=new F;function A(C){S.fromBufferAttribute(s,C),g.copy(S);let R=o[C];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),T.crossVectors(g,R);let N=T.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,R=n.count;C<R;++C)l[C]&&A(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let x=0;x<u;x++)d[m++]=l[f++]}return new bt(d,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new F,ks=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ad(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.data.array)}},pl=new F,bp=new F,Ep=new ze,wn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pl.subVectors(n,t).cross(bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ep.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_p=0,si=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Zs,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=oi,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ni=new F,ml=new F,La=new F,Ua=new F,go=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(La),o=Ua.dot(this.direction),c=-Ua.dot(La),l=Ua.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*c-o,d=a*o-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ml).addScaledVector(La,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,x=n.x-a.x,y=n.y-a.y,w=n.z-a.z,M=Math.abs(c),T=Math.abs(l),S=Math.abs(u),g,A,C,R,D,N,q,O,z,k,U,X;if(M>=T&&M>=S?(C=c,N=h,z=m,X=x,c>=0?(g=l,A=u,R=d,D=f,q=v,O=p,k=y,U=w):(g=u,A=l,R=f,D=d,q=p,O=v,k=w,U=y)):T>=S?(C=l,N=d,z=v,X=y,l>=0?(g=u,A=c,R=f,D=h,q=p,O=m,k=w,U=x):(g=c,A=u,R=h,D=f,q=m,O=p,k=x,U=w)):(C=u,N=f,z=p,X=w,u>=0?(g=c,A=l,R=h,D=d,q=m,O=v,k=x,U=y):(g=l,A=c,R=d,D=h,q=v,O=m,k=y,U=x)),C===0)return null;let G=g/C,K=A/C,oe=1/C,ye=R-G*N,De=D-K*N,Y=q-G*z,he=O-K*z,Ee=k-G*X,Pe=U-K*X,fe=Ee*he-Pe*Y,Ue=ye*Pe-De*Ee,pt=Y*De-he*ye;if(s){if(fe<0||Ue<0||pt<0)return null}else if((fe<0||Ue<0||pt<0)&&(fe>0||Ue>0||pt>0))return null;let Ie=fe+Ue+pt;if(Ie===0)return null;let Qe=oe*(fe*N+Ue*z+pt*X);return(Ie>0?Qe<0:Qe>0)?null:this.at(Qe/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ki=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gu=new ut,Qi=new go,Fa=new Wn,xu=new F,Na=new F,Ba=new F,Va=new F,vu=new F,Au=new F,yu=new F,Oa=new ce,ka=new ce,za=new ce,gl=new ft,Ga=new ft,Mu=new F,Ha=new F,ot=class extends hn{constructor(e=new wt,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Ga.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(gl.fromBufferAttribute(a[l],t),o?Ga.addScaledVector(gl,h):Ga.addScaledVector(gl.sub(n),h))}n.add(Ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Fa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Fa,xu)===null||Qi.origin.distanceToSquared(xu)>(e.far-e.near)**2))&&(gu.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(gu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],x=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,T=w;M<T;M+=3){let S=o.getX(M),g=o.getX(M+1),A=o.getX(M+2);s=Wa(this,x,e,n,l,u,h,S,g,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,x=v;p<x;p+=3){let y=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);s=Wa(this,a,e,n,l,u,h,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],x=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,T=w;M<T;M+=3){let S=M,g=M+1,A=M+2;s=Wa(this,x,e,n,l,u,h,S,g,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,x=v;p<x;p+=3){let y=p,w=p+1,M=p+2;s=Wa(this,a,e,n,l,u,h,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function wp(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Cn,o),c===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ha);return l<t.near||l>t.far?null:{distance:l,point:Ha.clone(),object:i}}function Wa(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Na),i.getVertexAttribute("position",c,Ba),i.getVertexAttribute("position",l,Va);let u=wp(i,e,t,n,Na,Ba,Va,Mu);if(u){let h=new F;Rr.getBarycoord(Mu,Na,Ba,Va,h),s&&(i.getVertexAttribute("uv",o,Oa),i.getVertexAttribute("uv",c,ka),i.getVertexAttribute("uv",l,za),u.uv=new ce().addScaledVector(Oa,h.x).addScaledVector(ka,h.y).addScaledVector(za,h.z)),r&&(i.getVertexAttribute("uv1",o,Oa),i.getVertexAttribute("uv1",c,ka),i.getVertexAttribute("uv1",l,za),u.uv1=new ce().addScaledVector(Oa,h.x).addScaledVector(ka,h.y).addScaledVector(za,h.z)),a&&(i.getVertexAttribute("normal",o,vu),i.getVertexAttribute("normal",c,Au),i.getVertexAttribute("normal",l,yu),u.normal=new F().addScaledVector(vu,h.x).addScaledVector(Au,h.y).addScaledVector(yu,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};Rr.getNormal(Na,Ba,Va,d.normal),u.face=d,u.barycoord=h}return u}var qr=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Rt,u=Rt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new ut,Su=new ut,Ya=[],bu=new Hn,Tp=new ut,vr=new ot,Ar=new Wn,ji=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),bu.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Ar.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),e.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Su.multiplyMatrices(n,ws),vr.matrixWorld=Su,vr.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let c=Ya[a];c.instanceId=r,c.object=this,t.push(c)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,zo,fn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xi=new Wn,Rp=new ce(.5,.5),Ja=new F,Si=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],x=r[11],y=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,x-m,T-y).normalize(),s[1].setComponents(l+a,f+u,x+m,T+y).normalize(),s[2].setComponents(l+o,f+h,x+v,T+w).normalize(),s[3].setComponents(l-o,f-h,x-v,T-w).normalize(),n)s[4].setComponents(c,d,p,M).normalize(),s[5].setComponents(l-c,f-d,x-p,T-M).normalize();else if(s[4].setComponents(l-c,f-d,x-p,T-M).normalize(),t===gn)s[5].setComponents(l+c,f+d,x+p,T+M).normalize();else if(t===Ls)s[5].setComponents(c,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=Rp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new ut,xo=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Dr=class extends Kt{constructor(e=[],t=ci,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lr=class extends Kt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends Kt{constructor(e,t,n=qn,s,r,a,o=Rt,c=Rt,l,u=kn,h=1){if(u!==kn&&u!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends ri{constructor(e,t=qn,n=ci,s,r,a=Rt,o=Rt,c,l=kn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function m(v,p,x,y,w,M,T,S,g,A,C){let R=M/g,D=T/A,N=M/2,q=T/2,O=S/2,z=g+1,k=A+1,U=0,X=0,G=new F;for(let K=0;K<k;K++){let oe=K*D-q;for(let ye=0;ye<z;ye++){let De=ye*R-N;G[v]=De*y,G[p]=oe*w,G[x]=O,l.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[x]=S>0?1:-1,u.push(G.x,G.y,G.z),h.push(ye/g),h.push(1-K/A),U+=1}}for(let K=0;K<A;K++)for(let oe=0;oe<g;oe++){let ye=d+oe+z*K,De=d+oe+z*(K+1),Y=d+(oe+1)+z*(K+1),he=d+(oe+1)+z*K;c.push(ye,De,he),c.push(De,Y,he),X+=6}o.addGroup(f,X,C),f+=X,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Nr=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,v=[],p=n/2,x=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function y(){let M=new F,T=new F,S=0,g=(t-e)/n;for(let A=0;A<=r;A++){let C=[],R=A/r,D=R*(t-e)+e;for(let N=0;N<=s;N++){let q=N/s,O=q*c+o,z=Math.sin(O),k=Math.cos(O);T.x=D*z,T.y=-R*n+p,T.z=D*k,h.push(T.x,T.y,T.z),M.set(z,g,k).normalize(),d.push(M.x,M.y,M.z),f.push(q,1-R),C.push(m++)}v.push(C)}for(let A=0;A<s;A++)for(let C=0;C<r;C++){let R=v[C][A],D=v[C+1][A],N=v[C+1][A+1],q=v[C][A+1];(e>0||C!==0)&&(u.push(R,D,q),S+=3),(t>0||C!==r-1)&&(u.push(D,N,q),S+=3)}l.addGroup(x,S,0),x+=S}function w(M){let T=m,S=new ce,g=new F,A=0,C=M===!0?e:t,R=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let D=m;for(let N=0;N<=s;N++){let O=N/s*c+o,z=Math.cos(O),k=Math.sin(O);g.x=C*k,g.y=p*R,g.z=C*z,h.push(g.x,g.y,g.z),d.push(0,R,0),S.x=z*.5+.5,S.y=k*.5*R+.5,f.push(S.x,S.y),m++}for(let N=0;N<s;N++){let q=T+N,O=D+N;M===!0?u.push(O,O+1,q):u.push(O+1,O,q),A+=3}l.addGroup(x,A,M===!0?1:2),x+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Br=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new F,M=new F,T=new F;for(let S=0;S<t.length;S+=3)f(t[S+0],w),f(t[S+1],M),f(t[S+2],T),c(w,M,T,y)}function c(y,w,M,T){let S=T+1,g=[];for(let A=0;A<=S;A++){g[A]=[];let C=y.clone().lerp(M,A/S),R=w.clone().lerp(M,A/S),D=S-A;for(let N=0;N<=D;N++)N===0&&A===S?g[A][N]=C:g[A][N]=C.clone().lerp(R,N/D)}for(let A=0;A<S;A++)for(let C=0;C<2*(S-A)-1;C++){let R=Math.floor(C/2);C%2===0?(d(g[A][R+1]),d(g[A+1][R]),d(g[A][R])):(d(g[A][R+1]),d(g[A+1][R+1]),d(g[A+1][R]))}}function l(y){let w=new F;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){let y=new F;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let M=p(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;a.push(M,1-T)}m(),h()}function h(){for(let y=0;y<a.length;y+=6){let w=a[y+0],M=a[y+2],T=a[y+4],S=Math.max(w,M,T),g=Math.min(w,M,T);S>.9&&g<.1&&(w<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let M=y*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function m(){let y=new F,w=new F,M=new F,T=new F,S=new ce,g=new ce,A=new ce;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),A.set(a[R+4],a[R+5]),T.copy(y).add(w).add(M).divideScalar(3);let D=p(T);v(S,R+0,y,D),v(g,R+2,w,D),v(A,R+4,M,D)}}function v(y,w,M,T){T<0&&y.x===1&&(a[w]=y.x-1),M.x===0&&M.z===0&&(a[w]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ce:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new ut;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends un{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vo=class extends zs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var _u=new F,wu=new F,xl=new nh,vl=new nh,Al=new nh,Gs=class extends un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),l=wu);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(_u.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_u),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),xl.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,v,p),vl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,v,p),Al.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,v,p)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),vl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Al.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(xl.calc(c),vl.calc(c),Al.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Cp(i,e){let t=1-i;return t*t*e}function Ip(i,e){return 2*(1-i)*i*e}function qp(i,e){return i*i*e}function Mr(i,e,t,n){return Cp(i,e)+Ip(i,t)+qp(i,n)}function Pp(i,e){let t=1-i;return t*t*t*e}function Dp(i,e){let t=1-i;return 3*t*t*i*e}function Lp(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return Pp(i,e)+Dp(i,t)+Lp(i,n)+Up(i,s)}var Vr=class extends un{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ao=class extends un{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y),Sr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends un{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends un{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends un{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends un{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y),Mr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Tu(o,c.x,l.x,u.x,h.x),Tu(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},_l=Object.freeze({__proto__:null,ArcCurve:vo,CatmullRomCurve3:Gs,CubicBezierCurve:Vr,CubicBezierCurve3:Ao,EllipseCurve:zs,LineCurve:Or,LineCurve3:yo,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Mo,SplineCurve:zr}),So=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$i=class extends So{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Or(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new kr(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Vr(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new zs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tn=class extends $i{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $i().fromJSON(s))}return this}};function Fp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=kp(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Gr(r,a,t,o,c,l,0),a}function Sd(i,e,t,n,s){let r;if(s===jp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ru(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ru(a/n|0,i[a],i[a+1],r);return r&&Hs(r,r.next)&&(Wr(r),r=r.next),r}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hs(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Bp(i,n,s,r):Np(i)){e.push(c.i,i.i,l.i),Wr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Vp(es(i),e),Gr(i,e,t,n,s,r,2)):a===2&&Op(i,e,t,n,s,r):Gr(es(i),e,t,n,s,r,1);break}}}function Np(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&yr(s,o,r,c,a,l,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(u,h,d),v=Math.max(o,c,l),p=Math.max(u,h,d),x=wl(f,m,e,t,n),y=wl(v,p,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=x&&M&&M.z<=y;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&yr(o,u,c,h,l,d,w.x,w.y)&&Tt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&yr(o,u,c,h,l,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&yr(o,u,c,h,l,d,w.x,w.y)&&Tt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&yr(o,u,c,h,l,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Hs(n,s)&&Ed(n,t,t.next,s)&&Hr(n,s)&&Hr(s,n)&&(e.push(n.i,t.i,s.i),Wr(t),Wr(t.next),t=i=s),t=t.next}while(t!==i);return es(t)}function Op(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xp(a,o)){let c=_d(a,o);a=es(a,a.next),c=es(c,c.next),Gr(a,e,t,n,s,r,0),Gr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Sd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Qp(l))}s.sort(zp);for(let r=0;r<s.length;r++)t=Gp(s[r],t);return t}function zp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gp(i,e){let t=Hp(i,e);if(!t)return e;let n=_d(t,i);return es(n,n.next),es(t,t.next)}function Hp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Hs(i,t))return t;do{if(Hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&bd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Hr(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Wp(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Wp(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Yp(i,e,t,n){let s=i;do s.z===0&&(s.z=wl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function wl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function yr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&bd(i,e,t,n,s,r,a,o)}function Xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zp(i,e)&&(Hr(i,e)&&Hr(e,i)&&Kp(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Hs(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hs(i,e){return i.x===e.x&&i.y===e.y}function Ed(i,e,t,n){let s=Xa(Tt(i,e,t)),r=Xa(Tt(i,e,n)),a=Xa(Tt(t,n,i)),o=Xa(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||a===0&&Qa(t,i,n)||o===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xa(i){return i>0?1:i<0?-1:0}function Zp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hr(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Kp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _d(i,e){let t=Tl(i.i,i.x,i.y),n=Tl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ru(i,e,t,n){let s=Tl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Rl=class{static triangulate(e,t,n=2){return Fp(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cu(e),Iu(n,e);let a=e.length;t.forEach(Cu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Iu(n,t[c]);let o=Rl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Iu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yn=class i extends wt{constructor(e=new Tn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:$p,w,M=!1,T,S,g,A;if(x){w=x.getSpacedPoints(u),M=!0,d=!1;let ie=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(u,ie),S=new F,g=new F,A=new F}d||(p=0,f=0,m=0,v=0);let C=o.extractPoints(l),R=C.shape,D=C.holes;!Zi.isClockWise(R)&&(R=R.reverse());for(let ie=0,me=D.length;ie<me;ie++){let de=D[ie];Zi.isClockWise(de)&&(D[ie]=de.reverse())}function q(ie){let de=10000000000000001e-36,Te=ie[0];for(let ue=1;ue<=ie.length;ue++){let Xe=ue%ie.length,Be=ie[Xe],Ze=Be.x-Te.x,Le=Be.y-Te.y,ct=Ze*Ze+Le*Le,B=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Te.x),Math.abs(Te.y)),Ct=de*B*B;if(ct<=Ct){ie.splice(Xe,1),ue--;continue}Te=Be}}q(R),D.forEach(q);let O=D.length,z=R;for(let ie=0;ie<O;ie++){let me=D[ie];R=R.concat(me)}function k(ie,me,de){return me||We("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(me,de)}let U=R.length;function X(ie,me,de){let Te,ue,Xe,Be=ie.x-me.x,Ze=ie.y-me.y,Le=de.x-ie.x,ct=de.y-ie.y,B=Be*Be+Ze*Ze,Ct=Be*ct-Ze*Le;if(Math.abs(Ct)>Number.EPSILON){let $e=Math.sqrt(B),ht=Math.sqrt(Le*Le+ct*ct),le=me.x-Ze/$e,At=me.y+Be/$e,Oe=de.x-ct/ht,Ge=de.y+Le/ht,I=((Oe-le)*ct-(Ge-At)*Le)/(Be*ct-Ze*Le);Te=le+Be*I-ie.x,ue=At+Ze*I-ie.y;let E=Te*Te+ue*ue;if(E<=2)return new ce(Te,ue);Xe=Math.sqrt(E/2)}else{let $e=!1;Be>Number.EPSILON?Le>Number.EPSILON&&($e=!0):Be<-Number.EPSILON?Le<-Number.EPSILON&&($e=!0):Math.sign(Ze)===Math.sign(ct)&&($e=!0),$e?(Te=-Ze,ue=Be,Xe=Math.sqrt(B)):(Te=Be,ue=Ze,Xe=Math.sqrt(B/2))}return new ce(Te/Xe,ue/Xe)}let G=[];for(let ie=0,me=z.length,de=me-1,Te=ie+1;ie<me;ie++,de++,Te++)de===me&&(de=0),Te===me&&(Te=0),G[ie]=X(z[ie],z[de],z[Te]);let K=[],oe,ye=G.concat();for(let ie=0,me=O;ie<me;ie++){let de=D[ie];oe=[];for(let Te=0,ue=de.length,Xe=ue-1,Be=Te+1;Te<ue;Te++,Xe++,Be++)Xe===ue&&(Xe=0),Be===ue&&(Be=0),oe[Te]=X(de[Te],de[Xe],de[Be]);K.push(oe),ye=ye.concat(oe)}let De;if(p===0)De=Zi.triangulateShape(z,D);else{let ie=[],me=[];for(let de=0;de<p;de++){let Te=de/p,ue=f*Math.cos(Te*Math.PI/2),Xe=m*Math.sin(Te*Math.PI/2)+v;for(let Be=0,Ze=z.length;Be<Ze;Be++){let Le=k(z[Be],G[Be],Xe);Ue(Le.x,Le.y,-ue),Te===0&&ie.push(Le)}for(let Be=0,Ze=O;Be<Ze;Be++){let Le=D[Be];oe=K[Be];let ct=[];for(let B=0,Ct=Le.length;B<Ct;B++){let $e=k(Le[B],oe[B],Xe);Ue($e.x,$e.y,-ue),Te===0&&ct.push($e)}Te===0&&me.push(ct)}}De=Zi.triangulateShape(ie,me)}let Y=De.length,he=m+v;for(let ie=0;ie<U;ie++){let me=d?k(R[ie],ye[ie],he):R[ie];M?(g.copy(T.normals[0]).multiplyScalar(me.x),S.copy(T.binormals[0]).multiplyScalar(me.y),A.copy(w[0]).add(g).add(S),Ue(A.x,A.y,A.z)):Ue(me.x,me.y,0)}for(let ie=1;ie<=u;ie++)for(let me=0;me<U;me++){let de=d?k(R[me],ye[me],he):R[me];M?(g.copy(T.normals[ie]).multiplyScalar(de.x),S.copy(T.binormals[ie]).multiplyScalar(de.y),A.copy(w[ie]).add(g).add(S),Ue(A.x,A.y,A.z)):Ue(de.x,de.y,h/u*ie)}for(let ie=p-1;ie>=0;ie--){let me=ie/p,de=f*Math.cos(me*Math.PI/2),Te=m*Math.sin(me*Math.PI/2)+v;for(let ue=0,Xe=z.length;ue<Xe;ue++){let Be=k(z[ue],G[ue],Te);Ue(Be.x,Be.y,h+de)}for(let ue=0,Xe=D.length;ue<Xe;ue++){let Be=D[ue];oe=K[ue];for(let Ze=0,Le=Be.length;Ze<Le;Ze++){let ct=k(Be[Ze],oe[Ze],Te);M?Ue(ct.x,ct.y+w[u-1].y,w[u-1].x+de):Ue(ct.x,ct.y,h+de)}}}Ee(),Pe();function Ee(){let ie=s.length/3;if(d){let me=0,de=U*me;for(let Te=0;Te<Y;Te++){let ue=De[Te];pt(ue[2]+de,ue[1]+de,ue[0]+de)}me=u+p*2,de=U*me;for(let Te=0;Te<Y;Te++){let ue=De[Te];pt(ue[0]+de,ue[1]+de,ue[2]+de)}}else{for(let me=0;me<Y;me++){let de=De[me];pt(de[2],de[1],de[0])}for(let me=0;me<Y;me++){let de=De[me];pt(de[0]+U*u,de[1]+U*u,de[2]+U*u)}}n.addGroup(ie,s.length/3-ie,0)}function Pe(){let ie=s.length/3,me=0;fe(z,me),me+=z.length;for(let de=0,Te=D.length;de<Te;de++){let ue=D[de];fe(ue,me),me+=ue.length}n.addGroup(ie,s.length/3-ie,1)}function fe(ie,me){let de=ie.length;for(;--de>=0;){let Te=de,ue=de-1;ue<0&&(ue=ie.length-1);for(let Xe=0,Be=u+p*2;Xe<Be;Xe++){let Ze=U*Xe,Le=U*(Xe+1),ct=me+Te+Ze,B=me+ue+Ze,Ct=me+ue+Le,$e=me+Te+Le;Ie(ct,B,Ct,$e)}}}function Ue(ie,me,de){c.push(ie),c.push(me),c.push(de)}function pt(ie,me,de){Qe(ie),Qe(me),Qe(de);let Te=s.length/3,ue=y.generateTopUV(n,s,Te-3,Te-2,Te-1);st(ue[0]),st(ue[1]),st(ue[2])}function Ie(ie,me,de,Te){Qe(ie),Qe(me),Qe(Te),Qe(me),Qe(de),Qe(Te);let ue=s.length/3,Xe=y.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);st(Xe[0]),st(Xe[1]),st(Xe[3]),st(Xe[1]),st(Xe[2]),st(Xe[3])}function Qe(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function st(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return em(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _l[s.type]().fromJSON(s)),new i(n,e.options)}},$p={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ce(r,a),new ce(o,c),new ce(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ce(a,1-c),new ce(l,1-h),new ce(d,1-m),new ce(v,1-x)]:[new ce(o,1-c),new ce(u,1-h),new ce(f,1-m),new ce(p,1-x)]}};function em(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ws=class i extends Br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yr=class i extends wt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new F,d=new ce,f=new F,m=new F,v=new F,p=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,f.x=x*1,f.y=-p,f.z=x*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){let w=n+y*u*s,M=Math.sin(w),T=Math.cos(w);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*T,a.push(h.x,h.y,h.z),d.x=y/t,d.y=S/(e.length-1),o.push(d.x,d.y);let g=c[3*S+0]*M,A=c[3*S+1],C=c[3*S+0]*T;l.push(g,A,C)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let M=w+y*e.length,T=M,S=M+e.length,g=M+e.length+1,A=M+1;r.push(T,S,A),r.push(g,A,S)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Jr=class i extends Br{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rn=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],m=[],v=[],p=[];for(let x=0;x<u;x++){let y=x*d-a;for(let w=0;w<l;w++){let M=w*h-r;m.push(M,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<o;y++){let w=y+l*x,M=y+l*(x+1),T=y+1+l*(x+1),S=y+1+l*x;f.push(w,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ei=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new F,d=new F,f=[],m=[],v=[],p=[];for(let x=0;x<=n;x++){let y=[],w=x/n,M=a+w*o,T=e*Math.cos(M),S=Math.sqrt(e*e-T*T),g=0;x===0&&a===0?g=.5/t:x===n&&c===Math.PI&&(g=-.5/t);for(let A=0;A<=t;A++){let C=A/t,R=s+C*r;h.x=-S*Math.cos(R),h.y=T,h.z=S*Math.sin(R),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(C+g,1-w),y.push(l++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let w=u[x][y+1],M=u[x][y],T=u[x+1][y],S=u[x+1][y+1];(x!==0||a>0)&&f.push(w,M,S),(x!==n-1||c<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qr=class extends si{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let s in n)e[s]=n[s]}return e}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var wd={clone:as,merge:jt},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ys=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends Ys{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Eo=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wo=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=e,o=2*t-n;break;case El:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bl:a=e,c=2*n-t;break;case El:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,x=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*v+.5*m,M=f*p-f*v;for(let T=0;T!==o;++T)r[T]=x*a[u+T]+y*a[l+T]+w*a[c+T]+M*a[h+T];return r}},To=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Ro=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Co=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let v=a[l+m],p=a[c+m],x=f*d+m*2,y=h[x],w=h[x+1],M=e*d+m*2,T=u[M],S=u[M+1],g=rm(n,t,y,T,s);r[m]=Td(g,v,w,S,p)}return r}};function Td(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Td(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=sm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Za(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case Ml:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Za(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Za(this.settings)&&(Du(this.settings.inTangents,e),Du(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){We("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){We("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&op(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){We("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[d+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=uo;var wi=class extends dn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=br;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="color";var qo=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="number";var Po=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)kt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xr=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends dn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=br;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="vector";var no={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new Lo,Js=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=new WeakMap,Uo=class extends Js{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=no.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Rs.get(a);h===void 0&&(h=[],Rs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Us("img");function c(){u(),t&&t(this);let h=Rs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Rs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),no.remove(`image:${e}`);let d=Rs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ns=class extends Js{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new Uo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zr=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var yl=new ut,Uu=new F,Fu=new F,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ls||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ka=new F,ja=new kt,Vn=new F,Rn=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ka,ja,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ka,ja,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new F,Nu=new ce,Bu=new ce,Pt=class extends Rn{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(Qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Bu),t.subVectors(Bu,Nu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kr=class extends Rn{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends Fo{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Cl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},jr=class extends Zr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Cs=-90,Is=1,Qs=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Cs,Is,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Cs,Is,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Cs,Is,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Cs,Is,e,t);o.layers=this.layers,this.add(o);let c=new Pt(Cs,Is,e,t);c.layers=this.layers,this.add(c);let l=new Pt(Cs,Is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},No=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",am=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",om="[^"+sh.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",rh),lm=/(WCOD+)?/.source.replace("WCOD",om),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),dm=new RegExp("^"+cm+lm+hm+um+"$"),fm=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Il=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(am,"")}static parseTrackName(e){let t=dm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(n)||$a.includes(t.objectIndex)||$a.includes(s)||$a.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;We("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Il;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new Float32Array(1);var ql=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ah(i,e,t,n){let s=pm(n);switch(t){case Zl:return i*e;case zo:return i*e/s.components*s.byteLength;case Go:return i*e/s.components*s.byteLength;case Pi:return i*e*2/s.components*s.byteLength;case Ho:return i*e*2/s.components*s.byteLength;case na:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Wo:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case Zo:case Ko:case $o:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case oa:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ca:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(i){switch(i){case on:case Jl:return{byteLength:1,components:1};case Ks:case Ql:case Nt:return{byteLength:2,components:1};case Oo:case ko:return{byteLength:2,components:4};case qn:case Vo:case fn:return{byteLength:4,components:1};case Xl:case ta:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gm(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let v=d[f],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let p=d[m];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,cg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,mg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,G0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:xm,alphahash_pars_fragment:vm,alphamap_fragment:Am,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:Em,batching_pars_vertex:_m,batching_vertex:wm,begin_vertex:Tm,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Im,bumpmap_pars_fragment:qm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Um,color_fragment:Fm,color_pars_fragment:Nm,color_pars_vertex:Bm,color_vertex:Vm,common:Om,defaultnormal_vertex:km,displacementmap_pars_vertex:zm,displacementmap_vertex:Gm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Wm,colorspace_fragment:Ym,colorspace_pars_fragment:Jm,envmap_fragment:Qm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Zm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:cg,envmap_vertex:jm,fog_vertex:$m,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:ag,lights_pars_begin:og,lights_toon_fragment:lg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,lightprobes_pars_fragment:vg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:Eg,map_particle_fragment:_g,map_particle_pars_fragment:wg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Ig,morphnormal_vertex:qg,morphtarget_pars_vertex:Pg,morphtarget_vertex:Dg,normal_fragment_begin:Lg,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Ng,normal_vertex:Bg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Gg,opaque_fragment:Hg,packing:Wg,premultiplied_alpha_fragment:Yg,project_vertex:Jg,dithering_fragment:Qg,dithering_pars_fragment:Xg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:$g,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:c0,tonemapping_pars_fragment:l0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:v0,backgroundCube_frag:A0,cube_vert:y0,cube_frag:M0,depth_vert:S0,depth_frag:b0,distance_vert:E0,distance_frag:_0,equirect_vert:w0,equirect_frag:T0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:I0,meshbasic_frag:q0,meshlambert_vert:P0,meshlambert_frag:D0,meshmatcap_vert:L0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:N0,meshphong_vert:B0,meshphong_frag:V0,meshphysical_vert:O0,meshphysical_frag:k0,meshtoon_vert:z0,meshtoon_frag:G0,points_vert:H0,points_frag:W0,shadow_vert:Y0,shadow_frag:J0,sprite_vert:Q0,sprite_frag:X0},ua=class extends xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:ai});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===In&&(t.minFilter=Ft),new Qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new ot(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ci||e.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rc(i,e,t){return new ua(i,{minFilter:In,generateMipmaps:e,type:Nt,colorSpace:zn,depthBuffer:t})}function tr(i,e,t){return new vt({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Gt,blending:ai,depthTest:!1,depthWrite:!1})}function Cd(i){return tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(i){return tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Z0=256,qd=256,K0=512,lh=class{constructor(e){this._cubeMapGenerator=new Tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(bc(6/r),16),Z0),o=Math.min(2*a,qd),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rc(a,!1,!1),n.texture.minFilter=Ft);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=j0());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ci||e.mapping===qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bc(s),qd),K0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function j0(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var _e={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Zn={basic:{uniforms:jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:jt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:jt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new je(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:jt([_e.points,_e.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:jt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:jt([_e.common,_e.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:jt([_e.sprite,_e.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:jt([_e.common,_e.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:jt([_e.lights,_e.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Zn.physical={uniforms:jt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var _c={r:0,b:0,g:0},$0=new ut,Kd=new ze;Kd.set(-1,0,0,0,1,0,0,0,1);function ex(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,c,l,u=null,h=0,d=null,f=new WeakMap,m=null;function v(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let g=S.mapping;(g===ci||g===qi||g===$r||g===ea)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=e.get(S)}return S}function p(T){let S=T.background,g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));let A=T.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==A){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new lh(i)),g.renderTarget=m.fromTexture(S,A,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function x(T){let S=!1,g=v(T);g===null?w(a,o):g&&g.isColor&&(w(g,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,S){let g=v(S);g&&g.isCubeTexture?(l===void 0&&(l=new ot(new bi(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:as(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kd),l.material.toneMapped=at.getTransfer(g.colorSpace)!==gt,(u!==g||h!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ot(new rn(2,2),new vt({name:"BackgroundMaterial",uniforms:as(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=at.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,S){T.getRGB(_c,ih(i)),t.buffers.color.setClear(_c.r,_c.g,_c.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:x,addToRenderList:y,dispose:M}}function tx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,N,q,O,z){let k=!1,U=h(D,O,q,N);r!==U&&(r=U,l(r.object)),k=f(D,O,q,z),k&&m(D,O,q,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(D,N,q,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,N,q,O){let z=O.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let U=D.isInstancedMesh===!0?D.id:0,X=k[U];X===void 0&&(X={},k[U]=X);let G=X[q.id];G===void 0&&(G={},X[q.id]=G);let K=G[z];return K===void 0&&(K=d(c()),G[z]=K),K}function d(D){let N=[],q=[],O=[];for(let z=0;z<t;z++)N[z]=0,q[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:O,object:D,attributes:{},index:null}}function f(D,N,q,O){let z=r.attributes,k=N.attributes,U=0,X=q.getAttributes();for(let G in X)if(X[G].location>=0){let oe=z[G],ye=k[G];if(ye===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor)),oe===void 0||oe.attribute!==ye||ye&&oe.data!==ye.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function m(D,N,q,O){let z={},k=N.attributes,U=0,X=q.getAttributes();for(let G in X)if(X[G].location>=0){let oe=k[G];oe===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let ye={};ye.attribute=oe,oe&&oe.data&&(ye.data=oe.data),z[G]=ye,U++}r.attributes=z,r.attributesNum=U,r.index=O}function v(){let D=r.newAttributes;for(let N=0,q=D.length;N<q;N++)D[N]=0}function p(D){x(D,0)}function x(D,N){let q=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;q[D]=1,O[D]===0&&(i.enableVertexAttribArray(D),O[D]=1),z[D]!==N&&(i.vertexAttribDivisor(D,N),z[D]=N)}function y(){let D=r.newAttributes,N=r.enabledAttributes;for(let q=0,O=N.length;q<O;q++)N[q]!==D[q]&&(i.disableVertexAttribArray(q),N[q]=0)}function w(D,N,q,O,z,k,U){U===!0?i.vertexAttribIPointer(D,N,q,z,k):i.vertexAttribPointer(D,N,q,O,z,k)}function M(D,N,q,O){v();let z=O.attributes,k=q.getAttributes(),U=N.defaultAttributeValues;for(let X in k){let G=k[X];if(G.location>=0){let K=z[X];if(K===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let oe=K.normalized,ye=K.itemSize,De=e.get(K);if(De===void 0)continue;let Y=De.buffer,he=De.type,Ee=De.bytesPerElement,Pe=he===i.INT||he===i.UNSIGNED_INT||K.gpuType===Vo;if(K.isInterleavedBufferAttribute){let fe=K.data,Ue=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,pt=K.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ie=0;Ie<G.locationSize;Ie++)x(G.location+Ie,fe.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)p(G.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ie=0;Ie<G.locationSize;Ie++)w(G.location+Ie,ye/G.locationSize,he,oe,Ue*Ee,(pt+ye/G.locationSize*Ie)*Ee,Pe)}else{if(K.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)x(G.location+fe,K.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let fe=0;fe<G.locationSize;fe++)p(G.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let fe=0;fe<G.locationSize;fe++)w(G.location+fe,ye/G.locationSize,he,oe,ye*Ee,ye/G.locationSize*fe*Ee,Pe)}}else if(U!==void 0){let oe=U[X];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(G.location,oe);break;case 3:i.vertexAttrib3fv(G.location,oe);break;case 4:i.vertexAttrib4fv(G.location,oe);break;default:i.vertexAttrib1fv(G.location,oe)}}}}y()}function T(){C();for(let D in n){let N=n[D];for(let q in N){let O=N[q];for(let z in O){let k=O[z];for(let U in k)u(k[U].object),delete k[U];delete O[z]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let q in N){let O=N[q];for(let z in O){let k=O[z];for(let U in k)u(k[U].object),delete k[U];delete O[z]}}delete n[D.id]}function g(D){for(let N in n){let q=n[N];for(let O in q){let z=q[O];if(z[D.id]===void 0)continue;let k=z[D.id];for(let U in k)u(k[U].object),delete k[U];delete z[D.id]}}}function A(D){for(let N in n){let q=n[N],O=D.isInstancedMesh===!0?D.id:0,z=q[O];if(z!==void 0){for(let k in z){let U=z[k];for(let X in U)u(U[X].object),delete U[X];delete z[k]}delete q[O],Object.keys(q).length===0&&delete n[N]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function nx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Pn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==on&&g!==fn&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:S}}function sx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wn,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,x=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):l();else{let y=r?0:n,w=y*4,M=x.clippingState||null;c.value=M,M=u(m,d,w,f);for(let T=0;T!==w;++T)M[T]=t[T];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=c.value,m!==!0||p===null){let x=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let w=0,M=f;w!==v;++w,M+=4)a.copy(h[w]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Pd=256,rx=3,ax=20,jd=256,$d=16,ox=3,cx=new F,lx=new je,$s=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=cx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(lx));let p=new Qs(n,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pd,bc(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===qi?this._setSize(e.image.length===0?Pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rc(e,!1,!1),n=Math.log2(e)-rx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=ux());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$d);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ox)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hx(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function ux(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function dx(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function fx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===$r||f===ea)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new ua(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===$r||f===ea,v=f===ci||f===qi;if(m||v){let p=t.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new $s(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new $s(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===$r?d.mapping=ci:f===ea&&(d.mapping=qi),d}function c(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function px(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function mx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function h(m){let v=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,w=p.count>=65535?Ir:Cr,M=new w(Math.ceil(y/3)*6,1),T=M.array;if(v!==null){let g=v.array;x=v.version;for(let A=0,C=0;A<y;A+=3){let R=g[A+0],D=g[A+1],N=g[A+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=N,T[C++]=N,T[C++]=R}}else{x=p.version;for(let g=0,A=0;g<y;g+=3){let C=g+0,R=g+1,D=g+2;T[A++]=C,T[A++]=R,T[A++]=R,T[A++]=D,T[A++]=D,T[A++]=C}}M.version=x;let S=r.get(m);S&&e.remove(S),r.set(m,M)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function gx(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vx(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*h),g=new wr(S,M,T,h);g.type=fn,g.needsUpdate=!0;let A=w*4;for(let R=0;R<h;R++){let D=p[R],N=x[R],q=y[R],O=M*T*4*R;for(let z=0;z<D.count;z++){let k=z*A;f===!0&&(s.fromBufferAttribute(D,z),S[O+k+0]=s.x,S[O+k+1]=s.y,S[O+k+2]=s.z,S[O+k+3]=0),m===!0&&(s.fromBufferAttribute(N,z),S[O+k+4]=s.x,S[O+k+5]=s.y,S[O+k+6]=s.z,S[O+k+7]=0),v===!0&&(s.fromBufferAttribute(q,z),S[O+k+8]=s.x,S[O+k+9]=s.y,S[O+k+10]=s.z,S[O+k+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new ce(M,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var yx={[Bl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Hl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function Mx(i,e,t,n,s,r){let a=new xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new wt;u.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new nt([0,2,0,0,2,0],2));let h=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(u,h),f=new Kr(-1,1,1,-1,0,1),m=null,v=null,p=!1,x,y=null,w=[],M=!1,T=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),c!==null&&c.setSize(S,g);for(let A=0;A<w.length;A++){let C=w[A];C.setSize&&C.setSize(S,g)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let g=a.width,A=a.height;w.length>0&&o===null&&(o=new xt(g,A,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),c=new xt(g,A,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new ri(g,A),r===!0&&(l.format=Qn,l.type=rs)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(g,A),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,g){if(p||S.toneMapping===Jn&&w.length===0)return!1;if(y=g,g!==null){let A=g.width,C=g.height;(a.width!==A||a.height!==C)&&this.setSize(A,C)}return M===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,p=!0;let g=performance.now(),A=(g-T)/1e3;T=g;let C=a,R=o;for(let D=0;D<w.length;D++){let N=w[D];N.enabled!==!1&&(N.render(S,R,C,A),N.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,h.defines={},at.getTransfer(m)===gt&&(h.defines.SRGB_TRANSFER="");let D=yx[v];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var ef=new Kt,tf=new ri(1,1),nf=new Ur(1),sf=new wr,rf=new Bs,af=new Dr,Dd=[],Ld=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Nd=new Float32Array(4);function nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=Ld[e];t===void 0&&(t=new Int32Array(e),Ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Bt(t,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),Vt(t,n)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Bt(t,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),Vt(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Bt(t,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),Vt(t,n)}}function Cx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=$l,i.needsUpdate=!0),i}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(tf):r=ef,t.setTexture2D(e||r,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rf,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(nf):r=af,t.setTextureCube(e||r,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sf,s)}function kx(i){switch(i){case 5126:return Sx;case 35664:return bx;case 35665:return Ex;case 35666:return _x;case 35674:return wx;case 35675:return Tx;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Ix;case 35668:case 35672:return qx;case 35669:case 35673:return Px;case 5125:return Dx;case 36294:return Lx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Ox}}function zx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){let t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hx(i,e){let t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yx(i,e){let t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jx(i,e){let t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qx(i,e){let t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xx(i,e){i.uniform1iv(this.addr,e)}function Zx(i,e){i.uniform2iv(this.addr,e)}function Kx(i,e){i.uniform3iv(this.addr,e)}function jx(i,e){i.uniform4iv(this.addr,e)}function $x(i,e){i.uniform1uiv(this.addr,e)}function ev(i,e){i.uniform2uiv(this.addr,e)}function tv(i,e){i.uniform3uiv(this.addr,e)}function nv(i,e){i.uniform4uiv(this.addr,e)}function iv(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(tf):a=ef;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function sv(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rf,r[a])}function rv(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(nf):a=af;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function av(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sf,r[a])}function ov(i){switch(i){case 5126:return zx;case 35664:return Gx;case 35665:return Hx;case 35666:return Wx;case 35674:return Yx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return Xx;case 35667:case 35671:return Zx;case 35668:case 35672:return Kx;case 35669:case 35673:return jx;case 5125:return $x;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ov(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Bd(i,e){i.seq.push(e),i.map[e.id]=e}function cv(i,e,t){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),a=oh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bd(t,l===void 0?new hh(o,i,e):new uh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new dh(o),Bd(t,h)),t=h}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);cv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lv=37297,hv=0;function uv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Od=new ze;function dv(i){at._getMatrix(Od,at.workingColorSpace,i);let e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Er:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+uv(i.getShaderSource(e),o)}else return r}function fv(i,e){let t=dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pv={[Bl]:"Linear",[Vl]:"Reinhard",[Ol]:"Cineon",[kl]:"ACESFilmic",[Gl]:"AgX",[Hl]:"Neutral",[zl]:"Custom"};function mv(i,e){let t=pv[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new F;function gv(){at.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function vv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ha(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(yv,Mv)}function Mv(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(t)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(Sv,bv)}function bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ev={[is]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function _v(i){return Ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wv={[qi]:"ENVMAP_MODE_REFRACTION"};function Tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rv={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function Cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rv[i.combine]||"ENVMAP_BLENDING_NONE"}function Iv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=_v(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Tv(t),h=Cv(t),d=xv(t),f=vv(r),m=s.createProgram(),v,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ha).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(v=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,fv("linearToOutputTexel",t.outputColorSpace),gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=fh(a),a=zd(a,t),a=Gd(a,t),o=fh(o),o=zd(o,t),o=Gd(o,t),a=Hd(a),o=Hd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+v+a,w=x+p+o,M=Vd(s,s.VERTEX_SHADER,y),T=Vd(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(T)||"",O=D.trim(),z=N.trim(),k=q.trim(),U=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let G=kd(s,M,"vertex"),K=kd(s,T,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+G+`
`+K)}else O!==""?Je("WebGLProgram: Program Info Log:",O):(z===""||k==="")&&(X=!1);X&&(R.diagnostics={runnable:U,programLog:O,vertexShader:{log:z,prefix:v},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(T),g=new js(s,m),A=Av(s,m)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,lv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var qv=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}};function Pv(i){return i===Pi||i===oa||i===ca}function Dv(i,e,t,n,s,r){let a=new Tr,o=new ph,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,A,C,R,D,N){let q=R.fog,O=D.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||z,k),X=d[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Je("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,oe=K!==void 0?K.length:0,ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let De,Y,he,Ee;if(X){let xe=Zn[X];De=xe.vertexShader,Y=xe.fragmentShader}else{De=g.vertexShader,Y=g.fragmentShader;let xe=o.getVertexShaderStage(g),He=o.getFragmentShaderStage(g);o.update(g,xe,He),he=xe.id,Ee=He.id}let Pe=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,Ie=!!g.map,Qe=!!g.matcap,st=!!U,ie=st&&U.isPMREMTexture===!0,me=!!g.aoMap,de=!!g.lightMap,Te=!!g.bumpMap&&g.wireframe===!1,ue=!!g.normalMap,Xe=!!g.displacementMap,Be=!!g.emissiveMap,Ze=!!g.metalnessMap,Le=!!g.roughnessMap,ct=g.anisotropy>0,B=g.clearcoat>0,Ct=g.diffuseRoughness>0,$e=g.dispersion>0,ht=g.retroreflectivity>0,le=g.iridescence>0,At=g.sheen>0,Oe=g.transmission>0,Ge=ct&&!!g.anisotropyMap,I=B&&!!g.clearcoatMap,E=B&&!!g.clearcoatNormalMap,W=B&&!!g.clearcoatRoughnessMap,ae=Ct&&!!g.diffuseRoughnessMap,te=le&&!!g.iridescenceMap,pe=le&&!!g.iridescenceThicknessMap,ve=At&&!!g.sheenColorMap,$=At&&!!g.sheenRoughnessMap,ee=!!g.specularMap,ge=!!g.specularColorMap,qe=!!g.specularIntensityMap,b=Oe&&!!g.transmissionMap,L=Oe&&!!g.thicknessMap,H=!!g.gradientMap,ne=!!g.alphaMap,se=g.alphaTest>0,re=!!g.alphaHash,Re=!!g.extensions,j=Jn;g.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(j=i.toneMapping);let Ce=ie?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,be={shaderID:X,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:Y,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Qe,envMap:st,envMapMode:st&&U.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ce.length-1:null,envMapSize:ie?Ce[0].width:null,aoMap:me,lightMap:de,bumpMap:Te,normalMap:ue,displacementMap:Xe,emissiveMap:Be,normalMapObjectSpace:ue&&g.normalMapType===cd,normalMapTangentSpace:ue&&g.normalMapType===Sc,packedNormalMap:ue&&g.normalMapType===Sc&&Pv(g.normalMap.format),metalnessMap:Ze,roughnessMap:Le,anisotropy:ct,anisotropyMap:Ge,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Ct,diffuseRoughnessMap:ae,dispersion:$e,retroreflection:ht,iridescence:le,iridescenceMap:te,iridescenceThicknessMap:pe,sheen:At,sheenColorMap:ve,sheenRoughnessMap:$,specularMap:ee,specularColorMap:ge,specularIntensityMap:qe,transmission:Oe,transmissionMap:b,thicknessMap:L,gradientMap:H,opaque:g.transparent===!1&&g.blending===Zs&&g.alphaToCoverage===!1,alphaMap:ne,alphaTest:se,alphaHash:re,combine:g.combine,mapUv:Ie&&f(g.map.channel),aoMapUv:me&&f(g.aoMap.channel),lightMapUv:de&&f(g.lightMap.channel),bumpMapUv:Te&&f(g.bumpMap.channel),normalMapUv:ue&&f(g.normalMap.channel),displacementMapUv:Xe&&f(g.displacementMap.channel),emissiveMapUv:Be&&f(g.emissiveMap.channel),metalnessMapUv:Ze&&f(g.metalnessMap.channel),roughnessMapUv:Le&&f(g.roughnessMap.channel),anisotropyMapUv:Ge&&f(g.anisotropyMap.channel),clearcoatMapUv:I&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(g.sheenRoughnessMap.channel),specularMapUv:ee&&f(g.specularMap.channel),specularColorMapUv:ge&&f(g.specularColorMap.channel),specularIntensityMapUv:qe&&f(g.specularIntensityMap.channel),transmissionMapUv:b&&f(g.transmissionMap.channel),thicknessMapUv:L&&f(g.thicknessMap.channel),alphaMapUv:ne&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||ct),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Ie||ne),fog:!!q,useFog:g.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&ue===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ye,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:j,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&at.getTransfer(g.map.colorSpace)===gt,decodeVideoTextureEmissive:Be&&g.emissiveMap.isVideoTexture===!0&&at.getTransfer(g.emissiveMap.colorSpace)===gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Wt,flipSided:g.side===Gt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Re&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&g.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function v(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)A.push(C),A.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(A,g),x(A,g)),A.push(g.customProgramCacheKey),A.join()}function p(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function x(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let A=d[g.type],C;if(A){let R=Zn[A];C=wd.clone(R.uniforms)}else C=g.uniforms;return C}function w(g,A){let C=u.get(A);return C!==void 0?++C.usedTimes:(C=new Iv(i,A,g,s),l.push(C),u.set(A,C)),C}function M(g){if(--g.usedTimes===0){let A=l.indexOf(g);l[A]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:S}}function Lv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Uv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,x){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:x},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=x),e++,y}function c(d,f,m,v,p,x,y){y.reversedDepth===!0&&(p=-p);let w=o(d,f,m,v,p,x);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function l(d,f,m,v,p,x){let y=o(d,f,m,v,p,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||Uv),n.length>1&&n.sort(f||Yd),s.length>1&&s.sort(f||Yd)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Fv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Jd,i.set(n,[a])):s>=r.length?(a=new Jd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new je};break;case"SpotLight":t={position:new F,direction:new F,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vv=0;function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kv(i){let e=new Nv,t=Bv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ut,a=new ut;function o(l){let u=0,h=0,d=0,f=0,m=0,v=0,p=0,x=0,y=0,w=0,M=0,T=0,S=0,g=0,A=0,C=0;l.sort(Ov);for(let D=0,N=l.length;D<N;D++){let q=l[D],O=q.color,z=q.intensity,k=q.distance,U=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Pi?U=q.shadow.map.texture:U=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)u+=O.r*z,h+=O.g*z,d+=O.b*z;else if(q.isSunLight){let X=e.get(q);if(X.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let G=q.shadow,K=t.get(q);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=U;let oe=G.getViewportCount();for(let ye=0;ye<oe;ye++)n.sunShadowMatrix[v+ye]=G.getMatrix(ye),n.sunShadowCascade[v+ye]=G._cascadeData[ye];v+=oe,m++}n.sun[f]=X,f++}else if(q.isDirectionalLight){let X=e.get(q);if(X.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let G=q.shadow,K=t.get(q);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=q.shadow.matrix,T++}n.directional[p]=X,p++}else if(q.isSpotLight){let X=e.get(q);X.position.setFromMatrixPosition(q.matrixWorld),X.color.copy(O).multiplyScalar(z),X.distance=k,X.coneCos=Math.cos(q.angle),X.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),X.decay=q.decay,n.spot[y]=X;let G=q.shadow;if(q.map&&(n.spotLightMap[A]=q.map,A++,G.updateMatrices(q),q.castShadow&&C++),n.spotLightMatrix[y]=G.matrix,q.castShadow){let K=t.get(q);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=U,g++}y++}else if(q.isRectAreaLight){let X=e.get(q);X.color.copy(O).multiplyScalar(z),X.halfWidth.set(q.width*.5,0,0),X.halfHeight.set(0,q.height*.5,0),n.rectArea[w]=X,w++}else if(q.isPointLight){let X=e.get(q);if(X.color.copy(q.color).multiplyScalar(q.intensity),X.distance=q.distance,X.decay=q.decay,q.castShadow){let G=q.shadow,K=t.get(q);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=q.shadow.matrix,S++}n.point[x]=X,x++}else if(q.isHemisphereLight){let X=e.get(q);X.skyColor.copy(q.color).multiplyScalar(z),X.groundColor.copy(q.groundColor).multiplyScalar(z),n.hemi[M]=X,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==g||R.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=x,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=g,R.numSpotMaps=A,n.version=Vv++)}function c(l,u){let h=0,d=0,f=0,m=0,v=0,p=0,x=u.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let M=l[y];if(M.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),h++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),p++}}}return{setup:o,setupView:c,state:n}}function Qd(i){let e=new kv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function zv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qd(i),e.set(s,[o])):r>=a.length?(o=new Qd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Wv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Yv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Xd=new ut,la=new F,ch=new F;function Jv(i,e,t){let n=new Si,s=new ce,r=new ce,a=new ft,o=new Eo,c=new _o,l={},u=t.maxTextureSize,h={[Cn]:Gt,[Gt]:Cn,[Wt]:Wt},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Gv,fragmentShader:Hv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new wt;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ot(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let x=this.type;this.render=function(S,g,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ku&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ai),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let q=x!==this.type;q&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=S.length;O<z;O++){let k=S[O],U=k.shadow;if(U===void 0){Je("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||q===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Xs){if(k.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new xt(s.x,s.y,{format:Pi,type:Nt,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new ri(s.x,s.y,fn),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=kn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Rt,U.map.depthTexture.magFilter=Rt}else k.isPointLight?(U.map=new ua(s.x),U.map.depthTexture=new Ur(s.x,qn)):(U.map=new xt(s.x,s.y),U.map.depthTexture=new ri(s.x,s.y,qn)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=kn,this.type===is?(U.map.depthTexture.compareFunction=G?jl:Kl,U.map.depthTexture.minFilter=Ft,U.map.depthTexture.magFilter=Ft):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Rt,U.map.depthTexture.magFilter=Rt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,A);let oe=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:A.layers;for(let ye=0;ye<K;ye++){let De=U.getCamera(ye);if(k.isPointLight){let Y=U.camera,he=U.matrix,Ee=k.distance||Y.far;Ee!==Y.far&&(Y.far=Ee,Y.updateProjectionMatrix()),la.setFromMatrixPosition(k.matrixWorld),Y.position.copy(la),ch.copy(Y.position),ch.add(Wv[ye]),Y.up.copy(Yv[ye]),Y.lookAt(ch),Y.updateMatrixWorld(),he.makeTranslation(-la.x,-la.y,-la.z),Xd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Xd,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(ye);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=U.getFrustum(ye),M(g,A,De,k,oe,this.type)}U.isPointLightShadow!==!0&&this.type===Xs&&y(U,A),U.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,D)};function y(S,g){let A=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new xt(s.x,s.y,{format:Pi,type:Nt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,A,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,A,f,v,null)}function w(S,g,A,C){let R=null,D=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=A.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=R.uuid,q=g.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let z=O[q];z===void 0&&(z=R.clone(),O[q]=z,g.addEventListener("dispose",T)),R=z}if(R.visible=g.visible,R.wireframe=g.wireframe,C===Xs?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:h[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=A}return R}function M(S,g,A,C,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let O=e.update(S),z=S.material;if(Array.isArray(z)){let k=O.groups;for(let U=0,X=k.length;U<X;U++){let G=k[U],K=z[G.materialIndex];if(K&&K.visible){let oe=w(S,K,C,D);S.onBeforeShadow(i,S,g,A,O,oe,G),i.renderBufferDirect(A,null,O,oe,S,G),S.onAfterShadow(i,S,g,A,O,oe,G)}}}else if(z.visible){let k=w(S,z,C,D);S.onBeforeShadow(i,S,g,A,O,k,null),i.renderBufferDirect(A,null,O,k,S,null),S.onAfterShadow(i,S,g,A,O,k,null)}}let q=S.children;for(let O=0,z=q.length;O<z;O++)M(q[O],g,A,C,R,D)}function T(S){S.target.removeEventListener("dispose",T);for(let A in l){let C=l[A],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Qv(i,e){function t(){let b=!1,L=new ft,H=null,ne=new ft(0,0,0,0);return{setMask:function(se){H!==se&&!b&&(i.colorMask(se,se,se,se),H=se)},setLocked:function(se){b=se},setClear:function(se,re,Re,j,Ce){Ce===!0&&(se*=j,re*=j,Re*=j),L.set(se,re,Re,j),ne.equals(L)===!1&&(i.clearColor(se,re,Re,j),ne.copy(L))},reset:function(){b=!1,H=null,ne.set(-1,0,0,0)}}}function n(){let b=!1,L=!1,H=null,ne=null,se=null;return{setReversed:function(re){if(L!==re){let Re=e.get("EXT_clip_control");re?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),L=re;let j=se;se=null,this.setClear(j)}},getReversed:function(){return L},setTest:function(re){re?fe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(re){H!==re&&!b&&(i.depthMask(re),H=re)},setFunc:function(re){if(L&&(re=vd[re]),ne!==re){switch(re){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=re}},setLocked:function(re){b=re},setClear:function(re){se!==re&&(se=re,L&&(re=1-re),i.clearDepth(re))},reset:function(){b=!1,H=null,ne=null,se=null,L=!1}}}function s(){let b=!1,L=null,H=null,ne=null,se=null,re=null,Re=null,j=null,Ce=null;return{setTest:function(be){b||(be?fe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(be){L!==be&&!b&&(i.stencilMask(be),L=be)},setFunc:function(be,xe,He){(H!==be||ne!==xe||se!==He)&&(i.stencilFunc(be,xe,He),H=be,ne=xe,se=He)},setOp:function(be,xe,He){(re!==be||Re!==xe||j!==He)&&(i.stencilOp(be,xe,He),re=be,Re=xe,j=He)},setLocked:function(be){b=be},setClear:function(be){Ce!==be&&(i.clearStencil(be),Ce=be)},reset:function(){b=!1,L=null,H=null,ne=null,se=null,re=null,Re=null,j=null,Ce=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],v=null,p=!1,x=null,y=null,w=null,M=null,T=null,S=null,g=null,A=new je(0,0,0),C=0,R=!1,D=null,N=null,q=null,O=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=X>=2);let K=null,oe={},ye=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Y=new ft().fromArray(ye),he=new ft().fromArray(De);function Ee(b,L,H,ne){let se=new Uint8Array(4),re=i.createTexture();i.bindTexture(b,re),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<H;Re++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(L+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return re}let Pe={};Pe[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Ps),ue(!1),Xe(Pl),fe(i.CULL_FACE),de(ai);function fe(b){u[b]!==!0&&(i.enable(b),u[b]=!0)}function Ue(b){u[b]!==!1&&(i.disable(b),u[b]=!1)}function pt(b,L){return b===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===L&&d[i.READ_FRAMEBUFFER]===L?!1:(i.bindFramebuffer(i.FRAMEBUFFER,L),d[i.DRAW_FRAMEBUFFER]=L,d[i.READ_FRAMEBUFFER]=L,!0):d[b]===L?!1:(i.bindFramebuffer(b,L),d[b]=L,!0)}function Ie(b){return b===i.FRAMEBUFFER&&(b=i.DRAW_FRAMEBUFFER),d[b]||null}function Qe(b,L){let H=m,ne=!1;if(b){H=f.get(L),H===void 0&&(H=[],f.set(L,H));let se=b.textures;if(H.length!==se.length||H[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Re=se.length;re<Re;re++)H[re]=i.COLOR_ATTACHMENT0+re;H.length=se.length,ne=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,ne=!0);ne&&i.drawBuffers(H)}function st(b){return v!==b?(i.useProgram(b),v=b,!0):!1}let ie={[ss]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};ie[Hu]=i.MIN,ie[Wu]=i.MAX;let me={[Yu]:i.ZERO,[Ii]:i.ONE,[Ju]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[oi]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function de(b,L,H,ne,se,re,Re,j,Ce,be){if(b===ai){p===!0&&(Ue(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),b!==Ci){if(b!==x||be!==R){if((y!==ss||T!==ss)&&(i.blendEquation(i.FUNC_ADD),y=ss,T=ss),be)switch(b){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",b);break}else switch(b){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",b);break}w=null,M=null,S=null,g=null,A.set(0,0,0),C=0,x=b,R=be}return}se=se||L,re=re||H,Re=Re||ne,(L!==y||se!==T)&&(i.blendEquationSeparate(ie[L],ie[se]),y=L,T=se),(H!==w||ne!==M||re!==S||Re!==g)&&(i.blendFuncSeparate(me[H],me[ne],me[re],me[Re]),w=H,M=ne,S=re,g=Re),(j.equals(A)===!1||Ce!==C)&&(i.blendColor(j.r,j.g,j.b,Ce),A.copy(j),C=Ce),x=b,R=!1}function Te(b,L){b.side===Wt?Ue(i.CULL_FACE):fe(i.CULL_FACE);let H=b.side===Gt;L&&(H=!H),ue(H),b.blending===Zs&&b.transparent===!1?de(ai):de(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);let ne=b.stencilWrite;o.setTest(ne),ne&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Ze(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(b){D!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),D=b)}function Xe(b){b!==Vu?(fe(i.CULL_FACE),b!==N&&(b===Pl?i.cullFace(i.BACK):b===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),N=b}function Be(b){b!==q&&(U&&i.lineWidth(b),q=b)}function Ze(b,L,H){b?(fe(i.POLYGON_OFFSET_FILL),(O!==L||z!==H)&&(O=L,z=H,a.getReversed()&&(L=-L,H=-H),i.polygonOffset(L,H))):Ue(i.POLYGON_OFFSET_FILL)}function Le(b){b?fe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ct(b){b===void 0&&(b=i.TEXTURE0+k-1),K!==b&&(i.activeTexture(b),K=b)}function B(b,L,H){H===void 0&&(K===null?H=i.TEXTURE0+k-1:H=K);let ne=oe[H];ne===void 0&&(ne={type:void 0,texture:void 0},oe[H]=ne),(ne.type!==b||ne.texture!==L)&&(K!==H&&(i.activeTexture(H),K=H),i.bindTexture(b,L||Pe[b]),ne.type=b,ne.texture=L)}function Ct(){let b=oe[K];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(b){We("WebGLState:",b)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(b){We("WebGLState:",b)}}function le(){try{i.texSubImage2D(...arguments)}catch(b){We("WebGLState:",b)}}function At(){try{i.texSubImage3D(...arguments)}catch(b){We("WebGLState:",b)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(b){We("WebGLState:",b)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(b){We("WebGLState:",b)}}function I(){try{i.texStorage2D(...arguments)}catch(b){We("WebGLState:",b)}}function E(){try{i.texStorage3D(...arguments)}catch(b){We("WebGLState:",b)}}function W(){try{i.texImage2D(...arguments)}catch(b){We("WebGLState:",b)}}function ae(){try{i.texImage3D(...arguments)}catch(b){We("WebGLState:",b)}}function te(b){return h[b]!==void 0?h[b]:i.getParameter(b)}function pe(b,L){h[b]!==L&&(i.pixelStorei(b,L),h[b]=L)}function ve(b){Y.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),Y.copy(b))}function $(b){he.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),he.copy(b))}function ee(b,L){let H=l.get(L);H===void 0&&(H=new WeakMap,l.set(L,H));let ne=H.get(b);ne===void 0&&(ne=i.getUniformBlockIndex(L,b.name),i.uniformBlockBinding(L,ne,ne),H.set(b,ne))}function ge(b,L,H){let se=l.get(L).get(b);c[se]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,H),c[se]=H)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,oe={},d={},c={},f=new WeakMap,m=[],v=null,p=!1,x=null,y=null,w=null,M=null,T=null,S=null,g=null,A=new je(0,0,0),C=0,R=!1,D=null,N=null,q=null,O=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ue,bindFramebuffer:pt,getBoundFramebuffer:Ie,drawBuffers:Qe,useProgram:st,setBlending:de,setMaterial:Te,setFlipSided:ue,setCullFace:Xe,setLineWidth:Be,setPolygonOffset:Ze,setScissorTest:Le,activeTexture:ct,bindTexture:B,unbindTexture:Ct,compressedTexImage2D:$e,compressedTexImage3D:ht,texImage2D:W,texImage3D:ae,pixelStorei:pe,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:ge,texStorage2D:I,texStorage3D:E,texSubImage2D:le,texSubImage3D:At,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ge,scissor:ve,viewport:$,reset:qe}}function Xv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,E){return p?new OffscreenCanvas(I,E):Us("canvas")}function y(I,E,W){let ae=1,te=Ge(I);if((te.width>W||te.height>W)&&(ae=W/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(ae*te.width),ve=Math.floor(ae*te.height);d===void 0&&(d=x(pe,ve));let $=E?x(pe,ve):d;return $.width=pe,$.height=ve,$.getContext("2d").drawImage(I,0,0,pe,ve),Je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+pe+"x"+ve+")."),$}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function w(I){return I.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,E,W,ae,te,pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;ae&&(ve=e.get("EXT_texture_norm16"),ve||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8),W===i.UNSIGNED_SHORT&&ve&&($=ve.R16_EXT),W===i.SHORT&&ve&&($=ve.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),E===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8),W===i.UNSIGNED_SHORT&&ve&&($=ve.RG16_EXT),W===i.SHORT&&ve&&($=ve.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&ve&&($=ve.RGB16_EXT),W===i.SHORT&&ve&&($=ve.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),E===i.RGBA){let ee=pe?Er:at.getTransfer(te);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=ee===gt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ve&&($=ve.RGBA16_EXT),W===i.SHORT&&ve&&($=ve.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(I,E){let W;return I?E===null||E===qn||E===rs?W=i.DEPTH24_STENCIL8:E===fn?W=i.DEPTH32F_STENCIL8:E===Ks&&(W=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qn||E===rs?W=i.DEPTH_COMPONENT24:E===fn?W=i.DEPTH_COMPONENT32F:E===Ks&&(W=i.DEPTH_COMPONENT16),W}function A(I,E){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Rt&&I.minFilter!==Ft?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function C(I){let E=new WeakRef(I);n.get(I).__ref=E,m.add(E),v.register(I,E,E)}function R(I){let E=n.get(I).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function D(I){q(I.target)}function N(I){O(I.target)}function q(I){I.removeEventListener("dispose",D),R(I),k(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function O(I){I.removeEventListener("dispose",N),R(I),X(I)}function z(){for(let I of m){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):q(E))}m.clear(),h.clear()}function k(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,ae=f.get(W);if(ae){let te=ae[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&U(I),Object.keys(ae).length===0&&f.delete(W)}n.remove(I)}function U(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let W=I.source,ae=f.get(W);delete ae[E.__cacheKey],a.memory.textures--}function X(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&q(W),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let pe=0;pe<E.__webglFramebuffer[te].length;pe++)i.deleteFramebuffer(E.__webglFramebuffer[te][pe]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ae=I.textures;for(let te=0,pe=ae.length;te<pe;te++){let ve=n.get(ae[te]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(I)}let G=0;function K(){G=0}function oe(){return G}function ye(I){G=I}function De(){let I=G;return I>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function Y(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function he(I,E){let W=n.get(I);if(I.isVideoTexture&&At(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ae=I.image;if(ae===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{de(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function Ee(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){de(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Pe(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){de(W,I,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function fe(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Te(W,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Ue={[Ds]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},pt={[Rt]:i.NEAREST,[Bo]:i.NEAREST_MIPMAP_NEAREST,[Yl]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[ad]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Ie={[hd]:i.NEVER,[$l]:i.ALWAYS,[ud]:i.LESS,[Kl]:i.LEQUAL,[dd]:i.EQUAL,[jl]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function Qe(I,E){let W=E.magFilter,ae=E.minFilter;if(E.type===fn&&E.format!==kn&&E.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((W!==Rt||ae!==Rt&&ae!==Bo)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Rt,ae=ae!==Rt&&ae!==Ft&&E.mipmaps.length>0?Bo:Rt),i.texParameteri(I,i.TEXTURE_WRAP_S,Ue[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ue[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ue[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pt[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pt[ae]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rt||E.minFilter!==Yl&&E.minFilter!==In||E.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function st(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",D),C(E));let ae=E.source,te=f.get(ae);te===void 0&&(te={},f.set(ae,te));let pe=Y(E);if(pe!==I.__cacheKey){te[pe]===void 0&&(te[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[pe].usedTimes++;let ve=te[I.__cacheKey];ve!==void 0&&(te[I.__cacheKey].usedTimes--,ve.usedTimes===0&&U(E)),I.__cacheKey=pe,I.__webglTexture=te[pe].texture}return W}function ie(I,E,W){return Math.floor(Math.floor(I/W)/E)}function me(I,E,W,ae){let pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ae,E.data);else{pe.sort((qe,b)=>qe.start-b.start);let ve=0;for(let qe=1;qe<pe.length;qe++){let b=pe[ve],L=pe[qe],H=b.start+b.count,ne=ie(L.start,E.width,4),se=ie(b.start,E.width,4);L.start<=H+1&&ne===se&&ie(L.start+L.count-1,E.width,4)===ne?b.count=Math.max(b.count,L.start+L.count-b.start):(++ve,pe[ve]=L)}pe.length=ve+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let qe=0,b=pe.length;qe<b;qe++){let L=pe[qe],H=Math.floor(L.start/4),ne=Math.ceil(L.count/4),se=H%E.width,re=Math.floor(H/E.width),Re=ne,j=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,re),t.texSubImage2D(i.TEXTURE_2D,0,se,re,Re,j,W,ae,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function de(I,E,W){let ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=i.TEXTURE_3D);let te=st(I,E),pe=E.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+W);let ve=n.get(pe);if(pe.version!==ve.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let j=at.getPrimaries(at.workingColorSpace),Ce=E.colorSpace===li?null:at.getPrimaries(E.colorSpace),be=E.colorSpace===li||j===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=y(E.image,!1,s.maxTextureSize);ee=Oe(E,ee);let ge=r.convert(E.format,E.colorSpace),qe=r.convert(E.type),b=S(E.internalFormat,ge,qe,E.normalized,E.colorSpace,E.isVideoTexture);Qe(ae,E);let L,H=E.mipmaps,ne=E.isVideoTexture!==!0,se=ve.__version===void 0||te===!0,re=pe.dataReady,Re=A(E,ee);if(E.isDepthTexture)b=g(E.format===Qn,E.type),se&&(ne?t.texStorage2D(i.TEXTURE_2D,1,b,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,b,ee.width,ee.height,0,ge,qe,null));else if(E.isDataTexture)if(H.length>0){ne&&se&&t.texStorage2D(i.TEXTURE_2D,Re,b,H[0].width,H[0].height);for(let j=0,Ce=H.length;j<Ce;j++)L=H[j],ne?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,L.width,L.height,ge,qe,L.data):t.texImage2D(i.TEXTURE_2D,j,b,L.width,L.height,0,ge,qe,L.data);E.generateMipmaps=!1}else ne?(se&&t.texStorage2D(i.TEXTURE_2D,Re,b,ee.width,ee.height),re&&me(E,ee,ge,qe)):t.texImage2D(i.TEXTURE_2D,0,b,ee.width,ee.height,0,ge,qe,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ne&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,b,H[0].width,H[0].height,ee.depth);for(let j=0,Ce=H.length;j<Ce;j++)if(L=H[j],E.format!==Pn)if(ge!==null)if(ne){if(re)if(E.layerUpdates.size>0){let be=ah(L.width,L.height,E.format,E.type);for(let xe of E.layerUpdates){let He=L.data.subarray(xe*be/L.data.BYTES_PER_ELEMENT,(xe+1)*be/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,xe,L.width,L.height,1,ge,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,L.width,L.height,ee.depth,ge,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,b,L.width,L.height,ee.depth,0,L.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,L.width,L.height,ee.depth,ge,qe,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,b,L.width,L.height,ee.depth,0,ge,qe,L.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ne&&se&&t.texStorage2D(i.TEXTURE_2D,Re,b,H[0].width,H[0].height);for(let j=0,Ce=H.length;j<Ce;j++)L=H[j],E.format!==Pn?ge!==null?ne?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,L.width,L.height,ge,L.data):t.compressedTexImage2D(i.TEXTURE_2D,j,b,L.width,L.height,0,L.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,L.width,L.height,ge,qe,L.data):t.texImage2D(i.TEXTURE_2D,j,b,L.width,L.height,0,ge,qe,L.data)}else if(E.isDataArrayTexture)if(ne){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,b,ee.width,ee.height,ee.depth),re)if(E.layerUpdates.size>0){let j=ah(ee.width,ee.height,E.format,E.type);for(let Ce of E.layerUpdates){let be=ee.data.subarray(Ce*j/ee.data.BYTES_PER_ELEMENT,(Ce+1)*j/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,ee.width,ee.height,1,ge,qe,be)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,qe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,b,ee.width,ee.height,ee.depth,0,ge,qe,ee.data);else if(E.isData3DTexture)ne?(se&&t.texStorage3D(i.TEXTURE_3D,Re,b,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,qe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,b,ee.width,ee.height,ee.depth,0,ge,qe,ee.data);else if(E.isFramebufferTexture){if(se)if(ne)t.texStorage2D(i.TEXTURE_2D,Re,b,ee.width,ee.height);else{let j=ee.width,Ce=ee.height;for(let be=0;be<Re;be++)t.texImage2D(i.TEXTURE_2D,be,b,j,Ce,0,ge,qe,null),j>>=1,Ce>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let j=i.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==j){j.appendChild(ee),h.add(E),j.onpaint=He=>{let Mt=He.changedElements;for(let Ht of h)Mt.includes(Ht.image)&&(Ht.needsUpdate=!0)},j.requestPaint();return}let Ce;try{Ce=j.getElementImageDefaultSize(ee)}catch(He){if(He.name!=="InvalidStateError")throw He;j.requestPaint();return}let be=Math.ceil(Ce.width),xe=Math.ceil(Ce.height);if(be===0||xe===0)return;(se||I.__width!==be||I.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,be,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=be,I.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:be,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(H.length>0){if(ne&&se){let j=Ge(H[0]);t.texStorage2D(i.TEXTURE_2D,Re,b,j.width,j.height)}for(let j=0,Ce=H.length;j<Ce;j++)L=H[j],ne?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ge,qe,L):t.texImage2D(i.TEXTURE_2D,j,b,ge,qe,L);E.generateMipmaps=!1}else if(ne){if(se){let j=Ge(ee);t.texStorage2D(i.TEXTURE_2D,Re,b,j.width,j.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,qe,ee)}else t.texImage2D(i.TEXTURE_2D,0,b,ge,qe,ee);w(E)&&E.mipmapsAutoUpdate===!0&&M(ae),ve.__version=pe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Te(I,E,W){if(E.image.length!==6)return;let ae=st(I,E),te=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let pe=n.get(te);if(te.version!==pe.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let ve=at.getPrimaries(at.workingColorSpace),$=E.colorSpace===li?null:at.getPrimaries(E.colorSpace),ee=E.colorSpace===li||ve===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,qe=E.image[0]&&E.image[0].isDataTexture,b=[];for(let xe=0;xe<6;xe++)!ge&&!qe?b[xe]=y(E.image[xe],!0,s.maxCubemapSize):b[xe]=qe?E.image[xe].image:E.image[xe],b[xe]=Oe(E,b[xe]);let L=b[0],H=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),se=S(E.internalFormat,H,ne,E.normalized,E.colorSpace),re=E.isVideoTexture!==!0,Re=pe.__version===void 0||ae===!0,j=te.dataReady,Ce=A(E,L);Qe(i.TEXTURE_CUBE_MAP,E);let be;if(E.isDepthTexture){if(se=g(E.format===Qn,E.type),Re)if(re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,L.width,L.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,L.width,L.height,0,H,ne,null)}else if(ge){re&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,se,L.width,L.height);for(let xe=0;xe<6;xe++){be=b[xe].mipmaps;for(let He=0;He<be.length;He++){let Mt=be[He];E.format!==Pn?H!==null?re?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,0,0,Mt.width,Mt.height,H,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,se,Mt.width,Mt.height,0,Mt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,0,0,Mt.width,Mt.height,H,ne,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He,se,Mt.width,Mt.height,0,H,ne,Mt.data)}}}else{if(be=E.mipmaps,re&&Re){be.length>0&&Ce++;let xe=Ge(b[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,se,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(qe){re?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,b[xe].width,b[xe].height,H,ne,b[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,b[xe].width,b[xe].height,0,H,ne,b[xe].data);for(let He=0;He<be.length;He++){let Ht=be[He].image[xe].image;re?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,0,0,Ht.width,Ht.height,H,ne,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,se,Ht.width,Ht.height,0,H,ne,Ht.data)}}else{re?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,H,ne,b[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,H,ne,b[xe]);for(let He=0;He<be.length;He++){let Mt=be[He];re?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,0,0,H,ne,Mt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,He+1,se,H,ne,Mt.image[xe])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pe.__version=te.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ue(I,E,W,ae,te,pe){let ve=r.convert(W.format,W.colorSpace),$=r.convert(W.type),ee=S(W.internalFormat,ve,$,W.normalized,W.colorSpace),ge=n.get(E),qe=n.get(W);if(qe.__renderTarget=E,!ge.__hasExternalTextures){let b=Math.max(1,E.width>>pe),L=Math.max(1,E.height>>pe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,pe,ee,b,L,E.depth,0,ve,$,null):t.texImage2D(te,pe,ee,b,L,0,ve,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),le(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,qe.__webglTexture,0,ht(E)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,qe.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(I,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ae=E.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,pe=g(E.stencilBuffer,te),ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(E),pe,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(E),pe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,I)}else{let ae=E.textures;for(let te=0;te<ae.length;te++){let pe=ae[te],ve=r.convert(pe.format,pe.colorSpace),$=r.convert(pe.type),ee=S(pe.internalFormat,ve,$,pe.normalized,pe.colorSpace);le(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(E),ee,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(I,E,W){let ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let pe=ae?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||pe.width!==E.width||pe.height!==E.height)&&(pe.width=E.width,pe.height=E.height,E.depthTexture.needsUpdate=!0),ae?fe(E.depthTexture,0):he(E.depthTexture,0);let ve=te.__webglTexture,$=ht(E),ee=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ge=E.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===kn)le(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ve,0);else if(E.depthTexture.format===Qn)le(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ae}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)Be(E.__webglFramebuffer[ae],I,ae);else I.texture.mipmaps.length>0?Be(E.__webglFramebuffer[0],I,0):Be(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=i.createRenderbuffer(),Xe(E.__webglDepthbuffer[ae],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Xe(E.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(I,E,W){let ae=n.get(I);E!==void 0&&ue(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ze(I)}function ct(I){let E=I.texture,W=n.get(I),ae=n.get(E);I.addEventListener("dispose",N),C(I);let te=I.textures,pe=I.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=E.version,a.memory.textures++),pe){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[$][ee]=i.createFramebuffer()}else W.__webglFramebuffer[$]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)W.__webglFramebuffer[$]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ve)for(let $=0,ee=te.length;$<ee;$++){let ge=n.get(te[$]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&le(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){let ee=te[$];W.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ge=r.convert(ee.format,ee.colorSpace),qe=r.convert(ee.type),b=S(ee.internalFormat,ge,qe,ee.normalized,ee.colorSpace,I.isXRRenderTarget===!0),L=ht(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,b,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,W.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)ue(W.__webglFramebuffer[$][ee],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else ue(W.__webglFramebuffer[$],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let $=0,ee=te.length;$<ee;$++){let ge=te[$],qe=n.get(ge),b=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(b=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(b,qe.__webglTexture),Qe(b,ge),ue(W.__webglFramebuffer,I,ge,i.COLOR_ATTACHMENT0+$,b,0),w(ge)&&M(b)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ae.__webglTexture),Qe($,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)ue(W.__webglFramebuffer[ee],I,E,i.COLOR_ATTACHMENT0,$,ee);else ue(W.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,$,0);w(E)?M($):E.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ze(I)}function B(I){let E=I.textures;for(let W=0,ae=E.length;W<ae;W++){let te=E[W];if(w(te)&&te.mipmapsAutoUpdate===!0){let pe=T(I),ve=n.get(te).__webglTexture;t.bindTexture(pe,ve),M(pe),t.unbindTexture()}}}let Ct=[];function $e(I){if(I.samples>0){if(le(I)===!1){let E=I.textures,W=I.width,ae=I.height,te=i.COLOR_BUFFER_BIT,pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(I),$=E.length>1;if($)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let qe=n.get(E[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,te,i.NEAREST),c===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ct.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let qe=n.get(E[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ht(I){return Math.min(s.maxSamples,I.samples)}function le(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function At(I){let E=a.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Oe(I,E){let W=I.colorSpace,ae=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==zn&&W!==li&&(at.getTransfer(W)===gt?(ae!==Pn||te!==on)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",W)),E}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=K,this.getTextureUnits=oe,this.setTextureUnits=ye,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Pe,this.setTextureCube=fe,this.rebindTextures=Le,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=le,this.dispose=z}function Zv(i,e){function t(n,s=li){let r,a=at.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ta)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Vo)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Nt)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===na)return i.RGB;if(n===Pn)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Jo||n===Qo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Ko||n===jo||n===$o||n===ec||n===oa||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Ko)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$o)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===yc||n===ca||n===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:Kv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new gh,x={},y=t.getContextAttributes(),w=null,M=null,T=[],S=[],g=new ce,A=null,C=null,R=new Pt;R.viewport=new ft;let D=new Pt;D.viewport=new ft;let N=[R,D],q=new No,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let he=T[Y];return he===void 0&&(he=new Vs,T[Y]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Y){let he=T[Y];return he===void 0&&(he=new Vs,T[Y]=he),he.getGripSpace()},this.getHand=function(Y){let he=T[Y];return he===void 0&&(he=new Vs,T[Y]=he),he.getHandSpace()};function k(Y){let he=S.indexOf(Y.inputSource);if(he===-1)return;let Ee=T[he];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,l||a),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<T.length;Y++){let he=S[Y];he!==null&&(S[Y]=null,T[Y].disconnect(he))}O=null,z=null,p.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,M=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(g.width,g.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Pe=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=y.stencil?Qn:kn,Pe=y.stencil?rs:qn);let Ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new xt(d.textureWidth,d.textureHeight,{format:Pn,type:on,depthTexture:new ri(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xt(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(Y){for(let he=0;he<Y.removed.length;he++){let Ee=Y.removed[he],Pe=S.indexOf(Ee);Pe>=0&&(S[Pe]=null,T[Pe].disconnect(Ee))}for(let he=0;he<Y.added.length;he++){let Ee=Y.added[he],Pe=S.indexOf(Ee);if(Pe===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=S.length){S.push(Ee),Pe=Ue;break}else if(S[Ue]===null){S[Ue]=Ee,Pe=Ue;break}if(Pe===-1)break}let fe=T[Pe];fe&&fe.connect(Ee)}}function G(Y,he){he===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(he.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let he=Y.near,Ee=Y.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),q.near=D.near=R.near=he,q.far=D.far=R.far=Ee,(O!==q.near||z!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),O=q.near,z=q.far),q.layers.mask=Y.layers.mask|6,R.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let Pe=Y.parent,fe=q.cameras;G(q,Pe);for(let Ue=0;Ue<fe.length;Ue++)G(fe[Ue],Pe);q.projectionMatrix.copy(R.projectionMatrix),q.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,q,Pe)};function K(Y,he,Ee){Ee===null?Y.matrix.copy(he.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(he.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(Y){return x[Y]};let oe=null;function ye(Y,he){if(u=he.getViewerPose(l||a),m=he,u!==null){let Ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Pe=!1;Ee.length!==q.cameras.length&&(q.cameras.length=0,Pe=!0);for(let Ie=0;Ie<Ee.length;Ie++){let Qe=Ee[Ie],st=null;if(f!==null)st=f.getViewport(Qe);else{let me=h.getViewSubImage(d,Qe);st=me.viewport,Ie===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let ie=N[Ie];ie===void 0&&(ie=new Pt,ie.layers.enable(Ie),ie.viewport=new ft,N[Ie]=ie),ie.matrix.fromArray(Qe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Qe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(st.x,st.y,st.width,st.height),Ie===0&&(q.matrix.copy(ie.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Pe===!0&&q.cameras.push(ie)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ie=h.getDepthInformation(Ee[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ie=0;Ie<Ee.length;Ie++){let Qe=Ee[Ie].camera;if(Qe){let st=x[Qe];st||(st=new Fr,x[Qe]=st);let ie=h.getCameraImage(Qe);st.sourceTexture=ie}}}}for(let Ee=0;Ee<T.length;Ee++){let Pe=S[Ee],fe=T[Ee];Pe!==null&&fe!==void 0&&fe.update(Pe,he,l||a)}oe&&oe(Y,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}let De=new Zd;De.setAnimationLoop(ye),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},$v=new ut,of=new ze;of.set(-1,0,0,0,1,0,0,0,1);function eA(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,ih(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,w,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),h(p,x)):x.isMeshPhongMaterial?(r(p,x),u(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),v(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?c(p,x,y,w):x.isSpriteMaterial?l(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Gt&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Gt&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=e.get(x),w=y.envMap,M=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(of),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function c(p,x,y,w){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=w*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function l(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function u(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function h(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gt&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function v(p,x){let y=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tA(i,e,t,n){let s={},r={};function a(y,w){let M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,w){let M=s[y.id];M===void 0&&(m(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let w=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,g=M.length;S<g;S++){let A=M[S];if(Array.isArray(A))for(let C=0,R=A.length;C<R;C++)u(A[C],S,C,T);else u(A,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,M,T){if(d(y,w,M,T)===!0){let S=y.__offset,g=y.value;if(Array.isArray(g)){let A=0;for(let C=0;C<g.length;C++){let R=g[C],D=v(R,!0);h(R,y.__data,A),A+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function h(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,T){let S=y.value,g=w+"_"+M;if(Array.isArray(S)){T[g]===void 0&&(T[g]=[]);let A=T[g],C=!1;for(let R=0;R<S.length;R++)f(S[R],A,R)===!0&&(C=!0);return C}return f(S,T,g)}function f(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let T=w[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let w=y.uniforms,M=0,T=16;for(let g=0,A=w.length;g<A;g++){let C=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,D=C.length;R<D;R++){let N=C[R],q=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(w[g])||Array.isArray(N.value),z=M;for(let U=0,X=q.length;U<X;U++){let G=q[U],K=v(G,O),oe=M%T,ye=oe%K.boundary,De=oe+ye;M+=ye,De!==0&&T-De<K.storage&&(M+=T-De),U===0&&(z=M),M+=K.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function v(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var nA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function iA(){return Xn===null&&(Xn=new qr(nA,16,16,Pi,Nt),Xn.name="DFG_LUT",Xn.minFilter=Ft,Xn.magFilter=Ft,Xn.wrapS=On,Xn.wrapT=On,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var er=class{constructor(e={}){let{canvas:t=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,p=new Set([Wo,Ho,Go]),x=new Set([on,qn,Ks,rs,Oo,ko]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,g=[],A=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,q=null,O=null,z=null;this._outputColorSpace=nn;let k=0,U=0,X=null,G=-1,K=null,oe=new ft,ye=new ft,De=null,Y=new je(0),he=0,Ee=t.width,Pe=t.height,fe=1,Ue=null,pt=null,Ie=new ft(0,0,Ee,Pe),Qe=new ft(0,0,Ee,Pe),st=!1,ie=new Si,me=new xo,de=!1,Te=!1,ue=new ut,Xe=new F,Be=new ft,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function ct(){return X===null?fe:1}let B=n;function Ct(_,V){return t.getContext(_,V)}let $e,ht,le,At,Oe,Ge,I,E,W,ae,te,pe,ve,$,ee,ge,qe,b,L,H,ne,se,re;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",xe,!1),B===null){let V="webgl2";if(B=Ct(V,_),B===null)throw Ct(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(_){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),We("WebGLRenderer: "+_.message),_}function Re(){$e=new px(B),$e.init(),ne=new Zv(B,$e),ht=new ix(B,$e,e,ne),le=new Qv(B,$e),ht.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),q=B.createFramebuffer(),O=B.createFramebuffer(),z=B.createFramebuffer(),At=new xx(B),Oe=new Lv,Ge=new Xv(B,$e,le,Oe,ht,ne,At),I=new fx(R),E=new gm(B),se=new tx(B,E),W=new mx(B,E,At,se),ae=new Ax(B,W,E,se,At),b=new vx(B,ht,Ge),ee=new sx(Oe),te=new Dv(R,I,$e,ht,se,ee),pe=new eA(R,Oe),ve=new Fv,$=new zv($e),qe=new ex(R,I,le,ae,m,c),ge=new Jv(R,ae,ht),re=new tA(B,At,ht,le),L=new nx(B,$e,At),H=new gx(B,$e,At),At.programs=te.programs,R.capabilities=ht,R.extensions=$e,R.properties=Oe,R.renderLists=ve,R.shadowMap=ge,R.state=le,R.info=At}v!==on&&(C=new Mx(v,t.width,t.height,o,s,r));let j=new xh(R,B);this.xr=j,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let _=$e.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=$e.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(_){_===void 0||_===fe||(fe=_,this.setSize(Ee,Pe,!1))},this.getSize=function(_){return _.set(Ee,Pe)},this.setSize=function(_,V,Z=!0){if(j.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=_,Pe=V,t.width=Math.floor(_*fe),t.height=Math.floor(V*fe),Z===!0&&(t.style.width=_+"px",t.style.height=V+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,V)},this.getDrawingBufferSize=function(_){return _.set(Ee*fe,Pe*fe).floor()},this.setDrawingBufferSize=function(_,V,Z){Ee=_,Pe=V,fe=Z,t.width=Math.floor(_*Z),t.height=Math.floor(V*Z),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,V)},this.setEffects=function(_){if(v===on){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let V=0;V<_.length;V++)if(_[V].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(oe)},this.getViewport=function(_){return _.copy(Ie)},this.setViewport=function(_,V,Z,J){_.isVector4?Ie.set(_.x,_.y,_.z,_.w):Ie.set(_,V,Z,J),le.viewport(oe.copy(Ie).multiplyScalar(ct()).round())},this.getScissor=function(_){return _.copy(Qe)},this.setScissor=function(_,V,Z,J){_.isVector4?Qe.set(_.x,_.y,_.z,_.w):Qe.set(_,V,Z,J),le.scissor(ye.copy(Qe).multiplyScalar(ct()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(_){le.setScissorTest(st=_)},this.setOpaqueSort=function(_){Ue=_},this.setTransparentSort=function(_){pt=_},this.getClearColor=function(_){return _.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(_=!0,V=!0,Z=!0){let J=0;if(_){let Q=!1;if(X!==null){let Me=X.texture.format;Q=p.has(Me)}if(Q){let Me=X.texture.type,Fe=x.has(Me),Se=qe.getClearColor(),we=qe.getClearAlpha(),ke=Se.r,Ke=Se.g,rt=Se.b;Fe?(y[0]=ke,y[1]=Ke,y[2]=rt,y[3]=we,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=ke,w[1]=Ke,w[2]=rt,w[3]=we,B.clearBufferiv(B.COLOR,0,w))}else J|=B.COLOR_BUFFER_BIT}V&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),C!==null&&C.dispose(),qe.dispose(),ve.dispose(),$.dispose(),Ge.dispose(),Oe.dispose(),I.dispose(),ae.dispose(),W.dispose(),se.dispose(),re.dispose(),te.dispose(),j.dispose(),j.removeEventListener("sessionstart",dr),j.removeEventListener("sessionend",Qh),zi.stop()};function Ce(_){_.preventDefault(),_r("WebGLRenderer: Context Lost."),D=!0}function be(){_r("WebGLRenderer: Context Restored."),D=!1;let _=At.autoReset,V=ge.enabled,Z=ge.autoUpdate,J=ge.needsUpdate,Q=ge.type;Re(),At.autoReset=_,ge.enabled=V,ge.autoUpdate=Z,ge.needsUpdate=J,ge.type=Q}function xe(_){We("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function He(_){let V=_.target;V.removeEventListener("dispose",He),Mt(V)}function Mt(_){Ht(_),Oe.remove(_)}function Ht(_){let V=Oe.get(_).programs;V!==void 0&&(V.forEach(function(Z){te.releaseProgram(Z)}),(_.isShaderMaterial||_.isNodeMaterial)&&te.releaseShaderCache(_))}this.renderBufferDirect=function(_,V,Z,J,Q,Me){V===null&&(V=Ze);let Fe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Se=np(_,V,Z,J,Q);le.setMaterial(J,Fe);let we=Z.index,ke=1;if(J.wireframe===!0){if(we=W.getWireframeAttribute(Z),we===void 0)return;ke=2}let Ke=Z.drawRange,rt=Z.attributes.position,Ve=Ke.start*ke,it=(Ke.start+Ke.count)*ke;Me!==null&&(Ve=Math.max(Ve,Me.start*ke),it=Math.min(it,(Me.start+Me.count)*ke)),we!==null?(Ve=Math.max(Ve,0),it=Math.min(it,we.count)):rt!=null&&(Ve=Math.max(Ve,0),it=Math.min(it,rt.count));let It=it-Ve;if(It<0||It===1/0)return;se.setup(Q,J,Se,Z,we);let St,yt=L;if(we!==null&&(St=E.get(we),yt=H,yt.setIndex(St)),Q.isMesh)J.wireframe===!0?(le.setLineWidth(J.wireframeLinewidth*ct()),yt.setMode(B.LINES)):yt.setMode(B.TRIANGLES);else if(Q.isLine){let Jt=J.linewidth;Jt===void 0&&(Jt=1),le.setLineWidth(Jt*ct()),Q.isLineSegments?yt.setMode(B.LINES):Q.isLineLoop?yt.setMode(B.LINE_LOOP):yt.setMode(B.LINE_STRIP)}else Q.isPoints?yt.setMode(B.POINTS):Q.isSprite&&yt.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if($e.get("WEBGL_multi_draw"))yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Jt=Q._multiDrawStarts,Ne=Q._multiDrawCounts,en=Q._multiDrawCount,mt=we?E.get(we).bytesPerElement:1,Gi=Oe.get(J).currentProgram.getUniforms();for(let Qt=0;Qt<en;Qt++)Gi.setValue(B,"_gl_DrawID",Qt),yt.render(Jt[Qt]/mt,Ne[Qt])}else if(Q.isInstancedMesh)yt.renderInstances(Ve,It,Q.count);else if(Z.isInstancedBufferGeometry){let Jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,Jt);yt.renderInstances(Ve,It,Ne)}else yt.render(Ve,It)};function ur(_,V,Z,J){N!==null&&_.isNodeMaterial&&N.setObject(J,_),de===!0&&ee.setState(_,Z,!1),_.transparent===!0&&_.side===Wt&&_.forceSinglePass===!1?(_.side=Gt,_.needsUpdate=!0,fr(_,V,J),_.side=Cn,_.needsUpdate=!0,fr(_,V,J),_.side=Wt):fr(_,V,J)}this.compile=function(_,V,Z=null){Z===null&&(Z=_),N!==null&&N.renderStart(_,V,Z),S=$.get(Z),S.init(V),A.push(S),Z.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),_!==Z&&_.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Te=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Te),de===!0&&ee.setGlobalState(this.clippingPlanes,V),N!==null&&ge.render(S.state.shadowsArray,Z,V);let J=new Set;return _.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Me=Q.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let Se=Me[Fe];ur(Se,Z,V,Q),J.add(Se)}else ur(Me,Z,V,Q),J.add(Me)}),S=A.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(_,V,Z=null){let J=this.compile(_,V,Z);return new Promise(Q=>{function Me(){if(J.forEach(function(Fe){let we=Oe.get(Fe).currentProgram;(we===void 0||we.isReady())&&J.delete(Fe)}),J.size===0){Q(_);return}setTimeout(Me,10)}$e.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ms=null;function ba(_){ms&&ms(_)}function dr(){zi.stop()}function Qh(){zi.start()}let zi=new Zd;zi.setAnimationLoop(ba),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(_){ms=_,j.setAnimationLoop(_),_===null?zi.stop():zi.start()},j.addEventListener("sessionstart",dr),j.addEventListener("sessionend",Qh),this.render=function(_,V){if(V!==void 0&&V.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(_,V);let Z=j.enabled===!0&&j.isPresenting===!0,J=C!==null&&(X===null||Z)&&C.begin(R,X);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(V),V=j.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,V,X),S=$.get(_,A.length),S.init(V),S.state.textureUnits=Ge.getTextureUnits(),A.push(S),ue.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?me.setFromArrayCamera(V):ie.setFromProjectionMatrix(ue,gn,V.reversedDepth),Te=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Te),T=ve.get(_,g.length),T.init(),g.push(T),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&Jc(Fe,V,-1/0,R.sortObjects)}Jc(_,V,0,R.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Ue,pt),Le=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Le&&qe.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),de===!0&&ee.beginShadows();let Q=S.state.shadowsArray;if(ge.render(Q,_,V),de===!0&&ee.endShadows(),(J&&C.hasRenderPass())===!1){let Fe=T.opaque,Se=T.transmissive;if(S.setupLights(),V.isArrayCamera){let we=V.cameras;if(Se.length>0)for(let ke=0,Ke=we.length;ke<Ke;ke++){let rt=we[ke];Zh(Fe,Se,_,rt)}Le&&qe.render(_);for(let ke=0,Ke=we.length;ke<Ke;ke++){let rt=we[ke];Xh(T,_,rt,rt.viewport)}}else Se.length>0&&Zh(Fe,Se,_,V),Le&&qe.render(_),Xh(T,_,V)}X!==null&&U===0&&(Ge.updateMultisampleRenderTarget(X),Ge.updateRenderTargetMipmap(X)),J&&C.end(R),_.isScene===!0&&_.onAfterRender(R,_,V),se.resetDefaultState(),G=-1,K=null,A.pop(),A.length>0?(S=A[A.length-1],Ge.setTextureUnits(S.state.textureUnits),de===!0&&ee.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,N!==null&&N.renderEnd()};function Jc(_,V,Z,J){if(_.visible===!1)return;if(_.layers.test(V.layers)){if(_.isGroup)Z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(V);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let Fe=V.isArrayCamera?me:ie;if(!_.frustumCulled||_.intersectsFrustum(Fe)){J&&Be.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ue);let Se=ae.update(_),we=_.material;we.visible&&T.push(_,Se,we,Z,Be.z,null,V)}}else if(_.isMesh||_.isLine||_.isPoints){let Fe=V.isArrayCamera?me:ie;if(!_.frustumCulled||_.intersectsFrustum(Fe)){let Se=ae.update(_),we=_.material;if(J&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Be.copy(_.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Be.copy(Se.boundingSphere.center)),Be.applyMatrix4(_.matrixWorld).applyMatrix4(ue)),Array.isArray(we)){let ke=Se.groups;for(let Ke=0,rt=ke.length;Ke<rt;Ke++){let Ve=ke[Ke],it=we[Ve.materialIndex];it&&it.visible&&T.push(_,Se,it,Z,Be.z,Ve,V)}}else we.visible&&T.push(_,Se,we,Z,Be.z,null,V)}}}let Me=_.children;for(let Fe=0,Se=Me.length;Fe<Se;Fe++)Jc(Me[Fe],V,Z,J)}function Xh(_,V,Z,J){let{opaque:Q,transmissive:Me,transparent:Fe}=_;S.setupLightsView(Z),de===!0&&ee.setGlobalState(R.clippingPlanes,Z),J&&le.viewport(oe.copy(J)),Q.length>0&&Ea(Q,V,Z),Me.length>0&&Ea(Me,V,Z),Fe.length>0&&Ea(Fe,V,Z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Zh(_,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let Ve=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new xt(1,1,{generateMipmaps:!0,type:Ve?Nt:on,minFilter:In,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Me=S.state.transmissionRenderTarget[J.id],Fe=J.viewport||oe;Me.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),we=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Y),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Le&&qe.render(Z);let Ke=R.toneMapping;R.toneMapping=Jn;let rt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),de===!0&&ee.setGlobalState(R.clippingPlanes,J),Ea(_,Z,J),Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let it=0,It=V.length;it<It;it++){let St=V[it],{object:yt,geometry:Jt,material:Ne,group:en}=St;if(Ne.side===Wt&&yt.layers.test(J.layers)){let mt=Ne.side;Ne.side=Gt,Ne.needsUpdate=!0,Kh(yt,Z,J,Jt,Ne,en),Ne.side=mt,Ne.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me))}R.setRenderTarget(Se,we,ke),R.setClearColor(Y,he),rt!==void 0&&(J.viewport=rt),R.toneMapping=Ke}function Ea(_,V,Z){let J=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,Me=_.length;Q<Me;Q++){let Fe=_[Q],{object:Se,geometry:we,group:ke}=Fe,Ke=Fe.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),Se.layers.test(Z.layers)&&Kh(Se,V,Z,we,Ke,ke)}}function Kh(_,V,Z,J,Q,Me){N!==null&&Q.isNodeMaterial&&N.setObject(_,Q),_.onBeforeRender(R,V,Z,J,Q,Me),_.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Q.onBeforeRender(R,V,Z,J,_,Me),Q.transparent===!0&&Q.side===Wt&&Q.forceSinglePass===!1?(Q.side=Gt,Q.needsUpdate=!0,R.renderBufferDirect(Z,V,J,Q,_,Me),Q.side=Cn,Q.needsUpdate=!0,R.renderBufferDirect(Z,V,J,Q,_,Me),Q.side=Wt):R.renderBufferDirect(Z,V,J,Q,_,Me),_.onAfterRender(R,V,Z,J,Q,Me)}function jh(_){let V=0;for(let Z of _)Z.texture!==null&&V++;return V}function fr(_,V,Z){V.isScene!==!0&&(V=Ze);let J=Oe.get(_),Q=S.state.lights,Me=S.state.shadowsArray,Fe=Q.state.version,Se=te.getParameters(_,Q.state,Me,V,Z,S.state.lightProbeGridArray),we=te.getProgramCacheKey(Se),ke=J.programs;J.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;let Ke=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;J.envMap=I.get(_.envMap||J.environment,Ke),J.envMapRotation=J.environment!==null&&_.envMap===null?V.environmentRotation:_.envMapRotation,ke===void 0&&(_.addEventListener("dispose",He),ke=new Map,J.programs=ke,J.programVariants=new Map);let rt=ke.get(we);if(rt!==void 0){if(J.currentProgram===rt&&J.lightsStateVersion===Fe)return eu(_,Se),rt}else Se.uniforms=te.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,Z,Se),_.onBeforeCompile(Se,R),rt=te.acquireProgram(Se,we),ke.set(we,rt),J.uniforms=Se.uniforms;let Ve=J.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),eu(_,Se),J.needsLights=sp(_),J.lightsStateVersion=Fe,J.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.sunLights.value=Q.state.sun,Ve.sunLightShadows.value=Q.state.sunShadow,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ve.sunShadowCascade.value=Q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=jh(S.state.lightProbeGridArray),J.currentProgram=rt,J.uniformsList=null,rt}function tp(_,V,Z,J,Q){let Me=Oe.get(_),Fe=Me.currentProgram.id+","+J+","+Q,Se=Me.programVariants.get(Fe);return Se===void 0?(Se=fr(_,V,Z),Me.programVariants.set(Fe,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=J,Me.toneMapping=Q),Se}function $h(_){if(_.uniformsList===null){let V=_.currentProgram.getUniforms();_.uniformsList=js.seqWithValue(V.seq,_.uniforms)}return _.uniformsList}function eu(_,V){let Z=Oe.get(_);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function np(_,V,Z,J,Q){V.isScene!==!0&&(V=Ze),Ge.resetTextureUnits();let Me=V.fog,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,Se=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:at.workingColorSpace,we=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ke=I.get(J.envMap||Fe,we),Ke=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,rt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,It=!!Z.morphAttributes.color,St=Jn;J.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(St=R.toneMapping);let yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Jt=yt!==void 0?yt.length:0,Ne=Oe.get(J),en=S.state.lights;if(de===!0&&(Te===!0||_!==K)){let Et=_===K&&J.id===G;ee.setState(J,_,Et)}let mt=!1,Gi=!1;J.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==en.state.version||Q.isBatchedMesh&&Ne.batching===!1||!Q.isBatchedMesh&&Ne.batching===!0||Q.isBatchedMesh&&Ne.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ne.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ne.instancing===!1||!Q.isInstancedMesh&&Ne.instancing===!0||Q.isSkinnedMesh&&Ne.skinning===!1||!Q.isSkinnedMesh&&Ne.skinning===!0||Q.isInstancedMesh&&Ne.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ne.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ne.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ne.instancingMorph===!1&&Q.morphTexture!==null||Ne.envMap!==ke||J.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Ke||Ne.vertexTangents!==rt||Ne.morphTargets!==Ve||Ne.morphNormals!==it||Ne.morphColors!==It||Ne.morphTargetsCount!==Jt||Ne.numLightProbeGrids!==jh(S.state.lightProbeGridArray)?mt=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==St)&&(Gi=!0):(mt=!0,Ne.__version=J.version);let Qt=Ne.currentProgram;(mt===!0||Gi===!0)&&(Qt=Gi===!0?tp(J,V,Q,Se,St):fr(J,V,Q),N&&J.isNodeMaterial&&N.onUpdateProgram(J,Qt,Ne));let _a=!1,xi=!1,Hi=!1,dt=Qt.getUniforms(),Ot=Ne.uniforms;if(le.useProgram(Qt.program)&&(_a=!0,xi=!0,Hi=!0),J.id!==G&&(G=J.id,xi=!0),_a||K!==_){le.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),dt.setValue(B,"projectionMatrix",_.projectionMatrix),dt.setValue(B,"viewMatrix",_.matrixWorldInverse);let Ut=dt.map.cameraPosition;Ut!==void 0&&Ut.setValue(B,Xe.setFromMatrixPosition(_.matrixWorld)),ht.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&dt.setValue(B,"isOrthographic",_.isOrthographicCamera===!0),K!==_&&(K=_,xi=!0,Hi=!0)}if(Ne.needsLights&&(en.state.sunShadowMap.length>0&&dt.setValue(B,"sunShadowMap",en.state.sunShadowMap,Ge),en.state.directionalShadowMap.length>0&&dt.setValue(B,"directionalShadowMap",en.state.directionalShadowMap,Ge),en.state.spotShadowMap.length>0&&dt.setValue(B,"spotShadowMap",en.state.spotShadowMap,Ge),en.state.pointShadowMap.length>0&&dt.setValue(B,"pointShadowMap",en.state.pointShadowMap,Ge)),Q.isSkinnedMesh){dt.setOptional(B,Q,"bindMatrix"),dt.setOptional(B,Q,"bindMatrixInverse");let Et=Q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),dt.setValue(B,"boneTexture",Et.boneTexture,Ge))}Q.isBatchedMesh&&(dt.setOptional(B,Q,"batchingTexture"),dt.setValue(B,"batchingTexture",Q._matricesTexture,Ge),dt.setOptional(B,Q,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",Q._indirectTexture,Ge),dt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",Q._colorsTexture,Ge));let Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&b.update(Q,Z,Qt),(xi||Ne.receiveShadow!==Q.receiveShadow)&&(Ne.receiveShadow=Q.receiveShadow,dt.setValue(B,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(Ot.envMapIntensity.value=V.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=iA()),xi){if(dt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&ip(Ot,Hi),Me&&J.fog===!0&&pe.refreshFogUniforms(Ot,Me),pe.refreshMaterialUniforms(Ot,J,fe,Pe,S.state.transmissionRenderTarget[_.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Et=M,Ut=0;for(let Nn of S.state.lightProbeGridArray)Nn.texture!==null&&(Et.textures[Ut]=Nn.texture,Et.min[Ut]=Nn.boundingBox.min,Et.max[Ut]=Nn.boundingBox.max,Et.resolution[Ut]=Nn.resolution,Et.intensity[Ut]=Nn.intensity,Ut++);for(let Nn in Et)Et[Nn].length=Ut;Ot.probesSH.value=Et.textures,Ot.probesMin.value=Et.min,Ot.probesMax.value=Et.max,Ot.probesResolution.value=Et.resolution,Ot.probesIntensity.value=Et.intensity}js.upload(B,$h(Ne),Ot,Ge)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(js.upload(B,$h(Ne),Ot,Ge),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&dt.setValue(B,"center",Q.center),dt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),dt.setValue(B,"normalMatrix",Q.normalMatrix),dt.setValue(B,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Et=J.uniformsGroups;for(let Ut=0,Nn=Et.length;Ut<Nn;Ut++){let nu=Et[Ut];re.update(nu,Qt),re.bind(nu,Qt)}}return Qt}function ip(_,V){_.ambientLightColor.needsUpdate=V,_.sunLights.needsUpdate=V,_.sunLightShadows.needsUpdate=V,_.directionalLights.needsUpdate=V,_.directionalLightShadows.needsUpdate=V,_.pointLights.needsUpdate=V,_.pointLightShadows.needsUpdate=V,_.spotLights.needsUpdate=V,_.spotLightShadows.needsUpdate=V,_.rectAreaLights.needsUpdate=V,_.hemisphereLights.needsUpdate=V}function sp(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(_,V,Z){let J=Oe.get(_);J.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Oe.get(_.texture).__webglTexture=V,Oe.get(_.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,V){let Z=Oe.get(_);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(_,V=0,Z=0){X=_,k=V,U=Z;let J=null,Q=!1,Me=!1;if(_){let Se=Oe.get(_);if(Se.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),oe.copy(_.viewport),ye.copy(_.scissor),De=_.scissorTest,le.viewport(oe),le.scissor(ye),le.setScissorTest(De),G=-1;return}else if(Se.__webglFramebuffer===void 0)Ge.setupRenderTarget(_);else if(Se.__hasExternalTextures)Ge.rebindTextures(_,Oe.get(_.texture).__webglTexture,Oe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ke=_.depthTexture;if(Se.__boundDepthTexture!==Ke){if(Ke!==null&&Oe.has(Ke)&&(_.width!==Ke.image.width||_.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(_)}}let we=_.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Me=!0);let ke=Oe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ke[V])?J=ke[V][Z]:J=ke[V],Q=!0):_.samples>0&&Ge.useMultisampledRTT(_)===!1?J=Oe.get(_).__webglMultisampledFramebuffer:Array.isArray(ke)?J=ke[Z]:J=ke,oe.copy(_.viewport),ye.copy(_.scissor),De=_.scissorTest}else oe.copy(Ie).multiplyScalar(fe).round(),ye.copy(Qe).multiplyScalar(fe).round(),De=st;if(Z!==0&&(J=q),le.bindFramebuffer(B.FRAMEBUFFER,J)&&le.drawBuffers(_,J),le.viewport(oe),le.scissor(ye),le.setScissorTest(De),Q){let Se=Oe.get(_.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,Z)}else if(Me){let Se=V;for(let we=0;we<_.textures.length;we++){let ke=Oe.get(_.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,ke.__webglTexture,Z,Se)}}else if(_!==null&&Z!==0){let Se=Oe.get(_.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,Z)}G=-1};function tu(_){let V=Oe.get(_);return(V.__readFormat!==_.format||V.__readType!==_.type)&&(V.__readFormat=_.format,V.__readType=_.type,V.__formatReadable=ht.textureFormatReadable(_.format),V.__typeReadable=ht.textureTypeReadable(_.type)),V}this.readRenderTargetPixels=function(_,V,Z,J,Q,Me,Fe,Se=0){if(!(_&&_.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Fe!==void 0&&(we=we[Fe]),Array.isArray(we)&&(we=we[0]),we){let ke=le.getBoundFramebuffer(B.READ_FRAMEBUFFER);le.bindFramebuffer(B.READ_FRAMEBUFFER,we);try{let Ke=_.textures[Se],rt=Ke.format,Ve=Ke.type;_.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let it=tu(Ke);if(it.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=_.width-J&&Z>=0&&Z<=_.height-Q&&B.readPixels(V,Z,J,Q,ne.convert(rt),ne.convert(Ve),Me)}finally{le.bindFramebuffer(B.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(_,V,Z,J,Q,Me,Fe,Se=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Fe!==void 0&&(we=we[Fe]),Array.isArray(we)&&(we=we[0]),we)if(V>=0&&V<=_.width-J&&Z>=0&&Z<=_.height-Q){let ke=le.getBoundFramebuffer(B.READ_FRAMEBUFFER);le.bindFramebuffer(B.READ_FRAMEBUFFER,we);let Ke=_.textures[Se],rt=Ke.format,Ve=Ke.type;_.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let it=tu(Ke);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(V,Z,J,Q,ne.convert(rt),ne.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(B.READ_FRAMEBUFFER,ke);let St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xd(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(It),B.deleteSync(St),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,V=null,Z=0){let J=Math.pow(2,-Z),Q=Math.floor(_.image.width*J),Me=Math.floor(_.image.height*J),Fe=V!==null?V.x:0,Se=V!==null?V.y:0;Ge.setTexture2D(_,0),le.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Fe,Se,Q,Me),le.unbindTexture()},this.copyTextureToTexture=function(_,V,Z=null,J=null,Q=0,Me=0){let Fe,Se,we,ke,Ke,rt,Ve,it,It,St=_.isCompressedTexture?_.mipmaps[Me]:_.image;if(Z!==null)Fe=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,ke=Z.min.x,Ke=Z.min.y,rt=Z.isBox3?Z.min.z:0;else{let dt=Math.pow(2,-Q);Fe=Math.floor(_.width*dt),Se=Math.floor(_.height*dt),_.isDataArrayTexture?we=St.depth:_.isData3DTexture?we=Math.floor(St.depth*dt):we=1,ke=0,Ke=0,rt=0}J!==null?(Ve=J.x,it=J.y,It=J.z):(Ve=0,it=0,It=0);let yt=ne.convert(V.format),Jt=ne.convert(V.type),Ne;V.isData3DTexture?(Ge.setTexture3D(V,0),Ne=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ge.setTexture2DArray(V,0),Ne=B.TEXTURE_2D_ARRAY):(Ge.setTexture2D(V,0),Ne=B.TEXTURE_2D),le.activeTexture(B.TEXTURE0),le.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),le.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),le.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let en=le.getParameter(B.UNPACK_ROW_LENGTH),mt=le.getParameter(B.UNPACK_IMAGE_HEIGHT),Gi=le.getParameter(B.UNPACK_SKIP_PIXELS),Qt=le.getParameter(B.UNPACK_SKIP_ROWS),_a=le.getParameter(B.UNPACK_SKIP_IMAGES);le.pixelStorei(B.UNPACK_ROW_LENGTH,St.width),le.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St.height),le.pixelStorei(B.UNPACK_SKIP_PIXELS,ke),le.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),le.pixelStorei(B.UNPACK_SKIP_IMAGES,rt);let xi=_.isDataArrayTexture||_.isData3DTexture,Hi=V.isDataArrayTexture||V.isData3DTexture;if(_.isDepthTexture){let dt=Oe.get(_),Ot=Oe.get(V),Mn=Oe.get(dt.__renderTarget),Et=Oe.get(Ot.__renderTarget);le.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ut=0;Ut<we;Ut++)xi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(_).__webglTexture,Q,rt+Ut),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(V).__webglTexture,Me,It+Ut)),B.blitFramebuffer(ke,Ke,ke+Fe,Ke+Se,Ve,it,Ve+Fe,it+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);le.bindFramebuffer(B.READ_FRAMEBUFFER,null),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||_.isRenderTargetTexture||Oe.has(_)){let dt=Oe.get(_),Ot=Oe.get(V);le.bindFramebuffer(B.READ_FRAMEBUFFER,O),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Mn=0;Mn<we;Mn++)xi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,Q,rt+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,Q),Hi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,Me,It+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,Me),Q!==0?B.blitFramebuffer(ke,Ke,ke+Fe,Ke+Se,Ve,it,Ve+Fe,it+Se,B.COLOR_BUFFER_BIT,B.NEAREST):Hi?B.copyTexSubImage3D(Ne,Me,Ve,it,It+Mn,ke,Ke,Fe,Se):B.copyTexSubImage2D(Ne,Me,Ve,it,ke,Ke,Fe,Se);le.bindFramebuffer(B.READ_FRAMEBUFFER,null),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Hi?_.isDataTexture||_.isData3DTexture?B.texSubImage3D(Ne,Me,Ve,it,It,Fe,Se,we,yt,Jt,St.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Ne,Me,Ve,it,It,St.width,St.height,we,yt,St.data):B.texSubImage3D(Ne,Me,Ve,it,It,Fe,Se,we,yt,Jt,St):_.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,Ve,it,Fe,Se,yt,Jt,St.data):_.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,Ve,it,St.width,St.height,yt,St.data):B.texSubImage2D(B.TEXTURE_2D,Me,Ve,it,Fe,Se,yt,Jt,St);le.pixelStorei(B.UNPACK_ROW_LENGTH,en),le.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),le.pixelStorei(B.UNPACK_SKIP_PIXELS,Gi),le.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),le.pixelStorei(B.UNPACK_SKIP_IMAGES,_a),Me===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap(Ne),le.unbindTexture()},this.initRenderTarget=function(_){Oe.get(_).__webglFramebuffer===void 0&&Ge.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ge.setTextureCube(_,0):_.isData3DTexture?Ge.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ge.setTexture2DArray(_,0):Ge.setTexture2D(_,0),le.unbindTexture()},this.resetState=function(){k=0,U=0,X=null,le.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var cf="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7f///Uiff/reixmSCImoRUT8bySPspluLMWokT8Jnh4mIgHAojYACtH8hKZECFEgEoqAA4meTR6gfRhP/+3/X/9tTt2pGiIeHZW1ctjDXi5K87BvjWSB0EwcENDkkXJNS3mRDBqcxKYo4AEO5SzXiWZP7Bj3ob5pp48GiKfzlW9DXo01Nd0NpNo+hn7t+3///6t//6aB5v48KygOlV5mIqKgBwP8FCWIJktBATzMrnTfE54dhMjjw5eMww3/V/+U7L2rooIgf6f///+znygBWHiWdEssFoA88+IElW3lT4VExP/7cGQKAAIHWFv5ITxARGrbrTAleMidR4vnmEzYzIZwtPYYEqh3qTyPHsiQKqX5wsiyspOyr///vf/q9v0m//////b//z0QVhw0fVBYhccG7lyWWyiQNtgBaAIPgkHheD5wS0I/iLh88fMNgdgNv/wJdn/+rKLu7amVrvU+Z/tlb7t9zfv///////5LsdBABSn6HQUAzWKeIZ2f/XcBHH1TBcR1rikY7DsP9mYyErDKW7VuXKvhjstDiGfCr17otVRGT/r+n35KNdRH/////////+pFEA4y/9rKPfXbfgcS2gEOM/QpMx4SEo6J8DNubwqbltoxjv0VhH5cyZUPyx+r6O3BnZTSR///89yKKgWHqIZmf/3bAr+BoyG2qkN4cyF5KFXqMeZbNyPLSvEhBDJylqUvuCkzHVv/+3JkFYAChFdheekrVifhfB0wAmGKTWF5p5jtEKQFsDz3jC59c3XqjBM1lS+nplayX6neqNRaJ0Rz/9l//////9D1HBP6lD4+ZTbfDYABwIAAVTm7wXEogobaEkJJ1FudQ7m//8rAedNPcWNn/+ssswtb/pJba7IgswCJRkJ/RWJFKmeqlAcKdGJF6kTMqs2HotOYa8geRqnvuru33nGECVz+cfOWjoz/+7VRqok9eZ//v//////QzQdCzHPzjQASA3SglZmeWdQAojQAKh8W6DEQlEMWJmXRzjiKkFWWiBbv/6//oQM/nDqWyyYvX62uWtRtCXceOgYwR2URni1uLExSGiivnvczFyOqzFEjmWYvvv3QWRv/17//bub5ev/9yK////T//qm5WSYahM38kRxi+MQli+nFCv/7cGQmgBJvWV5pIm12J+E8Lz2IQYoVYYfmILFYl4Rs9MYwAhqPEREM4AABQwAZQDEBKMZjE1Q1Al5XyYLQgVlmSxH///+FH//1PR+pWd5h1dl312oFIBOLzSQMHk5uNRYLMkUkH28u91JcTDd3iyfckjLmuG/7tr2+2B4xuKn/9VJILsnVDu9CGaTX/////////toZ/hMSI4cyLsMgtyOMAcAA+BUYmJNBq4LyeyygomkhZOFq/yv/////////4qARE+o7f/7SWySQAuOc4VEhrg4F4J0N03W9TqI3fBiXQ6FbiDp7OrRQ4cZ5uWb/l/ujwbKZhkJyWkDFy6lSkKsFQsFt0Elgv///WLLFT1LxO0GAkGgAAAG9KiURxGwkcfQxQs9KCzwqIgZdP4ycf/////////+LBwD/+3JkOoAydCHe6C8YdCgg+pdl6QKKIWV7pgxREJ8FqmGXpFCg0Zf7pZZa5IAt22oYRDmEwHScbH5OKEB45VqjsbJFAMIgpEteKpdhVR/IEZR9VHbpcnCNzhzPtk3hm6roxQrI2ur+i//////7aglGEB+txdnGKA9lJr1AhZDV2ROUEZCDUR7HGARVeu310Wql1Sc//+K/////////85WW/fa221yQAuLDajLRgVz1KWQzEThKJw+HJoscocnNd2yIEkNmDLN1S9b2XUggKp8v+OMv70spDKX/Y62/fMb//////7UUFD34WHx7jAAAoAAQME2vlBD6UeEtuVvzv6/vf+3/6BkBYlDRo5///////1FybdrZHLpYwBfqSXRs8ORBOBEZMojNBf5FR+vUZZeikOFiEX4UQmday//7cGRNgBJhWF9phiwkJmUa92AHeomJY3emBPLQlpAwNPYINgPgJi5rnHLPa6OpzTftWcz//To3///////+tlOVyPxWEQIlHd33/wFAzHEP8aCSBM+YCQqHp1G4wcO/0t/+3X///1cCCjkATPJKSt+tst/llACVBbpx6aJgMEspuk6Bg8RrHNSWvYmzXm6Na52jiuoqruuPn+YFgTHpS0dEJlfS//b9u0jspP0qlf//////9XFH2qUhQAI2zpygcABMEIoeg2LmhkPZ6TH+FqCkU1u223////1QBAmRaFYou7d3+t1tAA9Gl1jozfSl8/Ph3SGjyPoUlRjxZ9lxM6f2ektUVo44WCB2Mo2+8aw8zLfUXDBt/9c9sfojNZM59P7/7///////2mEBHD/pCgwvWa3bgWBnNNb/+3JkZYIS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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//twZHUP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cmR0j/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//twZHUP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cmR0j/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",lf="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rb/7v8Jfxc9///8qLqsRCsy61OSA/K+lKJqjeUo3C+GGXdVN7BTUKVhiyKVsq5S6pbHq45XDMVtcrjAwuiuf/1hAdpthmTuuDHmZU/jKyPcq2r2tIV4zfy93q9P9f///O6PHezlpfoelHCiDIOKDclsilABAYBVyAw+AUHwqgI7GrCiQvUtL/IulDLO//t/o///8UihpL2+901lTkYG/bLktsJdx1m21I0mxfCFIvx25UnNJJFTB0CajDPvPNvGd9+61CX18d///ky4Onu9qW9M7qURpio6uZ0UWrVbXlfQk4xFf/7Sf////95pwb//b52BFkjI7xEvEO4oYAAAtiGtphikmiPEiCYIQwnu6hM41bFL/+3BkyAADFmDb+YI88iYhW48xhgkMTYN754xXEJ4IbnT0jCpN25J/9////kBCntqvqi4fft2sASEawlF6Zoubxjxx1i6ODUrlDHTqgUzKuGLY+zaJlu5okehtWrHHZiyNr54++eQIiP1d18NNkqd13FI7O6LP3++c2x7Ke//6dv////mS7KcWEoeDBdD2Z50fMn5ehcebwJniJdYdzukXzNMk4HEchPmEliroJO5IJYHhght//6QTEaoXp4u5mH/6lqAYxxceLaNNxjiThEHgUBQbHI8ORVIEU48h1OY364MrYh8hqjQ0a9/bojDBK/qo+YYa7JRJg7NeyI/+va60Rmf/3///7f/RSWo+Jio+cxWcx9Qcr1ICgsO9YJVEeXZgAAAAz1gTAkBZEdTVHJBgFHqgGr+7ODwD//tyZMkAMvVfXmnmFGYopAxfPGJnzTF/b+eg8ciFhXD48ZlO//+MJP5C4kiYh3dW2slsC1zPu2GPOOChlgi9l+RGD4PAsF5ZBYdD7KerJehop7uw00kY5taXFrV9X9Ry1yC8fDt6h3DC7WSdXglIxVL37bIh6FuVkt/lrT8pf////ZEKVbXUGere64fSRVM29+9gEAQABBPx2XoJXDZIJJZZJwYjclhS4QKxAFm3fz7Wf/hAVuWuOMm5uXhf8ndALq8eKED1FwTSwmkYrlpUnJGiojTAiYesA8zohYCfucVnSByRS2jfqUFDkS778gNAWipzKq1T1OU2eanRNWW7qyXMz2X+5v///f//5o8TFrucZICk8dFzoatxsEsLrbdl221oAQAPgFiWDg4AsiE8RygSh+bQ0CxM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/JRSLSA1ISRWlf7Z/gRn/h/bd1iLn07v//LrE5GDql9LhkUiwOpGHWWBBtDWZ8KIFwXCUzOxAPD3k42Ih+1bExtDCEzVphjf6R+/9ek5TWOKkY4chcrmJWY1X/c/b//6p////913tp/3TYnk4w0XoN2SywWBAoAaBsSwrUIS8qMY8cyb2enVU5zKZ/sc7MVcyu6f//Dhxjv/b9XQAZJbvt7rJJW4224AQB+fu6P/+3Jk0oADEV3eaeZURidha9w8yUGLNXl7piBR2KuE8XzEmI7AkDiOUUQ5jsWQKiKkJeSwt4spQbG8GEO1UqNIExgFofnon1c1PGCR7NHVlZnznPhWItwUyILpK1wRNN3xmOdbqPCakSHWt9jisLthisVsx6MTA91EjRfiF4md4zD/+Pj53/G8tryX8mpf////////////jP/+deBl1Lnz28SfX+Lr8S+JHDElKa/7uW9/eD4V4oASozMzu7NCq2lzlbjgJAKe0jdFgio0xpmkUSriPx9Lo10fEL6yMSHngzVkU8SAEoBaD16xjGKfbuPaVrisaXr/96kiYj5QsNk22JUpHT62t5XDk63W16nI7fus72+pvOYmjo+eWEhZNMRA4HK/y3TR2f/61QAEEIEAMAAAAAukG3eOsf/7cGTWgALMXt5tPUAGLGQbnaYIAJRpk2+4x4AR0JevPx7wAmd40iK+URcviyTg534oUR0PYuX/GNFKhkIXKNbV/Djw/UZAS8ZYbv/4rUhw5xPEOIkM7//iziJFEhxBjNIojm///lEgpKF1IY0mh0jtLgC4T///wMiaAwQ8CAIAYkOaKHAyz0DFoAWPAYQqWxmRatJT7mJi1bAAjDggEAgDAIGAgAAAAWBDlUnw3AlFSsUkON0cAcF34DIqhe/hOHoXQt/4rE4iSEk/8F4QIskJy//iwRD4Xzl//zSUQQqkAipEd///0OnHLN///8hDuVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3JkkgAEJ1vPzkKAAlaqCr3IKAAAAAGkHAAAIAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==";var vh=.25,sA=5,Ye=null,hi=null,ga=null,Dn=null,Ln=null,os=null,da=null,sr=null,hf=0,cs=0,Sh=!1,xa=6.5,ir=null,lt={on:!0,count:0},rA=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer},va=i=>new Promise((e,t)=>Ye.decodeAudioData(rA(i),e,t));function vn(){try{if(!Ye){Ye=new(window.AudioContext||window.webkitAudioContext),hi=Ye.createGain(),hi.gain.value=.9;let i=Ye.createDynamicsCompressor();hi.connect(i),i.connect(Ye.destination),Promise.all([va(cf),va(lf)]).then(([e,t])=>{ga=e,Ln=Ye.createGain(),Ln.gain.value=0,os=Ye.createBiquadFilter(),os.type="lowpass",os.frequency.value=900,Dn=Ye.createBufferSource(),Dn.buffer=t,Dn.loop=!0,Dn.loopStart=vh,Dn.loopEnd=vh+sA,Dn.connect(os),os.connect(Ln),Ln.connect(hi),Dn.start(0,vh),da&&performance.now()-da.at<700&&Dc(da.pos),da=null}).catch(()=>{})}Ye.state==="suspended"&&Ye.resume()}catch{Ye=null}}function Dc(i=.5,e=1){if(!lt.on||!Ye)return;if(!ga){da={pos:i,at:performance.now()};return}let t=Ye.currentTime,n=Ye.createBufferSource(),s=Ye.createGain(),r=Ye.createStereoPanner?Ye.createStereoPanner():Ye.createGain();lt.count++,xa=0,sr&&(sr.gain.cancelScheduledValues(t),sr.gain.setTargetAtTime(0,t,.18)),n.buffer=ga,n.playbackRate.value=.94+.14*Math.max(0,Math.min(1,i)),s.gain.value=e,r.pan&&(r.pan.value=Math.max(-.5,Math.min(.5,i-.5))),n.connect(s),s.connect(r),r.connect(hi),n.start(t),sr=s}function ff(i,e=.5){Dc(i,e)}function pf(i,e){if(!lt.on||!Dn)return;let t=Ye.currentTime,n=Math.min(1,e/7);lt.count++,Ln.gain.cancelScheduledValues(t),Ln.gain.setTargetAtTime(.25+.75*n,t,.09),os.frequency.setTargetAtTime(700+12e3*n*n+1800*n,t,.12),Dn.playbackRate.setTargetAtTime(.86+.34*n,t,.15),Sh=!0,clearTimeout(hf),hf=setTimeout(mf,140)}function mf(){if(Sh=!1,Ln){let i=Ye.currentTime;Ln.gain.cancelScheduledValues(i),Ln.gain.setTargetAtTime(cs*aA,i,.35),os.frequency.setTargetAtTime(700,i,.4),Dn.playbackRate.setTargetAtTime(.86,i,.5)}}var aA=.2,oA=7.93;function gf(i,e){if(!Dn||Ye.state!=="running")return;let t=lt.on?Math.round(i*20)/20:0,n=Ye.currentTime;if(t!==cs&&(cs=t,Sh||mf(),ir&&ir.gain.setTargetAtTime(cs*.5,n,.3),!lt.on&&sr&&sr.gain.setTargetAtTime(0,n,.1)),!cs||(xa+=e)<oA)return;xa=0;let s=Ye.createBufferSource();ir=Ye.createGain(),ir.gain.value=cs*.5,s.buffer=ga,s.connect(ir),ir.connect(hi),s.start(n)}var cA=()=>({state:Ye&&Ye.state,ready:!!ga,hum:Ln&&+Ln.gain.value.toFixed(3),base:cs,clock:+xa.toFixed(1)});document.addEventListener("visibilitychange",()=>{Ye&&(document.hidden?Ye.suspend():lt.on&&Ye.resume())});lt.meter=cA;var Li=null,yh=null,uf=!1,fa=null,Yt=()=>!!Ye&&Ye.state==="running";function bh(){if(uf||!Ye)return;uf=!0;let i=document.createElement("script");i.src="/static/design/js/stage-sounds.js?v=1",document.head.append(i),i.onload=()=>va(window.STAGE_SOUNDS.mp3).then(e=>{yh=e,fa&&performance.now()-fa[2]<1500&&rr(fa[0],fa[1])}).catch(()=>{})}function rr(i,e=1){if(!lt.on||!Yt())return;if(!yh)return fa=[i,e,performance.now()],bh();let t=Ye.currentTime,[n,s]=window.STAGE_SOUNDS.at[i];Li&&Li.gain.setTargetAtTime(0,t,.22);let r=Ye.createBufferSource();Li=Ye.createGain(),Li.gain.value=e,r.buffer=yh,r.connect(Li),Li.connect(hi),r.start(t,n,s+.1),(lt.stages=lt.stages||[]).push(i)}function xf(){Li&&Ye&&Li.gain.setTargetAtTime(0,Ye.currentTime,.08)}var Mh=null,df=!1,pa=null,Ah={};function Eh(){if(df||!Ye)return;df=!0;let i=document.createElement("script");i.src="/static/design/js/drive-sounds.js?v=1",document.head.append(i),i.onload=()=>va(window.DRIVE_SOUNDS.mp3).then(e=>{Mh=e,pa&&performance.now()-pa[3]<1200&&Ui(...pa),pa=null}).catch(()=>{})}function Ui(i,e,t=1){if(!lt.on||!Yt())return;if(!Mh)return pa=[i,e,t,performance.now()],Eh();let n=Ye.currentTime,[s,r]=window.DRIVE_SOUNDS.at[e],a=Ye.createBufferSource(),o=Ye.createGain();Ah[i]&&Ah[i].gain.setTargetAtTime(0,n,.15),Ah[i]=o,o.gain.value=t,a.buffer=Mh,a.connect(o),o.connect(hi),a.start(n,s,r+.05),(lt.drives=lt.drives||[]).push(e)}var Pc=null,ma=null;function vf(){if(vn(),!Ye)return;let i=document.createElement("script");i.src="/static/design/js/opening-sound.js?v=1",document.head.append(i),i.onload=()=>va(window.OPENING_SOUND.mp3).then(e=>{Pc=e}).catch(()=>{})}var Aa=()=>!!Pc;function _h(i,e=0,t=1){if(!lt.on||!Pc||!Yt())return 0;let n=Ye.currentTime+.01,[s,r]=window.OPENING_SOUND.at[i],a=Ye.createBufferSource(),o=Ye.createGain();return ma&&ma.gain.setTargetAtTime(0,n,.05),ma=o,a.buffer=Pc,a.connect(o),o.connect(hi),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(t,n+.06),a.start(n,s+e,r-e),(lt.opening=lt.opening||[]).push(i+"@"+e.toFixed(2)),xa=-2,n-e}var Af=()=>Ye?Ye.currentTime:0,yf=()=>{ma&&Ye&&ma.gain.setTargetAtTime(0,Ye.currentTime,.08)};var ui=(()=>{let e=Math.fround,t=l=>l-Math.floor(l),n=new Uint8Array(64**3),s=l=>e(e(t(e(e(l*e(.3183099))+e(.1))))*17),r=Array.from({length:64},(l,u)=>s(u<32?u:u-64));for(let l=0,u=0;l<64;l++)for(let h=0;h<64;h++)for(let d=0;d<64;d++)n[u++]=t(e(e(e(r[d]*r[h])*r[l])*e(r[d]+r[h]+r[l])))*255;let a=new Uint8Array(64**3*4),o=(l,u,h,d)=>n[((h+d&63)*64+(u+d&63))*64+(l+d&63)];for(let l=0,u=0;l<64;l++)for(let h=0;h<64;h++)for(let d=0;d<64;d++)for(let f of[0,7,13,20])a[u++]=o(d,h,l,f);let c=new Bs(a,64,64,64);return c.minFilter=c.magFilter=Ft,c.wrapS=c.wrapT=c.wrapR=Ds,c.unpackAlignment=1,c.needsUpdate=!0,{value:c}})(),ls=`
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
uniform highp sampler3D nz;
vec4 n4(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(nz,(i+f+.5)/64.);}
float n3(vec3 x){return n4(x).r;}
// studio lights: a few soft boxes in a black room
float box(vec3 d,vec3 c,float a,float b){return smoothstep(a,b,dot(d,normalize(c)));}
float strip(vec3 d,vec3 n,float w,float s){return smoothstep(w+s,w,abs(dot(d,normalize(n))));}
vec3 room(vec3 d){vec3 c=vec3(0.);
 c+=vec3(1.,.42,.12)*2.6*box(d,vec3(-.35,.9,.35),.62,.9);
 c+=vec3(.42,.12,1.)*2.4*box(d,vec3(-1.,-.1,.25),.55,.92);
 c+=vec3(.1,.95,.82)*2.*box(d,vec3(1.,-.35,.3),.6,.93);
 c+=vec3(1.,.25,.75)*1.5*box(d,vec3(.1,-1.,.3),.6,.95);
 c+=vec3(.2,.45,1.)*1.6*box(d,vec3(.5,.35,-.9),.55,.95);
 return c;}
vec3 glint(vec3 d){return vec3(1.,.93,.98)*(3.2*strip(d,vec3(.55,.75,-.12),.025,.06)*box(d,vec3(-.3,.3,1.),.1,.6)+2.6*box(d,vec3(-.45,.75,.6),.955,.975)+2.2*box(d,vec3(.8,.35,.5),.965,.985));}
`,lA=`
vec3 tint(vec3 p){float a=atan(p.y,p.x);vec3 c=vec3(.95,.25,.95);
 c=mix(c,vec3(1.,.45,.13),smoothstep(1.05,.15,abs(a-1.9)));
 c=mix(c,vec3(.42,.16,1.),smoothstep(1.3,.1,min(abs(a-3.3),abs(a+2.98))));
 c=mix(c,vec3(.12,.9,.82),smoothstep(.85,.1,abs(a+.42)));
 c=mix(c,vec3(.45,.35,1.),smoothstep(.6,0.,abs(a-.75)));return c*c;}
`,wh=`varying vec3 vN,vP;varying vec2 vU;varying vec3 vO;attribute vec2 q;attribute vec3 aC;attribute vec4 aR;uniform float born,sway,side;
vec3 spinV(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec3 n=mat3(modelMatrix)*normal;vU=q;vO=vec3(0.,0.,1.);
 if(born<1.){vec3 c=(modelMatrix*vec4(aC,1.)).xyz,ax=normalize(aR.xyz+vec3(.001,.002,.003));
  float late=.68*(.5+.5*cos(atan(c.y,c.x)-2.2))+.32*aR.w,x=born*1.5-late*.5,k=clamp(x,0.,1.),e=1.-k;e=e*e*e*(1.+.6*k);   // they land one after another, in a wave round the shape
  float turn=e*(2.6+sway*(.35+.5*aR.w));vec3 o=spinV((w.xyz-c)*(1.-.3*e),ax,turn);n=spinV(n,ax,turn);
  vec3 far=normalize(vec3(c.xy,0.)+aR.xyz*1.2)*(4.2+3.3*abs(aR.y))+vec3(0.,0.,aR.z*3.);
  c=spinV(c+far*e,vec3(0.,0.,1.),e*(1.9+sway*.09));w=vec4(c+o,1.);vO=vec3(e,smoothstep(.8,1.,x)*smoothstep(1.34,1.,x),smoothstep(0.,.1,born));}
 vN=normalize(n);gl_Position=projectionMatrix*viewMatrix*w;
 if(vP.z*side<-.16)gl_Position=vec4(3.,3.,3.,1.);}`;function Mf(i,e,t,n,s){let r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=i.index.array,c=i.attributes.position.array,l=e+1,u=c.length/3/l-1,h=[];for(let S=0;S<t*n;S++)h.push([a()*.9+.05,a()*.9+.05]);let d=Object.keys(i.attributes),f={},m=new Map,v=new Uint32Array(o.length),p=new Float32Array(t*n*4),x=[];for(let S of d)f[S]=[];for(let S=0;S<o.length;S+=3){let g=0,A=0;for(let q=0;q<3;q++)g+=Math.floor(o[S+q]/l),A+=o[S+q]%l;g=g/3/u*t,A=A/3/e*n;let C=Math.floor(g),R=Math.floor(A),D=1e9,N=0;for(let q=-1;q<2;q++)for(let O=-1;O<2;O++){let z=C+q,k=R+O,U=s?(z+t)%t:Math.max(0,Math.min(t-1,z)),X=(k+n)%n;if(!s&&U!==z)continue;let G=h[U*n+X],K=(z+G[0]-g)**2+(k+G[1]-A)**2;K<D&&(D=K,N=U*n+X)}for(let q=0;q<3;q++){let O=o[S+q],z=N*1e6+O,k=m.get(z);if(k===void 0){k=x.length,m.set(z,k),x.push(N);for(let U of d){let X=i.attributes[U],G=X.itemSize;for(let K=0;K<G;K++)f[U].push(X.array[O*G+K])}for(let U=0;U<3;U++)p[N*4+U]+=c[O*3+U];p[N*4+3]++}v[S+q]=k}}let y=new wt,w=new Float32Array(x.length*3),M=new Float32Array(x.length*4),T=h.map(()=>[a()*2-1,a()*2-1,a()*2-1,a()]);x.forEach((S,g)=>{for(let A=0;A<3;A++)w[g*3+A]=p[S*4+A]/p[S*4+3];for(let A=0;A<4;A++)M[g*4+A]=T[S][A]});for(let S of d)y.setAttribute(S,new nt(f[S],i.attributes[S].itemSize));return y.setAttribute("aC",new bt(w,3)),y.setAttribute("aR",new bt(M,4)),y.setIndex(new bt(v,1)),i.dispose(),y}var hA=`precision highp float;varying vec3 vN,vP,vO;varying vec2 vU;uniform float side,back,flare,time;uniform vec3 eye;uniform sampler2D film;vec3 shot(vec2 p){return pow(texture2D(film,vec2(.4964+p.x*.16345,.511+p.y*.1628)).rgb,vec3(2.2));}${ls}${lA}
void main(){ if((vP.z)*side<0.)discard; vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 float f=1.-abs(dot(n,v)),F=.05+.95*pow(f,4.);
 vec3 t=refract(v,normalize(n+.22*(n4(vP*1.6).rgb-.5)),.69),r=reflect(v,n);
 vec2 ua=vec2(cos(vU.x*6.2832),sin(vU.x*6.2832)); float flow=n3(vec3(ua*1.5+4.,vU.y*1.2+vP.z*.8));
 vec3 T=tint(vP+vec3(flow-.5)*.9); float e=abs(vU.y),sg=vU.y<0.?-1.:1.;
 vec3 lit=room(r);
 // what you see through the glass is the film's own picture, bent by the surface
 vec2 look=vP.xy*vec2(1.,.97)+t.xy*.32+n.xy*.16; look*=min(1.,2.75/max(length(look),.001));
 vec3 g=shot(look);g=g*g*1.1+g*.45;
#ifdef INSIDE
 vec3 c=g*1.35+g*g*.4+T*(.06+.12*flow)+lit*lit*F*.2+T*F*.35;     // the inner wall is only seen through the outer one
#else
 vec3 g2=shot(vP.xy*.86-n.xy*.55+vec2(flow-.5)*.7),sheen=.5+.5*cos(6.283*(f*1.35+flow*.35+vec3(0.,.33,.67)));
 float w1=fract(n3(vec3(ua*1.35+9.+t.xy*.6,vU.y*1.1+t.z))*2.6+vU.y*.25),fold=pow(w1,3.)*smoothstep(1.,.955,w1);
 vec3 c=g*1.35+g2*g2*.5+T*(.015+.4*fold)+lit*lit*F*.2+glint(r)*(.05+F*.6)+T*sheen*F*.7;
#endif
 c*=1.-.6*smoothstep(.6,.74,e)*smoothstep(.93,.86,e);
 // the bright line along the edge never gets thinner than a pixel, so it stays a clean line
 float lw=max(.035,fwidth(vU.y)*1.3),ln=smoothstep(lw,0.,abs(e-.93))*sqrt(.035/lw),spark=n3(vec3(ua*4.,vP.y));
 c+=(mix(T*2.,vec3(1.,.65,.65),.45)*(.14+1.05*spark)+mix(T*2.,vec3(1.,.7,.75),.5)*(.19+1.2*spark))*ln;
 float rim=smoothstep(.72,1.,f);c+=mix(T,vec3(1.,.8,.9),.35)*rim*.5;
 c+=(T*.35+vec3(.16,.3,1.)*.5)*vO.x*(.25+1.6*f*f)+mix(T,vec3(.6,.8,1.),.6)*vO.y*(.35+1.4*rim+1.6*ln);   // flying pieces glow, and each one flashes softly as it lands
 float d=length(vP);c+=vec3(.55,.75,1.)*flare*.4*exp(-d*d*.7)*(.35+.65*abs(dot(n,normalize(vP))));
 float a=mix(.72,.45,back)+.25*F;c*=mix(1.,.42,back);if(side<0.){c*=.6;}
 c=c/(1.+.05*max(c.r,max(c.g,c.b)));
 // the outline fades over one pixel, which keeps it smooth without costly multisampling
 float nv=abs(dot(n,v));gl_FragColor=vec4(c,a)*vO.z*smoothstep(0.,max(fwidth(nv)*1.6,.0001),nv);}`,uA=`precision highp float;varying vec3 vN,vP,vO;uniform float flare,time;uniform vec3 eye;uniform mat3 spin;uniform sampler2D film;${ls}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);float k=abs(dot(n,v)),f=1.-k;
 vec3 t=refract(v,n,.72),r=reflect(v,n),q=spin*n;
 float w=n3(q*3.+time*.1); vec2 d=q.xy/max(length(q),1.)+vec2(w-.5,n3(q*3.+20.-time*.1)-.5)*.12; d*=min(1.,.93/max(length(d),.001));
 vec3 c=pow(texture2D(film,d*.5+.5).rgb,vec3(2.4))*1.6;
 c+=vec3(1.,.85,1.)*box(r,vec3(-.35,.8,.55),.88,.98)*.35+vec3(1.,.22,.04)*pow(f,3.)*smoothstep(.3,-.6,n.y)+vec3(.35,.15,1.)*pow(f,3.)*smoothstep(-.4,.5,n.y);
 // flare: white core with a bright bar, blue-white edge
 float bar=exp(-pow(dot(n.xy,normalize(vec2(.45,.9)))*3.2,2.));
 c+=flare*(vec3(.85,.7,1.)*(.18*k+1.3*bar*k)+vec3(.55,.85,1.)*2.6*pow(f,3.));
 c*=1.-.8*smoothstep(.42,.9,k);   // the middle is clear, so the 3F inside can be seen
 c+=vec3(.3,.45,1.)*(vO.x*.35+vO.y*.5)*(.2+f);gl_FragColor=vec4(c,mix(.82,.96,f))*vO.z*smoothstep(0.,max(fwidth(k)*1.6,.0001),k);}`,dA="varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fA=`precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float flare,back;${ls}
vec3 lamp(vec3 d){return room(d)*.55+vec3(.75,.88,1.)*(1.6*box(d,vec3(-.4,.7,.6),.72,.86)+1.2*box(d,vec3(.7,-.2,.7),.78,.9)+1.1*box(d,vec3(.1,.5,-.9),.7,.9)+.8*box(d,vec3(-.8,-.5,-.3),.75,.9));}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 vec2 g=vL.xy*13.+vL.z*7.,s=vec2(g.x+g.y*.577,g.y*1.155),i=floor(s),f=fract(s);float up=step(1.,f.x+f.y);
 vec3 id=vec3(i,up*3.+back*9.),j=vec3(h3(id+.5),h3(id+5.5),h3(id+9.5))-.5;
 vec3 m=normalize(n+j*.55),r=reflect(v,normalize(n+j*.12));
 vec3 c=vec3(lamp(refract(v,m,.44)).r,lamp(refract(v,m,.415)).g,lamp(refract(v,m,.39)).b);
 vec3 t=reflect(refract(v,m,.415),normalize(j+vec3(0.,0.,-.6)));c+=vec3(lamp(t+.03).r,lamp(t).g,lamp(t-.03).b)*.7;
 float F=.06+.94*pow(1.-abs(dot(n,v)),4.),cut=.5+.5*j.y*2.;
 vec3 pr=.62+.5*cos(6.283*(j.x*1.4+vN.x*.6+vP.x*.5+vec3(0.,.33,.67)));c*=mix(vec3(1.),pr,.6);c=c*(.12+1.25*cut*cut)+vec3(.13,.19,.4)*(.25+.75*cut)+lamp(r)*(.2+F);
 c+=vec3(1.,.97,1.)*pow(max(dot(r,normalize(vec3(-.3,.6,.8))),0.),60.)*3.;
 c*=1.28+flare*.9;gl_FragColor=vec4(c*mix(1.,.5,back),mix(.86,.6,back));}`,Th=[[[504,213],[1238,213],[1157,305],[421,305]],[[604,362],[790,362],[708,454],[519,454]],[[799,378],[857,474.5],[723,633.5],[342,633.5],[431,536.5],[684,536.5],[742,472]],[[838.5,362],[1158,362],[1079,454],[893.5,454]],[[905.5,474],[1029,474],[873,655.5],[824.5,570]]],pA=`precision highp float;varying vec3 vN,vP;uniform vec3 eye;${ls}
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));vec3 v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;float f=1.-abs(dot(n,v));vec3 r=reflect(v,n);
 vec3 c=vec3(.75,.5,.85)*(.1+.5*pow(f,2.))+room(r)*.3+vec3(1.,.8,.95)*smoothstep(.5,.95,n3(n*3.+vP*.4))*.8;gl_FragColor=vec4(c,.8);}`,mA="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";function Sf(i,e,t,n,s=320,r=14){let a=[],o=[],c=[],l=[],u=new F(0,0,1);for(let m=0;m<=s;m++){let v=m/s*Math.PI*2,p=i(v),x=i(v+.004).sub(i(v-.004)).normalize(),y=new F().crossVectors(u,x).normalize(),w=new F().crossVectors(x,y).normalize(),M=n(v),T=Math.cos(M),S=Math.sin(M),g=w.clone().multiplyScalar(T).addScaledVector(y,S),A=y.clone().multiplyScalar(T).addScaledVector(w,-S);for(let C=0;C<=r;C++){let R=C/r*Math.PI*2,D=O=>Math.sign(O)*Math.pow(Math.abs(O),.55),N=D(Math.cos(R))*e,q=D(Math.sin(R))*t*(1-.35*(1-Math.pow(Math.abs(Math.cos(R)),2)));if(a.push(p.x+g.x*N+A.x*q,p.y+g.y*N+A.y*q,p.z+g.z*N+A.z*q),o.push(m/s,N/e),m&&C){let O=m*(r+1)+C;c.push(O,O-1,O-r-2,O,O-r-2,O-r-1)}}}let h=new wt;h.setAttribute("position",new nt(a,3)),h.setAttribute("q",new nt(o,2)),h.setIndex(c),h.computeVertexNormals();let d=h.attributes.normal,f=(m,v)=>{let p=d.getX(m)+d.getX(v),x=d.getY(m)+d.getY(v),y=d.getZ(m)+d.getZ(v),w=Math.hypot(p,x,y)||1;d.setXYZ(m,p/w,x/w,y/w),d.setXYZ(v,p/w,x/w,y/w)};for(let m=0;m<=s;m++)f(m*(r+1),m*(r+1)+r);for(let m=0;m<=r;m++)f(m,s*(r+1)+m);return h}var P=null,hs={},gA=i=>setTimeout(i,30);function bf(){let i=document.querySelector(".cc-hero"),e=i&&i.querySelector(".cc-hero__media");if(!e||P)return;if(di.matches)return i.classList.add("no-3d");let t=document.createElement("canvas");t.className="cc-hero__3d";let n;try{n=new er({canvas:t,antialias:!1,powerPreference:"high-performance"})}catch{i.classList.add("no-3d");return}n.autoClear=!1,n.outputColorSpace=zn;let s=document.createElement("style");s.textContent=`.cc-hero__3d{position:absolute;inset:0;z-index:-3;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .25s}.cc-hero.is-3d{background:#000!important}.cc-hero.is-3d .cc-hero__media{display:none}.cc-hero.is-3d .cc-hero__bottom{border-top-color:transparent}.cc-hero.is-3d .cc-hero__overlay{background:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.35) 40%,transparent 60%)}@media(min-width:1025px),(max-width:640px){.cc-hero.is-3d .cc-hero__overlay{background:none}}@media(max-width:640px){.cc-hero__3d{height:556px;bottom:auto}}.cc-hero__3d.is-on{opacity:1}.cc-hero.is-3d{touch-action:pan-y}.cc-hero.is-3d .cc-hero__video{display:none}.cc-hero.is-near{cursor:none}.cc-hero.is-3d .cc-hero__inner{pointer-events:none}.cc-hero.is-3d .cc-hero__inner :is(a,button,h1,p,.cc-hero__stats){pointer-events:auto}
    .cc-hero__tip,.cc-hero__badge,.cc-hero__label{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:2}
    .cc-hero__tip{width:46px;height:46px;margin:-23px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0 22%,rgba(214,196,255,.55) 42%,rgba(150,110,255,.12) 68%,transparent 72%);box-shadow:0 0 26px 6px rgba(190,160,255,.55)}
    .cc-hero__label{transform:translate(-50%,-50%);white-space:nowrap;padding:7px 15px;border-radius:99px;background:rgba(20,18,34,.62);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#f5f3ef;font:500 13px/1.3 Inter,sans-serif;transition:opacity .7s}.cc-hero__label.is-on{opacity:1}
    .cc-hero__badge{display:grid;place-items:center;width:78px;height:78px;margin:-39px;border-radius:50%;background:rgba(14,12,26,.55);border:1px solid rgba(255,255,255,.5);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);color:#fff;font:600 13px Inter,sans-serif;transition:opacity .25s}.cc-hero__badge.is-on{opacity:1}
    @media(max-width:640px){.cc-hero.is-3d .cc-hero__inner{padding-top:420px}}.cc-hero.is-drag,.cc-hero.is-drag *{cursor:none!important;user-select:none;-webkit-user-select:none}.cc-hero.no-badge.is-near{cursor:grab}.cc-hero.no-badge.is-drag,.cc-hero.no-badge.is-drag *{cursor:grabbing!important}`,document.head.append(s);let r=e.querySelector("video");r&&(r.pause(),r.removeAttribute("data-src"),r.removeAttribute("autoplay")),e.after(t),i.classList.add("is-3d");let a=i.querySelector(".cc-hero__controls"),o=a&&a.querySelector("button");if(o){let b=a.cloneNode(!1),L=o.cloneNode(!1);a.style.display="none",b.hidden=!1,b.classList.add("is-3d-controls"),L.removeAttribute("id"),L.textContent="Pause",L.addEventListener("click",()=>{P.paused=!P.paused,L.textContent=P.paused?"Play":"Pause"}),b.append(L);let H=L.cloneNode(!1);H.textContent="Sound on",H.setAttribute("aria-pressed","true"),H.addEventListener("click",()=>{lt.on=!lt.on,H.textContent=lt.on?"Sound on":"Sound off",H.setAttribute("aria-pressed",String(lt.on)),lt.on||yf(),lt.on&&(vn(),ff(.5,.6))}),b.append(H),a.after(b)}let c=new Pt(26,16/9,1,60);c.position.set(0,.1,13);let l={value:c.position},u=2,h=(b,L)=>{let H=new ns().load((window.HERO_TEX||{})[L]||b,()=>u--,void 0,()=>u--);return H.minFilter=In,H.anisotropy=8,{value:H}},d=h("/static/Assets/Images/Chromatic/chromatic-knot.webp?v=1","film"),f=h("/static/Assets/Images/Chromatic/chromatic-orb.webp?v=2","orb");hs.orb=f.value;let m={value:0},v={value:0},p={nz:ui,born:m,sway:v,flare:{value:0},time:{value:0},eye:l},x=new zt,y=new Dt,w=new Dt,M=new Dt,T=new Dt,S=new Dt;x.add(y),y.add(w,M,T,S);let g={transparent:!0,blending:Ci,blendSrc:Ii,blendDst:oi},A=b=>{let L=new Gs(b.map(H=>new F(...H)),!0,"centripetal");return L.arcLengthDivisions=900,H=>L.getPointAt((H/(Math.PI*2)%1+1)%1)},C=[[w,A([[.1,2.42,0],[.85,1.75,.15],[1.7,.4,.3],[2.4,-.85,.35],[2.5,-1.75,.35],[1.75,-2.02,.5],[.6,-1.5,.6],[-.5,-1.12,.25],[-1.2,-.35,-.4],[-1.12,.75,-.55],[-.72,1.85,-.3]]),.4,.085,b=>1+.42*Math.sin(2*b+2.4),22,3],[S,A([[-.25,1.22,.75],[-1.35,.72,.65],[-2.35,-.05,.45],[-2.82,-.95,.15],[-2.25,-1.62,-.05],[-.9,-1.75,-.2],[.5,-1.72,-.4],[1.5,-1.3,-.7],[1.6,-.2,-1.05],[1.15,.8,-.85],[.5,1.32,-.1]]),.37,.08,b=>.85+.5*Math.sin(2*b+.6),20,3],[M,b=>{let L=2.3+.14*Math.cos(3*b+.4);return new F(L*Math.cos(b),L*Math.sin(b),.2*Math.sin(3*b))},.2,.05,b=>.35+.5*Math.sin(2*b),18,2]],R=[],D=b=>{let L=b.attributes.position.count;return b.setAttribute("aC",new bt(new Float32Array(L*3),3)),b.setAttribute("aR",new bt(new Float32Array(L*4),4)),b};M.rotation.order="ZXY";for(let[b,L,H,ne,se,re,Re]of C){let j=Mf(Sf(L,H,ne,se,420,24),24,re,Re,!0),Ce=D(Sf(L,H,ne,se));for(let be of[-1,1])for(let xe of[1,0]){let He=new ot(j,new vt({vertexShader:wh,fragmentShader:hA,defines:xe?{INSIDE:1}:{},side:xe?Gt:Cn,depthWrite:!xe,uniforms:{...p,film:d,side:{value:be},back:{value:xe}},...g}));He.renderOrder=(be<0?0:10)+(xe?0:1),He.frustumCulled=!1,b.add(He),R.push([He,j,Ce])}}let N={value:new ze},q=Mf(new Ei(.98,96,72),96,6,9,!1),O=new ot(q,new vt({vertexShader:wh,fragmentShader:uA,uniforms:{...p,spin:N,film:f},...g}));O.renderOrder=5,x.add(O),R.push([O,q,D(new Ei(.98,72,48))]);let z=new Yn(Th.map(b=>new Tn(b.map(([L,H])=>new ce((L-790)/900,(434-H)/900)))),{depth:.1,bevelEnabled:!0,bevelThickness:.045,bevelSize:.026,bevelOffset:-.026,bevelSegments:1,steps:1});z.translate(0,0,-.05),z.computeVertexNormals();let k=new Dt;x.add(k);for(let b of[1,0]){let L=new ot(z,new vt({vertexShader:dA,fragmentShader:fA,side:b?Gt:Cn,depthWrite:!b,uniforms:{...p,back:{value:b}},...g}));L.renderOrder=7-b,L.frustumCulled=!1,b&&(L.onBeforeRender=()=>n.clearDepth()),k.add(L)}let U=new Jr(1,0),X=new vt({vertexShader:wh,fragmentShader:pA,uniforms:{...p,born:{value:1}},side:2,...g}),G=[],K=7,oe=()=>(K=K*16807%2147483647)/2147483647;for(let[b,L,H,ne]of[[2.75,1.65,.8,.4],[-2.45,1.4,.4,.3],[-3,.35,-.3,.2],[3.55,-1.35,.2,.19],[.55,-2.45,1.2,.34],[-1.6,-2.2,-2,.2],[1.8,2.3,-2.2,.22],[-1.2,2.2,-2.4,.2],[2.6,-.2,-2.8,.24],[-2.6,-.9,2.2,.18]]){let se=new ot(U,X);se.scale.set(ne*.42,ne,ne*.36),se.rotation.set(oe()*6,oe()*6,-.7+oe()),se.renderOrder=H<0?2:12,se.userData={h:new F(b,L,H),w:.2+oe()*.5,o:oe()*6},G.push(se),T.add(se)}let ye={type:Nt,depthBuffer:!1},De={format:na,type:ta},Y=new xt(4,4,{...De,samples:0});Object.assign(ye,De);let he=new xt(4,4,ye),Ee=new xt(4,4,ye),Pe=new xt(4,4,ye),fe=new xt(4,4,ye),Ue=new zt,pt=new ot(new rn(2,2)),Ie=new Rn;pt.frustumCulled=!1,Ue.add(pt);let Qe=(b,L)=>new vt({vertexShader:mA,fragmentShader:"precision highp float;varying vec2 u;"+b,uniforms:L,depthTest:!1,depthWrite:!1}),st=Qe("uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u)*.204;c+=(texture2D(t,u+d*1.407)+texture2D(t,u-d*1.407))*.304;c+=(texture2D(t,u+d*3.294)+texture2D(t,u-d*3.294))*.094;gl_FragColor=vec4(min(c.rgb,vec3(6.)),1.);}",{t:{value:null},d:{value:new ce}}),ie=Qe(`uniform sampler2D a,b,c;uniform vec4 m;uniform vec2 ctr;uniform float flare,ring,asp,soft;uniform vec2 px;
   vec3 T(vec2 o){vec3 c=texture2D(a,u+o*px).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   float Y(vec3 c){return dot(c,vec3(.3,.59,.11));}
   void main(){vec3 g1=texture2D(b,u).rgb,g2=texture2D(c,u).rgb;
   if(max(g1.r+g1.g+g1.b,g2.r+g2.g+g2.b)<.0015&&ring<.001&&flare<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}      // most of the screen is plain black
   // smooth out stair steps along edges, then sharpen a little
   vec3 k=T(vec2(0.)),nw=T(vec2(-.5,.5)*soft),ne=T(vec2(.5,.5)*soft),sw=T(vec2(-.5,-.5)*soft),se=T(vec2(.5,-.5)*soft);float a1=Y(nw),a2=Y(ne),a3=Y(sw),a4=Y(se),ym=Y(k),lo=min(ym,min(min(a1,a2),min(a3,a4))),hi=max(ym,max(max(a1,a2),max(a3,a4)));
   if(hi-lo>.06*soft&&soft>.5){vec2 d=vec2((a3+a4)-(a1+a2),(a1+a3)-(a2+a4));d=clamp(d/(min(abs(d.x),abs(d.y))+max((a1+a2+a3+a4)*.03,.008)),-4.,4.);vec3 q1=.5*(T(d*-.167)+T(d*.167)),q2=q1*.5+.25*(T(d*-.5)+T(d*.5));float y2=Y(q2);k=(y2<lo||y2>hi)?q1:q2;}
   else{vec3 wd=(nw+ne+sw+se)*.25;k=clamp(k+(k-wd)*.55,0.,.93);}
   k=min(k,.93);vec3 s=k/(1.-max(k.r,max(k.g,k.b)))+g1*.08+g2*.035;
   vec2 p=(u-ctr)*vec2(asp,1.);float r=length(p);
   s+=vec3(.12,.2,1.)*flare*(exp(-abs(p.y)*90.)*exp(-abs(p.x)*2.2)*.35+exp(-r*7.)*.07);
   s+=vec3(.45,.55,1.)*exp(-pow((r-ring*1.1)*22.,2.))*.35*smoothstep(1.,.05,ring)*step(.001,ring);
   // soft pool of light underneath, with no edge anywhere
   float dy=(m.x-m.y*.12-u.y)/m.y; float pool=exp(-dy*dy*22.)*exp(-pow((u.x-ctr.x)*asp/m.y,2.)*.9);if(pool>.02){vec3 q=vec3(0.);for(int i=-3;i<=3;i++){q+=texture2D(c,vec2(u.x,m.x+m.y*(.35+float(i)*.09))).rgb;}
   s+=q/7.*.05*pool;}
   s*=.46;s=clamp(s*(2.51*s+.03)/(s*(2.43*s+.59)+.14),0.,1.);s=pow(s,vec3(1./2.2));s*=smoothstep(0.,.07,u.y);
   s=max(s-.012,0.)/.988;   // true black around the shape
   gl_FragColor=vec4(s+(h(u*917.)-.5)/255.,1.);}`,{a:{value:Y.texture},b:{value:Ee.texture},c:{value:fe.texture},m:{value:new ft},ctr:{value:new ce},flare:p.flare,ring:{value:0},asp:{value:1},px:{value:new ce},soft:{value:1}}),me=(b,L)=>{pt.material=b,n.setRenderTarget(L),n.render(Ue,Ie)},de=(b,L)=>{let H=document.createElement("div");return H.className=b,H.textContent=L,H.setAttribute("aria-hidden","true"),i.append(H),H},Te=de("cc-hero__tip",""),ue=de("cc-hero__label","Drag to turn \xB7 Tap to light up"),Xe=de("cc-hero__badge","Drag"),Be=(b,L,H,ne)=>{b.style.transform=`translate3d(${L}px,${H}px,0) scale(${ne})`},Ze=(b,L,H)=>(H=Math.max(0,Math.min(1,(H-b)/(L-b))),H*H*(3-2*H)),Le={shows:[.7],from:0,t:-1,prev:0,tapped:!1,done:!1,stop(){Le.done||(Le.done=!0,Le.t=-1,Te.style.transition="opacity .25s",Te.style.opacity=0,ue.classList.remove("is-on"))},step(b){if(Le.done||!P.px)return;if(Le.from&&P.time-Le.from>5)return Le.stop();let[L,H,ne]=P.px;if(Le.t<0)if(Le.shows.length&&P.time>Le.shows[0]&&P.open<.1)Le.shows.shift(),Le.from=P.time,Le.t=0,Le.prev=0,Le.tapped=!1,ue.classList.add("is-on");else return;Le.t+=b;let se=Le.t,re=Ze(.5,1.75,se),Re=Ze(1.95,2.5,se),j=L+ne*(-.42+.95*re-.5*Re),Ce=H+ne*(.12-.14*Math.sin(re*3.14)-.1*Re),be=Ze(2.6,2.75,se)*(1-Ze(2.8,3,se));P.yaw+=(re-Le.prev)*1.5,Le.prev=re,Te.style.opacity=Ze(0,.4,se)*(1-Ze(3.1,3.7,se)),Be(Te,j,Ce,1-.3*be-.12*Ze(.35,.5,se)*(1-Ze(1.75,1.95,se))),se>2.78&&!Le.tapped&&(Le.tapped=!0,P.target=1.5,P.ring=.02,P.next=P.time+9),se>3.8&&(Le.t=-1)}};addEventListener("pointerup",vn,{passive:!0}),addEventListener("keydown",vn,{once:!0}),P={budget:17e5,hero:i,media:e,cv:t,hint:Le,chime:lt,bx:0,by:0,bk:1,R:n,w:0,h:0,q:2,yaw:0,pitch:0,vy:0,vx:0,mx:0,my:0,tx:0,ty:0,open:0,flare:0,target:0,ring:0,next:9,time:0,born:0,wait:0,gy:0,drag:null,on:!0,paused:!1,ctr:ie.uniforms.ctr.value,size(){let b=t.clientWidth,L=t.clientHeight,H=Math.min(devicePixelRatio||1,2,Math.sqrt(37e5/Math.max(1,b*L))),ne=innerWidth;if(!b||!L||P.w===b*H&&P.h===L*H&&P.at===P.budget)return;P.w=b*H,P.h=L*H,P.at=P.budget;let se=Math.round(b*H),re=Math.round(L*H);(t.width!==se||t.height!==re)&&(n.setPixelRatio(1),n.setSize(se,re,!1));let Re=Math.min(2,Math.max(.62,Math.sqrt(P.budget/(se*re))));Y.setSize(Math.round(se*Re),Math.round(re*Re)),ie.uniforms.px.value.set(1/Y.width,1/Y.height);let j=Math.ceil(se/4),Ce=Math.ceil(re/4);if(he.setSize(j,Ce),Ee.setSize(j,Ce),Pe.setSize(j>>2,Ce>>2),fe.setSize(j>>2,Ce>>2),P.vw!==ne){let dr=document.querySelector(".site-header");P.vw=ne,P.nav=Math.max(72,Math.min(130,dr?dr.getBoundingClientRect().bottom+18:104))}let be=P.nav,xe=L-be-26,[He,Mt,Ht]=ne<=640?[b*.5,240,Math.min(b*.41,160)]:ne<=1024?[b*.74,Math.max(L*.46,be+Math.min(b*.23,L*.36)*1.06),Math.min(b*.23,L*.36)]:[b*.715,be+xe*.5,Math.min(xe*.47,b*.245)],ur=Ht/335,ms=1280*ur,ba=720*ur;c.aspect=16/9,c.setViewOffset(ms,ba,ms/2-He,ba/2-Mt,b,L),P.ctr.set(He/b,1-Mt/L),ie.uniforms.asp.value=b/L,ie.uniforms.m.value.set(1-(Mt+Ht*.84)/L,Ht/L,0,0),P.px=[He,Mt,Ht],ue.style.left=He+"px",ue.style.top=Math.min(Mt+Ht*(ne<=640?1:1.02),L-24)+"px",ue.style.transform=""},frame(b){let L=i.getBoundingClientRect();if(gf(P.paused||document.hidden?0:Math.max(0,Math.min(1,L.bottom/(L.height*.6)-.25)),b),L.bottom<0||L.top>innerHeight||document.hidden||(P.size(),!P.w)||P.born===0&&u>0&&(P.wait+=b)<2.5||(B||Ct(),B<2))return 0;let H=P.paused?0:1;P.born<1&&H&&(ve(b),P.born===1&&(P.again||(P.time=0),P.next=P.time+9,P.target=1.7,P.ring=.02,P.again=!1)),m.value=P.born,v.value+=b*H,P.born===1&&!P.calm?(P.calm=!0,R.forEach(([Ce,,be])=>{Ce.geometry=be})):P.born<1&&P.calm&&(P.calm=!1,R.forEach(([Ce,be])=>{Ce.geometry=be}));let ne=1-P.born,se=1-Ze(.55,.95,P.born);P.born===1||P.again?P.time+=b*H:P.time=-ne*2.6;let re=Ce=>1-Math.exp(-b*Ce);H&&P.born===1&&Le.step(b),P.bk+=((P.drag?.72:1)-P.bk)*re(12),P.cur&&(P.bx+=(P.cur[0]-P.bx)*re(22),P.by+=(P.cur[1]-P.by)*re(22),Be(Xe,P.bx,P.by,P.bk)),P.drag||(P.yaw+=(P.vy+.32*H)*b,P.pitch+=P.vx*b,P.vy*=Math.exp(-b*1.6),P.vx*=Math.exp(-b*1.6),P.pitch+=(0-P.pitch)*re(1.1)),P.mx+=(P.tx-P.mx)*re(5),P.my+=(P.ty-P.my)*re(5);let Re=Math.max(0,Math.min(1,-L.top/(i.clientHeight*.7)));P.open+=(Re*Re*(3-2*Re)-P.open)*re(7);let j=P.open;if(H&&P.born===1&&P.time>P.next&&(P.next=P.time+9,P.target=Math.max(P.target,.6)),P.target*=Math.exp(-b*1.5),P.flare+=(P.target-P.flare)*re(9),p.flare.value=P.flare,p.time.value=P.time,P.ring>0&&(P.ring=P.ring>1?0:P.ring+b*.85),ie.uniforms.ring.value=P.ring,y.rotation.set(P.pitch+P.my*.3+Math.sin(P.time*.5)*.04,P.yaw+P.mx*.45-ne*ne*1.4,0),y.position.y=.07+Math.sin(P.time*.8)*.05,y.scale.setScalar(.95-j*.2),O.position.y=y.position.y,w.rotation.set(j*.9,0,-j*.5),w.scale.setScalar(1+j*.42),S.rotation.set(-j*.7,j*.8,j*.6),S.scale.setScalar(1+j*.3),M.rotation.set(-1.17-j*.7,j*.6,.42+Math.sin(P.time*.35)*.06-j*1.3),M.scale.setScalar(1+j*.12),T.scale.setScalar(1+j*.5),!P.drag){P.gy+=P.vy*b;let Ce=Math.round(P.gy/(Math.PI*2))*Math.PI*2;Math.abs(P.vy)<1.5&&(P.gy+=(Ce-P.gy)*re(1.6))}k.position.copy(O.position),k.rotation.set(P.pitch*.8+P.my*.2+Math.sin(P.time*.7)*.1,P.gy+Math.sin(P.time*.55)*.5+P.mx*.3,0),k.scale.setScalar(Math.max(.001,1.6*(1-se)*(1+P.flare*.05+j*.12))),k.visible=se<.999,k.rotation.y+=se*5,O.scale.setScalar(1+P.flare*.035+j*.12),N.value.setFromMatrix4(new ut().makeRotationFromEuler(new sn(-P.pitch*.6,-P.yaw*.6,0)));for(let Ce of G){let be=Ce.userData;Ce.rotation.y+=b*be.w*H,Ce.rotation.x+=b*be.w*.4*H,Ce.position.copy(be.h),Ce.position.y+=Math.sin(P.time*be.w+be.o)*.12,Ce.position.multiplyScalar(1+ne*ne*ne*3)}return ct(),t.classList.add("is-on"),P.pace(),1},pace(){let b=performance.now(),L=b-(P.seen||b);if(P.seen=b,P.born<1||!L||L>200||P.again){P.held=b;return}P.ms=(P.ms||16)+(L-(P.ms||16))*.05,P.ms>21&&b-P.held>1200&&P.budget>5e5?(P.rose&&(P.top=P.budget*.9),P.budget=Math.max(5e5,P.budget*.72),P.held=b,P.ms=16,P.rose=!1):P.ms<17.4&&b-P.held>5e3&&P.budget*1.3<(P.top||62e5)&&P.budget<P.w*P.h*4&&(P.budget*=1.3,P.held=b,P.rose=!0)}};let ct=()=>{n.setRenderTarget(Y),n.setClearColor(0,1),n.clear(),n.render(x,c);let b=st.uniforms,L=(H,ne,se,re)=>{b.t.value=H.texture,b.d.value.set(se/ne.width,re/ne.height),me(st,ne)};L(Y,he,.6,0),L(he,Ee,0,1),L(Ee,Pe,.8,0),L(Pe,fe,0,1),L(fe,Pe,1.6,0),L(Pe,fe,0,1.6),me(ie,null)},B=0,Ct=()=>{B=1,P.size(),n.setRenderTarget(Y);let b=()=>{let H=n.getContext(),ne=new Uint8Array(4),se=re=>{P.budget=re,P.size();let Re=()=>{ct(),H.readPixels(0,0,1,1,H.RGBA,H.UNSIGNED_BYTE,ne)};Re();let j=performance.now();return Re(),Re(),(performance.now()-j)/2};m.value=1,k.visible=!0;try{let j=se(5e5),Ce=j>28?j*2:se(17e5),be=Math.max(1e-7,(Ce-j)/12e5);P.test=[+j.toFixed(1),+Ce.toFixed(1)],P.budget=Math.max(j<20?11e5:5e5,Math.min(62e5,5e5+(11-j)/be)),P.power=Ce<4.5?3:j<24?2:j<45?1.5:1,Ce<4.5&&(Y.samples=4,Y.dispose(),P.budget=Math.min(P.budget,45e5))}catch{P.budget=1e6}B=2},L=setTimeout(b,4e3);n.compileAsync(x,c).then(()=>{clearTimeout(L),B===1&&b()},()=>{clearTimeout(L),B===1&&b()})},$e=2.6,ht=.3,le="",At=0,Oe=0,Ge=!1,I=0,E=0,W=0,ae=ue.textContent,te=()=>{le="run",ue.classList.remove("is-on"),E=P.born,W=0,Oe=_h("form",P.born*$e),Oe&&(P.heard=!0)},pe=(b,L,H)=>(I+=(b-I)*(1-Math.exp(-H*L)),P.born+I*H),ve=b=>{if(Ge){P.born=Math.max(ht,pe(-1.5,9,b)),P.born===ht&&(Ge=!1,te());return}if(!le)if(Yt())if(Aa()||(At+=b)>.8)te();else return;else le="in",At=0,I=.5/$e;if((le==="in"||le==="float")&&Yt()&&Aa()&&te(),le==="in")P.born=Math.min(ht,pe(Math.max(.014,(ht-P.born)*1.5),5,b)),P.born>ht-.012&&(le="float",At=performance.now()),P.born>.1&&(ue.textContent="Tap for sound",ue.style.marginTop=-P.px[2]+"px",ue.classList.add("is-on"));else if(le==="float")P.born=Math.min(ht+.05,pe(.012,5,b)),(performance.now()-At>2e3||scrollY>40)&&te();else if(le==="run"){W+=b,Oe&&Yt()&&(W+=(Af()-Oe-E*$e-W)*(1-Math.exp(-b*2)));let L=(1-E)*$e-W;P.born=Math.min(1,pe(Math.max(.1,Math.min(1.7/$e,(1-P.born)/Math.max(L,.12))),4.5,b))}P.born>.9996&&(P.born=1,I=0,le="done",ue.classList.remove("is-on"),setTimeout(()=>{ue.textContent=ae,ue.style.marginTop=""},700))},$=()=>{if(le!=="in"&&le!=="float")return;vn();let b=performance.now(),L=()=>{le!=="in"&&le!=="float"||(Yt()&&Aa()||performance.now()-b>900?te():setTimeout(L,25))};L()};addEventListener("pointerup",$),addEventListener("keydown",$),addEventListener("pointercancel",()=>{(le==="in"||le==="float")&&te()}),P.replay=()=>{if(P.heard||P.born<1||!lt.on||!Aa())return!1;let b=()=>{P.again=!0,P.heard=!0,Ge=!0,P.born=.999,I=0,_h("burst",0,.8),Le.stop()};return Yt()?b():setTimeout(()=>Yt()&&b(),150),!0},vf(),window.__hero=P,P.phase=()=>le,t.addEventListener("webglcontextlost",()=>{P.frame=()=>0,t.remove(),i.classList.remove("is-3d"),i.classList.add("no-3d")});let ee=b=>b.target.closest("a,button,input,textarea,select"),ge=b=>{if(!P.px)return!1;let L=t.getBoundingClientRect();return Math.hypot(b.clientX-L.left-P.px[0],b.clientY-L.top-P.px[1])<P.px[2]*1.1};i.addEventListener("pointerdown",b=>{b.button||ee(b)||!ge(b)||(P.drag={x:b.clientX,y:b.clientY,X:b.clientX,Y:b.clientY,t:b.timeStamp,id:b.pointerId},P.vy=P.vx=0,P.turn=0,b.pointerType==="mouse"&&vn(),b.pointerType==="mouse"&&(b.preventDefault(),i.classList.add("is-drag")))}),addEventListener("pointermove",b=>{if(b.pointerType==="mouse"){P.tx=b.clientX/innerWidth*2-1,P.ty=b.clientY/innerHeight*2-1;let Re=!!P.drag||i.contains(b.target)&&!ee(b)&&ge(b),j=i.getBoundingClientRect();P.cur=[b.clientX-j.left,b.clientY-j.top],Re&&!i.classList.contains("is-near")&&(P.bx=P.cur[0],P.by=P.cur[1]),i.classList.toggle("is-near",Re),Re&&!P.badge&&(P.badge=setTimeout(()=>{P.badge=-1,Xe.classList.remove("is-on"),i.classList.add("no-badge")},5e3)),Xe.classList.toggle("is-on",Re&&P.badge!==-1)}let L=P.drag;if(!L||L.id!==b.pointerId)return;let H=3.2/P.px[2]/1.6,ne=(b.clientX-L.x)*H,se=(b.clientY-L.y)*H,re=Math.max((b.timeStamp-L.t)/1e3,.004);Le.stop(),P.turn+=Math.abs(ne)+Math.abs(se),P.turn>.05&&(P.turn=0,pf(.5+(b.clientX-t.getBoundingClientRect().left-P.px[0])/P.px[2]*.5,Math.hypot(ne,se)/re)),P.yaw+=ne,P.gy+=ne,P.pitch=Math.max(-1.1,Math.min(1.1,P.pitch+se*.7)),P.vy+=(Math.max(-9,Math.min(9,ne/re))-P.vy)*.4,P.vx+=(se*.7/re-P.vx)*.3,L.x=b.clientX,L.y=b.clientY,L.t=b.timeStamp},{passive:!0});let qe=b=>{let L=P.drag;if(!(!L||L.id!==b.pointerId)&&(P.drag=null,i.classList.remove("is-drag"),b.timeStamp-L.t>90&&(P.vy=P.vx=0),b.type==="pointerup"&&Math.hypot(b.clientX-L.X,b.clientY-L.Y)<7)){if(vn(),P.born<1||P.replay())return;P.target=1.7,P.ring=.02,P.next=P.time+9,Le.stop();let H=.5+(b.clientX-t.getBoundingClientRect().left-P.px[0])/P.px[2]*.5;gA(()=>Dc(H))}};addEventListener("pointerup",qe),addEventListener("pointercancel",qe)}var Rh=i=>P?P.frame(i):0,Ef=()=>P&&P.power||2,Fi=()=>!P||P.born===1||scrollY>innerHeight*.25;var di=matchMedia("(prefers-reduced-motion: reduce)"),qh=window.SCENE_BASE||"/static/Assets/Images/Services/scenes/",Lc=window.SCENE_PACKS,Ph="4",xA={"branding-design":"branding","web-development":"web","social-media":"social","paid-advertising":"ads","video-editing":"content",seo:"seo","lead-generation":"leads",analytics:"analytics","ai-automation":"ai"},vA={branding:[-.192,.214,-.093,.131],web:[-.157,.211,-.128,.119],social:[-.208,.204,-.105,.108],ads:[-.184,.256,-.117,.15],content:[-.156,.218,-.113,.135],seo:[-.255,.256,-.114,.137],leads:[-.217,.238,-.111,.129],analytics:[-.264,.163,-.094,.096],ai:[-.191,.198,-.095,.104]},AA=9,yA=.7,MA=.7,SA=`
  .cc-eco-card__visual.is-scene::after{background:none!important}
  .cc-eco-card .cc-eco-card__visual.is-scene{height:290px!important;margin-top:12px}
  .cc-eco-branding-design .cc-eco-card__visual.is-scene,.cc-eco-web-development .cc-eco-card__visual.is-scene{height:380px!important}
  .cc-eco-card:has(.is-scene) .cc-eco-card__top{padding-top:14px}
  .cc-eco-card:has(.is-scene) .cc-eco-card__body{padding-block:16px 18px}.cc-eco-card:has(.is-scene) .cc-eco-card__body h3{margin-bottom:6px}.cc-eco-card:has(.is-scene) .cc-eco-card__body p{margin-bottom:10px;line-height:1.55}
  @media(max-width:1024px){.cc-eco-card .cc-eco-card__visual.is-scene{height:300px!important}}
  @media(max-width:640px){.cc-eco-card .cc-eco-card__visual.is-scene{height:270px!important}}
  @media(min-width:641px){.cc-eco-ai-automation .cc-eco-card .cc-eco-card__visual.is-scene{height:100%!important;min-height:380px}}
  .cc-eco-card__visual.is-scene img,.cc-eco-card__visual.is-scene canvas{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;object-position:50% 50%;transform:none!important}
  .sd-scene canvas{opacity:0;transition:opacity .35s}.sd-scene canvas.is-on{opacity:1}
  .cc-eco-card__visual.is-scene canvas{opacity:0;transition:opacity .35s}.cc-eco-card__visual.is-scene canvas.is-on{opacity:1}`,qt=null,Dh=null,ya=2,us=[];function Ni(){if(qt)return qt;qt=new er({antialias:!0,powerPreference:"high-performance"}),qt.domElement.addEventListener("webglcontextlost",()=>{us.forEach(n=>n.cv.remove()),us=[]}),qt.shadowMap.enabled=!0,qt.shadowMap.type=is,qt.autoClear=!1;let i=new zt,e=(n,s,r,a,o,c)=>{let l=new ot(new rn(a,o),new Ki({color:new je(c,c,c),side:2}));l.position.set(n,s,r),l.lookAt(0,0,1.4),i.add(l)};i.background=new je(.62,.62,.62),e(-6.5,-5,8.5,3.4,3.4,13),e(8,-4,5,2,7,4.5),e(0,3,10,9,2.4,4);let t=new $s(qt);return Dh=t.fromScene(i,.012).texture,t.dispose(),qt}var _f=()=>(Ni(),Dh);async function bA(i){if(Lc)return Uint8Array.from(atob(Lc[i]),t=>t.charCodeAt(0)).buffer;let e=await fetch(`${qh}${i}.bin?v=${Ph}`);if(!e.ok)throw new Error(e.status);return e.arrayBuffer()}var EA=i=>new Promise((e,t)=>new ns().load(Lc?window.SCENE_TEX[i]:`${qh}${i}.tex.webp?v=${Ph}`,n=>{n.colorSpace=nn,n.anisotropy=4,e(n)},0,t));async function _A(i){let e=await bA(i),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;Ni();let r=new zt,a=new Map,o=new Map,c=[];r.environment=Dh,r.environmentIntensity=.6;let l=new je().setRGB(...n.c,zn);for(let x of n.o){let y=x.g,w=y.p,M=a.get(w);if(!M){M=new wt;let D=new Os(new Int16Array(e,s+y.p,y.nv*4),4),N=new Os(new Int8Array(e,s+y.n,y.nv*4),4);M.setAttribute("position",new ks(D,3,0,!0)),M.setAttribute("normal",new ks(N,3,0,!0)),y.u>=0&&M.setAttribute("uv",new bt(new Float32Array(e,s+y.u,y.nv*2),2)),M.setIndex(new bt(y.big?new Uint32Array(e,s+y.i,y.ni):new Uint16Array(e,s+y.i,y.ni),1)),M.boundingSphere=new Wn(new F,1.8),a.set(w,M)}let T=x.mat,S=JSON.stringify(T)+(x.o===void 0?"":"f"+x.k),g=o.get(S);if(!g){let D=new je().setRGB(...T.c,zn);g=T.t?new Ki({map:await EA(T.t)}):new ts({color:D,roughness:Math.max(T.r,.12),metalness:T.m,clearcoat:T.k,clearcoatRoughness:.06,emissive:T.e?D:0,emissiveIntensity:Math.min(T.e,1)}),g.side=Wt,x.o!==void 0&&(g.transparent=!0),o.set(S,g)}let A=new ot(M,g);A.castShadow=!T.t&&x.o===void 0,A.receiveShadow=!T.t,A.frustumCulled=!1;let C=new Float32Array(e,s+x.k,x.nk*10),R={mesh:A,k:C,n:x.nk,s:y.s,o:x.o===void 0?null:new Float32Array(e,s+x.o,n.n)};Ih(R,0),(x.nk>1||R.o)&&c.push(R),r.add(A)}let u=[[-14,0],[5,0]];for(let x=1;x<=16;x++){let y=Math.PI/2*x/16;u.push([5+3*Math.sin(y),3-3*Math.cos(y)])}u.push([8,24]);let h=[],d=[];u.forEach(([x,y],w)=>{if(h.push(-40,x,y,40,x,y),w){let M=w*2;d.push(M-2,M-1,M+1,M-2,M+1,M)}});let f=new wt;f.setAttribute("position",new nt(h,3)),f.setIndex(d),f.computeVertexNormals();let m=new ot(f,new Ys({color:l,roughness:.85,emissive:l,emissiveIntensity:0}));m.receiveShadow=!0,r.add(m);let v=new Ri(16777215,1.75);v.position.set(-6.5,-5,8.5).multiplyScalar(1.4),v.target.position.set(0,0,1),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),v.shadow.radius=9,v.shadow.intensity=.5,v.shadow.bias=-6e-4,v.shadow.normalBias=.03,Object.assign(v.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:1,far:34}),r.add(v,v.target,new jr(l,1.05));let p=new Pt(20,1,5,60);return p.up.set(0,0,1),p.position.set(0,-19,5.6),p.lookAt(0,0,n.z),{scene:r,moving:c,cam:p,H:n,place:Ih,dist:Math.hypot(19,5.6-n.z)}}var wA=new kt,TA=new kt;function Ih(i,e){let{k:t,n,mesh:s}=i,r=e*(n-1),a=Math.min(Math.floor(r),Math.max(n-2,0)),o=n>1?r-a:0,c=a*10,l=n>1?c+10:c,u=h=>t[c+h]+(t[l+h]-t[c+h])*o;if(s.position.set(u(0),u(1),u(2)),s.quaternion.copy(wA.fromArray(t,c+3)).slerp(TA.fromArray(t,l+3),o),s.scale.set(u(7),u(8),u(9)).multiplyScalar(i.s),i.o){let h=e*(i.o.length-1),d=Math.min(Math.floor(h),i.o.length-2);s.material.opacity=i.o[d]+(i.o[d+1]-i.o[d])*(h-d),s.visible=s.material.opacity>.01}}function RA(i,e){let t=i.dataset.scene||xA[(i.getAttribute("href")||"").split(/[#/]/).pop().replace(/^service-|\.html$/g,"")],n=i.dataset.scene?i:i.querySelector(".cc-eco-card__visual");if(!t||!n||n.classList.contains("is-scene"))return;let s=n.querySelector("img");if(s||(s=new Image,s.alt="",n.replaceChildren(s)),s.src=Lc?window.SCENE_POSTERS[t]:`${qh}${t}.webp?v=${Ph}`,n.classList.add("is-scene"),di.matches)return;let r=document.createElement("canvas");n.append(r);let a={box:n,name:t,cv:r,cx:r.getContext("2d"),t:0,wait:0,fade:0,seen:!1,near:!1,s:null,old:null,idx:e};us.push(a),CA.observe(n)}var CA=new IntersectionObserver(i=>i.forEach(e=>{let t=us.find(n=>n.box===e.target);t.near=e.isIntersecting}),{rootMargin:"60% 0px"});function wf(i,e,t,n=0,s=0){let{s:r}=i,a=e/t,o=vA[i.name],c=(o[1]-o[0])/2*1.13,l=(o[3]-o[2])/2*1.2,u=Math.max(l,c/a);r.cam.fov=2*Math.atan(u)*180/Math.PI,r.cam.aspect=a,r.cam.updateProjectionMatrix(),r.cam.projectionMatrix.elements[8]=(o[0]+o[1])/2/(u*a),r.cam.projectionMatrix.elements[9]=(o[2]+o[3])/2/u;for(let h of r.moving)Ih(h,i.t);qt.setRenderTarget(null),qt.setViewport(n,s,e,t),qt.setScissor(n,s,e,t),qt.setScissorTest(!0),qt.clear(),qt.render(r.scene,r.cam)}var Ch=!1;async function IA(){let i=us.find(e=>e.near&&!e.s&&!e.load);if(!(!i||Ch||!Fi())){Ch=i.load=!0;try{let e=await _A(i.name);await qt.compileAsync(e.scene,e.cam),i.s=e}catch(e){console.warn("scene",i.name,e)}Ch=!1}}function Lh(i,e){let t=0,n=[];IA();for(let h of us){if(!h.near||!h.s)continue;let d=h.box.getBoundingClientRect();if(d.bottom<0||d.top>innerHeight)continue;t++,h.due=(h.due||0)+i;let f=e>=0?1:0;h.t!==f?(h.t=Math.max(0,Math.min(1,h.t+i*e/AA)),h.wait=0):(h.wait+=i*Math.max(Math.abs(e),.5))>yA&&(h.old=h.old||document.createElement("canvas"),h.old.width=h.cv.width,h.old.height=h.cv.height,h.old.getContext("2d").drawImage(h.cv,0,0),h.t=1-f,h.wait=0,h.fade=1);let m=Math.min(devicePixelRatio||1,2,ya<1.5?1.25:2),v=Math.round(h.box.clientWidth*m),p=Math.round(h.box.clientHeight*m);!v||!p||((h.cv.width!==v||h.cv.height!==p)&&(h.cv.width=v,h.cv.height=p,h.drawn=-1),!(h.drawn===h.t&&!(h.fade>0))&&(h.drawn>=0&&Math.min(d.bottom,innerHeight)-Math.max(d.top,0)<d.height*.08||n.push([h,v,p])))}let s=ya>2?9:ya>=2?3:ya>=1.5?2:1;if(n.length>s&&(n.sort((h,d)=>(d[0].drawn<0)-(h[0].drawn<0)||d[0].due-h[0].due),n.length=s),!n.length)return t;let r=Math.max(qt.domElement.width,2048,...n.map(h=>h[1])),a=0,o=0,c=0;for(let h of n)a+h[1]>r&&(a=0,o+=c,c=0),h.push(a,o),a+=h[1],c=Math.max(c,h[2]);let l=qt.domElement,u=o+c;(l.width<r||l.height<u)&&(qt.setPixelRatio(1),qt.setSize(Math.max(l.width,r),Math.max(l.height,u),!1));for(let[h,d,f,m,v]of n)wf(h,d,f,m,v);for(let[h,d,f,m,v]of n)h.cx.globalAlpha=1,h.cx.drawImage(l,m,l.height-v-f,d,f,0,0,d,f),h.fade>0&&(h.fade=Math.max(0,h.fade-h.due/MA),h.cx.globalAlpha=h.fade*h.fade*(3-2*h.fade),h.cx.drawImage(h.old,0,0,d,f)),h.cv.classList.add("is-on"),h.drawn=h.t,h.due=0;return t}function Tf(i){ya=i}function Rf(){document.querySelectorAll(".cc-eco-card, [data-scene]").forEach(RA)}window.__drawCard=(i,e,t)=>(qt.setSize(e,t,!1),wf(i,e,t),qt.domElement.toDataURL("image/webp",.9));function Cf(){let i=document.createElement("style");i.textContent=SA,document.head.append(i)}window.__cards=us;var qf=i=>Math.max(0,Math.min(1,i)),ds=(i,e,t)=>{let n=qf((i-e)/(t-e));return n*n*n*(n*(6*n-15)+10)},Pf=[],qA="http://www.w3.org/2000/svg",pn=[230,172],PA=[["M504 213H1238L1157 305H421Z"],["M604 362H790L708 454H519Z","M799 378L857 474.500 723 633.500H342L431 536.500H684L742 472Z"],["M838.500 362H1158L1079 454H893.500Z","M905.500 474H1029L873 655.500 824.500 570Z"]],Uc=[[829.5,259],[605,498],[998,509]],Fc=[790,434],If=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),DA=(i,e,t)=>`rgb(${If(i).map((n,s)=>Math.round(n+(If(e)[s]-n)*t)).join()})`;function LA(i){let e=i.querySelector(".ai-diagram-svg"),t=[...i.querySelectorAll(".ai-diagram-node")],n=i.querySelector(".ai-diagram-core");if(!e||t.length!==3||!n||i.classList.contains("is-formula"))return;i.classList.add("is-formula");let s=(d,f)=>{let m=document.createElementNS(qA,d);for(let v in f)m.setAttribute(v,f[v]);return m},r=s("circle",{cx:pn[0],cy:pn[1],r:40,fill:"none",stroke:"#1670FF","stroke-width":2,opacity:0});e.insertBefore(r,n),n.setAttribute("r",42);let a=["#854DFF","#FFA51F","#1FC9AE"],o=["#FFFFFF","#FFFFFF","#2E80FF"],c=PA.map(d=>{let f=s("g",{});return d.forEach(m=>f.append(s("path",{d:m}))),e.append(f),f}),l=t.map(d=>{let f=d.querySelector("circle");return[+f.getAttribute("cx"),+f.getAttribute("cy")]}),u=t.map(d=>d.querySelector("text"));[-9,9,0].forEach((d,f)=>u[f].setAttribute("dx",d));let h=d=>{let f=ds(d,0,.72),m=(1-f)*-1.15,v=1+(1-f)*.7,p=ds(d,.42,.84),x=ds(d,.36,.7),y=ds(d,.8,1);t.forEach((M,T)=>{let S=l[T][0]-pn[0],g=l[T][1]-pn[1],A=pn[0]+v*(S*Math.cos(m)-g*Math.sin(m)),C=pn[1]+v*(S*Math.sin(m)+g*Math.cos(m));M.setAttribute("transform",`translate(${A-l[T][0]} ${C-l[T][1]})`),u[T].style.opacity=y,M.style.opacity=c[T].style.opacity=ds(d,0,.22);let R=.165+(.074-.165)*p,D=Uc[T][0]+(Fc[0]-Uc[T][0])*p,N=Uc[T][1]+(Fc[1]-Uc[T][1])*p,q=A+(pn[0]-A)*p,O=C+(pn[1]-C)*p;c[T].setAttribute("transform",`translate(${q} ${O}) rotate(${(1-p)*(T-1)*14}) scale(${R}) translate(${-D} ${-N})`),c[T].setAttribute("fill",DA(a[T],o[T],ds(d,.6,.84)))});let w=x+.16*Math.sin(Math.PI*ds(d,.72,.92));n.setAttribute("transform",`translate(${pn}) scale(${w}) translate(${-pn[0]} ${-pn[1]})`),r.setAttribute("r",42+78*y),r.setAttribute("opacity",y>0?(1-y)*.7:0)};if(di.matches){h(1),c.forEach((d,f)=>{let m=s("svg",{x:pn[0]-(Fc[0]-342)*.074,y:pn[1]-(Fc[1]-213)*.074,width:66.304,height:32.782,viewBox:"342 213 896 443"});d.removeAttribute("transform"),m.append(d),e.append(m)});return}h(0),Pf.push({el:e,cur:-1,paint:h})}function Df(){let i=document.createElement("style");i.textContent=`.ai-section{overflow-x:clip}
    @media(min-width:1025px){.is-formula .ai-diagram-svg{max-width:400px;margin-block:0 18px}}.is-formula .ai-core-label{display:none}`,document.head.append(i)}function Lf(){document.querySelectorAll(".ai-diagram").forEach(LA)}function Uf(i){for(let e of Pf){let t=e.el.getBoundingClientRect();if(t.bottom<-innerHeight||t.top>innerHeight*1.5)continue;let n=qf((.95-(t.top+t.height/2)/innerHeight)/.45);e.cur!==n&&(e.cur=e.cur<0||Math.abs(n-e.cur)<3e-4?n:e.cur+(n-e.cur)*(1-Math.exp(-i*8)),e.paint(e.cur))}}var Bi=i=>Math.max(0,Math.min(1,i)),$t=(i,e,t)=>(t=Bi((t-i)/(e-i)),t*t*(3-2*t)),UA="vec3(.0667,.0667,.0941)",Uh=Math.PI/180,fi=Math.PI/8,Bc=[[0,90,.4],[0,52,.616],[fi,68,.52],[fi/2,45,.722],[fi/2,0,.985],[0,-47,.682],[fi/2,-50,.672]].map(([i,e,t])=>[Math.cos(e*Uh)*Math.cos(i),Math.sin(e*Uh),Math.cos(e*Uh)*Math.sin(i),t]),FA=(i,e)=>{let t=Math.hypot(i,e),n=Math.atan2(e,i),s=Math.round(n/(2*fi)),r=Math.abs(n-s*2*fi);return[t*Math.cos(r),t*Math.sin(r),s,n-s*2*fi<0?-1:1]};function Ff(i,e,t){let[n,s,r,a]=FA(i,t),o=9,c=0;Bc.forEach((m,v)=>{let p=m[0]*n+m[1]*e+m[2]*s;p>.01&&m[3]/p<o&&(o=m[3]/p,c=v)});let l=Bc[c],u=r*2*fi,h=Math.cos(u),d=Math.sin(u),f=l[2]*a;return[o,l[0]*h-f*d,l[1],l[0]*d+f*h]}function NA(){let i=5,e=()=>(i=i*16807%2147483647)/2147483647,t=[];for(let u=0;u<30;u++){let h=1-2*(u+.5)/30,d=u*2.39996+e()*.5,f=Math.sqrt(1-h*h);t.push([f*Math.cos(d),h,f*Math.sin(d),.93+e()*.27])}let n=(u,h,d)=>Math.sin(u*5+h*3)*Math.sin(h*6-d*4)*Math.sin(d*5+u*2),s=new Ws(1,38),r=s.attributes.position,a=r.count,o=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a*3);for(let u=0;u<a;u++){let h=Math.hypot(r.getX(u),r.getY(u),r.getZ(u)),d=r.getX(u)/h,f=r.getY(u)/h,m=r.getZ(u)/h;r.setXYZ(u,d,f,m);let v=9;for(let p of t){let x=p[0]*d+p[1]*f+p[2]*m;x>.01&&(v=Math.min(v,p[3]/x))}o[u]=Math.min(v,1.35)*(1.02+.035*n(d*2,f*2,m*2)),c[u]=Ff(d,f,m)[0]*1.12}for(let u=0;u<a;u+=3){let h=0,d=0,f=0;for(let v=0;v<3;v++)h+=r.getX(u+v),d+=r.getY(u+v),f+=r.getZ(u+v);let m=Ff(h/3,d/3,f/3);for(let v=0;v<3;v++)l.set(m.slice(1),(u+v)*3)}return s.deleteAttribute("uv"),s.deleteAttribute("normal"),s.setAttribute("aRock",new bt(o,1)),s.setAttribute("aCut",new bt(c,1)),s.setAttribute("aF",new bt(l,3)),s}var Nh=1.12,Bh=(()=>{let i=[];for(let e=0;e<8;e++)Bc.forEach((t,n)=>{if(!n){e||i.push([0,1,0,t[3]*Nh]);return}let s=e*2*fi,r=Math.cos(s),a=Math.sin(s);for(let o of t[2]>.001&&n!==2?[1,-1]:[1])i.push([t[0]*r-t[2]*o*a,t[1],t[0]*a+t[2]*o*r,t[3]*Nh,n])});return i})();function BA(){let i=[],e=[],t=[],n=[],s=[],r=(u,h=0,d=0)=>new F(u,h,d),a=3,o=()=>(a=a*16807%2147483647)/2147483647;for(let u of Bh){let h=r(u[0],u[1],u[2]),d=r(-h.z||1,0,h.x||0).normalize(),f=r().crossVectors(h,d),m=h.clone().multiplyScalar(u[3]),v=[[-4,-4],[4,-4],[4,4],[-4,4]].map(([S,g])=>m.clone().addScaledVector(d,S).addScaledVector(f,g));for(let S of Bh)if(S!==u){let g=C=>S[0]*C.x+S[1]*C.y+S[2]*C.z-S[3],A=[];if(v.forEach((C,R)=>{let D=v[(R+1)%v.length],N=g(C),q=g(D);N<=1e-6&&A.push(C),(N<-1e-6&&q>1e-6||N>1e-6&&q<-1e-6)&&A.push(C.clone().lerp(D,N/(N-q)))}),v=A,v.length<3)break}if(v.length<3||(v=v.filter((S,g)=>S.distanceTo(v[(g+1)%v.length])>.001),v.length<3))continue;let p=v.reduce((S,g)=>S.add(g),r(0)).divideScalar(v.length),x=Math.max(...v.map(S=>S.distanceTo(p))),y=[o()*2-1,o()*2-1,o()*2-1,o()];r().crossVectors(v[1].clone().sub(v[0]),v[2].clone().sub(v[0])).dot(h)<0&&v.reverse();let w=v.map(S=>p.clone().addScaledVector(S.clone().sub(p),.7).addScaledVector(h,-Math.min(.2,x*.42))),M=p.clone().addScaledVector(h,-Math.min(.2,x*.42)*1.5),T=(S,g,A,C,R)=>{let D=R?r().crossVectors(g.clone().sub(S),A.clone().sub(S)).normalize():h;[S,g,A].forEach((N,q)=>{i.push(N.x,N.y,N.z),e.push(D.x,D.y,D.z),t.push(p.x,p.y,p.z),n.push(C[q],R),s.push(...y)})};v.forEach((S,g)=>{let A=v[(g+1)%v.length],C=w[g],R=w[(g+1)%v.length],D=r().crossVectors(A.clone().sub(S),p.clone().sub(S)).length()/A.distanceTo(S);T(S,A,p,[0,0,D],0),T(A,S,C,[0,0,.08],1),T(A,C,R,[0,.08,.08],1),T(R,C,M,[0,0,.2],1)})}let c=new wt,l=(u,h,d)=>c.setAttribute(u,new nt(h,d));return l("position",i,3),l("normal",e,3),l("aC",t,3),l("aE",n,2),l("aR",s,4),c}var fs=i=>i.toFixed(5),VA=Bc.map((i,e)=>`t(vec3(${i.slice(0,3).map(fs)}),${fs(i[3])},${e}.);`+(i[2]>.001?`t(vec3(${fs(i[0])},${fs(i[1])},${fs(-i[2])}),${fs(i[3])},-9.);`:"")).join(`
`),Bf=Bh.filter(i=>!i[4]||i[4]===1||i[4]===2||i[4]===5),Nf=Bf.length,pi=`${ls}uniform sampler2D orb;
vec3 env(vec3 d){vec2 q=d.xy*.455;if(d.z<0.)q=vec2(-q.x,q.y)*.92;vec3 c=pow(texture2D(orb,q+.5).rgb,vec3(2.7))*1.35;return c+vec3(1.,.95,1.)*(2.6*box(d,vec3(-.45,.78,.5),.93,.965)+1.6*box(d,vec3(.8,.3,.55),.955,.98)+1.3*strip(d,vec3(.55,.75,-.12),.02,.05)*box(d,vec3(-.3,.3,1.),.2,.7));}
vec3 split(vec3 d,vec3 a){return vec3(env(normalize(d+a)).r,env(d).g,env(normalize(d-a)).b);}`,Vf=`uniform vec4 PL[${Nf}];uniform mat3 rot;
vec3 gem(vec3 o,vec3 n,vec3 v,float e,float wide){vec3 V=v*rot,d=refract(V,n,.455),c=vec3(0.),w=vec3(1.),r=reflect(V,n);float F=.05+.95*pow(1.-max(dot(-V,n),0.),5.);
 vec3 p=o-n*.002;
 for(int b=0;b<3;b++){float t=9.;vec3 m=vec3(0.,1.,0.);for(int i=0;i<${Nf};i++){float k=dot(d,PL[i].xyz);if(k>1e-4){float q=(PL[i].w-dot(p,PL[i].xyz))/k;if(q>1e-4&&q<t){t=q;m=PL[i].xyz;}}}
  if(t>8.)t=.5;p+=d*t;w*=exp(-t*vec3(.16,.26,.04));vec3 x=refract(d,-m,2.2);float R=1.;if(dot(x,x)>.1){R=.1+.9*pow(1.-abs(dot(d,m)),3.);c+=w*(1.-R)*(b==0?split(rot*x,vec3(.05,-.03,.02)):env(rot*x));}w*=R;d=reflect(d,m);p-=m*.001;}
 c+=w*env(rot*d)*.9;
 c=mix(vec3(dot(c,vec3(.33))),c,1.12);c=max(c,0.)*.92+vec3(.012,.006,.04);c+=env(rot*r)*(F*1.1+.05);
 float bev=1.-smoothstep(0.,wide,e);c+=(env(normalize(rot*(r+vec3(.25,.5,.1))))*.6+vec3(.22,.18,.36))*bev*.6;return c;}`,OA=`attribute float aRock,aCut;uniform float cut;varying vec3 vP,vL,vO;
void main(){vec3 p=position*mix(aRock,aCut,cut);vO=p;vL=position;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,kA=`precision highp float;varying vec3 vP,vL,vO;uniform vec3 eye;uniform float cut,scan,seek,lines,draw,time;${pi}${Vf}
float m1,m2,id;vec3 N,D;
void t(vec3 n,float d,float i){float r=dot(n,D);if(r<.01)return;r=d/r;if(r<m1){m2=m1;m1=r;N=n;id=i;}else if(r<m2)m2=r;}
float hill(vec3 p){float a=n3(p*3.),b=1.-abs(n3(p*7.+3.)*2.-1.),c=n3(p*17.),d=n3(p*41.),e=1.-abs(n3(p*90.)*2.-1.);return a*.5+b*b*.32+c*.17+d*.085+e*.035;}
void main(){vec3 v=normalize(vP-eye),l=normalize(vL);
 float k=.392699,a=atan(l.z,l.x),w=floor(a/(2.*k)+.5),b=a-w*2.*k,s=b<0.?-1.:1.,q=length(l.xz);D=vec3(q*cos(b),l.y,q*sin(b)*s);m1=m2=9.;N=vec3(0.,1.,0.);id=0.;
 ${VA}
 if(id<0.){s=-s;}float ca=cos(w*2.*k),sa=sin(w*2.*k);vec3 nc=vec3(N.x,N.y,N.z*s);nc=normalize(vec3(nc.x*ca-nc.z*sa,nc.y,nc.x*sa+nc.z*ca));
 float e=m2-m1,fr=cut*1.5-.25-(n3(vO*2.4+2.)*.55+(.5-l.y*.5)*.45),mx=smoothstep(-.012,.012,fr);vec3 o=vec3(0.);
 if(mx<1.){                                                  // the rough stone: dark, sharp grain, wet highlights
  vec3 g=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(g,v)>0.)g=-g;vec3 G=g*rot;
  vec3 X=normalize(cross(G,vec3(.31,.9,.3))),Y=cross(G,X);float z=.012,h0=hill(vO),hx=hill(vO+X*z)-h0,hy=hill(vO+Y*z)-h0;vec3 n=normalize(rot*normalize(G-(X*hx+Y*hy)/z*.3));
  float dif=max(dot(n,normalize(vec3(-.55,.75,.6))),0.),f=1.-abs(dot(n,v)),cav=smoothstep(.3,.72,h0);vec3 r=reflect(v,n);
  vec3 c=mix(vec3(.018,.014,.03),vec3(.11,.085,.15),cav)*(.25+2.6*dif)+env(r)*(.035+.5*pow(f,3.))*(.35+.65*cav)+vec3(1.,.42,.16)*.1*max(dot(n,normalize(vec3(.8,-.45,.3))),0.);
  c+=vec3(1.,.95,1.)*pow(max(dot(r,normalize(vec3(-.45,.7,.6))),0.),34.)*.5*cav;
  float sp=h3(floor(vO*70.));c+=step(.985,sp)*pow(max(sin(sp*900.+time*1.3+dot(v,vO)*18.),0.),8.)*vec3(1.3,1.1,1.6)*dif*2.;   // tiny grains that glitter
  // cracks open onto glass: the searching light wakes them up
  float ve=abs(n3(vO*2.3+3.)-.5)+.22*abs(n3(vO*8.)-.5),y=vO.y-scan,near=exp(-y*y*7.),band=exp(-y*y*420.),core=smoothstep(.052,.018,ve),lip=smoothstep(.085,.05,ve)-core;
  vec3 in1=env(normalize(refract(v,n,.7)+l*.5+(n3(vO*9.)-.5)*.5));float wake=seek*(near*1.6+.22)+lines*.12;
  c=mix(c,(in1*1.6+vec3(.3,.12,.8)*.5)*wake*1.8,core);c+=lip*vec3(.75,.55,1.)*wake*.16;
  c+=seek*(vec3(.9,.8,1.)*band*(.5+1.6*cav)*.8+vec3(.55,.35,1.)*exp(-y*y*26.)*(.05+.5*dif)*.5);
  // the plan: hair-thin lines of the future cut
  float px=fwidth(e)+.0004,on=smoothstep(draw+.03,draw-.03,-vO.y),ln=(1.-smoothstep(px*.6,px*1.5,min(e,.2)))*on,hal=exp(-e*34.)*on,tip=exp(-pow((-vO.y-draw)*22.,2.));
  c=mix(c,c*.55,lines)+lines*(vec3(.86,.78,1.)*ln*3.4+vec3(.42,.2,1.)*hal*.42+vec3(.8,.7,1.)*tip*(.15+.8*cav)*.6);
  o=c;}
 if(mx>0.){vec3 c=gem(m1*l*${fs(Nh)},nc,v,e,.011);o=mix(o,c,mx);}
 o+=(vec3(1.,.55,.95)*exp(-fr*fr*2600.)*3.+vec3(.8,.25,1.)*exp(-fr*fr*160.)*.35)*step(.001,cut)*step(cut,.999);
 gl_FragColor=vec4(o,1.);}`,zA=`attribute vec3 aC;attribute vec4 aR;attribute vec2 aE;uniform float burst;varying vec3 vP,vO,vN;varying vec2 vE;varying mat3 vT;
vec3 spinV(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){vE=aE;vO=position;float b=burst*burst,a=b*(3.+5.*aR.w);vec3 k=normalize(aR.xyz+vec3(.01,.02,.03)),d=normalize(aC);
 vec3 p=aC+spinV(position-aC,k,a)*(1.-.35*b)+d*b*(1.5+2.4*aR.w)+vec3(0.,b*(aR.x)*.9,0.);vN=spinV(normal,k,a);vT=mat3(spinV(vec3(1.,0.,0.),k,a),spinV(vec3(0.,1.,0.),k,a),spinV(vec3(0.,0.,1.),k,a));
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,GA=`precision highp float;varying vec3 vP,vO,vN;varying vec2 vE;varying mat3 vT;uniform vec3 eye;uniform float burst;${pi}${Vf}
void main(){if(vE.y>.5&&burst<.004)discard;vec3 v=normalize(vP-eye),n=normalize(vN);vec3 W=rot*n;float al=1.-smoothstep(.4,.86,burst);if(al<.01)discard;
 vec3 whole=vec3(0.),alone=vec3(0.);float u=smoothstep(.0,.12,burst);
 if(u<1.)whole=gem(vO,normalize(n*vT),v*mat3(1.),vE.x,.011);
 if(u>0.){if(dot(W,v)>0.)W=-W;float f=1.-abs(dot(W,v)),F=.06+.94*pow(f,4.);vec3 x=refract(v,W,.62),r=reflect(v,W);vec3 c=split(normalize(x+vO*.45),vec3(.05,-.04,0.))*1.05+split(normalize(reflect(x,normalize(vO+vec3(.1,.3,.2)))),vec3(.04))*.45;
  alone=c*(.28+.5*min(dot(c,vec3(.33)),1.4))*vec3(.92,.84,1.15)+env(r)*F+vec3(.018,.008,.06);alone+=(env(normalize(r+vec3(.2,.5,.1)))+vec3(.4,.32,.7))*(1.-smoothstep(0.,.014,vE.x))*.5;}
 vec3 o=mix(whole,alone,u);float a=mix(1.,.82,u)*al;gl_FragColor=vec4(o*a,a);}`,HA="attribute float aB;varying vec3 vP,vL,vN;varying float vB;void main(){vL=position;vB=aB;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",WA=`precision highp float;varying vec3 vP,vL,vN;varying float vB;uniform vec3 eye;uniform float flare,alpha,blue,time;uniform mat3 turn;uniform vec3 home;${pi}
// triangular facets on the back wall; e = distance to the nearest cut line
vec3 cell(vec2 p,float s,out float e){vec2 g=p*s,q=vec2(g.x+g.y*.577,g.y*1.155),i=floor(q),f=fract(q);float up=step(1.,f.x+f.y);vec3 b=up>.5?vec3(1.-f.x,1.-f.y,f.x+f.y-1.):vec3(f.x,f.y,1.-f.x-f.y);e=min(b.x,min(b.y,b.z))/s;vec3 k=vec3(i,up*3.);return vec3(h3(k+.5),h3(k+5.5),h3(k+9.5))-.5;}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;float f=1.-abs(dot(n,v)),F=.05+.95*pow(f,5.);
 vec3 V=v*turn,M=n*turn,x=refract(V,M,.64);float e1,e2;vec2 pb=vL.xy+home.xy+x.xy/max(-x.z,.35)*(vL.z+.3);vec3 j=cell(pb,1.75,e1),j2=cell(pb*mat2(.8,.6,-.6,.8)+x.xy*.5,3.1,e2);
 vec3 m=normalize(vec3(j.xy*1.25,1.)),r1=reflect(x,m),m2=normalize(vec3(j2.xy*1.1,-1.)),r2=reflect(r1,m2),o1=normalize(turn*r1),o2=normalize(turn*r2);
 vec3 c=split(o1,vec3(.05,-.03,.02))*.85+split(o2,vec3(-.04,.05,0.))*.6;float lum=dot(c,vec3(.3,.5,.2));
 vec3 clear=mix(vec3(lum),c,.34)*vec3(.94,1.04,1.2)*(.5+.45*min(lum,1.6))+vec3(.075,.09,.14)*(.7+j.z),bl=lum*vec3(.0,.24,1.5)+vec3(.0,.045,.5)*(.8+j.z*1.3)+vec3(.12,.35,.7)*pow(min(lum,2.),3.)*.1;
 c=mix(clear,bl,blue);float px=fwidth(e1)+.0005;c+=(1.-smoothstep(px*.5,px*1.8,e1))*mix(vec3(.6,.62,.8),vec3(.15,.4,1.1),blue)*.35;
 vec3 r=reflect(v,n);c+=env(r)*mix(vec3(1.),vec3(.2,.45,1.1),blue)*(F+.05);
 float rim=1.-smoothstep(0.,.035,vB);c+=rim*mix(vec3(.9,.9,1.15),vec3(.2,.55,1.5),blue)*(.25+.7*max(n.y,0.));
 float sw=exp(-pow((vL.x+home.x+(vL.y+home.y)*.5-(fract(time*.14)*7.-3.5))*3.2,2.));c+=sw*(.12+.9*j.x*j.x*3.)*mix(vec3(1.),vec3(.1,.4,1.3),blue);
 c*=1.+flare*.35;c+=flare*mix(vec3(.2,.22,.32),vec3(.0,.09,.6),blue)*.3;gl_FragColor=vec4(c*alpha,alpha);}`,YA="varying vec3 vP,vI;void main(){vI=position+vec3(float(gl_InstanceID)*1.7);vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",JA=`precision highp float;varying vec3 vP,vI;uniform vec3 eye;uniform float alpha;${pi}void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP))),v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;
 float a=n3(vI*5.),b=n3(vI*13.);n=normalize(n+(vec3(a,b,n3(vI*9.+4.))-.5)*.55);float d=max(dot(n,normalize(vec3(-.55,.75,.6))),0.);vec3 r=reflect(v,n);
 vec3 c=mix(vec3(.03,.024,.045),vec3(.13,.1,.17),a)*(.25+2.6*d)+env(r)*(.05+.5*pow(1.-abs(dot(n,v)),3.));gl_FragColor=vec4(c*alpha,alpha);}`,Oc="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Vh="precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u)*.204;c+=(texture2D(t,u+d*1.407)+texture2D(t,u-d*1.407))*.304;c+=(texture2D(t,u+d*3.294)+texture2D(t,u-d*3.294))*.094;gl_FragColor=vec4(min(c.rgb,vec3(6.)),1.);}",Oh=`precision highp float;varying vec2 u;uniform sampler2D pic,b1,b2;uniform vec2 ctr,step1;uniform float asp,unit,time,glow,plan,launch,lift,ring,pr,fx;uniform vec4 sp[22];${ls}
float Y(vec4 c){return dot(c,vec4(.3,.59,.11,.35));}
float ln(float d,float w){return 1.-smoothstep(w*.35,w*1.35,abs(d));}
vec4 T(vec2 o){vec4 c=texture2D(pic,u+o*step1);return vec4(c.rgb/(1.+max(c.r,max(c.g,c.b))),c.a);}
void main(){vec2 p=(u-ctr)*vec2(asp,1.)/unit;float r=length(p),px=pr/unit;vec3 c=vec3(0.);
 vec3 tone=mix(vec3(.42,.24,.95),vec3(.1,.4,1.),launch);c+=tone*glow*exp(-r*r*.7)*.42;
 if(plan>.001){float a=atan(p.y,p.x)+time*.08,da=smoothstep(.3,.5,abs(fract(a*9.549)-.5));vec3 k=vec3(.77,.71,.99);
  c+=k*plan*(ln(r-1.62,px)*.75+exp(-abs(r-1.62)*26.)*.12+ln(r-1.78,px)*da*.5*step(1.7,r)+smoothstep(.94,.955,abs(fract(a*5.73)-.5)*2.)*smoothstep(.0,.008,.05-abs(r-1.67))*.6);
  float ax=smoothstep(2.05,1.9,r)*step(.5,fract(r*9.));c+=k*plan*.3*ax*(ln(p.x,px)+ln(p.y,px));
  float s=time*.5;vec2 d1=vec2(cos(s),sin(s))*1.62,d2=-vec2(cos(s*.7+1.),sin(s*.7+1.))*1.78;c+=plan*(smoothstep(.042,.03,length(p-d1))+smoothstep(.034,.024,length(p-d2))+vec3(.5,.35,1.)*(exp(-length(p-d1)*16.)+exp(-length(p-d2)*18.))*.6)*1.6;}
 if(launch>.001){float y=p.y-lift,b=exp(-p.x*p.x*(3.5+3.*smoothstep(-2.,0.,y)))*smoothstep(.2,-.5,y),st=n3(vec3(p.x*9.,y*.9+time*2.6,time*.4))*n3(vec3(p.x*26.,y*.6+time*4.,3.));c+=vec3(.12,.42,1.)*launch*b*(.22+1.3*st);c+=vec3(.7,.88,1.)*launch*(exp(-p.x*p.x*900.)*.9+exp(-p.x*p.x*70.)*.28)*smoothstep(.0,-.6,y);
  for(int i=0;i<22;i++){vec2 s=p-sp[i].xy;if(abs(s.x)<.12&&abs(s.y)<.12){float z=sp[i].z,l=length(s);c+=mix(vec3(.3,.6,1.),vec3(1.),fract(float(i)*.37))*launch*sp[i].w*(smoothstep(z,z*.4,length(s*vec2(1.,.3)))+exp(-l*34.)*.4*smoothstep(.12,.06,l));}}}
 if(ring>0.&&ring<1.){float R=ring*3.2;c+=vec3(.5,.6,1.)*(exp(-pow((r-R)*30.,2.))+.35*exp(-pow((r-R)*7.,2.)))*(1.-ring);}
 vec2 e=min(u,1.-u);float ed=smoothstep(0.,.3,e.x)*smoothstep(0.,.12,e.y);c*=ed;
 vec4 m=T(vec2(0.)),q=m,w=m;vec4 nw=T(vec2(-.5,.5)),ne=T(vec2(.5)),sw=T(vec2(-.5)),se=T(vec2(.5,-.5));
 float a1=Y(nw),a2=Y(ne),a3=Y(sw),a4=Y(se),ym=Y(m),lo=min(ym,min(min(a1,a2),min(a3,a4))),hi=max(ym,max(max(a1,a2),max(a3,a4)));vec3 k;
 if(fx>.5&&hi-lo>.06){vec2 g=vec2((a3+a4)-(a1+a2),(a1+a3)-(a2+a4));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a1+a2+a3+a4)*.03,.008)),-4.,4.);vec4 q1=.5*(T(g*-.167)+T(g*.167)),q2=q1*.5+.25*(T(g*-.5)+T(g*.5));float y2=Y(q2);q=(y2<lo||y2>hi)?q1:q2;k=q.rgb;}
 else{w=(nw+ne+sw+se)*.25;if(fx<.5)q=(m+w)*.5;k=q.rgb+(m.rgb-w.rgb)*.55;}
 k=clamp(k,0.,.93);vec3 s=k/(1.-max(k.r,max(k.g,k.b)))+(texture2D(b1,u).rgb*.1+texture2D(b2,u).rgb*.075)*ed;
 s*=.5;s=clamp(s*(2.51*s+.03)/(s*(2.43*s+.59)+.14),0.,1.);s=pow(s,vec3(1./2.2));
 vec3 back=1.-(1.-${UA})*exp(-c*1.1);gl_FragColor=vec4(back*(1.-q.a)*(1.-s*(1.-q.a))+s+(fract(sin(dot(u,vec2(12.9,78.2))*917.)*43758.5)-.5)/255.,1.);}`,QA=`
 .fm-process.is-journey{overflow:clip}.is-journey header{position:relative;z-index:1;pointer-events:none}.fm-journey{position:relative;margin-top:-56px;height:calc(100vh + 270vh)}
 .fm-process.is-journey{padding-bottom:0!important}
 .fm-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
 .fm-stage{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab}.fm-stage:active{cursor:grabbing}
 .is-journey .fm-steps{margin:0!important;border:0}.is-journey .fm-step{border:0;opacity:1!important;transform:none!important;visibility:visible!important}.is-journey .fm-plus{display:none}
 .fm-sound{position:absolute;z-index:2;top:104px;right:0;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 15px;border-radius:99px;border:1px solid #ffffff2e;background:#191922b3;color:#f5f3ef;font:500 13px/1 Inter,sans-serif;pointer-events:auto;cursor:pointer}.fm-sound:hover{border-color:#c4b5fd}.fm-sound:focus-visible{outline:2px solid #c4b5fd;outline-offset:3px}.fm-sound svg{width:17px;height:17px;flex:none}@media(max-width:1024px) and (max-height:700px){.fm-sound{width:44px;padding:0;justify-content:center}.fm-sound span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}.fm-sound.is-off .fm-waves{display:none}.fm-sound:not(.is-off) .fm-cross{display:none}
 .fm-bar{position:absolute;display:flex;gap:6px}.fm-bar i{flex:1;height:3px;border-radius:3px;background:#ffffff26;overflow:hidden}.fm-bar i::after{content:"";display:block;height:100%;background:linear-gradient(90deg,#854dff,#c4b5fd);transform:scaleX(var(--k,0));transform-origin:0 50%}
 @media(max-width:1024px){
  .fm-stage{height:calc(100% - 215px)}
  .is-journey .fm-steps{position:absolute;left:0;right:0;bottom:0;height:240px;pointer-events:none}
  .is-journey .fm-step{position:absolute;inset:26px 0 auto;opacity:0!important;transform:translateY(18px)!important;transition:opacity .35s,transform .5s cubic-bezier(.2,.7,.2,1)!important}
  .is-journey .fm-step.is-past{transform:translateY(-18px)!important}.is-journey .fm-step.is-now{opacity:1!important;transform:none!important;transition-delay:.08s!important}
  .is-journey .fm-step summary{display:block;padding:0;font-size:clamp(2rem,9vw,3.2rem);letter-spacing:-.045em;line-height:1.08}.is-journey .fm-number{display:block;margin-bottom:8px;letter-spacing:.1em}
  .is-journey .fm-step p{padding:0 76px 0 0;margin:10px 0 0;font-size:1rem;line-height:1.55}.fm-bar{left:0;right:0;bottom:242px}
  .is-journey .fm-pin>.fm-in{position:absolute;inset:0;pointer-events:none;width:100%;margin:0 auto}
 }
 @media(min-width:1025px){
  .fm-journey{margin-top:min(0px,max(-190px,calc(244px - 50vh)))}
  .fm-pin>.fm-in{position:absolute;inset:0;display:flex;align-items:center;pointer-events:none}.is-journey .fm-steps{width:min(41%,560px);pointer-events:auto}
  .is-journey .fm-step{border-top:1px solid #ffffff1f;transition:opacity .4s!important;opacity:.42!important}.is-journey .fm-step.is-now{opacity:1!important}.is-journey .fm-step:hover{opacity:.8!important}.is-journey .fm-step.is-now:hover{opacity:1!important}
  .is-journey .fm-step summary{padding:18px 0;font-size:clamp(1.5rem,2.3vw,2.3rem);grid-template-columns:3rem 1fr}
  .is-journey .fm-step p{max-height:0;margin:0;overflow:hidden;opacity:0;padding-left:4rem;transition:max-height .5s cubic-bezier(.2,.7,.2,1),opacity .4s,margin .5s}.is-journey .fm-step.is-now p{max-height:90px;opacity:1;margin:-4px 0 20px}
  .fm-bar{display:none}.fm-stage{left:36%;width:64%}
 }`,Ae=null,ps=2,kc=Array.from({length:22},()=>new ft);function kh(i){ps=i}function Of(){let i=document.querySelector(".fm-process"),e=i&&i.querySelector(".fm-steps");if(!e||Ae||di.matches||document.querySelector(".cc-hero.no-3d"))return;let t=document.createElement("style");t.textContent=QA,document.head.append(t);let n=e.parentElement,s=document.createElement("div"),r=document.createElement("div"),a=document.createElement("div"),o=document.createElement("canvas"),c=document.createElement("div");s.className="fm-journey",r.className="fm-pin",a.className="fm-wrap fm-in",o.className="fm-stage",o.setAttribute("aria-hidden","true"),c.className="fm-bar",c.setAttribute("aria-hidden","true"),c.innerHTML="<i></i><i></i><i></i><i></i><i></i>";let l=document.createElement("div");l.style.cssText="position:relative;width:100%;height:100%;display:flex;align-items:center";let u=document.createElement("button");u.type="button",u.className="fm-sound is-off",u.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="fm-waves" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/><path class="fm-cross" d="m16 9.500 5 5m0-5-5 5"/></svg><span></span>';let h=u.lastElementChild,d=()=>{let v=lt.on&&Yt(),p=v?"Sound on":lt.on?"Tap for sound":"Sound off";h.textContent!==p&&(h.textContent=p,u.classList.toggle("is-off",!v),u.setAttribute("aria-pressed",String(v)))};u.addEventListener("click",()=>{let v=document.querySelector(".is-3d-controls button:last-child");u.dataset.live?(v?v.click():lt.on=!lt.on,lt.on||xf()):(vn(),!lt.on&&v&&v.click(),setTimeout(()=>rr(["scan","plan","cut","lock","launch"][Math.max(0,Ae.now)],.8),120)),setTimeout(d,200)}),u.addEventListener("pointerdown",()=>{u.dataset.live=lt.on&&Yt()?"1":""}),u.addEventListener("keydown",()=>{u.dataset.live=lt.on&&Yt()?"1":""}),l.append(e,c,u),a.append(l),r.append(o,a),s.append(r),n.after(s),i.classList.add("is-journey");let f=[...e.querySelectorAll(".fm-step")];f.forEach((v,p)=>{v.open=!0,v.querySelector("summary").addEventListener("click",x=>{x.preventDefault();let y=s.getBoundingClientRect();scrollTo({top:scrollY+y.top+(y.height-innerHeight)*(p+.5)/5,behavior:"smooth"})})}),Ae={road:s,pin:r,cv:o,cx:o.getContext("2d"),items:f,bars:[...c.children],p:-1,now:-1,t:0,yaw:0,vy:0,tilt:0,tx:0,ty:0,mx:0,my:0,ring:0,G:null,label:d,warm:!1};let m=null;o.addEventListener("pointerdown",v=>{m=[v.clientX,v.clientY];try{o.setPointerCapture(v.pointerId)}catch{}}),o.addEventListener("pointermove",v=>{if(!m)return;let p=(v.clientX-m[0])*.011;Ae.yaw+=p,Ae.vy=p*40,Ae.tilt=Math.max(-.5,Math.min(.5,Ae.tilt+(v.clientY-m[1])*.004)),m=[v.clientX,v.clientY]});for(let v of["pointerup","pointercancel"])o.addEventListener(v,()=>{m=null});matchMedia("(hover:hover)").matches&&r.addEventListener("pointermove",v=>{Ae.tx=v.clientX/innerWidth*2-1,Ae.ty=v.clientY/innerHeight*2-1},{passive:!0})}function XA(){let i=new zt,e=new Pt(24,1,1,60);e.position.set(0,0,12);let t={value:e.position},n={value:hs.orb},s={transparent:!0,blending:Ci,blendSrc:Ii,blendDst:oi},r={nz:ui,eye:t,orb:n,PL:{value:Bf.map(U=>new ft(U[0],U[1],U[2],U[3]))},cut:{value:0},burst:{value:0},scan:{value:0},seek:{value:1},lines:{value:0},draw:{value:-2},time:{value:0},rot:{value:new ze}},a=new Dt;i.add(a);let o=new ot(NA(),new vt({vertexShader:OA,fragmentShader:kA,uniforms:r})),c=new ot(BA(),new vt({vertexShader:zA,fragmentShader:GA,uniforms:r,side:Wt,...s}));for(let U of[o,c])U.frustumCulled=!1,U.renderOrder=5,a.add(U);let l=new Dt,u=[];i.add(l);let h=9,d=()=>(h=h*16807%2147483647)/2147483647,f={flare:{value:0},alpha:{value:0}};Th.forEach((U,X)=>{let G=U.reduce((Ie,Qe)=>Ie+Qe[0],0)/U.length,K=U.reduce((Ie,Qe)=>Ie+Qe[1],0)/U.length,oe=270,ye=U.map(([Ie,Qe])=>[(Ie-G)/oe,(K-Qe)/oe]),De=new Yn(new Tn(ye.map(Ie=>new ce(...Ie))),{depth:.3,bevelEnabled:!0,bevelThickness:.1,bevelSize:.055,bevelOffset:-.055,bevelSegments:1,steps:1});De.translate(0,0,-.15),De.computeVertexNormals();let Y=De.attributes.position,he=De.attributes.normal,Ee=new Float32Array(Y.count);for(let Ie=0;Ie<Y.count;Ie++)Ee[Ie]=Math.abs(he.getZ(Ie))>.95?.2:Y.getZ(Ie)>.2||Y.getZ(Ie)<-.2?0:.06;De.setAttribute("aB",new bt(Ee,1));let Pe=new F((G-790)/oe,(434-K)/oe,0),fe={value:new ze},Ue=new ot(De,new vt({vertexShader:HA,fragmentShader:WA,uniforms:{nz:ui,eye:t,orb:n,time:r.time,...f,turn:fe,home:{value:Pe},blue:{value:X>2?1:0}},...s}));Ue.renderOrder=9,Ue.frustumCulled=!1;let pt=X*1.2566+.6;u.push({G:Ue,h:Pe,turn:fe,f:new F(Math.cos(pt)*2.1,Math.sin(pt)*1.7,.8-d()*1.6),r:[d()*5-2.5,d()*6-3,d()*5-2.5],d:X*.09}),l.add(Ue)});let m=90,v=new vt({vertexShader:YA,fragmentShader:JA,uniforms:{nz:ui,eye:t,orb:n,alpha:{value:1}},side:2,...s}),p=new Ws(1,1),x=p.attributes.position;for(let U=0;U<x.count;U++){let X=x.getX(U),G=x.getY(U),K=x.getZ(U),oe=.78+.4*Math.abs(Math.sin(X*7.3+G*4.1)*Math.cos(K*6.7-G*3.3));x.setXYZ(U,X*oe,G*oe,K*oe)}let y=new ji(p,v,m);y.frustumCulled=!1,y.renderOrder=8,i.add(y);let w=[];for(let U=0;U<m;U++){let X=1-2*(U+.5)/m,G=U*2.4,K=Math.sqrt(1-X*X);w.push({d:new F(K*Math.cos(G),X,K*Math.sin(G)),s:.018+d()**3*.2,w:d()*6,k:d()})}let M={type:Nt,depthBuffer:!1},T=new xt(4,4,{type:Nt}),S=new xt(4,4,M),g=new xt(4,4,M),A=new xt(4,4,M),C=new xt(4,4,M),R={nz:ui,pic:{value:T.texture},b1:{value:g.texture},b2:{value:C.texture},step1:{value:new ce},ctr:{value:new ce(.5,.5)},asp:{value:1},unit:{value:.2},time:r.time,glow:{value:.5},plan:{value:0},launch:{value:0},lift:{value:0},ring:{value:0},pr:{value:.001},fx:{value:1},sp:{value:kc}},D=(U,X)=>new vt({vertexShader:Oc,fragmentShader:U,uniforms:X,depthTest:!1,depthWrite:!1}),N=D(Vh,{t:{value:null},d:{value:new ce}}),q=D(Oh,R),O=new zt,z=new ot(new rn(2,2),q),k=new Rn;return z.frustumCulled=!1,O.add(z),{scene:i,cam:e,U:r,B:R,P:f,stone:a,rough:o,shards:c,mark:l,pieces:u,chips:y,chipM:v,cd:w,full:T,b1:S,b2:g,b3:A,b4:C,qs:O,qc:k,quad:z,blur:N,comp:q}}function zh(i,e,t,n,s,r){let a=2/n,o=a*r,c=1/(1+o+.48*o*o+.235*o*o*o),l=Math.max(-s*n,Math.min(s*n,i-t)),u=(e+a*l)*r,h=i-l+(l+u)*c,d=(e-a*u)*c;return t-i>0==h>t&&(h=t,d=0),[h,d]}function Vc(i,e,t,n,s=1.6,r=0,a=0){let o=ps>2,c=o?Math.min(s,Math.max(1,Math.sqrt(3e6/(t*n)))):ps>=2?1:ps>=1.5?.86:.72,l=Math.round(t*c),u=Math.round(n*c),h=Math.ceil(t/4),d=Math.ceil(n/4);e.full.samples!==(o?4:0)&&(e.full.samples=o?4:0,e.full.dispose()),e.B.fx.value=o?0:1,(e.full.width!==l||e.full.height!==u)&&(e.full.setSize(l,u),e.b1.setSize(h,d),e.b2.setSize(h,d),e.b3.setSize(Math.ceil(h/4),Math.ceil(d/4)),e.b4.setSize(Math.ceil(h/4),Math.ceil(d/4)),e.B.step1.value.set(1/t,1/n)),i.setScissorTest(!1),i.setClearColor(0,0),i.setRenderTarget(e.full),i.clear(),i.render(e.scene,e.cam);let f=e.blur.uniforms,m=(v,p,x,y)=>{f.t.value=v.texture,f.d.value.set(x/p.width,y/p.height),e.quad.material=e.blur,i.setRenderTarget(p),i.render(e.qs,e.qc)};m(e.full,e.b1,.6,0),m(e.b1,e.b2,0,1),m(e.b2,e.b3,.8,0),m(e.b3,e.b4,0,1),m(e.b4,e.b3,1.6,0),m(e.b3,e.b4,0,1.6),e.quad.material=e.comp,i.setRenderTarget(null),i.setViewport(r,a,t,n),i.setScissor(r,a,t,n),i.setScissorTest(!0),i.render(e.qs,e.qc)}var Nc=new ut,ZA=new kt,KA=new sn,Fh=new F,jA=new F;function kf(i,e){let{U:t,B:n,P:s,stone:r,rough:a,shards:o,mark:c,pieces:l,chips:u,chipM:h,cd:d}=Ae.G,f=Ae.t,m=$t(1.3,1.95,i),v=$t(2.3,3.02,i),p=Bi((i-2.42)/.62),x=$t(3.3,3.95,i);t.time.value=f,t.cut.value=m,t.burst.value=v,t.scan.value=Math.sin(f*1.15)*1.15,t.seek.value=1-$t(.45,.9,i),t.lines.value=$t(.4,.8,i)*(1-$t(1.5,1.8,i)),t.draw.value=-1.4+2.9*$t(.42,1.02,i);let y=$t(2.35,3,i);a.visible=m<1,o.visible=m>=1&&v<1,o.material.depthWrite=v<.12,r.rotation.set(.34+Ae.tilt+Ae.my*.12+Math.sin(f*.6)*.03,Ae.yaw+Ae.mx*.3,.1*Math.sin(f*.4)),r.position.y=Math.sin(f*.9)*.05,r.scale.setScalar(1.18+.05*Math.sin(Math.PI*$t(1.6,2.05,i))),r.updateMatrixWorld(),t.rot.value.setFromMatrix4(Nc.extractRotation(r.matrixWorld)),c.visible=p>0;let w=x*.42;c.rotation.set(Ae.tilt*.7+Ae.my*.12,Math.sin(f*.7)*.34*(.4+.6*y)+Ae.mx*.22+(Ae.turn||0),0),c.position.y=w+Math.sin(f*.9)*.05+x*Math.sin(f*1.7)*.04,c.scale.setScalar(.88+.05*x),s.alpha.value=$t(0,.08,p),s.flare.value=.15+x*(.8+.15*Math.sin(f*3))+.9*Math.exp(-Math.pow((i-3.02)*9,2));for(let T of l){let S=Bi((p-T.d*.75)/.66),g=1-S,A=g*g*g,C=Math.sin(Math.PI*Bi(S*1.02))*.55;T.G.position.copy(T.h).multiplyScalar(1-.75*A).addScaledVector(T.f,C*.8+A*.08),T.G.rotation.set(T.r[0]*A,T.r[1]*A,T.r[2]*A),T.G.scale.setScalar(.28+.72*(1-A)),T.G.updateWorldMatrix(!0,!1),T.turn.value.setFromMatrix4(Nc.extractRotation(T.G.matrixWorld))}let M=Bi((i-1.32)/.72);u.visible=M>0&&M<1,u.visible&&(h.uniforms.alpha.value=$t(0,.06,M)*(1-$t(.55,.95,M)),d.forEach((T,S)=>{let g=Bi(M*1.3-T.k*.3),A=1-(1-g)*(1-g);Fh.copy(T.d).applyEuler(r.rotation).multiplyScalar(1.2+A*2.1),Fh.y-=g*g*1.7,Nc.compose(Fh,ZA.setFromEuler(KA.set(T.w+g*5,T.w*2+g*4,0)),jA.set(T.s,T.s*.7,T.s*.85)),u.setMatrixAt(S,Nc)}),u.instanceMatrix.needsUpdate=!0),x>0&&kc.forEach((T,S)=>{let g=C=>{let R=Math.sin(S*12.9+C*78.2)*43758.5;return R-Math.floor(R)},A=(g(1)+f*(.1+.2*g(2)))%1;T.set((g(3)-.5)*3.8*(1-.35*A),-2.3+4.6*A,.006+.009*g(4),Math.sin(A*3.14)*1.3)}),n.glow.value=.35+.35*m+.3*x,n.plan.value=$t(.45,.95,i)*(1-$t(1.5,1.85,i)),n.launch.value=x,n.lift.value=w,n.ring.value=Ae.ring}var $A=[[.45,"plan",.75],[1.36,"cut",.9],[2.34,"open",.85],[2.93,"lock",1],[3.3,"launch",.9]];function ey(i,e){if(Ae.label(),Yt()&&!Ae.warm&&(Ae.warm=!0,bh()),!e){Ae.here=!1;return}if(!Ae.here){Ae.here=!0,Ae.p<.3&&rr("scan",.8);return}if(!(Math.abs(Ae.p-i)>.7)){for(let[t,n,s]of $A)i<t&&Ae.p>=t&&rr(n,s);for(let t of[.5,1.5,2.5,3.5])i>=t&&Ae.p<t&&rr("back",.6)}}function Gh(i){if(!Ae)return 0;let e=Ae.road.getBoundingClientRect(),t=innerHeight;if(e.bottom<-t*.5||e.top>t*2||document.hidden)return 0;if(!Ae.G){if(!Fi()||!hs.orb)return 0;try{let C=performance.now();Ae.G=XA();let R=Ae.G;[R.rough,R.shards,R.mark,R.chips].forEach(q=>{q.visible=!0}),R.P.alpha.value=1,R.cam.aspect=1,R.cam.updateProjectionMatrix();let N=Ni();N.domElement.width<64&&N.setSize(64,64,!1),Vc(N,R,64,64),Ae.built=performance.now()-C}catch(C){throw Ae=null,C}}if(e.bottom<0||e.top>t)return 0;let n=Math.max(1,e.height-Ae.pin.clientHeight),s=Bi(-e.top/n)*5,r=Math.min(4,Math.floor(s)),a=s-r,o=Math.max(0,Math.min(4,r-.5+$t(-.02,.42,a)*.5+$t(.58,1.02,a)*.5));Ae.p<0&&(Ae.p=o);let c=Ae.p;[Ae.p,Ae.v]=zh(Ae.p,Ae.v||0,o,.2,3,i),c<3.01&&Ae.p>=3.01&&(Ae.ring=.02),ey(c,e.top<t*.35),Ae.ring>0&&(Ae.ring=Ae.ring>1?0:Ae.ring+i*.9),r!==Ae.now&&(Ae.now=r,Ae.items.forEach((C,R)=>{C.classList.toggle("is-now",R===r),C.classList.toggle("is-past",R<r)})),Ae.bars.forEach((C,R)=>C.style.setProperty("--k",Bi(s-R).toFixed(3)));let l=C=>1-Math.exp(-i*C);Ae.t+=i,Ae.yaw+=(.28+Ae.vy)*i,Ae.turn=(Ae.turn||0)+Ae.vy*i,Ae.turn+=(Math.round(Ae.turn/6.2832)*6.2832-Ae.turn)*l(1.6),Ae.vy*=Math.exp(-i*2),Ae.tilt*=Math.exp(-i*.8),Ae.mx+=(Ae.tx-Ae.mx)*l(4),Ae.my+=(Ae.ty-Ae.my)*l(4),kf(Ae.p,i);let u=Ni(),h=Math.min(devicePixelRatio||1,2),d=Ae.cv.clientWidth,f=Ae.cv.clientHeight,m=Math.min(1,Math.sqrt(32e5/Math.max(1,d*f*h*h))),v=Math.round(d*h*m),p=Math.round(f*h*m);if(!v||!p)return 0;(Ae.cv.width!==v||Ae.cv.height!==p)&&(Ae.cv.width=v,Ae.cv.height=p);let x=u.domElement;(x.width<v||x.height<p)&&(u.setPixelRatio(1),u.setSize(Math.max(x.width,v),Math.max(x.height,p),!1));let{cam:y,B:w}=Ae.G,M=innerWidth<=1024,T=M?96:40,S=f-T-(M?14:20),g=T+S/2,A=Math.min(S/3.9,d/(M?3.75:4.3));return y.aspect=v/p,y.fov=2*Math.atan(f/A/2/12)*180/Math.PI,y.updateProjectionMatrix(),y.projectionMatrix.elements[9]=-(1-2*g/f),w.ctr.value.set(.5,1-g/f),w.asp.value=v/p,w.unit.value=A/f,w.pr.value=1.1/f,Vc(u,Ae.G,v,p),Ae.cx.drawImage(x,0,x.height-p,v,p,0,0,v,p),1}window.__method={get S(){return Ae},pose:kf,q:kh};var Ma=new F;function An(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ma.copy(e),Ma[n]=0,Ma.normalize();let l=.5*a/(a+o),u=1-Ma.angleTo(i)/c;return Math.sign(Ma[t])===1?u*l:o/(a+o)+l+l*(1-u)}var zc=class i extends bi{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new F,l=new F,u=new F(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,v=new F,p=.5/a;for(let x=0,y=0;x<h.length;x+=3,y+=2)switch(c.fromArray(h,x),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[x+0]=u.x*Math.sign(c.x)+l.x*r,h[x+1]=u.y*Math.sign(c.y)+l.y*r,h[x+2]=u.z*Math.sign(c.z)+l.z*r,d[x+0]=l.x,d[x+1]=l.y,d[x+2]=l.z,Math.floor(x/m)){case 0:v.set(1,0,0),f[y+0]=An(v,l,"z","y",r,n),f[y+1]=1-An(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-An(v,l,"z","y",r,n),f[y+1]=1-An(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-An(v,l,"x","z",r,e),f[y+1]=An(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[y+0]=1-An(v,l,"x","z",r,e),f[y+1]=1-An(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[y+0]=1-An(v,l,"x","y",r,e),f[y+1]=1-An(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=An(v,l,"x","y",r,e),f[y+1]=1-An(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var mi=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Un=(i,e,t)=>i+(e-i)*t,gi=(i,e,t)=>mi((i-e)/(t-e)),or=i=>i*i*(3-2*i),Fn=(i,e,t)=>or(gi(t,i,e)),an=i=>{let e=Math.sin(i*127.1+3.7)*43758.5;return e-Math.floor(e)},lr=Math.PI*2,Hh=new ut,cr=new kt,Gc=new kt,ty=new sn,yn=new F,Oi=new F,zf=new F(0,0,1),Wf={transparent:!0,blending:Ci,blendSrc:Ii,blendDst:oi},Gf='"Space Grotesk", sans-serif',Yf="varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",ny=`precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye,hs;uniform mat3 rot;uniform float lit,see,mirror;${pi}
vec3 blue(vec3 c){float l=dot(c,vec3(.3,.45,.25));return l*vec3(.05,.34,1.35)+vec3(.55,.8,1.)*pow(min(l,2.4),2.4)*.16;}
float second(vec3 q){return max(min(q.x,q.y),min(max(q.x,q.y),q.z));}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;vec3 V=v*rot,N=n*rot,d=refract(V,N,.68),p=vL,c=vec3(0.),w=vec3(1.);
 for(int b=0;b<3;b++){vec3 g=vec3(d.x<0.?-1.:1.,d.y<0.?-1.:1.,d.z<0.?-1.:1.),t3=(g*hs-p)/(g*max(abs(d),vec3(1e-4)));float t=max(min(t3.x,min(t3.y,t3.z)),0.);vec3 m=t3.x<=t?vec3(g.x,0.,0.):t3.y<=t?vec3(0.,g.y,0.):vec3(0.,0.,g.z);
  p+=d*t;w*=exp(-t*vec3(.75,.34,.05));float e=second(abs(p)/hs);c+=w*(smoothstep(.9,.99,e)*vec3(.2,.55,1.3)*.75+vec3(0.,.035,.2)*(1.-e));
  vec3 x=refract(d,-m,1.47);float R=1.;if(dot(x,x)>.1){R=.08+.92*pow(1.-abs(dot(d,m)),4.);c+=w*(1.-R)*blue(b==0?split(normalize(rot*x),vec3(.04,-.03,.02)):env(rot*x));}w*=R;d=reflect(d,m);p-=m*.0005;}
 c+=w*blue(env(rot*d));vec3 r=reflect(v,n);float F=.045+.955*pow(1.-abs(dot(n,v)),5.);c+=env(r)*F*vec3(.75,.9,1.15);
 float e=second(abs(vL)/hs);c+=smoothstep(.86,.97,e)*(vec3(.1,.3,.75)+env(normalize(r+vec3(.2,.5,.2)))*vec3(.35,.5,.7))*(.35+.65*max(n.y,0.));
 c+=vec3(.0,.05,.26)*(.55+.45*n.y);c=c*(1.+lit*.9)+lit*(vec3(.1,.38,1.15)+vec3(.45,.55,.6)*smoothstep(.8,.97,e));
 float a=see;if(mirror>.5){a*=.34*smoothstep(-1.25,0.,vP.y);}gl_FragColor=vec4(c*a,a);}`,ki=null;function Wh(i,e,t=4){let n=new F(...i),s={...ki,hs:{value:n},rot:{value:new ze},lit:{value:0},see:{value:1},mirror:{value:0}},r=new ot(new zc(n.x*2,n.y*2,n.z*2,t,e),new vt({vertexShader:Yf,fragmentShader:ny,uniforms:s,...Wf}));return r.frustumCulled=!1,r.u=s,r.settle=()=>{r.updateWorldMatrix(!0,!1),s.rot.value.setFromMatrix4(Hh.extractRotation(r.matrixWorld))},r}var iy=(i,e=0,t=0)=>{i.position.set(0,Math.sin(e)*12+t,Math.cos(e)*12),i.lookAt(0,t,0)},sy=[["synergy",.23,.14],["paradigm",.72,.13],["leverage",.47,.3],["KPI matrix",.23,.46],["holistic",.78,.47],["deep dive",.24,.74],["ecosystem",.75,.72],["growth-hack",.47,.89],["ideate",.5,.6]],ry=`precision highp float;varying vec2 u;uniform sampler2D pic,words,mask;uniform float asp,time,px;uniform vec4 bar;${pi}
vec3 L(vec2 p,float l){return pow(textureLod(pic,p,l).rgb,vec3(2.2));}
vec3 blur(vec2 p){vec3 c=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*2.4,r=.012+.0055*float(i);c+=L(p+vec2(cos(a),sin(a)*asp)*r,3.6);}return c*.125;}
// drops of water: xy = which way the drop bends the light, z = how much drop there is
vec3 drops(vec2 p,float s,float some,float run){vec2 g=p*vec2(asp,1.)*s;float col=floor(g.x);g.y+=run*time*(.2+.5*h3(vec3(col,3.,s)));vec2 i=floor(g),f=fract(g)-.5;float a=h3(vec3(i,s)),b=h3(vec3(i,s+7.)),c=h3(vec3(i,s+13.));
 if(a>some)return vec3(0.);vec2 o=f-(vec2(b,c)-.5)*.5;o.y*=.86;float r=.1+.2*h3(vec3(i,s+21.)),d=length(o)/r;return d>1.?vec3(0.):vec3(o/r*d,smoothstep(1.,.82,d));}
void main(){float m=texture2D(mask,u).r;m=smoothstep(.34,.62,m+(n3(vec3(u*vec2(asp,1.)*46.,1.))-.5)*.22);
 float edge=m*(1.-m)*4.;vec3 sharp=vec3(0.),foggy=vec3(0.);if(m>.002){sharp=L(u,0.)*1.75+L(u,3.)*.35+L(u,5.)*.4;
 // clean glass keeps a few drops, the wet rim has more
 vec3 a=drops(u,13.,.13,.0),b=drops(u,27.,.1+edge*.5,.0);vec3 dr=a.z>b.z?a:b;
 if(dr.z>0.){vec2 q=u-dr.xy*vec2(.2/asp,.2);vec3 w=L(q,1.5)*1.9+vec3(.01,.03,.09)+vec3(.8,.9,1.)*pow(max(dot(normalize(vec3(-dr.xy,.6)),normalize(vec3(.45,.65,.6))),0.),24.)*2.2;w*=1.-.55*smoothstep(.55,1.,length(dr.xy))*(1.-dr.y);sharp=mix(sharp,w,dr.z);}}
 if(m<.998){
 vec2 au=u*vec2(asp,1.);float n=n3(vec3(au*2.3,time*.06))*.6+n3(vec3(au*6.,time*.05+4.))*.3+n3(vec3(au*90.,2.))*.1;
 float wr=texture2D(words,u+vec2(n-.5,n-.5)*.004).r,wb=textureLod(words,u,3.).r;
 float fog=(.56+.42*n)*(1.-.88*wr)*(1.-.12*wb);vec3 back=blur(u);
 vec3 mist=vec3(.36,.45,.6)*(.75+.5*n)+back*.5;mist*=.86+.28*u.y;vec3 bead=drops(u,64.,.7,0.);mist+=bead.z*(dot(bead.xy,vec2(-.5,.8))*.13);vec3 big=drops(u,19.,.16,.05);
 foggy=mix(back*1.1+vec3(.004,.012,.035),mist,fog);if(big.z>0.){vec3 w=L(u-big.xy*vec2(.16/asp,.16),2.)*1.4+vec3(.05,.08,.15)+vec3(1.)*pow(max(dot(normalize(vec3(-big.xy,.6)),normalize(vec3(.45,.65,.6))),0.),24.)*1.6;foggy=mix(foggy,w,big.z*.85);}}
 vec3 c=mix(foggy,sharp,m);c+=edge*vec3(.12,.17,.26)*.55;
 // the wiper: a steel bar with a black rubber lip
 vec2 p=(u-bar.xy)*vec2(asp,1.);float h=bar.w;if(h>0.){float s=bar.z,x=p.x*s,y=abs(p.y);float sh=smoothstep(.06,0.,abs(x-.01))*smoothstep(h+.03,h-.02,y);c*=1.-.45*sh;
  float rub=smoothstep(px,-px,max(abs(x+.011)-.006,y-h));c=mix(c,vec3(.006,.008,.014),rub);
  float q=(x-.012)/.017,st=smoothstep(px,-px,max(abs(x-.012)-.017,y-h));vec3 nn=normalize(vec3(q*s,.12*p.y/h,sqrt(max(1.-q*q,.02))));vec3 me=env(reflect(vec3(0.,0.,-1.),nn))*.55+vec3(.16,.2,.28)*(.4+nn.x*nn.x)+vec3(1.1,1.2,1.4)*pow(max(1.-abs(q+.35)*2.2,0.),2.);c=mix(c,me,st);
  float ha=smoothstep(px,-px,max(abs(x-.045)-.03,abs(p.y)-.03));c=mix(c,vec3(.02,.12,.5)*(1.4-abs(p.y)*22.)+vec3(.3,.5,1.)*smoothstep(.012,.0,abs(p.y-.014))*.6,ha*(1.-st));}
 vec2 e=(u-.5)*2.;c*=1.-.28*dot(e,e)*.5;gl_FragColor=vec4(c,1.);}`;function ay(i){let e=new zt,t=()=>{let h=document.createElement("canvas"),d=new Lr(h);return d.anisotropy=4,{c:h,t:d,g:h.getContext("2d")}},n=t(),s=t(),r=t();n.t.generateMipmaps=s.t.generateMipmaps=!0,n.t.minFilter=s.t.minFilter=In,r.t.minFilter=Ft,r.t.generateMipmaps=!1;let a={...ki,pic:{value:n.t},words:{value:s.t},mask:{value:r.t},asp:{value:1},px:{value:.003},bar:{value:new ft(0,0,1,0)}},o=new ot(new rn(2,2),new vt({vertexShader:Oc,fragmentShader:ry,uniforms:a,depthTest:!1,depthWrite:!1}));o.frustumCulled=!1,e.add(o);let c=0,l=0;i.marks=[];let u=(h,d)=>{let f=Math.min(1280,h)/h,m=Math.round(h*f),v=Math.round(d*f);if(m===c&&v===l)return;c=m,l=v,a.asp.value=m/v;for(let M of[n,s,r])M.t.dispose();n.c.width=s.c.width=m,n.c.height=s.c.height=v,r.c.width=320,r.c.height=Math.round(320*v/m);let p=n.g,x=p.createRadialGradient(m*.5,v*.5,0,m*.5,v*.5,m*.62);x.addColorStop(0,"#0a4cc8"),x.addColorStop(.55,"#072a72"),x.addColorStop(1,"#04102e"),p.fillStyle=x,p.fillRect(0,0,m,v);for(let M=0;M<30;M++){let T=an(M)*m,S=(an(M+40)*1.1-.05)*v,g=(.018+an(M+80)**2*.06)*m;p.globalAlpha=.1+.2*an(M+11),p.fillStyle=["#4aa3ff","#9fd0ff","#1f6cff","#ffd9a8"][M%7===3?3:M%3],p.beginPath(),p.arc(T,S,g,0,lr),p.fill(),p.globalAlpha*=.7,p.strokeStyle="#dcecff",p.lineWidth=g*.06,p.stroke()}p.globalAlpha=1;let y=["We keep","it simple."],w=Math.min(m/5.6,v/3);p.font=`700 ${w}px ${Gf}`,p.textAlign="center",p.textBaseline="middle",p.shadowColor="#4aa8ff",p.shadowBlur=w*.3,p.fillStyle="#fff",y.forEach((M,T)=>p.fillText(M,m/2,v/2+(T-.46)*w*1.02)),p.shadowBlur=0,p=s.g,p.fillStyle="#000",p.fillRect(0,0,m,v),p.fillStyle=p.strokeStyle="#fff",p.textAlign="center",p.textBaseline="middle",p.lineCap="round",sy.forEach(([M,T,S],g)=>{let A=Math.min(m/9.5,v/7)*(.82+.3*an(g+2));p.save(),p.translate(T*m,S*v),p.rotate((an(g+60)-.5)*.22),p.font=`500 ${A}px ${Gf}`;let C=p.measureText(M).width;p.fillText(M,0,0);for(let R=0;R<3;R++){let D=(an(g*5+R)-.5)*C*.85,N=A*(.35+.9*an(g*9+R));p.lineWidth=A*.055,p.globalAlpha=.8,p.beginPath(),p.moveTo(D,A*.3),p.lineTo(D,A*.3+N),p.stroke(),p.beginPath(),p.arc(D,A*.3+N,A*.055,0,lr),p.fill(),p.globalAlpha=1}p.restore()}),n.t.needsUpdate=s.t.needsUpdate=!0};return i.touch=(h,d,f)=>{let m=i.last;m&&!f&&i.marks.push([m[0],m[1],h,d,i.t]),i.last=[h,d],i.marks.length>160&&i.marks.shift()},{scene:e,Hu:4,Wu:1,glow:0,whole:!0,cues:[[.24,"wipe",.8]],pose(h,d,f,m){u(f,m);let v=r.g,p=r.c.width,x=r.c.height,y=3,w=Fn(.24,.86,h),M=A=>{let C=A*y,R=Math.min(y-1,Math.floor(C)),D=C-R;return[(R%2?1-D:D)*1.16-.08,(R+.5)/y+Math.sin(D*3.1)*.02,R]};if(v.globalAlpha=1,v.fillStyle="#000",v.fillRect(0,0,p,x),v.lineCap="butt",v.lineJoin="round",v.strokeStyle="#fff",w>0)for(let A=0;A<y;A++){let C=A/y,R=Math.min(w,(A+1)/y);if(R<=C)break;v.lineWidth=x/y*1.16,v.beginPath();for(let D=0;D<=24;D++){let[N,q]=M(Math.min(C+(R-C)*D/24,(A+1)/y-1e-5));D?v.lineTo(N*p,q*x):v.moveTo(N*p,q*x)}v.stroke()}v.lineCap="round",i.marks=i.marks.filter(A=>d-A[4]<9);for(let A of i.marks)v.globalAlpha=mi((9-(d-A[4]))/3),v.lineWidth=x*.17,v.beginPath(),v.moveTo(A[0]*p,A[1]*x),v.lineTo(A[2]*p+.1,A[3]*x),v.stroke();r.t.needsUpdate=!0;let[T,S,g]=M(Math.min(w,.99999));a.bar.value.set(T,1-S,g%2?1:-1,w>0&&w<1?.5/y*1.08:0),a.px.value=1.2/m}}}function oy(i){let e=new zt,t=new Dt,n=new Dt;n.scale.y=-1,e.add(t,n);let s=[];for(let a=0;a<3;a++)for(let o=0;o<3-a;o++)for(let c=0;c<3-a;c++)s.push([o+a/2-1,a+.5,c+a/2-1]);let r=s.map((a,o)=>{let c=Wh([.485,.485,.485],.06),l=Wh([.485,.485,.485],.06);l.material.dispose(),l.material=c.material.clone(),l.material.uniforms=l.u={...c.u,mirror:{value:1}},c.material.transparent=!1,c.material.blending=ai,l.renderOrder=2,t.add(c),n.add(l);let u=o<5,h=u?o/5*lr+.3:(o-5)/9*lr+an(o)*.2,d=u?1.45:2.95+an(o+4)*.25;return{a:c,b:l,h:new F(...a),at:new F(Math.cos(h)*d,.5,Math.sin(h)*d*.8),turn:an(o+8)*3,spin:[Math.round(an(o+1)*4-2)*Math.PI/2||Math.PI/2,0,Math.round(an(o+2)*4-2)*Math.PI/2],late:an(o+3)*.16,lit:0}});return i.hit=-9,i.touch=(a,o,c)=>{c&&(i.hit=i.t,i.from=a,Ui("blocks","run",.8))},{scene:e,Hu:5.7,Wu:7.2,glow:.75,high:.42,aim:.92,cues:[[.12,"tumble",.8],[.48,"snap",.9]],pose(a,o){let c=Fn(.86,.98,a),l=Un(.8,.94,Fn(.45,.9,a));t.scale.set(l,l,l),n.scale.set(l,-l,l),t.rotation.y=n.rotation.y=Math.PI/4*Fn(.4,.9,a)+i.mx*.35+Math.sin(o*.35)*.12+i.spin,r.forEach((u,h)=>{let d=gi(a,.1+u.late,.34+u.late),f=gi(a,.46+h*.021,.6+h*.021),m=or(f),v=f<=0?0:f>=1?1:1+1.9*(f-1)**3+.9*(f-1)**2,p=.5+(d<.55?(1-(d/.55)**2)*6.5:d<.85?Math.sin((d-.55)/.3*Math.PI)*.75:Math.sin((d-.85)/.15*Math.PI)*.16);yn.copy(u.at),yn.y=p,Oi.copy(u.h),yn.lerp(Oi,v),yn.y+=Math.sin(f*Math.PI)*1.5;let x=1-Fn(0,.85,d);cr.setFromEuler(ty.set(u.spin[0]*x*1.6,u.turn+x*2,u.spin[2]*x*1.6)),Gc.identity(),cr.slerp(Gc,m);let y=Math.exp(-(((o-i.hit)*5.5-Oi.distanceTo(yn.set(i.from===void 0?0:(i.from-.5)*3,0,1.4)))**2)*1.6),w=f>.8&&f<1?1:0;u.lit+=(w-u.lit)*.12,yn.copy(u.at),yn.y=p,yn.lerp(Oi,v),yn.y+=Math.sin(f*Math.PI)*1.5;for(let M of[u.a,u.b])M.position.copy(yn),M.quaternion.copy(cr),M.visible=d>0;u.a.u.lit.value=mi(y+u.lit*.7+c*(.1+.1*Math.sin(o*1.6-h*.5)),0,1.2),u.a.settle()}),i.glowNow=.5+.5*c}}}var cy=`attribute vec2 q;uniform float side,wide,time,grown,ball;uniform vec3 mid;varying vec3 vP,vN;varying vec2 vQ;varying float vA;
vec3 C(float f,out vec3 rd){float x=(f-.5)*wide,near=exp(-pow((x-mid.x)/.95,2.)),th=(x-mid.x)*2.05*side*0.+x*2.3-time*.9+(side>0.?3.14159:0.);
 float r=mix(.3+.12*sin(x*1.1+time*.5),ball,near);vec2 ax=vec2(sin(x*.95+time*.45)*.42*(1.-near),0.)+vec2(mid.y,0.)*exp(-pow((x-mid.x)/2.2,2.));rd=vec3(0.,cos(th),sin(th));return vec3(x,ax.x,0.)+rd*r;}
void main(){vec3 r0,r1;float f=side<0.?q.x:1.-q.x;vec3 a=C(f,r0),b=C(f+.002,r1),T=normalize(b-a),w=normalize(cross(r0,T));float h=.27*(1.-.75*smoothstep(grown-.12,grown,q.x));
 vec3 p=a+w*q.y*h+r0*.05*(1.-q.y*q.y);vN=normalize(r0+w*q.y*.55);vP=p;vQ=q;vA=(f-.5)*wide;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,ly=`precision highp float;varying vec3 vP,vN;varying vec2 vQ;varying float vA;uniform float side,grown,time,flash;uniform vec3 eye;${pi}
void main(){if(vQ.x>grown)discard;vec3 v=normalize(vP-eye),n=normalize(vN);bool inn=dot(n,v)>0.;if(inn)n=-n;
 vec3 base=side<0.?vec3(.015,.2,1.05):vec3(.5,.62,.95),hi=side<0.?vec3(.25,.65,1.5):vec3(1.05,1.12,1.3);float f=1.-abs(dot(n,v));
 float s=vQ.y*22.+sin(vQ.x*26.+side)*2.2,th=.5+.5*sin(s)*.6+.2*sin(s*2.7+vQ.x*60.);                         // fine threads of light along the ribbon
 vec3 r=reflect(v,normalize(n+vec3(0.,.12,0.)*sin(s)));float l=dot(env(r),vec3(.33));
 vec3 c=base*(.22+.55*th*(1.-f*.5))+hi*(min(l,2.2)*.42+pow(f,3.)*.55);c*=inn?.45:1.;
 float ed=smoothstep(.8,.97,abs(vQ.y));c+=hi*ed*.55;
 float run=exp(-pow((fract(vQ.x*1.2-time*.16)-.5)*9.,2.));c+=hi*run*(.25+.5*th);
 float head=exp(-(grown-vQ.x)*26.)*step(grown,.999);c+=hi*head*2.2;c*=1.+flash*1.1;
 float al=smoothstep(0.,.13,vQ.x)*smoothstep(1.,.87,vQ.x);gl_FragColor=vec4(c*al,al);}`,hy=`precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float held,time;${pi}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);float d=max(dot(n,-v),0.),f=1.-d;vec3 x=refract(v,n,.7);float s=n3(normalize(vL)*3.+vec3(0.,time*.4,0.)+x)*n3(normalize(vL)*7.-time*.3);
 vec3 c=mix(vec3(.05,.3,1.1),vec3(1.5,1.75,2.1),smoothstep(.15,.95,d))*(.55+held*.75);c+=vec3(.5,.8,1.5)*s*1.2+env(reflect(v,n))*(.05+.9*pow(f,4.))+vec3(.2,.55,1.4)*pow(f,2.5);gl_FragColor=vec4(c,1.);}`;function uy(i){let e=new zt,t=260,n=10,s=[],r=[],a=[];for(let f=0;f<=t;f++)for(let m=0;m<=n;m++)if(s.push(0,0,0),r.push(f/t,m/n*2-1),f<t&&m<n){let v=f*(n+1)+m;a.push(v,v+1,v+n+1,v+1,v+n+2,v+n+1)}let o=new wt;o.setAttribute("position",new nt(s,3)),o.setAttribute("q",new nt(r,2)),o.setIndex(a);let c={wide:{value:8},grown:{value:0},ball:{value:.9},mid:{value:new F},flash:{value:0}},l=[-1,1].map(f=>{let m=new ot(o,new vt({vertexShader:cy,fragmentShader:ly,uniforms:{...ki,...c,side:{value:f}},side:Wt,...Wf}));return m.frustumCulled=!1,m.renderOrder=6,e.add(m),m}),u={...ki,held:{value:0}},h=new ot(new Ei(.5,64,48),new vt({vertexShader:Yf,fragmentShader:hy,uniforms:u}));h.frustumCulled=!1,h.renderOrder=4,e.add(h);let d=[[-2.05,.55],[0,.95],[1.95,.2]].map(([f,m])=>{let v=Wh([.62,.085,.42],.05);return v.position.set(f,m,0),v.renderOrder=3,e.add(v),v});return i.touch=(f,m,v)=>{v&&(Ui("ribbons","glint",.7),i.flash=1),i.tx=f*2-1,i.ty=m*2-1,i.hold=1.4},i.flash=0,i.X=i.Y=0,{scene:e,Hu:4.4,Wu:6,glow:.6,cues:[[.14,"bounce",.8],[.5,"twine",.85]],pose(f,m,v,p,x){let y=gi(f,.12,.24),w=gi(f,.24,.36),M=gi(f,.36,.56),T=Fn(.5,.92,f),S=q=>d[q].home+.085+.3;d.forEach((q,O)=>{q.home===void 0&&(q.home=q.position.y)});let g,A;w<=0?(g=Un(-2.05,0,y),A=Un(S(0),S(1),y)+Math.sin(y*Math.PI)*.85):M<=0?(g=Un(0,1.62,w),A=Un(S(1),S(2)+.02,w)+Math.sin(w*Math.PI)*.75):(g=Un(1.62,.55,or(M))+Math.sin(M*Math.PI)*.5,A=Un(S(2),-1.75,M*M));let C=Fn(.5,.8,f);g=Un(g,0,C),A=Un(A,0,C),i.hold=Math.max(0,(i.hold||0)-x);let R=1-Math.exp(-x*5);i.X+=(((i.hold||i.over)&&i.tx||0)*1.5-i.X)*R,i.Y+=((i.hold||i.over?-(i.ty||0):0)*.8-i.Y)*R,g+=i.X*C,A+=i.Y*C+Math.sin(m*1.1)*.06*C,h.position.set(g,A,0);let D=Un(.6,1.35,C)*(1+.03*Math.sin(m*2.2)*C);h.scale.setScalar(D),u.held.value=C+i.flash*.5,c.mid.value.set(g,A,0),c.ball.value=.5*D+.2,c.grown.value=T*1.02,c.wide.value=Math.max(6.4,i.wide*1.12),c.flash.value=i.flash,i.flash*=Math.exp(-x*2.4),l.forEach(q=>{q.visible=T>.002});let N=Fn(.4,.56,f);d.forEach((q,O)=>{let z=[.12,.24,.36][O],k=f-z,U=k>0?Math.exp(-k*26)*Math.sin(k*46)*.16:0;q.position.y=q.home-U-N*.5,q.rotation.set(.32,i.mx*.2,O===2?-.3*Fn(.33,.4,f):0),q.u.see.value=Fn(0,.08,f)*(1-N),q.u.lit.value=Math.max(0,U)*3,q.visible=q.u.see.value>.01,q.settle()}),i.glowNow=.35+.75*C+i.flash*.5,i.gx=g,i.gy=A}}}function dy(i){let e=new zt,t=new Dt;t.position.x=i.gx=-.2,e.add(t),e.environment=_f();let n=(k,U,X,G=1)=>new ts({color:k,roughness:U,metalness:X,clearcoat:G,clearcoatRoughness:.08}),s=n("#0b5cf5",.32,.1),r=n("#eef3fb",.4,0),a=n("#ff4a38",.3,0),o=n("#070b16",.5,.3),c=[1.5,1.2,.9,.6,.3,0],l=[s,r,a,o].map(k=>[k,k.color.clone()]);for(let k=0;k<5;k++){let U=new Tn;if(U.absarc(0,0,c[k]-.025,0,lr),c[k+1]){let K=new $i;K.absarc(0,0,c[k+1]+.02,0,lr,!0),U.holes.push(K)}let X=new Yn(U,{depth:.12,bevelEnabled:!0,bevelThickness:.03,bevelSize:.022,bevelSegments:3,curveSegments:72}),G=new ot(X,k===4?a:k%2?r:s);G.position.z=-.15+(k===4?.015:0),G.castShadow=G.receiveShadow=!0,t.add(G)}let u=new ot(new Nr(1.6,1.6,.2,96),o);u.rotation.x=Math.PI/2,u.position.z=-.17,u.castShadow=!0,u.receiveShadow=!0,t.add(u);let h=new ot(new rn(14,10),new Qr({opacity:0}));h.position.z=-.34,h.receiveShadow=!0,h.renderOrder=-1,t.add(h);let d=(k,U=28)=>{let X=new Yr(k.map(G=>new ce(G[0],G[1])),U);return X.rotateX(Math.PI/2),X},f=[[0,.3],[.03,.3]];for(let k=0;k<=16;k++){let U=.34+k*.03;f.push([.062+(k%2?0:.013)+.012*Math.sin(k/16*Math.PI),U])}f.push([.05,.86],[.03,.9],[0,.9]);let m=new Tn;m.moveTo(.012,1.18),m.lineTo(.25,1.36),m.quadraticCurveTo(.3,1.4,.3,1.47),m.lineTo(.29,1.66),m.quadraticCurveTo(.28,1.72,.22,1.71),m.lineTo(.012,1.64);let v=new Yn(m,{depth:.008,bevelEnabled:!1,curveSegments:8});v.rotateX(Math.PI/2);let p=[];for(let k=0;k<4;k++){let U=v.clone();U.rotateZ(k*Math.PI/2+.4),p.push(U)}let x=[],y=[];for(let k of p){let U=k.index?k.toNonIndexed():k;x.push(...U.attributes.position.array),y.push(...U.attributes.normal.array)}let w=new wt;w.setAttribute("position",new nt(x,3)),w.setAttribute("normal",new nt(y,3));let M=n("#1c7bff",.35,0);M.side=Wt;let T=n("#d4dbe8",.22,1),S=n("#0a1f56",.3,.2),g=14,A=[[d([[0,0],[.012,.04],[.02,.16],[.022,.32]]),T],[d(f),T],[d([[.026,.88],[.03,1],[.022,1.24],[.02,1.66],[0,1.67]]),S],[w,M]].map(([k,U])=>{let X=new ji(k,U,g);return X.castShadow=!0,X.receiveShadow=!0,X.frustumCulled=!1,t.add(X),X}),C=new Ri("#ffffff",0);C.position.set(-3.4,5,6.5),C.castShadow=!0,C.shadow.mapSize.set(1024,1024),C.shadow.radius=5,C.shadow.bias=-8e-4,C.shadow.normalBias=.02,Object.assign(C.shadow.camera,{left:-4.5,right:4.5,top:3.4,bottom:-3.4,near:1,far:16}),e.add(C);let R=new Ri("#4a86ff",.9);R.position.set(5,2,2.5),e.add(R);let D=[[-1.78,1],[1.62,.45],[-1.84,-.9],[1.5,-1.05],[.98,1.27]],N=[];i.touch=(k,U,X)=>{if(!X||i.p<.62)return;let G=i.thrown=(i.thrown||0)+1,K=G*2.4,oe=.1+.6*an(G)**1.5;N.push({x:(k*2-1)*i.wide/2+.2,y:-(U*2-1)*i.tall/2,a:Math.cos(K)*oe,b:Math.sin(K)*oe,t:i.t}),N.length>6&&N.shift(),Ui("dart","throw",.85)};let q=new F(.62,.46,1).normalize(),O=0,z=(k,U,X,G,K,oe,ye=0)=>{let De=1-G;yn.set(k+(q.x*7+(K||0))*De,U+(q.y*7-1.2+(oe||0))*De+Math.sin(De*Math.PI)*.5,X+q.z*9*De),Oi.copy(q),Oi.y+=ye-De*.2,cr.setFromUnitVectors(zf,Oi.normalize()),Gc.setFromAxisAngle(zf,De*7+k),cr.multiply(Gc),Hh.compose(yn,cr,Oi.setScalar(1)),A.forEach(Y=>Y.setMatrixAt(O,Hh)),O++};return{scene:e,Hu:4.5,Wu:5.2,glow:.1,cues:[[.12,"miss",.8],[.48,"light",.8],[.74,"bull",1]],ring:.82,pose(k,U){let X=gi(k,.48,.6),G=X>0&&X<1?or(X)*(.55+.45*Math.sin(X*38)):X,K=gi(k,.74,.82);t.rotation.set(i.my*.14,i.mx*.26+Math.sin(U*.5)*.04,0),C.intensity=3.3*G,e.environmentIntensity=.05+.62*G,R.intensity=.75+.3*G,h.material.opacity=.55*G,i.glowNow=.06+.85*G;let oe=mi(i.wide/5.45,.95,1.3),ye=mi(i.tall/4.5,.95,1.1),De=Un(.07,1,G);if(l.forEach(([Y,he])=>Y.color.copy(he).multiplyScalar(De)),O=0,D.forEach(([Y,he],Ee)=>{let Pe=or(gi(k,.1+Ee*.055,.18+Ee*.055)),fe=k-.18-Ee*.055,Ue=fe>0?Math.exp(-fe*60)*Math.sin(fe*260)*.2:0;Pe>0&&z(Y*oe,he*ye,-.3,Pe,0,0,Ue)}),K>0){let Y=k-.82,he=Y>0?Math.exp(-Y*40)*Math.sin(Y*200)*.16:0;z(0,0,-.02,or(K),0,0,he)}for(let Y of N){let he=U-Y.t,Ee=mi(he/.24);z(Y.a,Y.b,-.02,Ee,(Y.x-Y.a)*.5-q.x*5,(Y.y-Y.b)*.5-q.y*5,he>.24?Math.exp(-(he-.24)*7)*Math.sin((he-.24)*48)*.14:0),he>.24&&!Y.done&&(Y.done=1,i.ring=.02)}A.forEach(Y=>{Y.count=O,Y.instanceMatrix.needsUpdate=!0})}}}var fy={fog:ay,blocks:oy,ribbons:uy,dart:dy},Vi=null,ar=null;function Jf(){let i=[...document.querySelectorAll(".dv-one")];!i.length||Vi||di.matches||document.querySelector(".cc-hero.no-3d")||(Vi=i.map(e=>{let t=document.createElement("canvas"),n=document.createElement("p");t.setAttribute("aria-hidden","true"),n.className="dv-tip",n.textContent=e.dataset.tip,n.setAttribute("aria-hidden","true"),e.prepend(t),e.append(n);let s={el:e,cv:t,cx:t.getContext("2d"),kind:e.dataset.drive,lose:e.querySelector(".dv-lose"),p:-1,t:0,mx:0,my:0,tx:0,ty:0,spin:0,wide:6,tall:4,ring:0},r=o=>{let c=t.getBoundingClientRect();return[mi((o.clientX-c.left)/c.width),mi((o.clientY-c.top)/c.height)]},a=([o,c])=>{s.wx=o*2-1,s.wy=c*2-1};t.addEventListener("pointerdown",o=>{vn();let c=r(o);s.over=!0,a(c),s.last=null,s.touch&&s.touch(c[0],c[1],!0),s.kind==="fog"&&(s.touch(c[0]+.001,c[1]),Ui("fog","squeak",.5),s.rub=s.t)}),t.addEventListener("pointermove",o=>{let c=r(o);s.over=!0,a(c),(s.kind==="fog"||s.kind==="ribbons")&&s.touch(c[0],c[1],!1),s.kind==="fog"&&s.t-(s.rub||0)>.45&&Math.abs(o.movementX)+Math.abs(o.movementY)>5&&(s.rub=s.t,Ui("fog","squeak",.35))});for(let o of["pointerleave","pointercancel","pointerup"])t.addEventListener(o,c=>{o==="pointerup"&&c.pointerType==="mouse"||(s.over=!1,s.last=null,s.wx=s.wy=0)});return s}))}function py(){ki={nz:ui,eye:{value:new F},orb:{value:hs.orb},time:{value:0}};let i={type:Nt,depthBuffer:!1},e=()=>new xt(4,4,i),t=new xt(4,4,{type:Nt}),n=e(),s=e(),r=e(),a=e(),o=m=>({value:m}),c={nz:ui,pic:o(t.texture),b1:o(s.texture),b2:o(a.texture),step1:o(new ce),ctr:o(new ce(.5,.5)),asp:o(1),unit:o(.2),time:ki.time,glow:o(0),plan:o(0),launch:o(0),lift:o(0),ring:o(0),pr:o(.001),fx:o(1),sp:o(kc)},l=(m,v)=>new vt({vertexShader:Oc,fragmentShader:m,uniforms:v,depthTest:!1,depthWrite:!1}),u=l(Vh,{t:o(null),d:o(new ce)}),h=l(Oh.replace("mix(vec3(.42,.24,.95),vec3(.1,.4,1.),launch)","vec3(.06,.3,1.)"),c),d=new zt,f=new ot(new rn(2,2),h);f.frustumCulled=!1,d.add(f),ar={full:t,b1:n,b2:s,b3:r,b4:a,B:c,qs:d,qc:new Rn,quad:f,blur:u,comp:h,cam:new Pt(24,1,1,60),scene:null}}function my(i,e){if(Yt()&&Eh(),!(Math.abs(i.p-e)>.5))for(let[t,n,s]of i.s.cues)e<t&&i.p>=t&&Ui(i.kind,n,s)}var Hf=(i,e)=>{for(let[t,n,s,r,a]of i)t.cx.drawImage(e,n,e.height-s-a,r,a,0,0,r,a);i.length=0};function Yh(i){if(!Vi||document.hidden||!hs.orb||!Fi())return 0;let e=innerHeight,t=Ni().domElement,n=[],s=0,r=0,a=0,o=0,c=0,l=ps>2?4:ps>=1.5?2:1,u=Vi.filter(h=>{h.due=Math.min(.1,(h.due||0)+i);let d=h.cv.getBoundingClientRect();return h.ready&&d.bottom>0&&d.top<e}).sort((h,d)=>d.due-h.due).slice(0,l);for(let h of Vi){let d=h.cv.getBoundingClientRect();if(d.bottom<-e*.6||d.top>e*1.8)continue;let f=d.bottom>0&&d.top<e;if(!h.s&&(r||h.kind==="fog"&&document.fonts&&document.fonts.status==="loading"))continue;if(h.s){if(!f&&h.ready)continue}else try{ar||py(),h.s=fy[h.kind](h),r=1}catch(O){throw Vi.forEach(z=>{z.cv.remove(),z.el.querySelector(".dv-tip").remove(),z.lose.style.removeProperty("--x")}),Vi=null,O}if(h.ready&&!u.includes(h)){s++;continue}let m=h.due;h.due=0;let v=h.s,p=mi((e*.97-d.top)/(e*.52+d.height*.5));h.t+=m,h.p<0&&(h.p=p);let x=h.p;[h.p,h.v]=zh(h.p,h.v||0,p,.3,1.1,m),f&&my(h,x),v.ring&&x<v.ring&&h.p>=v.ring&&(h.ring=.02),h.ring>0&&(h.ring=h.ring>1?0:h.ring+m*1.1);let y=1-Math.exp(-m*4);h.mx+=((h.wx||0)-h.mx)*y,h.my+=((h.wy||0)-h.my)*y,h.lose.style.setProperty("--x",Fn(.8,.98,h.p).toFixed(3));let w=Ni(),M=h.cv.clientWidth,T=h.cv.clientHeight,S=Math.min(devicePixelRatio||1,2),g=Math.min(1,Math.sqrt(19e5/Math.max(1,M*T*S*S))),A=Math.round(M*S*g),C=Math.round(T*S*g);if(!A||!C)continue;(h.cv.width!==A||h.cv.height!==C)&&(h.cv.width=A,h.cv.height=C);let R=Math.max(t.width,2048,A);a+A>R&&(a=0,o+=c,c=0),(t.width<R||t.height<o+C)&&(Hf(n,t),a=o=c=0,w.setPixelRatio(1),w.setSize(R,Math.max(t.height,innerHeight>500&&A*2<=R?C*2:C),!1));let D=Math.min(T/v.Hu,M/v.Wu),N=ar.cam,q=ar.B;h.wide=M/D,h.tall=T/D,iy(N,v.high,v.aim),N.aspect=A/C,N.fov=2*Math.atan(h.tall/2/12)*180/Math.PI,N.updateProjectionMatrix(),N.updateMatrixWorld(),ki.eye.value.copy(N.position),ki.time.value=h.t,v.pose(h.p,h.t,A,C,m),q.ctr.value.set(.5+(h.gx||0)/h.wide,.5+(h.gy||0)/h.tall),q.asp.value=A/C,q.unit.value=1/h.tall,q.pr.value=1.1/T,q.glow.value=v.glow*(h.glowNow===void 0?1:h.glowNow)*1.25,q.ring.value=h.ring,ar.scene=v.scene,Vc(w,ar,A,C,1.35,a,o),n.push([h,a,o,A,C]),a+=A,c=Math.max(c,C),h.ready=!0,f&&s++}return Hf(n,t),s}window.__drives={get items(){return Vi}};var Qf=null,Xf=0,Zf=scrollY,Sa=0,Jh=1,hr=0,Kn=2,Hc=0,Kf=1,Wc=0,Yc=()=>{Tf(Math.max(Kn,1)),kh(Math.max(Kn,1))};function ep(i){let e=(i-Xf)/1e3,t=Math.max(.001,Math.min(e||.016,.05));Xf=i;let n=scrollY;Sa+=((n-Zf)/innerHeight/t-Sa)*(1-Math.exp(-t*9)),Zf=n;let s=Sa>0?1+Math.min(Sa*2.4,5):1+Math.max(Sa*3.4,-6);Jh+=(s-Jh)*(1-Math.exp(-t*6)),requestAnimationFrame(ep);let r=0;for(let a of[()=>{Rh(t)},()=>{r+=Lh(t,Jh)},()=>{r+=Yh(t)},()=>{r+=Gh(t)},()=>Uf(t)])try{a()}catch(o){Qf||console.warn("3d",Qf=o)}!Wc&&Fi()&&(Kn=Wc=Ef(),Yc()),i<4500&&(hr=0),r&&e<.2&&(hr+=((e>.024?1:0)-hr)*.03,hr>.6&&Kn>.75&&(Kn-=Kn>1?.5:.25,Yc(),hr=0,Hc=0),hr<.04&&Kn<Wc&&Kf>0?(Hc+=e)>5&&(Kn=Wc,Kf--,Hc=0,Yc()):Hc=0)}function jf(){Rf(),Lf()}function $f(){for(let e of[Cf,Df,jf,bf,Of,Jf])try{e()}catch(t){console.warn("3d",t)}let i=0;new MutationObserver(()=>{i=i||requestAnimationFrame(()=>{i=0,jf()})}).observe(document.body,{childList:!0,subtree:!0}),requestAnimationFrame(ep)}window.__parts={setQ:i=>{Kn=i,Yc()},get q(){return Kn},heroFrame:Rh,cardsFrame:Lh,drivesFrame:Yh,methodFrame:Gh};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$f):$f();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
