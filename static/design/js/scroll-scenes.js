(()=>{var Ph=0,Fl=1,Dh=2;var Ti=1,Lh=2,ms=3,je=0,Te=1,fn=2,Ri=0,gs=1,Nl=2,Bl=3,Vl=4,As=5;var Ci=100,Uh=101,Fh=102,Nh=103,Bh=104,Vh=200,xs=201,Oh=202,kh=203,Ol=204,Ii=205,zh=206,Gh=207,Hh=208,Wh=209,Yh=210,Jh=211,Qh=212,Xh=213,Zh=214,fa=0,pa=1,ma=2,$i=3,ga=4,Aa=5,xa=6,va=7,kl=0,Kh=1,jh=2,Fn=0,zl=1,Gl=2,Hl=3,Wl=4,Yl=5,Jl=6,Ql=7;var Xl=300,Jn=301,oi=302,yr=303,Mr=304,ya=1e3,In=1001,Ma=1002,be=1003,Xa=1004;var Zl=1005;var Qe=1006,$h=1007;var Qn=1008;var $e=1009,Kl=1010,jl=1011,vs=1012,Za=1013,En=1014,ln=1015,tn=1016,Ka=1017,ja=1018,qi=1020,$l=35902,tc=35899,ec=1021,nc=1022,bn=1023,qn=1026,Nn=1027,$a=1028,to=1029,li=1030,eo=1031;var no=1033,Sr=33776,Er=33777,br=33778,_r=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,wr=37490,fo=37491,po=37808,mo=37809,go=37810,Ao=37811,xo=37812,vo=37813,yo=37814,Mo=37815,So=37816,Eo=37817,bo=37818,_o=37819,wo=37820,To=37821,Ro=36492,Co=36494,Io=36495,qo=36283,Po=36284,Tr=36285,Do=36286;var zs=2300,Sa=2301,ha=2302,_l=2303,wl=2400,Tl=2401,Rl=2402;var tu=3200;var Lo=0,eu=1,Xn="",Je="srgb",Pn="srgb-linear",Gs="linear",de="srgb";var ua=7680;var nu=519,iu=512,su=513,ru=514,ic=515,au=516,ou=517,sc=518,rc=519,ac=35044;var oc="300 es",un=2e3,ts=2001;function zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gd.Float16Array=Float16Array);function Hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=es("canvas");return i.style.display="block",i}var Zc={},ns=null;function Hs(...i){let t="THREE."+i.shift();ns?ns("log",t,...i):console.log(t,...i)}function cu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=cu(i);let t="THREE."+i.shift();if(ns)ns("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=cu(i);let t="THREE."+i.shift();if(ns)ns("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dn(...i){let t=i.join(" ");t in Zc||(Zc[t]=!0,Qt(...i))}function hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uu={[fa]:fa,[ma]:xa,[ga]:ga,[$i]:Aa,[pa]:pa,[xa]:ma,[va]:va,[Aa]:$i},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Ea=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Wd(i,t){return(i%t+t)%t}function $o(i,t,e){return(1-e)*i+e*t}function Uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],A=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==A){let g=l*u+c*f+h*A+d*y;g<0&&(u=-u,f=-f,A=-A,y=-y,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);p=Math.sin(p*v)/_,o=Math.sin(o*v)/_,l=l*p+u*o,c=c*p+f*o,h=h*p+A*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+A*o,d=d*p+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],A=r[a+3];return t[e]=o*A+h*d+l*f-c*u,t[e+1]=l*A+h*u+c*d-o*f,t[e+2]=c*A+h*f+o*u-l*d,t[e+3]=h*A-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*A,this._y=c*f*d-u*h*A,this._z=c*h*A+u*f*d,this._w=c*h*d-u*f*A;break;case"YXZ":this._x=u*h*d+c*f*A,this._y=c*f*d-u*h*A,this._z=c*h*A-u*f*d,this._w=c*h*d+u*f*A;break;case"ZXY":this._x=u*h*d-c*f*A,this._y=c*f*d+u*h*A,this._z=c*h*A+u*f*d,this._w=c*h*d-u*f*A;break;case"ZYX":this._x=u*h*d-c*f*A,this._y=c*f*d+u*h*A,this._z=c*h*A-u*f*d,this._w=c*h*d+u*f*A;break;case"YZX":this._x=u*h*d+c*f*A,this._y=c*f*d+u*h*A,this._z=c*h*A-u*f*d,this._w=c*h*d-u*f*A;break;case"XZY":this._x=u*h*d-c*f*A,this._y=c*f*d-u*h*A,this._z=c*h*A+u*f*d,this._w=c*h*d+u*f*A;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new U,Kc=new Xe,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],A=n[8],y=s[0],g=s[3],p=s[6],v=s[1],_=s[4],S=s[7],w=s[2],b=s[5],m=s[8];return r[0]=a*y+o*v+l*w,r[3]=a*g+o*_+l*b,r[6]=a*p+o*S+l*m,r[1]=c*y+h*v+d*w,r[4]=c*g+h*_+d*b,r[7]=c*p+h*S+d*m,r[2]=u*y+f*v+A*w,r[5]=u*g+f*_+A*b,r[8]=u*p+f*S+A*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,A=e*d+n*u+s*f;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/A;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Yt,jc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let i={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pn]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:jc,fromXYZ:$c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:de,toXYZ:jc,fromXYZ:$c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var le=Yd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=es("canvas")),Ni.width=t.width,Ni.height=t.height;let s=Ni.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Qd=0,il=new U,Ze=class i extends Dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=Qe,a=Qn,o=bn,l=$e,c=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ci(),this.name="",this.source=new is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Xl;Ze.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],A=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(A-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(A+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,S=(f+1)/2,w=(p+1)/2,b=(h+u)/4,m=(d+y)/4,E=(A+g)/4;return _>S&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=m/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=m/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-A)*(g-A)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-A)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Dn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends _a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,A,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,A,y,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,A,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=A,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,A=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+A*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=A+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,A=c*h,y=c*d;e[0]=u+y*o,e[4]=A*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-A,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,A=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=A+f*o,e[1]=f+A*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,A=o*h,y=o*d;e[0]=l*h,e[4]=A*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-A,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,A=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=A*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+A,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,A=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-A,e[2]=A*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,Zd)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Kn.crossVectors(n,en),Kn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Kn.crossVectors(n,en)),Kn.normalize(),Fr.crossVectors(en,Kn),s[0]=Kn.x,s[4]=Fr.x,s[8]=en.x,s[1]=Kn.y,s[5]=Fr.y,s[9]=en.y,s[2]=Kn.z,s[6]=Fr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],A=n[2],y=n[6],g=n[10],p=n[14],v=n[3],_=n[7],S=n[11],w=n[15],b=s[0],m=s[4],E=s[8],P=s[12],C=s[1],q=s[5],F=s[9],D=s[13],N=s[2],G=s[6],Q=s[10],O=s[14],tt=s[3],W=s[7],j=s[11],dt=s[15];return r[0]=a*b+o*C+l*N+c*tt,r[4]=a*m+o*q+l*G+c*W,r[8]=a*E+o*F+l*Q+c*j,r[12]=a*P+o*D+l*O+c*dt,r[1]=h*b+d*C+u*N+f*tt,r[5]=h*m+d*q+u*G+f*W,r[9]=h*E+d*F+u*Q+f*j,r[13]=h*P+d*D+u*O+f*dt,r[2]=A*b+y*C+g*N+p*tt,r[6]=A*m+y*q+g*G+p*W,r[10]=A*E+y*F+g*Q+p*j,r[14]=A*P+y*D+g*O+p*dt,r[3]=v*b+_*C+S*N+w*tt,r[7]=v*m+_*q+S*G+w*W,r[11]=v*E+_*F+S*Q+w*j,r[15]=v*P+_*D+S*O+w*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],A=t[3],y=t[7],g=t[11],p=t[15],v=l*f-c*u,_=o*f-c*d,S=o*u-l*d,w=a*f-c*h,b=a*u-l*h,m=a*d-o*h;return e*(y*v-g*_+p*S)-n*(A*v-g*w+p*b)+s*(A*_-y*w+p*m)-r*(A*S-y*b+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],A=t[12],y=t[13],g=t[14],p=t[15],v=e*o-n*a,_=e*l-s*a,S=e*c-r*a,w=n*l-s*o,b=n*c-r*o,m=s*c-r*l,E=h*y-d*A,P=h*g-u*A,C=h*p-f*A,q=d*g-u*y,F=d*p-f*y,D=u*p-f*g,N=v*D-_*F+S*q+w*C-b*P+m*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/N;return t[0]=(o*D-l*F+c*q)*G,t[1]=(s*F-n*D-r*q)*G,t[2]=(y*m-g*b+p*w)*G,t[3]=(u*b-d*m-f*w)*G,t[4]=(l*C-a*D-c*P)*G,t[5]=(e*D-s*C+r*P)*G,t[6]=(g*S-A*m-p*_)*G,t[7]=(h*m-u*S+f*_)*G,t[8]=(a*F-o*C+c*E)*G,t[9]=(n*C-e*F-r*E)*G,t[10]=(A*b-y*S+p*v)*G,t[11]=(d*S-h*b-f*v)*G,t[12]=(o*P-a*q-l*E)*G,t[13]=(e*q-n*P+s*E)*G,t[14]=(y*_-A*w-g*v)*G,t[15]=(h*w-d*_+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,A=r*d,y=a*h,g=a*d,p=o*d,v=l*c,_=l*h,S=l*d,w=n.x,b=n.y,m=n.z;return s[0]=(1-(y+p))*w,s[1]=(f+S)*w,s[2]=(A-_)*w,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(u+p))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(A+_)*m,s[9]=(g-v)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),l=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,d=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=un,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),A,y;if(l)A=r/(a-r),y=a*r/(a-r);else if(o===un)A=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ts)A=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=un,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),A,y;if(l)A=1/(a-r),y=a/(a-r);else if(o===un)A=-2/(a-r),y=-(a+r)/(a-r);else if(o===ts)A=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=A,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bi=new U,gn=new he,Xd=new U(0,0,0),Zd=new U(1,1,1),Kn=new U,Fr=new U,en=new U,th=new he,eh=new Xe,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,nh=new U,Vi=new Xe,On=new he,Nr=new U,Ds=new U,jd=new U,$d=new Xe,ih=new U(1,0,0),sh=new U(0,1,0),rh=new U(0,0,1),ah={type:"added"},tf={type:"removed"},Oi={type:"childadded",child:null},sl={type:"childremoved",child:null},rl=!0,al=!0,rn=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new sn,n=new Xe,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=rl,this.matrixWorldAutoUpdate=al,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ds,Nr,this.up):On.lookAt(Nr,Ds,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(On),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,$d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),A=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al=t}};rn.DEFAULT_UP=new U(0,1,0);var Ne=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,A=.005;c.inputState.pinching&&u>f+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},gi={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Wd(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ol(a,r,t+1/3),this.g=ol(a,r,t),this.b=ol(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return le.workingToColorSpace(ze.copy(this),t),Math.round(ie(ze.r*255,0,255))*65536+Math.round(ie(ze.g*255,0,255))*256+Math.round(ie(ze.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Je){le.workingToColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(gi),An.s===0&&(An.h=gi.h),gi.s===0&&(gi.h=An.h);let n=$o(An.h,gi.h,e),s=$o(An.s,gi.s,e),r=$o(An.l,gi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Zt;Zt.NAMES=pu;var Mn=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new U,kn=new U,ll=new U,zn=new U,ki=new U,zi=new U,oh=new U,cl=new U,hl=new U,ul=new U,dl=new me,fl=new me,pl=new me,Js=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),kn.subVectors(n,e),ll.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(kn),l=xn.dot(ll),c=kn.dot(kn),h=kn.dot(ll),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,A=(a*h-o*l)*u;return r.set(1-f-A,A,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dl.setScalar(0),fl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dl,r.x),a.addScaledVector(fl,r.y),a.addScaledVector(pl,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),kn.subVectors(t,e),xn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),xn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),zi.subVectors(r,n),cl.subVectors(t,n);let l=ki.dot(cl),c=zi.dot(cl);if(l<=0&&c<=0)return e.copy(n);hl.subVectors(t,s);let h=ki.dot(hl),d=zi.dot(hl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ki,a);ul.subVectors(t,r);let f=ki.dot(ul),A=zi.dot(ul);if(A>=0&&f<=A)return e.copy(r);let y=f*c-l*A;if(y<=0&&c>=0&&A<=0)return o=c/(c-A),e.copy(n).addScaledVector(zi,o);let g=h*A-f*d;if(g<=0&&d-h>=0&&f-A>=0)return oh.subVectors(r,s),o=(d-h)/(d-h+(f-A)),e.copy(s).addScaledVector(oh,o);let p=1/(g+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(ki,a).addScaledVector(zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ls),Vr.subVectors(this.max,Ls),Gi.subVectors(t.a,Ls),Hi.subVectors(t.b,Ls),Wi.subVectors(t.c,Ls),!ml(nf,Gi,Hi,Wi,Vr)))return!1;jn.subVectors(Hi,Gi),$n.subVectors(Wi,Hi),Ai.subVectors(Gi,Wi);let e=[0,-jn.z,jn.y,0,-$n.z,$n.y,0,-Ai.z,Ai.y,jn.z,0,-jn.x,$n.z,0,-$n.x,Ai.z,0,-Ai.x,-jn.y,jn.x,0,-$n.y,$n.x,0,-Ai.y,Ai.x,0];return ml(e,Gi,Hi,Wi,Vr)?(Or.crossVectors(jn,$n),e=[Or.x,Or.y,Or.z],ml(e,Gi,Hi,Wi,Vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new U,new U,new U,new U,new U,new U,new U,new U],vn=new U,Br=new Ln,Gi=new U,Hi=new U,Wi=new U,jn=new U,$n=new U,Ai=new U,Ls=new U,Vr=new U,Or=new U,xi=new U,nf=[1,0,0,0,1,0,0,0,1];function ml(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ce=new U,kr=new ot,sf=0,Ee=class extends Dn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?Fo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.array)}};var Qs=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},rf=new Ln,Us=new U,gl=new U,Un=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(gl)),this.expandByPoint(Us.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},af=0,hn=new he,Al=new rn,Yi=new U,nn=new Ln,Fs=new Ln,Rn=new U,zr=new U,Gr=new U,Be=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?Xs:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,nn.min),Gr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(nn.min,Fs.min),Gr.addVectors(nn.max,Fs.max),nn.expandByPoint(zr),nn.expandByPoint(Gr)):(nn.expandByPoint(Fs.min),nn.expandByPoint(Fs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Rn.add(Yi)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,d=new U,u=new U,f=new ot,A=new ot,y=new ot,g=new U,p=new U;function v(P,C,q){c[P]=c[C]=c[q]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,q),f.fromBufferAttribute(r,P),A.fromBufferAttribute(r,C),y.fromBufferAttribute(r,q),d.sub(h),u.sub(h),A.sub(f),y.sub(f);let F=1/(A.x*y.y-y.x*A.y);isFinite(F)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-A.y).multiplyScalar(F),p.copy(u).multiplyScalar(A.x).addScaledVector(d,-y.x).multiplyScalar(F),o[P].add(g),o[C].add(g),o[q].add(g),l[P].add(p),l[C].add(p),l[q].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,C=_.length;P<C;++P){let q=_[P],F=q.start,D=q.count;for(let N=F,G=Math.min(t.count,F+D);N<G;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new U,w=new U,b=new U,m=new U;function E(P){b.fromBufferAttribute(s,P),m.copy(b);let C=o[P];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),w.crossVectors(m,C);let F=w.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,F)}for(let P=0,C=n.count;P<C;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let A=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,A=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[A++]=c[f++]}return new Ee(u,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ye=new U,as=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Fo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.data.array)}},xl=new U,of=new U,lf=new Yt,yn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xl.subVectors(n,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lf.getNormalMatrix(t),s=this.coplanarPoint(xl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cf=0,ei=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=gs,this.side=je,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Ii,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hn=new U,vl=new U,Hr=new U,Wr=new U,Ta=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Wr.dot(this.direction),l=-Wr.dot(Hr),c=Wr.lengthSq(),h=Math.abs(1-a*a),d,u,f,A;if(h>0)if(d=a*l-o,u=a*o-l,A=r*h,d>=0)if(u>=-A)if(u<=A){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-A?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=A?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(Hr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,A=e.x-a.x,y=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,_=n.z-a.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(h),m,E,P,C,q,F,D,N,G,Q,O,tt;if(S>=w&&S>=b?(P=l,F=d,G=A,tt=p,l>=0?(m=c,E=h,C=u,q=f,D=y,N=g,Q=v,O=_):(m=h,E=c,C=f,q=u,D=g,N=y,Q=_,O=v)):w>=b?(P=c,F=u,G=y,tt=v,c>=0?(m=h,E=l,C=f,q=d,D=g,N=A,Q=_,O=p):(m=l,E=h,C=d,q=f,D=A,N=g,Q=p,O=_)):(P=h,F=f,G=g,tt=_,h>=0?(m=l,E=c,C=d,q=u,D=A,N=y,Q=p,O=v):(m=c,E=l,C=u,q=d,D=y,N=A,Q=v,O=p)),P===0)return null;let W=m/P,j=E/P,dt=1/P,_t=C-W*F,Ht=q-j*F,J=D-W*G,ft=N-j*G,It=Q-W*tt,Ot=O-j*tt,xt=It*ft-Ot*J,zt=_t*Ot-Ht*It,pe=J*Ht-ft*_t;if(s){if(xt<0||zt<0||pe<0)return null}else if((xt<0||zt<0||pe<0)&&(xt>0||zt>0||pe>0))return null;let Vt=xt+zt+pe;if(Vt===0)return null;let Kt=dt*(xt*F+zt*G+pe*tt);return(Vt>0?Kt<0:Kt>0)?null:this.at(Kt/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Si=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ch=new he,vi=new Ta,Yr=new Un,hh=new U,Jr=new U,Qr=new U,Xr=new U,uh=new U,dh=new U,fh=new U,Zr=new ot,Kr=new ot,jr=new ot,yl=new me,$r=new me,ph=new U,ta=new U,ve=class extends rn{constructor(t=new Be,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(yl.fromBufferAttribute(a[c],e),o?$r.addScaledVector(yl,d):$r.addScaledVector(yl.sub(n),d))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(Yr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Yr,hh)===null||vi.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),vi.copy(t.ray).applyMatrix4(ch),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,y=u.length;A<y;A++){let g=u[A],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,w=_;S<w;S+=3){let b=o.getX(S),m=o.getX(S+1),E=o.getX(S+2);s=ea(this,p,t,n,c,h,d,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let A=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=A,p=y;g<p;g+=3){let v=o.getX(g),_=o.getX(g+1),S=o.getX(g+2);s=ea(this,a,t,n,c,h,d,v,_,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,y=u.length;A<y;A++){let g=u[A],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,w=_;S<w;S+=3){let b=S,m=S+1,E=S+2;s=ea(this,p,t,n,c,h,d,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let A=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=A,p=y;g<p;g+=3){let v=g,_=g+1,S=g+2;s=ea(this,a,t,n,c,h,d,v,_,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hf(i,t,e,n,s,r,a,o){let l;if(t.side===Te?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===je,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jr),i.getVertexAttribute("position",l,Qr),i.getVertexAttribute("position",c,Xr);let h=hf(i,t,e,n,Jr,Qr,Xr,ph);if(h){let d=new U;Js.getBarycoord(ph,Jr,Qr,Xr,d),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,jr),h.uv=new ot().addScaledVector(Zr,d.x).addScaledVector(Kr,d.y).addScaledVector(jr,d.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,jr),h.uv1=new ot().addScaledVector(Zr,d.x).addScaledVector(Kr,d.y).addScaledVector(jr,d.z)),a&&(i.getVertexAttribute("normal",o,uh),i.getVertexAttribute("normal",l,dh),i.getVertexAttribute("normal",c,fh),h.normal=new U().addScaledVector(uh,d.x).addScaledVector(dh,d.y).addScaledVector(fh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Js.getNormal(Jr,Qr,Xr,u.normal),h.face=u,h.barycoord=d}return h}var Zs=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,h=be,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ji=new he,mh=new he,na=[],gh=new Ln,uf=new he,Ns=new ve,Bs=new Un,js=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),gh.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Bs.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),mh.multiplyMatrices(n,Ji),Ns.matrixWorld=mh,Ns.raycast(t,na);for(let a=0,o=na.length;a<o;a++){let l=na[a];l.instanceId=r,l.object=this,e.push(l)}na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,$a,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yi=new Un,df=new ot(.5,.5),ia=new U,ni=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],A=r[8],y=r[9],g=r[10],p=r[11],v=r[12],_=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-A,w-v).normalize(),s[1].setComponents(c+a,f+h,p+A,w+v).normalize(),s[2].setComponents(c+o,f+d,p+y,w+_).normalize(),s[3].setComponents(c-o,f-d,p-y,w-_).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,f-u,p-g,w-S).normalize();else if(s[4].setComponents(c-l,f-u,p-g,w-S).normalize(),e===un)s[5].setComponents(c+l,f+u,p+g,w+S).normalize();else if(e===ts)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);let e=df.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new he,Ra=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ni),n[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $s=class extends Ze{constructor(t=[],e=Jn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Yn=class extends Ze{constructor(t,e,n=En,s,r,a,o=be,l=be,c,h=qn,d=1){if(h!==qn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tr=class extends Yn{constructor(t,e=En,n=Jn,s,r,a=be,o=be,l,c=qn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},er=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;A("z","y","x",-1,-1,n,e,t,a,r,0),A("z","y","x",1,-1,n,e,-t,a,r,1),A("x","z","y",1,1,t,n,e,s,a,2),A("x","z","y",1,-1,t,n,-e,s,a,3),A("x","y","z",1,-1,t,e,n,s,r,4),A("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2));function A(y,g,p,v,_,S,w,b,m,E,P){let C=S/m,q=w/E,F=S/2,D=w/2,N=b/2,G=m+1,Q=E+1,O=0,tt=0,W=new U;for(let j=0;j<Q;j++){let dt=j*q-D;for(let _t=0;_t<G;_t++){let Ht=_t*C-F;W[y]=Ht*v,W[g]=dt*_,W[p]=N,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[p]=b>0?1:-1,h.push(W.x,W.y,W.z),d.push(_t/m),d.push(1-j/E),O+=1}}for(let j=0;j<E;j++)for(let dt=0;dt<m;dt++){let _t=u+dt+G*j,Ht=u+dt+G*(j+1),J=u+(dt+1)+G*(j+1),ft=u+(dt+1)+G*j;l.push(_t,Ht,ft),l.push(Ht,J,ft),tt+=6}o.addGroup(f,tt,P),f+=tt,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ls=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new U,S=new U,w=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],S),f(e[b+2],w),l(_,S,w,v)}function l(v,_,S,w){let b=w+1,m=[];for(let E=0;E<=b;E++){m[E]=[];let P=v.clone().lerp(S,E/b),C=_.clone().lerp(S,E/b),q=b-E;for(let F=0;F<=q;F++)F===0&&E===b?m[E][F]=P:m[E][F]=P.clone().lerp(C,F/q)}for(let E=0;E<b;E++)for(let P=0;P<2*(b-E)-1;P++){let C=Math.floor(P/2);P%2===0?(u(m[E][C+1]),u(m[E+1][C]),u(m[E][C])):(u(m[E][C+1]),u(m[E+1][C+1]),u(m[E+1][C]))}}function c(v){let _=new U;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(v),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let v=new U;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let S=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(S,1-w)}A(),d()}function d(){for(let v=0;v<a.length;v+=6){let _=a[v+0],S=a[v+2],w=a[v+4],b=Math.max(_,S,w),m=Math.min(_,S,w);b>.9&&m<.1&&(_<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,_){let S=v*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function A(){let v=new U,_=new U,S=new U,w=new U,b=new ot,m=new ot,E=new ot;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),b.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),w.copy(v).add(_).add(S).divideScalar(3);let q=g(w);y(b,C+0,v,q),y(m,C+2,_,q),y(E,C+4,S,q)}}function y(v,_,S,w){w<0&&v.x===1&&(a[_]=v.x-1),S.x===0&&S.z===0&&(a[_]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},nr=class i extends ls{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new he;for(let f=0;f<=t;f++){let A=f/t;s[f]=this.getTangentAt(A,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let A=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,A))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let A=1;A<=t;A++)r[A].applyMatrix4(l.makeRotationAxis(s[A],f*A)),a[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends an{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ca=class extends cs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xh=new U,vh=new U,Ml=new lc,Sl=new lc,El=new lc,hs=class extends an{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vh.subVectors(s[0],s[1]).add(s[0]),c=vh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,A=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),A<1e-4&&(A=y),g<1e-4&&(g=y),Ml.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,A,y,g),Sl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,A,y,g),El.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,A,y,g)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Sl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),El.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ml.calc(l),Sl.calc(l),El.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ff(i,t){let e=1-i;return e*e*t}function pf(i,t){return 2*(1-i)*i*t}function mf(i,t){return i*i*t}function Os(i,t,e,n){return ff(i,t)+pf(i,e)+mf(i,n)}function gf(i,t){let e=1-i;return e*e*e*t}function Af(i,t){let e=1-i;return 3*e*e*i*t}function xf(i,t){return 3*(1-i)*i*i*t}function vf(i,t){return i*i*i*t}function ks(i,t,e,n,s){return gf(i,t)+Af(i,e)+xf(i,n)+vf(i,s)}var ir=class extends an{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(t,s.x,r.x,a.x,o.x),ks(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends an{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(t,s.x,r.x,a.x,o.x),ks(t,s.y,r.y,a.y,o.y),ks(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sr=class extends an{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends an{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rr=class extends an{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,s.x,r.x,a.x),Os(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends an{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,s.x,r.x,a.x),Os(t,s.y,r.y,a.y),Os(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ar=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(yh(o,l.x,c.x,h.x,d.x),yh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:hs,CubicBezierCurve:ir,CubicBezierCurve3:Ia,EllipseCurve:cs,LineCurve:sr,LineCurve3:qa,QuadraticBezierCurve:rr,QuadraticBezierCurve3:Pa,SplineCurve:ar}),Da=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},or=class extends Da{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new rr(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ir(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ar(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new cs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class extends or{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new or().fromJSON(s))}return this}};function yf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=mu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_f(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],A=i[u+1];f<o&&(o=f),A<l&&(l=A),f>h&&(h=f),A>d&&(d=A)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return lr(r,a,e,o,l,c,0),a}function mu(i,t,e,n,s){let r;if(s===Ff(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mh(a/n|0,i[a],i[a+1],r);return r&&us(r,r.next)&&(hr(r),r=r.next),r}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(us(e,e.next)||Se(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&If(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sf(i,n,s,r):Mf(i)){t.push(l.i,i.i,c.i),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ef(Ei(i),t),lr(i,t,e,n,s,r,2)):a===2&&bf(i,t,e,n,s,r):lr(Ei(i),t,e,n,s,r,1);break}}}function Mf(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=u&&A.y>=d&&A.y<=f&&Vs(s,o,r,l,a,c,A.x,A.y)&&Se(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function Sf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),A=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),p=Il(f,A,t,e,n),v=Il(y,g,t,e,n),_=i.prevZ,S=i.nextZ;for(;_&&_.z>=p&&S&&S.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=A&&_.y<=g&&_!==s&&_!==a&&Vs(o,h,l,d,c,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=f&&S.x<=y&&S.y>=A&&S.y<=g&&S!==s&&S!==a&&Vs(o,h,l,d,c,u,S.x,S.y)&&Se(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=A&&_.y<=g&&_!==s&&_!==a&&Vs(o,h,l,d,c,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=y&&S.y>=A&&S.y<=g&&S!==s&&S!==a&&Vs(o,h,l,d,c,u,S.x,S.y)&&Se(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ef(i,t){let e=i;do{let n=e.prev,s=e.next.next;!us(n,s)&&Au(n,e,e.next,s)&&cr(n,s)&&cr(s,n)&&(t.push(n.i,e.i,s.i),hr(e),hr(e.next),e=i=s),e=e.next}while(e!==i);return Ei(e)}function bf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Df(a,o)){let l=xu(a,o);a=Ei(a,a.next),l=Ei(l,l.next),lr(a,t,e,n,s,r,0),lr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _f(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=mu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Pf(c))}s.sort(wf);for(let r=0;r<s.length;r++)e=Tf(s[r],e);return e}function wf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Tf(i,t){let e=Rf(i,t);if(!e)return t;let n=xu(e,i);return Ei(n,n.next),Ei(e,e.next)}function Rf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(us(i,e))return e;do{if(us(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);cr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Cf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Cf(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function If(i,t,e,n){let s=i;do s.z===0&&(s.z=Il(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qf(s)}function qf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Il(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Vs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&gu(i,t,e,n,s,r,a,o)}function Df(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lf(i,t)&&(cr(i,t)&&cr(t,i)&&Uf(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||us(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function us(i,t){return i.x===t.x&&i.y===t.y}function Au(i,t,e,n){let s=ra(Se(i,t,e)),r=ra(Se(i,t,n)),a=ra(Se(e,n,i)),o=ra(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&sa(i,e,t)||r===0&&sa(i,n,t)||a===0&&sa(e,i,n)||o===0&&sa(e,t,n))}function sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ra(i){return i>0?1:i<0?-1:0}function Lf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Uf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xu(i,t){let e=ql(i.i,i.x,i.y),n=ql(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mh(i,t,e,n){let s=ql(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ff(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pl=class{static triangulate(t,e,n=2){return yf(t,e,n)}},Mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sh(t),Eh(n,t);let a=t.length;e.forEach(Sh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Eh(n,e[l]);let o=Pl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bi=class i extends Be{constructor(t=new ii([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Nf,_,S=!1,w,b,m,E;if(p){_=p.getSpacedPoints(h),S=!0,u=!1;let et=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,et),b=new U,m=new U,E=new U}u||(g=0,f=0,A=0,y=0);let P=o.extractPoints(c),C=P.shape,q=P.holes;!Mi.isClockWise(C)&&(C=C.reverse());for(let et=0,ct=q.length;et<ct;et++){let at=q[et];Mi.isClockWise(at)&&(q[et]=at.reverse())}function D(et){let at=10000000000000001e-36,Rt=et[0];for(let lt=1;lt<=et.length;lt++){let Tt=lt%et.length,Ft=et[Tt],jt=Ft.x-Rt.x,ne=Ft.y-Rt.y,H=jt*jt+ne*ne,R=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Rt.x),Math.abs(Rt.y)),vt=at*R*R;if(H<=vt){et.splice(Tt,1),lt--;continue}Rt=Ft}}D(C),q.forEach(D);let N=q.length,G=C;for(let et=0;et<N;et++){let ct=q[et];C=C.concat(ct)}function Q(et,ct,at){return ct||Wt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ct,at)}let O=C.length;function tt(et,ct,at){let Rt,lt,Tt,Ft=et.x-ct.x,jt=et.y-ct.y,ne=at.x-et.x,H=at.y-et.y,R=Ft*Ft+jt*jt,vt=Ft*H-jt*ne;if(Math.abs(vt)>Number.EPSILON){let Ct=Math.sqrt(R),Pt=Math.sqrt(ne*ne+H*H),nt=ct.x-jt/Ct,ae=ct.y+Ft/Ct,Mt=at.x-H/Pt,kt=at.y+ne/Pt,T=((Mt-nt)*H-(kt-ae)*ne)/(Ft*H-jt*ne);Rt=nt+Ft*T-et.x,lt=ae+jt*T-et.y;let x=Rt*Rt+lt*lt;if(x<=2)return new ot(Rt,lt);Tt=Math.sqrt(x/2)}else{let Ct=!1;Ft>Number.EPSILON?ne>Number.EPSILON&&(Ct=!0):Ft<-Number.EPSILON?ne<-Number.EPSILON&&(Ct=!0):Math.sign(jt)===Math.sign(H)&&(Ct=!0),Ct?(Rt=-jt,lt=Ft,Tt=Math.sqrt(R)):(Rt=Ft,lt=jt,Tt=Math.sqrt(R/2))}return new ot(Rt/Tt,lt/Tt)}let W=[];for(let et=0,ct=G.length,at=ct-1,Rt=et+1;et<ct;et++,at++,Rt++)at===ct&&(at=0),Rt===ct&&(Rt=0),W[et]=tt(G[et],G[at],G[Rt]);let j=[],dt,_t=W.concat();for(let et=0,ct=N;et<ct;et++){let at=q[et];dt=[];for(let Rt=0,lt=at.length,Tt=lt-1,Ft=Rt+1;Rt<lt;Rt++,Tt++,Ft++)Tt===lt&&(Tt=0),Ft===lt&&(Ft=0),dt[Rt]=tt(at[Rt],at[Tt],at[Ft]);j.push(dt),_t=_t.concat(dt)}let Ht;if(g===0)Ht=Mi.triangulateShape(G,q);else{let et=[],ct=[];for(let at=0;at<g;at++){let Rt=at/g,lt=f*Math.cos(Rt*Math.PI/2),Tt=A*Math.sin(Rt*Math.PI/2)+y;for(let Ft=0,jt=G.length;Ft<jt;Ft++){let ne=Q(G[Ft],W[Ft],Tt);zt(ne.x,ne.y,-lt),Rt===0&&et.push(ne)}for(let Ft=0,jt=N;Ft<jt;Ft++){let ne=q[Ft];dt=j[Ft];let H=[];for(let R=0,vt=ne.length;R<vt;R++){let Ct=Q(ne[R],dt[R],Tt);zt(Ct.x,Ct.y,-lt),Rt===0&&H.push(Ct)}Rt===0&&ct.push(H)}}Ht=Mi.triangulateShape(et,ct)}let J=Ht.length,ft=A+y;for(let et=0;et<O;et++){let ct=u?Q(C[et],_t[et],ft):C[et];S?(m.copy(w.normals[0]).multiplyScalar(ct.x),b.copy(w.binormals[0]).multiplyScalar(ct.y),E.copy(_[0]).add(m).add(b),zt(E.x,E.y,E.z)):zt(ct.x,ct.y,0)}for(let et=1;et<=h;et++)for(let ct=0;ct<O;ct++){let at=u?Q(C[ct],_t[ct],ft):C[ct];S?(m.copy(w.normals[et]).multiplyScalar(at.x),b.copy(w.binormals[et]).multiplyScalar(at.y),E.copy(_[et]).add(m).add(b),zt(E.x,E.y,E.z)):zt(at.x,at.y,d/h*et)}for(let et=g-1;et>=0;et--){let ct=et/g,at=f*Math.cos(ct*Math.PI/2),Rt=A*Math.sin(ct*Math.PI/2)+y;for(let lt=0,Tt=G.length;lt<Tt;lt++){let Ft=Q(G[lt],W[lt],Rt);zt(Ft.x,Ft.y,d+at)}for(let lt=0,Tt=q.length;lt<Tt;lt++){let Ft=q[lt];dt=j[lt];for(let jt=0,ne=Ft.length;jt<ne;jt++){let H=Q(Ft[jt],dt[jt],Rt);S?zt(H.x,H.y+_[h-1].y,_[h-1].x+at):zt(H.x,H.y,d+at)}}}It(),Ot();function It(){let et=s.length/3;if(u){let ct=0,at=O*ct;for(let Rt=0;Rt<J;Rt++){let lt=Ht[Rt];pe(lt[2]+at,lt[1]+at,lt[0]+at)}ct=h+g*2,at=O*ct;for(let Rt=0;Rt<J;Rt++){let lt=Ht[Rt];pe(lt[0]+at,lt[1]+at,lt[2]+at)}}else{for(let ct=0;ct<J;ct++){let at=Ht[ct];pe(at[2],at[1],at[0])}for(let ct=0;ct<J;ct++){let at=Ht[ct];pe(at[0]+O*h,at[1]+O*h,at[2]+O*h)}}n.addGroup(et,s.length/3-et,0)}function Ot(){let et=s.length/3,ct=0;xt(G,ct),ct+=G.length;for(let at=0,Rt=q.length;at<Rt;at++){let lt=q[at];xt(lt,ct),ct+=lt.length}n.addGroup(et,s.length/3-et,1)}function xt(et,ct){let at=et.length;for(;--at>=0;){let Rt=at,lt=at-1;lt<0&&(lt=et.length-1);for(let Tt=0,Ft=h+g*2;Tt<Ft;Tt++){let jt=O*Tt,ne=O*(Tt+1),H=ct+Rt+jt,R=ct+lt+jt,vt=ct+lt+ne,Ct=ct+Rt+ne;Vt(H,R,vt,Ct)}}}function zt(et,ct,at){l.push(et),l.push(ct),l.push(at)}function pe(et,ct,at){Kt(et),Kt(ct),Kt(at);let Rt=s.length/3,lt=v.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);se(lt[0]),se(lt[1]),se(lt[2])}function Vt(et,ct,at,Rt){Kt(et),Kt(ct),Kt(Rt),Kt(ct),Kt(at),Kt(Rt);let lt=s.length/3,Tt=v.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);se(Tt[0]),se(Tt[1]),se(Tt[3]),se(Tt[1]),se(Tt[2]),se(Tt[3])}function Kt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function se(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},Nf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],A=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-d),new ot(u,1-A),new ot(y,1-p)]:[new ot(o,1-l),new ot(h,1-d),new ot(f,1-A),new ot(g,1-p)]}};function Bf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ur=class i extends ls{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var dr=class i extends ls{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Sn=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],A=[],y=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let _=0;_<c;_++){let S=_*d-r;A.push(S,-v,0),y.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,S=v+c*(p+1),w=v+1+c*(p+1),b=v+1+c*p;f.push(_,S,b),f.push(S,w,b)}this.setIndex(f),this.setAttribute("position",new xe(A,3)),this.setAttribute("normal",new xe(y,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fr=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],A=[],y=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,S=a+_*o,w=t*Math.cos(S),b=Math.sqrt(t*t-w*w),m=0;p===0&&a===0?m=.5/e:p===n&&l===Math.PI&&(m=-.5/e);for(let E=0;E<=e;E++){let P=E/e,C=s+P*r;d.x=-b*Math.cos(C),d.y=w,d.z=b*Math.sin(C),A.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(P+m,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],S=h[p][v],w=h[p+1][v],b=h[p+1][v+1];(p!==0||a>0)&&f.push(_,S,b),(p!==n-1||l<Math.PI)&&f.push(S,w,b)}this.setIndex(f),this.setAttribute("position",new xe(A,3)),this.setAttribute("normal",new xe(y,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Pi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Pi(i[e]);for(let s in n)t[s]=n[s]}return t}function bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var vu={clone:Pi,merge:Ge},Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pi(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ds=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pr=class extends ds{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ua=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,o=2*e-n;break;case Rl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,l=2*n-e;break;case Rl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,A=(n-e)/(s-e),y=A*A,g=y*A,p=-u*g+2*u*y-u*A,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*A+1,_=(-1-f)*g+(1.5+f)*y+.5*A,S=f*g-f*y;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+v*a[c+w]+_*a[l+w]+S*a[d+w];return r}},Ba=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Va=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends si{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let A=(n-e)/(s-e),y=1-A;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*A;return r}let u=o*2,f=t-1;for(let A=0;A!==o;++A){let y=a[c+A],g=a[l+A],p=f*u+A*2,v=d[p],_=d[p+1],S=t*u+A*2,w=h[S],b=h[S+1],m=Gf(n,e,v,w,s);r[A]=yu(m,y,_,b,g)}return r}};function yu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qi(e,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qi(t.times,Array),values:Qi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),aa(t.settings)&&(n.settings={inTangents:Qi(t.settings.inTangents,Array),outTangents:Qi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case _l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;aa(this.settings)&&(_h(this.settings.inTangents,t),_h(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;aa(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let A=0;A!==n;++A){let y=e[d+A];if(y!==e[u+A]||y!==e[f+A]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _h(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Sa;var ri=class extends on{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=zs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="color";var za=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="number";var Ga=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends on{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=zs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="vector";var da={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Th(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Th(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Th(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],A=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new Wa,fs=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=new WeakMap,Ya=class extends fs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=da.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Xi.get(a);d===void 0&&(d=[],Xi.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=es("img");function l(){h(),e&&e(this);let d=Xi.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Xi.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),da.remove(`image:${t}`);let u=Xi.get(this)||[];for(let f=0;f<u.length;f++){let A=u[f];A.onError&&A.onError(d)}Xi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),da.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var _i=class extends fs{constructor(t){super(t)}load(t,e,n,s){let r=new Ze,a=new Ya(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},gr=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var bl=new he,Rh=new U,Ch=new U,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=$e,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ni,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oa=new U,la=new Xe,Cn=new U,wi=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oa,la,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ti=new U,Ih=new ot,qh=new ot,qe=class extends wi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,qh),e.subVectors(qh,Ih)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ar=class extends wi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dl=class extends Ja{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Dl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},vr=class extends gr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Zi=-90,Ki=1,ps=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Zi,Ki,t,e);s.layers=this.layers,this.add(s);let r=new qe(Zi,Ki,t,e);r.layers=this.layers,this.add(r);let a=new qe(Zi,Ki,t,e);a.layers=this.layers,this.add(a);let o=new qe(Zi,Ki,t,e);o.layers=this.layers,this.add(o);let l=new qe(Zi,Ki,t,e);l.layers=this.layers,this.add(l);let c=new qe(Zi,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Qa=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",Hf=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",Wf="[^"+hc.replace("\\.","")+"]",Yf=/((?:WC+[\/:])*)/.source.replace("WC",uc),Jf=/(WCOD+)?/.source.replace("WCOD",Wf),Qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),Zf=new RegExp("^"+Yf+Jf+Qf+Xf+"$"),Kf=["material","materials","bones","map"],ca=["__proto__","constructor","prototype"],Ll=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(t){let e=Zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ca.includes(n)||ca.includes(e.objectIndex)||ca.includes(s)||ca.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Ll;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function dc(i,t,e,n){let s=jf(n);switch(e){case ec:return i*t;case $a:return i*t/s.components*s.byteLength;case to:return i*t/s.components*s.byteLength;case li:return i*t*2/s.components*s.byteLength;case eo:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case no:return i*t*4/s.components*s.byteLength;case Sr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case wr:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qo:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tr:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jf(i){switch(i){case $e:case Kl:return{byteLength:1,components:1};case vs:case jl:case tn:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case En:case Za:case ln:return{byteLength:4,components:1};case $l:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tp(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let A;if(h instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)A=i.HALF_FLOAT;else if(h instanceof Uint16Array)A=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)A=i.SHORT;else if(h instanceof Uint32Array)A=i.UNSIGNED_INT;else if(h instanceof Int32Array)A=i.INT;else if(h instanceof Int8Array)A=i.BYTE;else if(h instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:A,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let A=1;A<u.length;A++){let y=u[f],g=u[A];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let A=0,y=u.length;A<y;A++){let g=u[A];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bp=`#define PI 3.141592653589793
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
} // validated`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yp=`#ifdef USE_ANISOTROPY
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,jp=`uniform sampler2D dfgLUT;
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
}`,$p=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform float backgroundBlurriness;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ep,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:dp,bsdfs:fp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:xp,clipping_planes_vertex:vp,color_fragment:yp,color_pars_fragment:Mp,color_pars_vertex:Sp,color_vertex:Ep,common:bp,defaultnormal_vertex:_p,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Cp,colorspace_fragment:Ip,colorspace_pars_fragment:qp,envmap_fragment:Pp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Lp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Yp,envmap_vertex:Fp,fog_vertex:Np,fog_pars_vertex:Bp,fog_fragment:Vp,fog_pars_fragment:Op,gradientmap_pars_fragment:kp,lightmap_pars_fragment:zp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Wp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:Xp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Kp,lights_physical_pars_fragment:jp,lights_fragment_begin:$p,lights_fragment_maps:tm,lights_fragment_end:em,lightprobes_pars_fragment:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:Am,normal_fragment_begin:xm,normal_fragment_maps:vm,normal_pars_fragment:ym,normal_pars_vertex:Mm,normal_vertex:Sm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Tm,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Im,project_vertex:qm,dithering_fragment:Pm,dithering_pars_fragment:Dm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Bm,shadowmask_pars_fragment:Vm,skinbase_vertex:Om,skinning_pars_vertex:km,skinning_vertex:zm,skinnormal_vertex:Gm,specularmap_fragment:Hm,specularmap_pars_fragment:Wm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Jm,transmission_fragment:Qm,transmission_pars_fragment:Xm,uv_pars_fragment:Zm,uv_pars_vertex:Km,uv_vertex:jm,worldpos_vertex:$m,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distance_vert:lg,distance_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:Ag,meshmatcap_vert:xg,meshmatcap_frag:vg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:Sg,meshphong_frag:Eg,meshphysical_vert:bg,meshphysical_frag:_g,meshtoon_vert:wg,meshtoon_frag:Tg,points_vert:Rg,points_frag:Cg,shadow_vert:Ig,shadow_frag:qg,sprite_vert:Pg,sprite_frag:Dg},Ir=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:Ri});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Qe),new ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ps(1,10,null),this._boxMesh=new ve(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Jn||t.mapping===oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(i,t,e){return new Ir(i,{minFilter:Qn,generateMipmaps:t,type:tn,colorSpace:Pn,depthBuffer:e})}function Es(i,t,e){return new we({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Te,blending:Ri,depthTest:!1,depthWrite:!1})}function Su(i){return Es(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(i){return Es(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lg=256,bu=256,Ug=512,mc=class{constructor(t){this._cubeMapGenerator=new Vo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Uo(6/r),16),Lg),o=Math.min(2*a,bu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oo(a,!1,!1),n.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Jn||t.mapping===oi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uo(s),bu),Ug);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fg(){return Es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Vn={basic:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ge([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ge([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ge([bt.points,bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ge([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ge([bt.common,bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ge([bt.sprite,bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Ge([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Ge([bt.lights,bt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Vn.physical={uniforms:Ge([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var No={r:0,b:0,g:0},Ng=new he,Hu=new Yt;Hu.set(-1,0,0,0,1,0,0,0,1);function Bg(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,A=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Jn||m===oi||m===yr||m===Mr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let E=w.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==E){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;A===null&&(A=new mc(i)),m.renderTarget=A.fromTexture(b,E,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function p(w){let b=!1,m=y(w);m===null?_(a,o):m&&m.isColor&&(_(m,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,b){let m=y(b);m&&m.isCubeTexture?(c===void 0&&(c=new ve(new os(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Pi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hu),c.material.toneMapped=le.getTransfer(m.colorSpace)!==de,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ve(new Sn(2,2),new we({name:"BackgroundMaterial",uniforms:Pi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=le.getTransfer(m.colorSpace)!==de,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,b){w.getRGB(No,cc(i)),e.buffers.color.setClear(No.r,No.g,No.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:p,addToRenderList:v,dispose:S}}function Vg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(q,F,D,N,G){let Q=!1,O=d(q,N,D,F);r!==O&&(r=O,c(r.object)),Q=f(q,N,D,G),Q&&A(q,N,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,S(q,F,D,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(q){return i.bindVertexArray(q)}function h(q){return i.deleteVertexArray(q)}function d(q,F,D,N){let G=N.wireframe===!0,Q=n[F.id];Q===void 0&&(Q={},n[F.id]=Q);let O=q.isInstancedMesh===!0?q.id:0,tt=Q[O];tt===void 0&&(tt={},Q[O]=tt);let W=tt[D.id];W===void 0&&(W={},tt[D.id]=W);let j=W[G];return j===void 0&&(j=u(l()),W[G]=j),j}function u(q){let F=[],D=[],N=[];for(let G=0;G<e;G++)F[G]=0,D[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:N,object:q,attributes:{},index:null}}function f(q,F,D,N){let G=r.attributes,Q=F.attributes,O=0,tt=D.getAttributes();for(let W in tt)if(tt[W].location>=0){let dt=G[W],_t=Q[W];if(_t===void 0&&(W==="instanceMatrix"&&q.instanceMatrix&&(_t=q.instanceMatrix),W==="instanceColor"&&q.instanceColor&&(_t=q.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function A(q,F,D,N){let G={},Q=F.attributes,O=0,tt=D.getAttributes();for(let W in tt)if(tt[W].location>=0){let dt=Q[W];dt===void 0&&(W==="instanceMatrix"&&q.instanceMatrix&&(dt=q.instanceMatrix),W==="instanceColor"&&q.instanceColor&&(dt=q.instanceColor));let _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),G[W]=_t,O++}r.attributes=G,r.attributesNum=O,r.index=N}function y(){let q=r.newAttributes;for(let F=0,D=q.length;F<D;F++)q[F]=0}function g(q){p(q,0)}function p(q,F){let D=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;D[q]=1,N[q]===0&&(i.enableVertexAttribArray(q),N[q]=1),G[q]!==F&&(i.vertexAttribDivisor(q,F),G[q]=F)}function v(){let q=r.newAttributes,F=r.enabledAttributes;for(let D=0,N=F.length;D<N;D++)F[D]!==q[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function _(q,F,D,N,G,Q,O){O===!0?i.vertexAttribIPointer(q,F,D,G,Q):i.vertexAttribPointer(q,F,D,N,G,Q)}function S(q,F,D,N){y();let G=N.attributes,Q=D.getAttributes(),O=F.defaultAttributeValues;for(let tt in Q){let W=Q[tt];if(W.location>=0){let j=G[tt];if(j===void 0&&(tt==="instanceMatrix"&&q.instanceMatrix&&(j=q.instanceMatrix),tt==="instanceColor"&&q.instanceColor&&(j=q.instanceColor)),j!==void 0){let dt=j.normalized,_t=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;let J=Ht.buffer,ft=Ht.type,It=Ht.bytesPerElement,Ot=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===Za;if(j.isInterleavedBufferAttribute){let xt=j.data,zt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,pe=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Vt=0;Vt<W.locationSize;Vt++)p(W.location+Vt,xt.meshPerAttribute);q.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)g(W.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Vt=0;Vt<W.locationSize;Vt++)_(W.location+Vt,_t/W.locationSize,ft,dt,zt*It,(pe+_t/W.locationSize*Vt)*It,Ot)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt,j.meshPerAttribute);q.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<W.locationSize;xt++)_(W.location+xt,_t/W.locationSize,ft,dt,_t*It,_t/W.locationSize*xt*It,Ot)}}else if(O!==void 0){let dt=O[tt];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(W.location,dt);break;case 3:i.vertexAttrib3fv(W.location,dt);break;case 4:i.vertexAttrib4fv(W.location,dt);break;default:i.vertexAttrib1fv(W.location,dt)}}}}v()}function w(){P();for(let q in n){let F=n[q];for(let D in F){let N=F[D];for(let G in N){let Q=N[G];for(let O in Q)h(Q[O].object),delete Q[O];delete N[G]}}delete n[q]}}function b(q){if(n[q.id]===void 0)return;let F=n[q.id];for(let D in F){let N=F[D];for(let G in N){let Q=N[G];for(let O in Q)h(Q[O].object),delete Q[O];delete N[G]}}delete n[q.id]}function m(q){for(let F in n){let D=n[F];for(let N in D){let G=D[N];if(G[q.id]===void 0)continue;let Q=G[q.id];for(let O in Q)h(Q[O].object),delete Q[O];delete G[q.id]}}}function E(q){for(let F in n){let D=n[F],N=q.isInstancedMesh===!0?q.id:0,G=D[N];if(G!==void 0){for(let Q in G){let O=G[Q];for(let tt in O)h(O[tt].object),delete O[tt];delete G[Q]}delete D[N],Object.keys(D).length===0&&delete n[F]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Og(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==bn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==$e&&m!==ln&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:A,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:S,maxSamples:w,samples:b}}function zg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let A=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||A===null||A.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,S=p.clippingState||null;l.value=S,S=h(A,u,_,f);for(let w=0;w!==_;++w)S[w]=e[w];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,A){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,A!==!0||g===null){let p=f+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,S=f;_!==y;++_,S+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var _u=256,Gg=3,Hg=20,Wu=256,Yu=16,Wg=3,Yg=new U,Jg=new Zt,Ms=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,A=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Jg));let g=new ps(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=A,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_u,Uo(t))}_fromTexture(t,e){t.mapping===Jn||t.mapping===oi?this._setSize(t.image.length===0?_u:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oo(t,!1,!1),n=Math.log2(t)-Gg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qg(),this._integrationMaterial=Xg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Wg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qg(){return Es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wu}u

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
	`)}function Xg(){return Es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function Zg(){return Es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function Kg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===yr||f===Mr)if(t.has(u)){let A=t.get(u).texture;return o(A,u.mapping)}else{let A=u.image;if(A&&A.height>0){let y=new Ir(A.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,A=f===yr||f===Mr,y=f===Jn||f===oi;if(A||y){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ms(i)),g=A?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return A&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Ms(i)),g=A?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===yr?u.mapping=Jn:f===Mr&&(u.mapping=oi),u}function l(u){let f=0,A=6;for(let y=0;y<A;y++)u[y]!==void 0&&f++;return f===A}function c(u){let f=u.target;f.removeEventListener("dispose",c);let A=t.get(f);A!==void 0&&(t.delete(f),A.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let A=e.get(f);A!==void 0&&(e.delete(f),A.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function $g(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let g in A.attributes)t.remove(A.attributes[g]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let y=r.get(A);y&&(t.remove(y),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(A){let y=A.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(A){let y=A.index,g=A.attributes.position,p=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,_=g.count>=65535?Xs:Qs,S=new _(Math.ceil(v/3)*6,1),w=S.array;if(y!==null){let m=y.array;p=y.version;for(let E=0,P=0;E<v;E+=3){let C=m[E+0],q=m[E+1],F=m[E+2];w[P++]=C,w[P++]=q,w[P++]=q,w[P++]=F,w[P++]=F,w[P++]=C}}else{p=g.version;for(let m=0,E=0;m<v;m+=3){let P=m+0,C=m+1,q=m+2;w[E++]=P,w[E++]=C,w[E++]=C,w[E++]=q,w[E++]=q,w[E++]=P}}S.version=p;let b=r.get(A);b&&t.remove(b),r.set(A,S)}function u(A){let y=r.get(A);if(y){let g=A.index;g!==null&&y.version<g.version&&d(A)}else d(A);return r.get(A)}function f(){for(let A in s){let y=s[A].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function t0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function e0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function n0(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),A===!0&&(_=2),y===!0&&(_=3);let S=o.attributes.position.count*_,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*w*4*d),m=new Ws(b,S,w,d);m.type=ln,m.needsUpdate=!0;let E=_*4;for(let C=0;C<d;C++){let q=g[C],F=p[C],D=v[C],N=S*w*4*C;for(let G=0;G<q.count;G++){let Q=G*E;f===!0&&(s.fromBufferAttribute(q,G),b[N+Q+0]=s.x,b[N+Q+1]=s.y,b[N+Q+2]=s.z,b[N+Q+3]=0),A===!0&&(s.fromBufferAttribute(F,G),b[N+Q+4]=s.x,b[N+Q+5]=s.y,b[N+Q+6]=s.z,b[N+Q+7]=0),y===!0&&(s.fromBufferAttribute(D,G),b[N+Q+8]=s.x,b[N+Q+9]=s.y,b[N+Q+10]=s.z,b[N+Q+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new ot(S,w)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let A=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function i0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var s0={[zl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function r0(i,t,e,n,s,r){let a=new Pe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let d=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ve(h,d),f=new Ar(-1,1,1,-1,0,1),A=null,y=null,g=!1,p,v=null,_=[],S=!1,w=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let E=0;E<_.length;E++){let P=_[E];P.setSize&&P.setSize(b,m)}},this.setEffects=function(b){_=b,S=_.length>0&&_[0].isRenderPass===!0;let m=a.width,E=a.height;_.length>0&&o===null&&(o=new Pe(m,E,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Pe(m,E,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Yn(m,E),r===!0&&(c.format=Nn,c.type=qi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<_.length;C++){let q=_[C];q.setSize&&q.setSize(m,E),P&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(b,m){if(g||b.toneMapping===Fn&&_.length===0)return!1;if(v=m,m!==null){let E=m.width,P=m.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return S===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Fn,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=p,g=!0;let m=performance.now(),E=(m-w)/1e3;w=m;let P=a,C=o;for(let q=0;q<_.length;q++){let F=_[q];F.enabled!==!1&&(F.render(b,C,P,E),F.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(A!==b.outputColorSpace||y!==b.toneMapping){A=b.outputColorSpace,y=b.toneMapping,d.defines={},le.getTransfer(A)===de&&(d.defines.SRGB_TRANSFER="");let q=s0[y];q&&(d.defines[q]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ju=new Ze,Qu=new Yn(1,1),Xu=new tr(1),Zu=new Ws,Ku=new wa,ju=new $s,wu=[],Tu=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Iu=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function a0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function h0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),Le(e,n)}}function u0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),Le(e,n)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Ru.set(n),i.uniformMatrix4fv(this.addr,!1,Ru),Le(e,n)}}function f0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function zo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function M0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zo(Qu):r=Ju,e.setTexture2D(t||r,s)}function S0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ku,s)}function E0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zo(Xu):r=ju,e.setTextureCube(t||r,s)}function b0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function _0(i){switch(i){case 5126:return a0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return A0;case 36294:return x0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return b0}}function w0(i,t){i.uniform1fv(this.addr,t)}function T0(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function R0(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function C0(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function I0(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q0(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P0(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function D0(i,t){i.uniform1iv(this.addr,t)}function L0(i,t){i.uniform2iv(this.addr,t)}function U0(i,t){i.uniform3iv(this.addr,t)}function F0(i,t){i.uniform4iv(this.addr,t)}function N0(i,t){i.uniform1uiv(this.addr,t)}function B0(i,t){i.uniform2uiv(this.addr,t)}function V0(i,t){i.uniform3uiv(this.addr,t)}function O0(i,t){i.uniform4uiv(this.addr,t)}function k0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo(Qu):a=Ju;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function z0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ku,r[a])}function G0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zo(Xu):a=ju;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zu,r[a])}function W0(i){switch(i){case 5126:return w0;case 35664:return T0;case 35665:return R0;case 35666:return C0;case 35674:return I0;case 35675:return q0;case 35676:return P0;case 5124:case 35670:return D0;case 35667:case 35671:return L0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return N0;case 36294:return B0;case 36295:return V0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return H0}}var gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_0(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function qu(i,t){i.seq.push(t),i.map[t.id]=t}function Y0(i,t,e){let n=i.name,s=n.length;for(fc.lastIndex=0;;){let r=fc.exec(n),a=fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qu(e,c===void 0?new gc(o,i,t):new Ac(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new xc(o),qu(e,d)),e=d}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J0=37297,Q0=0;function X0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Du=new Yt;function Z0(i){le._getMatrix(Du,le.workingColorSpace,i);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+X0(i.getShaderSource(t),o)}else return r}function K0(i,t){let e=Z0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j0={[zl]:"Linear",[Gl]:"Reinhard",[Hl]:"Cineon",[Wl]:"ACESFilmic",[Jl]:"AgX",[Ql]:"Neutral",[Yl]:"Custom"};function $0(i,t){let e=j0[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new U;function tA(){le.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function nA(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iA(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Cr(i){return i!==""}function Uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sA=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(sA,rA)}function rA(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}var aA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(aA,oA)}function oA(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var lA={[Ti]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function cA(i){return lA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hA={[oi]:"ENVMAP_MODE_REFRACTION"};function uA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dA={[kl]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};function fA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dA[i.combine]||"ENVMAP_BLENDING_NONE"}function pA(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cA(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uA(e),d=fA(e),u=eA(e),f=nA(r),A=s.createProgram(),y,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Cr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Cr).join(`
`),g.length>0&&(g+=`
`)):(y=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Fn?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,K0("linearToOutputTexel",e.outputColorSpace),tA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=vc(a),a=Uu(a,e),a=Fu(a,e),o=vc(o),o=Uu(o,e),o=Fu(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+y+a,_=p+g+o,S=Pu(s,s.VERTEX_SHADER,v),w=Pu(s,s.FRAGMENT_SHADER,_);s.attachShader(A,S),s.attachShader(A,w),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function b(C){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(A)||"",F=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(w)||"",N=q.trim(),G=F.trim(),Q=D.trim(),O=!0,tt=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,S,w);else{let W=Lu(s,S,"vertex"),j=Lu(s,w,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+W+`
`+j)}else N!==""?Qt("WebGLProgram: Program Info Log:",N):(G===""||Q==="")&&(tt=!1);tt&&(C.diagnostics={runnable:O,programLog:N,vertexShader:{log:G,prefix:y},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(S),s.deleteShader(w),m=new ys(s,A),E=iA(s,A)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(A,J0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q0++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=S,this.fragmentShader=w,this}var mA=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mc(t),e.set(t,n)),n}},Mc=class{constructor(t){this.id=mA++,this.code=t,this.usedTimes=0}};function gA(i){return i===li||i===wr||i===Tr}function AA(i,t,e,n,s,r){let a=new Ys,o=new yc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function A(m,E,P,C,q,F){let D=C.fog,N=q.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||G,Q),tt=u[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Qt("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=j!==void 0?j.length:0,_t=0;N.morphAttributes.position!==void 0&&(_t=1),N.morphAttributes.normal!==void 0&&(_t=2),N.morphAttributes.color!==void 0&&(_t=3);let Ht,J,ft,It;if(tt){let Et=Vn[tt];Ht=Et.vertexShader,J=Et.fragmentShader}else{Ht=m.vertexShader,J=m.fragmentShader;let Et=o.getVertexShaderStage(m),te=o.getFragmentShaderStage(m);o.update(m,Et,te),ft=Et.id,It=te.id}let Ot=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),zt=q.isInstancedMesh===!0,pe=q.isBatchedMesh===!0,Vt=!!m.map,Kt=!!m.matcap,se=!!O,et=se&&O.isPMREMTexture===!0,ct=!!m.aoMap,at=!!m.lightMap,Rt=!!m.bumpMap&&m.wireframe===!1,lt=!!m.normalMap,Tt=!!m.displacementMap,Ft=!!m.emissiveMap,jt=!!m.metalnessMap,ne=!!m.roughnessMap,H=m.anisotropy>0,R=m.clearcoat>0,vt=m.diffuseRoughness>0,Ct=m.dispersion>0,Pt=m.retroreflectivity>0,nt=m.iridescence>0,ae=m.sheen>0,Mt=m.transmission>0,kt=H&&!!m.anisotropyMap,T=R&&!!m.clearcoatMap,x=R&&!!m.clearcoatNormalMap,B=R&&!!m.clearcoatRoughnessMap,it=vt&&!!m.diffuseRoughnessMap,$=nt&&!!m.iridescenceMap,ut=nt&&!!m.iridescenceThicknessMap,mt=ae&&!!m.sheenColorMap,Z=ae&&!!m.sheenRoughnessMap,K=!!m.specularMap,pt=!!m.specularColorMap,Dt=!!m.specularIntensityMap,I=Mt&&!!m.transmissionMap,X=Mt&&!!m.thicknessMap,st=!!m.gradientMap,ht=!!m.alphaMap,yt=m.alphaTest>0,St=!!m.alphaHash,Jt=!!m.extensions,rt=Fn;m.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(rt=i.toneMapping);let $t=et?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Bt={shaderID:tt,shaderType:m.type,shaderName:m.name,vertexShader:Ht,fragmentShader:J,defines:m.defines,customVertexShaderID:ft,customFragmentShaderID:It,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:pe,batchingColor:pe&&q._colorsTexture!==null,instancing:zt,instancingColor:zt&&q.instanceColor!==null,instancingMorph:zt&&q.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Vt,matcap:Kt,envMap:se,envMapMode:se&&O.mapping,envMapPMREM:et,envMapMaxLod:et?$t.length-1:null,envMapSize:et?$t[0].width:null,aoMap:ct,lightMap:at,bumpMap:Rt,normalMap:lt,displacementMap:Tt,emissiveMap:Ft,normalMapObjectSpace:lt&&m.normalMapType===eu,normalMapTangentSpace:lt&&m.normalMapType===Lo,packedNormalMap:lt&&m.normalMapType===Lo&&gA(m.normalMap.format),metalnessMap:jt,roughnessMap:ne,anisotropy:H,anisotropyMap:kt,clearcoat:R,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:vt,diffuseRoughnessMap:it,dispersion:Ct,retroreflection:Pt,iridescence:nt,iridescenceMap:$,iridescenceThicknessMap:ut,sheen:ae,sheenColorMap:mt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:pt,specularIntensityMap:Dt,transmission:Mt,transmissionMap:I,thicknessMap:X,gradientMap:st,opaque:m.transparent===!1&&m.blending===gs&&m.alphaToCoverage===!1,alphaMap:ht,alphaTest:yt,alphaHash:St,combine:m.combine,mapUv:Vt&&f(m.map.channel),aoMapUv:ct&&f(m.aoMap.channel),lightMapUv:at&&f(m.lightMap.channel),bumpMapUv:Rt&&f(m.bumpMap.channel),normalMapUv:lt&&f(m.normalMap.channel),displacementMapUv:Tt&&f(m.displacementMap.channel),emissiveMapUv:Ft&&f(m.emissiveMap.channel),metalnessMapUv:jt&&f(m.metalnessMap.channel),roughnessMapUv:ne&&f(m.roughnessMap.channel),anisotropyMapUv:kt&&f(m.anisotropyMap.channel),clearcoatMapUv:T&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(m.sheenRoughnessMap.channel),specularMapUv:K&&f(m.specularMap.channel),specularColorMapUv:pt&&f(m.specularColorMap.channel),specularIntensityMapUv:Dt&&f(m.specularIntensityMap.channel),transmissionMapUv:I&&f(m.transmissionMap.channel),thicknessMapUv:X&&f(m.thicknessMap.channel),alphaMapUv:ht&&f(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||H),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!N.attributes.uv&&(Vt||ht),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&lt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Vt&&m.map.isVideoTexture===!0&&le.getTransfer(m.map.colorSpace)===de,decodeVideoTextureEmissive:Ft&&m.emissiveMap.isVideoTexture===!0&&le.getTransfer(m.emissiveMap.colorSpace)===de,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===fn,flipSided:m.side===Te,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Jt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&m.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function y(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)E.push(P),E.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(E,m),p(E,m)),E.push(m.customProgramCacheKey),E.join()}function g(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function p(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){let E=u[m.type],P;if(E){let C=Vn[E];P=vu.clone(C.uniforms)}else P=m.uniforms;return P}function _(m,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new pA(i,E,m,s),c.push(P),h.set(E,P)),P}function S(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function b(){o.dispose()}return{getParameters:A,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function xA(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vA(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,A,y,g,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:A,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=A,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function l(u,f,A,y,g,p,v){v.reversedDepth===!0&&(g=-g);let _=o(u,f,A,y,g,p);A.transmission>0?n.push(_):A.transparent===!0?s.push(_):e.push(_)}function c(u,f,A,y,g,p){let v=o(u,f,A,y,g,p);A.transmission>0?n.unshift(v):A.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||vA),n.length>1&&n.sort(f||Vu),s.length>1&&s.sort(f||Vu)}function d(){for(let u=t,f=i.length;u<f;u++){let A=i[u];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function yA(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function MA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function SA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var EA=0;function bA(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _A(i){let t=new MA,e=SA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new he,a=new he;function o(c){let h=0,d=0,u=0,f=0,A=0,y=0,g=0,p=0,v=0,_=0,S=0,w=0,b=0,m=0,E=0,P=0;c.sort(bA);for(let q=0,F=c.length;q<F;q++){let D=c[q],N=D.color,G=D.intensity,Q=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===li?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=N.r*G,d+=N.g*G,u+=N.b*G;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[A]=j,n.sunShadowMap[A]=O;let dt=W.getViewportCount();for(let _t=0;_t<dt;_t++)n.sunShadowMatrix[y+_t]=W.getMatrix(_t),n.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=dt,A++}n.sun[f]=tt,f++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=tt,g++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(N).multiplyScalar(G),tt.distance=Q,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,n.spot[v]=tt;let W=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,W.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=W.matrix,D.castShadow){let j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=O,m++}v++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(N).multiplyScalar(G),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=tt,_++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=D.shadow.matrix,b++}n.point[p]=tt,p++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(G),tt.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[S]=tt,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==_||C.hemiLength!==S||C.numSunShadows!==A||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==m||C.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=_,n.point.length=p,n.hemi.length=S,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=g,C.pointLength=p,C.spotLength=v,C.rectAreaLength=_,C.hemiLength=S,C.numSunShadows=A,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=m,C.numSpotMaps=E,n.version=EA++)}function l(c,h){let d=0,u=0,f=0,A=0,y=0,g=0,p=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let S=c[v];if(S.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=n.spot[A];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),A++}else if(S.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function ku(i){let t=new _A(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wA(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ku(i),t.set(s,[o])):r>=a.length?(o=new ku(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var TA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RA=`uniform sampler2D shadow_pass;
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
}`,CA=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],IA=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zu=new he,Rr=new U,pc=new U;function qA(i,t,e){let n=new ni,s=new ot,r=new ot,a=new me,o=new Ua,l=new Fa,c={},h=e.maxTextureSize,d={[je]:Te,[Te]:je,[fn]:fn},u=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:TA,fragmentShader:RA}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let A=new Be;A.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ve(A,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ti;let p=this.type;this.render=function(b,m,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Lh&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ti);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ri),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==this.type;D&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=b.length;N<G;N++){let Q=b[N],O=Q.shadow;if(O===void 0){Qt("WebGLShadowMap:",Q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let tt=O.getFrameExtents();s.multiply(tt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ms){if(Q.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pe(s.x,s.y,{format:li,type:tn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),O.map.texture.name=Q.name+".shadowMap",O.map.depthTexture=new Yn(s.x,s.y,ln),O.map.depthTexture.name=Q.name+".shadowMapDepth",O.map.depthTexture.format=qn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=be,O.map.depthTexture.magFilter=be}else Q.isPointLight?(O.map=new Ir(s.x),O.map.depthTexture=new tr(s.x,En)):(O.map=new Pe(s.x,s.y),O.map.depthTexture=new Yn(s.x,s.y,En)),O.map.depthTexture.name=Q.name+".shadowMap",O.map.depthTexture.format=qn,this.type===Ti?(O.map.depthTexture.compareFunction=W?sc:ic,O.map.depthTexture.minFilter=Qe,O.map.depthTexture.magFilter=Qe):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=be,O.map.depthTexture.magFilter=be);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Q.isPointLight!==!0&&O.updateMatrices(Q,E);let dt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let _t=0;_t<j;_t++){let Ht=O.getCamera(_t);if(Q.isPointLight){let J=O.camera,ft=O.matrix,It=Q.distance||J.far;It!==J.far&&(J.far=It,J.updateProjectionMatrix()),Rr.setFromMatrixPosition(Q.matrixWorld),J.position.copy(Rr),pc.copy(J.position),pc.add(CA[_t]),J.up.copy(IA[_t]),J.lookAt(pc),J.updateMatrixWorld(),ft.makeTranslation(-Rr.x,-Rr.y,-Rr.z),zu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(zu,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(O.map),i.clear());let J=O.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=O.getFrustum(_t),S(m,E,Ht,Q,dt,this.type)}O.isPointLightShadow!==!0&&this.type===ms&&v(O,E),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,q)};function v(b,m){let E=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pe(s.x,s.y,{format:li,type:tn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,E,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,E,f,y,null)}function _(b,m,E,P){let C=null,q=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(q!==void 0)C=q;else if(C=E.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=C.uuid,D=m.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let G=N[D];G===void 0&&(G=C.clone(),N[D]=G,m.addEventListener("dispose",w)),C=G}if(C.visible=m.visible,C.wireframe=m.wireframe,P===ms?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=E}return C}function S(b,m,E,P,C,q){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&q===ms)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),G=b.material;if(Array.isArray(G)){let Q=N.groups;for(let O=0,tt=Q.length;O<tt;O++){let W=Q[O],j=G[W.materialIndex];if(j&&j.visible){let dt=_(b,j,P,q);b.onBeforeShadow(i,b,m,E,N,dt,W),i.renderBufferDirect(E,null,N,dt,b,W),b.onAfterShadow(i,b,m,E,N,dt,W)}}}else if(G.visible){let Q=_(b,G,P,q);b.onBeforeShadow(i,b,m,E,N,Q,null),i.renderBufferDirect(E,null,N,Q,b,null),b.onAfterShadow(i,b,m,E,N,Q,null)}}let D=b.children;for(let N=0,G=D.length;N<G;N++)S(D[N],m,E,P,C,q)}function w(b){b.target.removeEventListener("dispose",w);for(let E in c){let P=c[E],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function PA(i,t){function e(){let I=!1,X=new me,st=null,ht=new me(0,0,0,0);return{setMask:function(yt){st!==yt&&!I&&(i.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){I=yt},setClear:function(yt,St,Jt,rt,$t){$t===!0&&(yt*=rt,St*=rt,Jt*=rt),X.set(yt,St,Jt,rt),ht.equals(X)===!1&&(i.clearColor(yt,St,Jt,rt),ht.copy(X))},reset:function(){I=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,st=null,ht=null,yt=null;return{setReversed:function(St){if(X!==St){let Jt=t.get("EXT_clip_control");St?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),X=St;let rt=yt;yt=null,this.setClear(rt)}},getReversed:function(){return X},setTest:function(St){St?xt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(St){st!==St&&!I&&(i.depthMask(St),st=St)},setFunc:function(St){if(X&&(St=uu[St]),ht!==St){switch(St){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=St}},setLocked:function(St){I=St},setClear:function(St){yt!==St&&(yt=St,X&&(St=1-St),i.clearDepth(St))},reset:function(){I=!1,st=null,ht=null,yt=null,X=!1}}}function s(){let I=!1,X=null,st=null,ht=null,yt=null,St=null,Jt=null,rt=null,$t=null;return{setTest:function(Bt){I||(Bt?xt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Bt){X!==Bt&&!I&&(i.stencilMask(Bt),X=Bt)},setFunc:function(Bt,Et,te){(st!==Bt||ht!==Et||yt!==te)&&(i.stencilFunc(Bt,Et,te),st=Bt,ht=Et,yt=te)},setOp:function(Bt,Et,te){(St!==Bt||Jt!==Et||rt!==te)&&(i.stencilOp(Bt,Et,te),St=Bt,Jt=Et,rt=te)},setLocked:function(Bt){I=Bt},setClear:function(Bt){$t!==Bt&&(i.clearStencil(Bt),$t=Bt)},reset:function(){I=!1,X=null,st=null,ht=null,yt=null,St=null,Jt=null,rt=null,$t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,A=[],y=null,g=!1,p=null,v=null,_=null,S=null,w=null,b=null,m=null,E=new Zt(0,0,0),P=0,C=!1,q=null,F=null,D=null,N=null,G=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=tt>=2);let j=null,dt={},_t=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),J=new me().fromArray(_t),ft=new me().fromArray(Ht);function It(I,X,st,ht){let yt=new Uint8Array(4),St=i.createTexture();i.bindTexture(I,St),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<st;Jt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(X+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return St}let Ot={};Ot[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc($i),lt(!1),Tt(Fl),xt(i.CULL_FACE),at(Ri);function xt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function zt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function pe(I,X){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[I]===X?!1:(i.bindFramebuffer(I,X),u[I]=X,!0)}function Vt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function Kt(I,X){let st=A,ht=!1;if(I){st=f.get(X),st===void 0&&(st=[],f.set(X,st));let yt=I.textures;if(st.length!==yt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Jt=yt.length;St<Jt;St++)st[St]=i.COLOR_ATTACHMENT0+St;st.length=yt.length,ht=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ht=!0);ht&&i.drawBuffers(st)}function se(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let et={[Ci]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};et[Nh]=i.MIN,et[Bh]=i.MAX;let ct={[Vh]:i.ZERO,[xs]:i.ONE,[Oh]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[Ii]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function at(I,X,st,ht,yt,St,Jt,rt,$t,Bt){if(I===Ri){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),I!==As){if(I!==p||Bt!==C){if((v!==Ci||w!==Ci)&&(i.blendEquation(i.FUNC_ADD),v=Ci,w=Ci),Bt)switch(I){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",I);break}else switch(I){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",I);break}_=null,S=null,b=null,m=null,E.set(0,0,0),P=0,p=I,C=Bt}return}yt=yt||X,St=St||st,Jt=Jt||ht,(X!==v||yt!==w)&&(i.blendEquationSeparate(et[X],et[yt]),v=X,w=yt),(st!==_||ht!==S||St!==b||Jt!==m)&&(i.blendFuncSeparate(ct[st],ct[ht],ct[St],ct[Jt]),_=st,S=ht,b=St,m=Jt),(rt.equals(E)===!1||$t!==P)&&(i.blendColor(rt.r,rt.g,rt.b,$t),E.copy(rt),P=$t),p=I,C=!1}function Rt(I,X){I.side===fn?zt(i.CULL_FACE):xt(i.CULL_FACE);let st=I.side===Te;X&&(st=!st),lt(st),I.blending===gs&&I.transparent===!1?at(Ri):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),jt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(I){q!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),q=I)}function Tt(I){I!==Ph?(xt(i.CULL_FACE),I!==F&&(I===Fl?i.cullFace(i.BACK):I===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),F=I}function Ft(I){I!==D&&(O&&i.lineWidth(I),D=I)}function jt(I,X,st){I?(xt(i.POLYGON_OFFSET_FILL),(N!==X||G!==st)&&(N=X,G=st,a.getReversed()&&(X=-X,st=-st),i.polygonOffset(X,st))):zt(i.POLYGON_OFFSET_FILL)}function ne(I){I?xt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function H(I){I===void 0&&(I=i.TEXTURE0+Q-1),j!==I&&(i.activeTexture(I),j=I)}function R(I,X,st){st===void 0&&(j===null?st=i.TEXTURE0+Q-1:st=j);let ht=dt[st];ht===void 0&&(ht={type:void 0,texture:void 0},dt[st]=ht),(ht.type!==I||ht.texture!==X)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(I,X||Ot[I]),ht.type=I,ht.texture=X)}function vt(){let I=dt[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function nt(){try{i.texSubImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function ae(){try{i.texSubImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function B(){try{i.texImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function it(){try{i.texImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function $(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function ut(I,X){d[I]!==X&&(i.pixelStorei(I,X),d[I]=X)}function mt(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){ft.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ft.copy(I))}function K(I,X){let st=c.get(X);st===void 0&&(st=new WeakMap,c.set(X,st));let ht=st.get(I);ht===void 0&&(ht=i.getUniformBlockIndex(X,I.name),i.uniformBlockBinding(X,ht,ht),st.set(I,ht))}function pt(I,X,st){let yt=c.get(X).get(I);l[yt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,st),l[yt]=st)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,dt={},u={},l={},f=new WeakMap,A=[],y=null,g=!1,p=null,v=null,_=null,S=null,w=null,b=null,m=null,E=new Zt(0,0,0),P=0,C=!1,q=null,F=null,D=null,N=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:zt,bindFramebuffer:pe,getBoundFramebuffer:Vt,drawBuffers:Kt,useProgram:se,setBlending:at,setMaterial:Rt,setFlipSided:lt,setCullFace:Tt,setLineWidth:Ft,setPolygonOffset:jt,setScissorTest:ne,activeTexture:H,bindTexture:R,unbindTexture:vt,compressedTexImage2D:Ct,compressedTexImage3D:Pt,texImage2D:B,texImage3D:it,pixelStorei:ut,getParameter:$,updateUBOMapping:K,uniformBlockBinding:pt,texStorage2D:T,texStorage3D:x,texSubImage2D:nt,texSubImage3D:ae,compressedTexSubImage2D:Mt,compressedTexSubImage3D:kt,scissor:mt,viewport:Z,reset:Dt}}function DA(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d=new Set,u,f=new WeakMap,A=new Set,y=new FinalizationRegistry(T=>A.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return g?new OffscreenCanvas(T,x):es("canvas")}function v(T,x,B){let it=1,$=kt(T);if(($.width>B||$.height>B)&&(it=B/Math.max($.width,$.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ut=Math.floor(it*$.width),mt=Math.floor(it*$.height);u===void 0&&(u=p(ut,mt));let Z=x?p(ut,mt):u;return Z.width=ut,Z.height=mt,Z.getContext("2d").drawImage(T,0,0,ut,mt),Qt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ut+"x"+mt+")."),Z}else return"data"in T&&Qt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function _(T){return T.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,x,B,it,$,ut=!1){if(T!==null){if(i[T]!==void 0)return i[T];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&mt&&(Z=mt.R16_EXT),B===i.SHORT&&mt&&(Z=mt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&mt&&(Z=mt.RG16_EXT),B===i.SHORT&&mt&&(Z=mt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&mt&&(Z=mt.RGB16_EXT),B===i.SHORT&&mt&&(Z=mt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let K=ut?Gs:le.getTransfer($);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=K===de?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&mt&&(Z=mt.RGBA16_EXT),B===i.SHORT&&mt&&(Z=mt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function m(T,x){let B;return T?x===null||x===En||x===qi?B=i.DEPTH24_STENCIL8:x===ln?B=i.DEPTH32F_STENCIL8:x===vs&&(B=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===En||x===qi?B=i.DEPTH_COMPONENT24:x===ln?B=i.DEPTH_COMPONENT32F:x===vs&&(B=i.DEPTH_COMPONENT16),B}function E(T,x){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==be&&T.minFilter!==Qe?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function P(T){let x=new WeakRef(T);n.get(T).__ref=x,A.add(x),y.register(T,x,x)}function C(T){let x=n.get(T).__ref;x!==void 0&&(A.delete(x),y.unregister(x))}function q(T){D(T.target)}function F(T){N(T.target)}function D(T){T.removeEventListener("dispose",q),C(T),Q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function N(T){T.removeEventListener("dispose",F),C(T),tt(T)}function G(){for(let T of A){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):D(x))}A.clear(),d.clear()}function Q(T){let x=n.get(T);if(x.__webglInit===void 0)return;let B=T.source,it=f.get(B);if(it){let $=it[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(T),Object.keys(it).length===0&&f.delete(B)}n.remove(T)}function O(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let B=T.source,it=f.get(B);delete it[x.__cacheKey],a.memory.textures--}function tt(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&D(B),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ut=0;ut<x.__webglFramebuffer[$].length;ut++)i.deleteFramebuffer(x.__webglFramebuffer[$][ut]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=T.textures;for(let $=0,ut=it.length;$<ut;$++){let mt=n.get(it[$]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(it[$])}n.remove(T)}let W=0;function j(){W=0}function dt(){return W}function _t(T){W=T}function Ht(){let T=W;return T>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ft(T,x){let B=n.get(T);if(T.isVideoTexture&&ae(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let it=T.image;if(it===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(B,T,x);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function It(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){at(B,T,x);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Ot(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){at(B,T,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function xt(T,x){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Rt(B,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let zt={[ya]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},pe={[be]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[Zl]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Vt={[iu]:i.NEVER,[rc]:i.ALWAYS,[su]:i.LESS,[ic]:i.LEQUAL,[ru]:i.EQUAL,[sc]:i.GEQUAL,[au]:i.GREATER,[ou]:i.NOTEQUAL};function Kt(T,x){let B=x.magFilter,it=x.minFilter;if(x.type===ln&&x.format!==qn&&x.format!==Nn&&t.has("OES_texture_float_linear")===!1&&((B!==be||it!==be&&it!==Xa)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=be,it=it!==be&&it!==Qe&&x.mipmaps.length>0?Xa:be),i.texParameteri(T,i.TEXTURE_WRAP_S,zt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,zt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,zt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pe[B]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pe[it]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Vt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===be||x.minFilter!==Zl&&x.minFilter!==Qn||x.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function se(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",q),P(x));let it=x.source,$=f.get(it);$===void 0&&($={},f.set(it,$));let ut=J(x);if(ut!==T.__cacheKey){$[ut]===void 0&&($[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[ut].usedTimes++;let mt=$[T.__cacheKey];mt!==void 0&&($[T.__cacheKey].usedTimes--,mt.usedTimes===0&&O(x)),T.__cacheKey=ut,T.__webglTexture=$[ut].texture}return B}function et(T,x,B){return Math.floor(Math.floor(T/B)/x)}function ct(T,x,B,it){let ut=T.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,it,x.data);else{ut.sort((Dt,I)=>Dt.start-I.start);let mt=0;for(let Dt=1;Dt<ut.length;Dt++){let I=ut[mt],X=ut[Dt],st=I.start+I.count,ht=et(X.start,x.width,4),yt=et(I.start,x.width,4);X.start<=st+1&&ht===yt&&et(X.start+X.count-1,x.width,4)===ht?I.count=Math.max(I.count,X.start+X.count-I.start):(++mt,ut[mt]=X)}ut.length=mt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Dt=0,I=ut.length;Dt<I;Dt++){let X=ut[Dt],st=Math.floor(X.start/4),ht=Math.ceil(X.count/4),yt=st%x.width,St=Math.floor(st/x.width),Jt=ht,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,yt,St,Jt,rt,B,it,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function at(T,x,B){let it=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=i.TEXTURE_3D);let $=se(T,x),ut=x.source;e.bindTexture(it,T.__webglTexture,i.TEXTURE0+B);let mt=n.get(ut);if(ut.version!==mt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let rt=le.getPrimaries(le.workingColorSpace),$t=x.colorSpace===Xn?null:le.getPrimaries(x.colorSpace),Bt=x.colorSpace===Xn||rt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=v(x.image,!1,s.maxTextureSize);K=Mt(x,K);let pt=r.convert(x.format,x.colorSpace),Dt=r.convert(x.type),I=b(x.internalFormat,pt,Dt,x.normalized,x.colorSpace,x.isVideoTexture);Kt(it,x);let X,st=x.mipmaps,ht=x.isVideoTexture!==!0,yt=mt.__version===void 0||$===!0,St=ut.dataReady,Jt=E(x,K);if(x.isDepthTexture)I=m(x.format===Nn,x.type),yt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,pt,Dt,null));else if(x.isDataTexture)if(st.length>0){ht&&yt&&e.texStorage2D(i.TEXTURE_2D,Jt,I,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)X=st[rt],ht?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,X.width,X.height,pt,Dt,X.data):e.texImage2D(i.TEXTURE_2D,rt,I,X.width,X.height,0,pt,Dt,X.data);x.generateMipmaps=!1}else ht?(yt&&e.texStorage2D(i.TEXTURE_2D,Jt,I,K.width,K.height),St&&ct(x,K,pt,Dt)):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,pt,Dt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ht&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,I,st[0].width,st[0].height,K.depth);for(let rt=0,$t=st.length;rt<$t;rt++)if(X=st[rt],x.format!==bn)if(pt!==null)if(ht){if(St)if(x.layerUpdates.size>0){let Bt=dc(X.width,X.height,x.format,x.type);for(let Et of x.layerUpdates){let te=X.data.subarray(Et*Bt/X.data.BYTES_PER_ELEMENT,(Et+1)*Bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Et,X.width,X.height,1,pt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,X.width,X.height,K.depth,pt,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,I,X.width,X.height,K.depth,0,X.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,X.width,X.height,K.depth,pt,Dt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,I,X.width,X.height,K.depth,0,pt,Dt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ht&&yt&&e.texStorage2D(i.TEXTURE_2D,Jt,I,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)X=st[rt],x.format!==bn?pt!==null?ht?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,X.width,X.height,pt,X.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,I,X.width,X.height,0,X.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,X.width,X.height,pt,Dt,X.data):e.texImage2D(i.TEXTURE_2D,rt,I,X.width,X.height,0,pt,Dt,X.data)}else if(x.isDataArrayTexture)if(ht){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,I,K.width,K.height,K.depth),St)if(x.layerUpdates.size>0){let rt=dc(K.width,K.height,x.format,x.type);for(let $t of x.layerUpdates){let Bt=K.data.subarray($t*rt/K.data.BYTES_PER_ELEMENT,($t+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,K.width,K.height,1,pt,Dt,Bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,Dt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,pt,Dt,K.data);else if(x.isData3DTexture)ht?(yt&&e.texStorage3D(i.TEXTURE_3D,Jt,I,K.width,K.height,K.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,Dt,K.data)):e.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,pt,Dt,K.data);else if(x.isFramebufferTexture){if(yt)if(ht)e.texStorage2D(i.TEXTURE_2D,Jt,I,K.width,K.height);else{let rt=K.width,$t=K.height;for(let Bt=0;Bt<Jt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,I,rt,$t,0,pt,Dt,null),rt>>=1,$t>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),d.add(x),rt.onpaint=te=>{let Re=te.changedElements;for(let pn of d)Re.includes(pn.image)&&(pn.needsUpdate=!0)},rt.requestPaint();return}let $t;try{$t=rt.getElementImageDefaultSize(K)}catch(te){if(te.name!=="InvalidStateError")throw te;rt.requestPaint();return}let Bt=Math.ceil($t.width),Et=Math.ceil($t.height);if(Bt===0||Et===0)return;(yt||T.__width!==Bt||T.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Bt,T.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Bt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ht&&yt){let rt=kt(st[0]);e.texStorage2D(i.TEXTURE_2D,Jt,I,rt.width,rt.height)}for(let rt=0,$t=st.length;rt<$t;rt++)X=st[rt],ht?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt,Dt,X):e.texImage2D(i.TEXTURE_2D,rt,I,pt,Dt,X);x.generateMipmaps=!1}else if(ht){if(yt){let rt=kt(K);e.texStorage2D(i.TEXTURE_2D,Jt,I,rt.width,rt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Dt,K)}else e.texImage2D(i.TEXTURE_2D,0,I,pt,Dt,K);_(x)&&x.mipmapsAutoUpdate===!0&&S(it),mt.__version=ut.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Rt(T,x,B){if(x.image.length!==6)return;let it=se(T,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let ut=n.get($);if($.version!==ut.__version||it===!0){e.activeTexture(i.TEXTURE0+B);let mt=le.getPrimaries(le.workingColorSpace),Z=x.colorSpace===Xn?null:le.getPrimaries(x.colorSpace),K=x.colorSpace===Xn||mt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pt=x.isCompressedTexture||x.image[0].isCompressedTexture,Dt=x.image[0]&&x.image[0].isDataTexture,I=[];for(let Et=0;Et<6;Et++)!pt&&!Dt?I[Et]=v(x.image[Et],!0,s.maxCubemapSize):I[Et]=Dt?x.image[Et].image:x.image[Et],I[Et]=Mt(x,I[Et]);let X=I[0],st=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),yt=b(x.internalFormat,st,ht,x.normalized,x.colorSpace),St=x.isVideoTexture!==!0,Jt=ut.__version===void 0||it===!0,rt=$.dataReady,$t=E(x,X);Kt(i.TEXTURE_CUBE_MAP,x);let Bt;if(x.isDepthTexture){if(yt=m(x.format===Nn,x.type),Jt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,X.width,X.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,X.width,X.height,0,st,ht,null)}else if(pt){St&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,X.width,X.height);for(let Et=0;Et<6;Et++){Bt=I[Et].mipmaps;for(let te=0;te<Bt.length;te++){let Re=Bt[te];x.format!==bn?st!==null?St?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,0,0,Re.width,Re.height,st,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,yt,Re.width,Re.height,0,Re.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,0,0,Re.width,Re.height,st,ht,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,yt,Re.width,Re.height,0,st,ht,Re.data)}}}else{if(Bt=x.mipmaps,St&&Jt){Bt.length>0&&$t++;let Et=kt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Dt){St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,I[Et].width,I[Et].height,st,ht,I[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,I[Et].width,I[Et].height,0,st,ht,I[Et].data);for(let te=0;te<Bt.length;te++){let pn=Bt[te].image[Et].image;St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,0,0,pn.width,pn.height,st,ht,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,yt,pn.width,pn.height,0,st,ht,pn.data)}}else{St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,st,ht,I[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,st,ht,I[Et]);for(let te=0;te<Bt.length;te++){let Re=Bt[te];St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,0,0,st,ht,Re.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,yt,st,ht,Re.image[Et])}}}_(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ut.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function lt(T,x,B,it,$,ut){let mt=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),K=b(B.internalFormat,mt,Z,B.normalized,B.colorSpace),pt=n.get(x),Dt=n.get(B);if(Dt.__renderTarget=x,!pt.__hasExternalTextures){let I=Math.max(1,x.width>>ut),X=Math.max(1,x.height>>ut);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ut,K,I,X,x.depth,0,mt,Z,null):e.texImage2D($,ut,K,I,X,0,mt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),nt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,$,Dt.__webglTexture,0,Pt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,$,Dt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(T,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let it=x.depthTexture,$=it&&it.isDepthTexture?it.type:null,ut=m(x.stencilBuffer,$),mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;nt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(x),ut,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(x),ut,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ut,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,T)}else{let it=x.textures;for(let $=0;$<it.length;$++){let ut=it[$],mt=r.convert(ut.format,ut.colorSpace),Z=r.convert(ut.type),K=b(ut.internalFormat,mt,Z,ut.normalized,ut.colorSpace);nt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(x),K,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(T,x,B){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let ut=it?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||ut.width!==x.width||ut.height!==x.height)&&(ut.width=x.width,ut.height=x.height,x.depthTexture.needsUpdate=!0),it?xt(x.depthTexture,0):ft(x.depthTexture,0);let mt=$.__webglTexture,Z=Pt(x),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,pt=x.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===qn)nt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,mt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,mt,0);else if(x.depthTexture.format===Nn)nt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,mt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(T){let x=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",$)};it.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=it}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let it=0;it<6;it++)Ft(x.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?Ft(x.__webglFramebuffer[0],T,0):Ft(x.__webglFramebuffer,T,0);else if(B){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=i.createRenderbuffer(),Tt(x.__webglDepthbuffer[it],T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Tt(x.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(T,x,B){let it=n.get(T);x!==void 0&&lt(it.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&jt(T)}function H(T){let x=T.texture,B=n.get(T),it=n.get(x);T.addEventListener("dispose",F),P(T);let $=T.textures,ut=T.isWebGLCubeRenderTarget===!0,mt=$.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=x.version,a.memory.textures++),ut){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let K=0;K<x.mipmaps.length;K++)B.__webglFramebuffer[Z][K]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(mt)for(let Z=0,K=$.length;Z<K;Z++){let pt=n.get($[Z]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&nt(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let K=$[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let pt=r.convert(K.format,K.colorSpace),Dt=r.convert(K.type),I=b(K.internalFormat,pt,Dt,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),X=Pt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)lt(B.__webglFramebuffer[Z][K],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else lt(B.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);_(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Z=0,K=$.length;Z<K;Z++){let pt=$[Z],Dt=n.get(pt),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Dt.__webglTexture),Kt(I,pt),lt(B.__webglFramebuffer,T,pt,i.COLOR_ATTACHMENT0+Z,I,0),_(pt)&&S(I)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),Kt(Z,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)lt(B.__webglFramebuffer[K],T,x,i.COLOR_ATTACHMENT0,Z,K);else lt(B.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Z,0);_(x)?S(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&jt(T)}function R(T){let x=T.textures;for(let B=0,it=x.length;B<it;B++){let $=x[B];if(_($)&&$.mipmapsAutoUpdate===!0){let ut=w(T),mt=n.get($).__webglTexture;e.bindTexture(ut,mt),S(ut),e.unbindTexture()}}}let vt=[];function Ct(T){if(T.samples>0){if(nt(T)===!1){let x=T.textures,B=T.width,it=T.height,$=i.COLOR_BUFFER_BIT,ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(T),Z=x.length>1;if(Z)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Dt=n.get(x[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,B,it,0,0,B,it,$,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+pt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&vt.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Dt=n.get(x[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Pt(T){return Math.min(s.maxSamples,T.samples)}function nt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ae(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Mt(T,x){let B=T.colorSpace,it=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Pn&&B!==Xn&&(le.getTransfer(B)===de?(it!==bn||$!==$e)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",B)),x}function kt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=dt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=It,this.setTexture3D=Ot,this.setTextureCube=xt,this.rebindTextures=ne,this.setupRenderTarget=H,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=nt,this.dispose=G}function LA(i,t){function e(n,s=Xn){let r,a=le.getTransfer(s);if(n===$e)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===jl)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===bn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===to)return i.RED_INTEGER;if(n===li)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===Sr||n===Er||n===br||n===_r)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===wr||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===Ao||n===xo||n===vo||n===yo||n===Mo||n===So||n===Eo||n===bo||n===_o||n===wo||n===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Po||n===Tr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var UA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FA=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:UA,fragmentShader:FA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends Dn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,A=null,y=typeof XRWebGLBinding<"u",g=new Sc,p={},v=e.getContextAttributes(),_=null,S=null,w=[],b=[],m=new ot,E=null,P=null,C=new qe;C.viewport=new me;let q=new qe;q.viewport=new me;let F=[C,q],D=new Qa,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=w[J];return ft===void 0&&(ft=new ss,w[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=w[J];return ft===void 0&&(ft=new ss,w[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=w[J];return ft===void 0&&(ft=new ss,w[J]=ft),ft.getHandSpace()};function Q(J){let ft=b.indexOf(J.inputSource);if(ft===-1)return;let It=w[ft];It!==void 0&&(It.update(J.inputSource,J.frame,c||a),It.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",tt);for(let J=0;J<w.length;J++){let ft=b[J];ft!==null&&(b[J]=null,w[J].disconnect(ft))}N=null,G=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,S=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(m.width,m.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Ot=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=v.stencil?Nn:qn,Ot=v.stencil?qi:En);let zt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Pe(u.textureWidth,u.textureHeight,{format:bn,type:$e,depthTexture:new Yn(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pe(f.framebufferWidth,f.framebufferHeight,{format:bn,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(J){for(let ft=0;ft<J.removed.length;ft++){let It=J.removed[ft],Ot=b.indexOf(It);Ot>=0&&(b[Ot]=null,w[Ot].disconnect(It))}for(let ft=0;ft<J.added.length;ft++){let It=J.added[ft],Ot=b.indexOf(It);if(Ot===-1){for(let zt=0;zt<w.length;zt++)if(zt>=b.length){b.push(It),Ot=zt;break}else if(b[zt]===null){b[zt]=It,Ot=zt;break}if(Ot===-1)break}let xt=w[Ot];xt&&xt.connect(It)}}function W(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,It=J.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(It=g.depthFar)),D.near=q.near=C.near=ft,D.far=q.far=C.far=It,(N!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,G=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&-5,q.layers.mask=D.layers.mask&-3;let Ot=J.parent,xt=D.cameras;W(D,Ot);for(let zt=0;zt<xt.length;zt++)W(xt[zt],Ot);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),j(J,D,Ot)};function j(J,ft,It){It===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ea*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let dt=null;function _t(J,ft){if(h=ft.getViewerPose(c||a),A=ft,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ot=!1;It.length!==D.cameras.length&&(D.cameras.length=0,Ot=!0);for(let Vt=0;Vt<It.length;Vt++){let Kt=It[Vt],se=null;if(f!==null)se=f.getViewport(Kt);else{let ct=d.getViewSubImage(u,Kt);se=ct.viewport,Vt===0&&(t.setRenderTargetTextures(S,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(S))}let et=F[Vt];et===void 0&&(et=new qe,et.layers.enable(Vt),et.viewport=new me,F[Vt]=et),et.matrix.fromArray(Kt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Kt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(se.x,se.y,se.width,se.height),Vt===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ot===!0&&D.cameras.push(et)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Vt=d.getDepthInformation(It[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<It.length;Vt++){let Kt=It[Vt].camera;if(Kt){let se=p[Kt];se||(se=new er,p[Kt]=se);let et=d.getCameraImage(Kt);se.sourceTexture=et}}}}for(let It=0;It<w.length;It++){let Ot=b[It],xt=w[It];Ot!==null&&xt!==void 0&&xt.update(Ot,ft,c||a)}dt&&dt(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),A=null}let Ht=new Gu;Ht.setAnimationLoop(_t),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}},NA=new he,$u=new Yt;$u.set(-1,0,0,0,1,0,0,0,1);function BA(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,_,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),A(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Te&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Te&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,S=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(NA.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($u),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Te&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function A(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VA(i,t,e,n){let s={},r={};function a(v,_){let S=_.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,_){let S=s[v.id];S===void 0&&(A(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let _=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],S=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,m=S.length;b<m;b++){let E=S[b];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)h(E[P],b,P,w);else h(E,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,S,w){if(u(v,_,S,w)===!0){let b=v.__offset,m=v.value;if(Array.isArray(m)){let E=0;for(let P=0;P<m.length;P++){let C=m[P],q=y(C,!0);d(C,v.__data,E),E+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,_,S){typeof v=="number"||typeof v=="boolean"?_[S]=v:v.isMatrix3?(_[S]=v.elements[0],_[S+1]=v.elements[1],_[S+2]=v.elements[2],_[S+3]=0,_[S+4]=v.elements[3],_[S+5]=v.elements[4],_[S+6]=v.elements[5],_[S+7]=0,_[S+8]=v.elements[6],_[S+9]=v.elements[7],_[S+10]=v.elements[8],_[S+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-S),S):v.toArray(_,S)}function u(v,_,S,w){let b=v.value,m=_+"_"+S;if(Array.isArray(b)){w[m]===void 0&&(w[m]=[]);let E=w[m],P=!1;for(let C=0;C<b.length;C++)f(b[C],E,C)===!0&&(P=!0);return P}return f(b,w,m)}function f(v,_,S){if(_[S]===void 0)return typeof v=="number"||typeof v=="boolean"?_[S]=v:ArrayBuffer.isView(v)?_[S]=v.slice():_[S]=v.clone(),!0;{let w=_[S];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function A(v){let _=v.uniforms,S=0,w=16;for(let m=0,E=_.length;m<E;m++){let P=Array.isArray(_[m])?_[m]:[_[m]];for(let C=0,q=P.length;C<q;C++){let F=P[C],D=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(_[m])||Array.isArray(F.value),G=S;for(let O=0,tt=D.length;O<tt;O++){let W=D[O],j=y(W,N),dt=S%w,_t=dt%j.boundary,Ht=dt+_t;S+=_t,Ht!==0&&w-Ht<j.storage&&(S+=w-Ht),O===0&&(G=S),S+=j.storage}let Q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Q((S-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=S%w;return b>0&&(S+=w-b),v.__size=S,v.__cache={},this}function y(v,_){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let _=v.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var OA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function kA(){return Bn===null&&(Bn=new Zs(OA,16,16,li,tn),Bn.name="DFG_LUT",Bn.minFilter=Qe,Bn.magFilter=Qe,Bn.wrapS=In,Bn.wrapT=In,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var Ss=class{constructor(t={}){let{canvas:e=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=$e}=t;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let y=f,g=new Set([no,eo,to]),p=new Set([$e,En,vs,qi,Ka,ja]),v=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,m=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,q=!1,F=null,D=null,N=null,G=null;this._outputColorSpace=Je;let Q=0,O=0,tt=null,W=-1,j=null,dt=new me,_t=new me,Ht=null,J=new Zt(0),ft=0,It=e.width,Ot=e.height,xt=1,zt=null,pe=null,Vt=new me(0,0,It,Ot),Kt=new me(0,0,It,Ot),se=!1,et=new ni,ct=new Ra,at=!1,Rt=!1,lt=new he,Tt=new U,Ft=new me,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function H(){return tt===null?xt:1}let R=n;function vt(M,L){return e.getContext(M,L)}let Ct,Pt,nt,ae,Mt,kt,T,x,B,it,$,ut,mt,Z,K,pt,Dt,I,X,st,ht,yt,St;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),R===null){let L="webgl2";if(R=vt(L,M),R===null)throw vt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(M){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Wt("WebGLRenderer: "+M.message),M}function Jt(){Ct=new jg(R),Ct.init(),ht=new LA(R,Ct),Pt=new kg(R,Ct,t,ht),nt=new PA(R,Ct),Pt.reversedDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),D=R.createFramebuffer(),N=R.createFramebuffer(),G=R.createFramebuffer(),ae=new e0(R),Mt=new xA,kt=new DA(R,Ct,nt,Mt,Pt,ht,ae),T=new Kg(C),x=new tp(R),yt=new Vg(R,x),B=new $g(R,x,ae,yt),it=new i0(R,B,x,yt,ae),I=new n0(R,Pt,kt),K=new zg(Mt),$=new AA(C,T,Ct,Pt,yt,K),ut=new BA(C,Mt),mt=new yA,Z=new wA(Ct),Dt=new Bg(C,T,nt,it,A,l),pt=new qA(C,it,Pt),St=new VA(R,ae,Pt,nt),X=new Og(R,Ct,ae),st=new t0(R,Ct,ae),ae.programs=$.programs,C.capabilities=Pt,C.extensions=Ct,C.properties=Mt,C.renderLists=mt,C.shadowMap=pt,C.state=nt,C.info=ae}y!==$e&&(P=new r0(y,e.width,e.height,o,s,r));let rt=new Ec(C,R);this.xr=rt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=Ct.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ct.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(M){M===void 0||M===xt||(xt=M,this.setSize(It,Ot,!1))},this.getSize=function(M){return M.set(It,Ot)},this.setSize=function(M,L,Y=!0){if(rt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=M,Ot=L,e.width=Math.floor(M*xt),e.height=Math.floor(L*xt),Y===!0&&(e.style.width=M+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(It*xt,Ot*xt).floor()},this.setDrawingBufferSize=function(M,L,Y){It=M,Ot=L,xt=Y,e.width=Math.floor(M*Y),e.height=Math.floor(L*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(y===$e){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(dt)},this.getViewport=function(M){return M.copy(Vt)},this.setViewport=function(M,L,Y,k){M.isVector4?Vt.set(M.x,M.y,M.z,M.w):Vt.set(M,L,Y,k),nt.viewport(dt.copy(Vt).multiplyScalar(H()).round())},this.getScissor=function(M){return M.copy(Kt)},this.setScissor=function(M,L,Y,k){M.isVector4?Kt.set(M.x,M.y,M.z,M.w):Kt.set(M,L,Y,k),nt.scissor(_t.copy(Kt).multiplyScalar(H()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(M){nt.setScissorTest(se=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){pe=M},this.getClearColor=function(M){return M.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,Y=!0){let k=0;if(M){let z=!1;if(tt!==null){let gt=tt.texture.format;z=g.has(gt)}if(z){let gt=tt.texture.type,Lt=p.has(gt),At=Dt.getClearColor(),wt=Dt.getClearAlpha(),Gt=At.r,Xt=At.g,oe=At.b;Lt?(v[0]=Gt,v[1]=Xt,v[2]=oe,v[3]=wt,R.clearBufferuiv(R.COLOR,0,v)):(_[0]=Gt,_[1]=Xt,_[2]=oe,_[3]=wt,R.clearBufferiv(R.COLOR,0,_))}else k|=R.COLOR_BUFFER_BIT}L&&(k|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(k|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&R.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),P!==null&&P.dispose(),Dt.dispose(),mt.dispose(),Z.dispose(),kt.dispose(),Mt.dispose(),T.dispose(),it.dispose(),B.dispose(),yt.dispose(),St.dispose(),$.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Oc),rt.removeEventListener("sessionend",kc),fi.stop()};function $t(M){M.preventDefault(),Hs("WebGLRenderer: Context Lost."),q=!0}function Bt(){Hs("WebGLRenderer: Context Restored."),q=!1;let M=ae.autoReset,L=pt.enabled,Y=pt.autoUpdate,k=pt.needsUpdate,z=pt.type;Jt(),ae.autoReset=M,pt.enabled=L,pt.autoUpdate=Y,pt.needsUpdate=k,pt.type=z}function Et(M){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function te(M){let L=M.target;L.removeEventListener("dispose",te),Re(L)}function Re(M){pn(M),Mt.remove(M)}function pn(M){let L=Mt.get(M).programs;L!==void 0&&(L.forEach(function(Y){$.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&$.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,Y,k,z,gt){L===null&&(L=jt);let Lt=z.isMesh&&z.matrixWorld.determinantAffine()<0,At=Vd(M,L,Y,k,z);nt.setMaterial(k,Lt);let wt=Y.index,Gt=1;if(k.wireframe===!0){if(wt=B.getWireframeAttribute(Y),wt===void 0)return;Gt=2}let Xt=Y.drawRange,oe=Y.attributes.position,Nt=Xt.start*Gt,re=(Xt.start+Xt.count)*Gt;gt!==null&&(Nt=Math.max(Nt,gt.start*Gt),re=Math.min(re,(gt.start+gt.count)*Gt)),wt!==null?(Nt=Math.max(Nt,0),re=Math.min(re,wt.count)):oe!=null&&(Nt=Math.max(Nt,0),re=Math.min(re,oe.count));let _e=re-Nt;if(_e<0||_e===1/0)return;yt.setup(z,k,At,Y,wt);let Ae,ge=X;if(wt!==null&&(Ae=x.get(wt),ge=st,ge.setIndex(Ae)),z.isMesh)k.wireframe===!0?(nt.setLineWidth(k.wireframeLinewidth*H()),ge.setMode(R.LINES)):ge.setMode(R.TRIANGLES);else if(z.isLine){let Ve=k.linewidth;Ve===void 0&&(Ve=1),nt.setLineWidth(Ve*H()),z.isLineSegments?ge.setMode(R.LINES):z.isLineLoop?ge.setMode(R.LINE_LOOP):ge.setMode(R.LINE_STRIP)}else z.isPoints?ge.setMode(R.POINTS):z.isSprite&&ge.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))ge.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ve=z._multiDrawStarts,Ut=z._multiDrawCounts,We=z._multiDrawCount,ue=wt?x.get(wt).bytesPerElement:1,pi=Mt.get(k).currentProgram.getUniforms();for(let Oe=0;Oe<We;Oe++)pi.setValue(R,"_gl_DrawID",Oe),ge.render(Ve[Oe]/ue,Ut[Oe])}else if(z.isInstancedMesh)ge.renderInstances(Nt,_e,z.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,Ve);ge.renderInstances(Nt,_e,Ut)}else ge.render(Nt,_e)};function Vc(M,L,Y,k){F!==null&&M.isNodeMaterial&&F.setObject(k,M),at===!0&&K.setState(M,Y,!1),M.transparent===!0&&M.side===fn&&M.forceSinglePass===!1?(M.side=Te,M.needsUpdate=!0,Ps(M,L,k),M.side=je,M.needsUpdate=!0,Ps(M,L,k),M.side=fn):Ps(M,L,k)}this.compile=function(M,L,Y=null){Y===null&&(Y=M),F!==null&&F.renderStart(M,L,Y),b=Z.get(Y),b.init(L),E.push(b),Y.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),M!==Y&&M.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,at=K.init(this.clippingPlanes,Rt),at===!0&&K.setGlobalState(this.clippingPlanes,L),F!==null&&pt.render(b.state.shadowsArray,Y,L);let k=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let gt=z.material;if(gt)if(Array.isArray(gt))for(let Lt=0;Lt<gt.length;Lt++){let At=gt[Lt];Vc(At,Y,L,z),k.add(At)}else Vc(gt,Y,L,z),k.add(gt)}),b=E.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(M,L,Y=null){let k=this.compile(M,L,Y);return new Promise(z=>{function gt(){if(k.forEach(function(Lt){let wt=Mt.get(Lt).currentProgram;(wt===void 0||wt.isReady())&&k.delete(Lt)}),k.size===0){z(M);return}setTimeout(gt,10)}Ct.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Zo=null;function Nd(M){Zo&&Zo(M)}function Oc(){fi.stop()}function kc(){fi.start()}let fi=new Gu;fi.setAnimationLoop(Nd),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(M){Zo=M,rt.setAnimationLoop(M),M===null?fi.stop():fi.start()},rt.addEventListener("sessionstart",Oc),rt.addEventListener("sessionend",kc),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;F!==null&&F.renderStart(M,L);let Y=rt.enabled===!0&&rt.isPresenting===!0,k=P!==null&&(tt===null||Y)&&P.begin(C,tt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(L),L=rt.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,L,tt),b=Z.get(M,E.length),b.init(L),b.state.textureUnits=kt.getTextureUnits(),E.push(b),lt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ct.setFromArrayCamera(L):et.setFromProjectionMatrix(lt,un,L.reversedDepth),Rt=this.localClippingEnabled,at=K.init(this.clippingPlanes,Rt),w=mt.get(M,m.length),w.init(),m.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=C.xr.getDepthSensingMesh();Lt!==null&&Ko(Lt,L,-1/0,C.sortObjects)}Ko(M,L,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(zt,pe),ne=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ne&&Dt.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let z=b.state.shadowsArray;if(pt.render(z,M,L),at===!0&&K.endShadows(),(k&&P.hasRenderPass())===!1){let Lt=w.opaque,At=w.transmissive;if(b.setupLights(),L.isArrayCamera){let wt=L.cameras;if(At.length>0)for(let Gt=0,Xt=wt.length;Gt<Xt;Gt++){let oe=wt[Gt];Gc(Lt,At,M,oe)}ne&&Dt.render(M);for(let Gt=0,Xt=wt.length;Gt<Xt;Gt++){let oe=wt[Gt];zc(w,M,oe,oe.viewport)}}else At.length>0&&Gc(Lt,At,M,L),ne&&Dt.render(M),zc(w,M,L)}tt!==null&&O===0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt)),k&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,L),yt.resetDefaultState(),W=-1,j=null,E.pop(),E.length>0?(b=E[E.length-1],kt.setTextureUnits(b.state.textureUnits),at===!0&&K.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,F!==null&&F.renderEnd()};function Ko(M,L,Y,k){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Lt=L.isArrayCamera?ct:et;if(!M.frustumCulled||M.intersectsFrustum(Lt)){k&&Ft.setFromMatrixPosition(M.matrixWorld).applyMatrix4(lt);let At=it.update(M),wt=M.material;wt.visible&&w.push(M,At,wt,Y,Ft.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Lt=L.isArrayCamera?ct:et;if(!M.frustumCulled||M.intersectsFrustum(Lt)){let At=it.update(M),wt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ft.copy(M.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ft.copy(At.boundingSphere.center)),Ft.applyMatrix4(M.matrixWorld).applyMatrix4(lt)),Array.isArray(wt)){let Gt=At.groups;for(let Xt=0,oe=Gt.length;Xt<oe;Xt++){let Nt=Gt[Xt],re=wt[Nt.materialIndex];re&&re.visible&&w.push(M,At,re,Y,Ft.z,Nt,L)}}else wt.visible&&w.push(M,At,wt,Y,Ft.z,null,L)}}}let gt=M.children;for(let Lt=0,At=gt.length;Lt<At;Lt++)Ko(gt[Lt],L,Y,k)}function zc(M,L,Y,k){let{opaque:z,transmissive:gt,transparent:Lt}=M;b.setupLightsView(Y),at===!0&&K.setGlobalState(C.clippingPlanes,Y),k&&nt.viewport(dt.copy(k)),z.length>0&&Lr(z,L,Y),gt.length>0&&Lr(gt,L,Y),Lt.length>0&&Lr(Lt,L,Y),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Gc(M,L,Y,k){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let Nt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new Pe(1,1,{generateMipmaps:!0,type:Nt?tn:$e,minFilter:Qn,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let gt=b.state.transmissionRenderTarget[k.id],Lt=k.viewport||dt;gt.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);let At=C.getRenderTarget(),wt=C.getActiveCubeFace(),Gt=C.getActiveMipmapLevel();C.setRenderTarget(gt),C.getClearColor(J),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),ne&&Dt.render(Y);let Xt=C.toneMapping;C.toneMapping=Fn;let oe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),at===!0&&K.setGlobalState(C.clippingPlanes,k),Lr(M,Y,k),kt.updateMultisampleRenderTarget(gt),kt.updateRenderTargetMipmap(gt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let re=0,_e=L.length;re<_e;re++){let Ae=L[re],{object:ge,geometry:Ve,material:Ut,group:We}=Ae;if(Ut.side===fn&&ge.layers.test(k.layers)){let ue=Ut.side;Ut.side=Te,Ut.needsUpdate=!0,Hc(ge,Y,k,Ve,Ut,We),Ut.side=ue,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(kt.updateMultisampleRenderTarget(gt),kt.updateRenderTargetMipmap(gt))}C.setRenderTarget(At,wt,Gt),C.setClearColor(J,ft),oe!==void 0&&(k.viewport=oe),C.toneMapping=Xt}function Lr(M,L,Y){let k=L.isScene===!0?L.overrideMaterial:null;for(let z=0,gt=M.length;z<gt;z++){let Lt=M[z],{object:At,geometry:wt,group:Gt}=Lt,Xt=Lt.material;Xt.allowOverride===!0&&k!==null&&(Xt=k),At.layers.test(Y.layers)&&Hc(At,L,Y,wt,Xt,Gt)}}function Hc(M,L,Y,k,z,gt){F!==null&&z.isNodeMaterial&&F.setObject(M,z),M.onBeforeRender(C,L,Y,k,z,gt),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(C,L,Y,k,M,gt),z.transparent===!0&&z.side===fn&&z.forceSinglePass===!1?(z.side=Te,z.needsUpdate=!0,C.renderBufferDirect(Y,L,k,z,M,gt),z.side=je,z.needsUpdate=!0,C.renderBufferDirect(Y,L,k,z,M,gt),z.side=fn):C.renderBufferDirect(Y,L,k,z,M,gt),M.onAfterRender(C,L,Y,k,z,gt)}function Wc(M){let L=0;for(let Y of M)Y.texture!==null&&L++;return L}function Ps(M,L,Y){L.isScene!==!0&&(L=jt);let k=Mt.get(M),z=b.state.lights,gt=b.state.shadowsArray,Lt=z.state.version,At=$.getParameters(M,z.state,gt,L,Y,b.state.lightProbeGridArray),wt=$.getProgramCacheKey(At),Gt=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let Xt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=T.get(M.envMap||k.environment,Xt),k.envMapRotation=k.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Gt===void 0&&(M.addEventListener("dispose",te),Gt=new Map,k.programs=Gt,k.programVariants=new Map);let oe=Gt.get(wt);if(oe!==void 0){if(k.currentProgram===oe&&k.lightsStateVersion===Lt)return Jc(M,At),oe}else At.uniforms=$.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,Y,At),M.onBeforeCompile(At,C),oe=$.acquireProgram(At,wt),Gt.set(wt,oe),k.uniforms=At.uniforms;let Nt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Nt.clippingPlanes=K.uniform),Jc(M,At),k.needsLights=kd(M),k.lightsStateVersion=Lt,k.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.sunLights.value=z.state.sun,Nt.sunLightShadows.value=z.state.sunShadow,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.sunShadowMatrix.value=z.state.sunShadowMatrix,Nt.sunShadowCascade.value=z.state.sunShadowCascade,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=Wc(b.state.lightProbeGridArray),k.currentProgram=oe,k.uniformsList=null,oe}function Bd(M,L,Y,k,z){let gt=Mt.get(M),Lt=gt.currentProgram.id+","+k+","+z,At=gt.programVariants.get(Lt);return At===void 0?(At=Ps(M,L,Y),gt.programVariants.set(Lt,At)):(gt.currentProgram=At,gt.uniformsList=null,gt.outputColorSpace=k,gt.toneMapping=z),At}function Yc(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=ys.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Jc(M,L){let Y=Mt.get(M);Y.outputColorSpace=L.outputColorSpace,Y.batching=L.batching,Y.batchingColor=L.batchingColor,Y.instancing=L.instancing,Y.instancingColor=L.instancingColor,Y.instancingMorph=L.instancingMorph,Y.skinning=L.skinning,Y.morphTargets=L.morphTargets,Y.morphNormals=L.morphNormals,Y.morphColors=L.morphColors,Y.morphTargetsCount=L.morphTargetsCount,Y.numClippingPlanes=L.numClippingPlanes,Y.numIntersection=L.numClipIntersection,Y.vertexAlphas=L.vertexAlphas,Y.vertexTangents=L.vertexTangents,Y.toneMapping=L.toneMapping}function Vd(M,L,Y,k,z){L.isScene!==!0&&(L=jt),kt.resetTextureUnits();let gt=L.fog,Lt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,At=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:le.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Gt=T.get(k.envMap||Lt,wt),Xt=k.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,oe=!!Y.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Nt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,_e=!!Y.morphAttributes.color,Ae=Fn;k.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ve=ge!==void 0?ge.length:0,Ut=Mt.get(k),We=b.state.lights;if(at===!0&&(Rt===!0||M!==j)){let ye=M===j&&k.id===W;K.setState(k,M,ye)}let ue=!1,pi=!1;k.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==We.state.version||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==Gt||k.fog===!0&&Ut.fog!==gt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection)||Ut.vertexAlphas!==Xt||Ut.vertexTangents!==oe||Ut.morphTargets!==Nt||Ut.morphNormals!==re||Ut.morphColors!==_e||Ut.morphTargetsCount!==Ve||Ut.numLightProbeGrids!==Wc(b.state.lightProbeGridArray)?ue=!0:(Ut.outputColorSpace!==At||Ut.toneMapping!==Ae)&&(pi=!0):(ue=!0,Ut.__version=k.version);let Oe=Ut.currentProgram;(ue===!0||pi===!0)&&(Oe=pi===!0?Bd(k,L,z,At,Ae):Ps(k,L,z),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Oe,Ut));let Ur=!1,Zn=!1,mi=!1,ce=Oe.getUniforms(),Fe=Ut.uniforms;if(nt.useProgram(Oe.program)&&(Ur=!0,Zn=!0,mi=!0),k.id!==W&&(W=k.id,Zn=!0),Ur||j!==M){nt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ce.setValue(R,"projectionMatrix",M.projectionMatrix),ce.setValue(R,"viewMatrix",M.matrixWorldInverse);let Ie=ce.map.cameraPosition;Ie!==void 0&&Ie.setValue(R,Tt.setFromMatrixPosition(M.matrixWorld)),Pt.logarithmicDepthBuffer&&ce.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ce.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,Zn=!0,mi=!0)}if(Ut.needsLights&&(We.state.sunShadowMap.length>0&&ce.setValue(R,"sunShadowMap",We.state.sunShadowMap,kt),We.state.directionalShadowMap.length>0&&ce.setValue(R,"directionalShadowMap",We.state.directionalShadowMap,kt),We.state.spotShadowMap.length>0&&ce.setValue(R,"spotShadowMap",We.state.spotShadowMap,kt),We.state.pointShadowMap.length>0&&ce.setValue(R,"pointShadowMap",We.state.pointShadowMap,kt)),z.isSkinnedMesh){ce.setOptional(R,z,"bindMatrix"),ce.setOptional(R,z,"bindMatrixInverse");let ye=z.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ce.setValue(R,"boneTexture",ye.boneTexture,kt))}z.isBatchedMesh&&(ce.setOptional(R,z,"batchingTexture"),ce.setValue(R,"batchingTexture",z._matricesTexture,kt),ce.setOptional(R,z,"batchingIdTexture"),ce.setValue(R,"batchingIdTexture",z._indirectTexture,kt),ce.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&ce.setValue(R,"batchingColorTexture",z._colorsTexture,kt));let mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&I.update(z,Y,Oe),(Zn||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,ce.setValue(R,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(Fe.envMapIntensity.value=L.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=kA()),Zn){if(ce.setValue(R,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&Od(Fe,mi),gt&&k.fog===!0&&ut.refreshFogUniforms(Fe,gt),ut.refreshMaterialUniforms(Fe,k,xt,Ot,b.state.transmissionRenderTarget[M.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ye=S,Ie=0;for(let Tn of b.state.lightProbeGridArray)Tn.texture!==null&&(ye.textures[Ie]=Tn.texture,ye.min[Ie]=Tn.boundingBox.min,ye.max[Ie]=Tn.boundingBox.max,ye.resolution[Ie]=Tn.resolution,ye.intensity[Ie]=Tn.intensity,Ie++);for(let Tn in ye)ye[Tn].length=Ie;Fe.probesSH.value=ye.textures,Fe.probesMin.value=ye.min,Fe.probesMax.value=ye.max,Fe.probesResolution.value=ye.resolution,Fe.probesIntensity.value=ye.intensity}ys.upload(R,Yc(Ut),Fe,kt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ys.upload(R,Yc(Ut),Fe,kt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ce.setValue(R,"center",z.center),ce.setValue(R,"modelViewMatrix",z.modelViewMatrix),ce.setValue(R,"normalMatrix",z.normalMatrix),ce.setValue(R,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let ye=k.uniformsGroups;for(let Ie=0,Tn=ye.length;Ie<Tn;Ie++){let Xc=ye[Ie];St.update(Xc,Oe),St.bind(Xc,Oe)}}return Oe}function Od(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function kd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(M,L,Y){let k=Mt.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Mt.get(M.texture).__webglTexture=L,Mt.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Y,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let Y=Mt.get(M);Y.__webglFramebuffer=L,Y.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,Y=0){tt=M,Q=L,O=Y;let k=null,z=!1,gt=!1;if(M){let At=Mt.get(M);if(At.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(R.FRAMEBUFFER,At.__webglFramebuffer),dt.copy(M.viewport),_t.copy(M.scissor),Ht=M.scissorTest,nt.viewport(dt),nt.scissor(_t),nt.setScissorTest(Ht),W=-1;return}else if(At.__webglFramebuffer===void 0)kt.setupRenderTarget(M);else if(At.__hasExternalTextures)kt.rebindTextures(M,Mt.get(M.texture).__webglTexture,Mt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xt=M.depthTexture;if(At.__boundDepthTexture!==Xt){if(Xt!==null&&Mt.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(M)}}let wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(gt=!0);let Gt=Mt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Gt[L])?k=Gt[L][Y]:k=Gt[L],z=!0):M.samples>0&&kt.useMultisampledRTT(M)===!1?k=Mt.get(M).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[Y]:k=Gt,dt.copy(M.viewport),_t.copy(M.scissor),Ht=M.scissorTest}else dt.copy(Vt).multiplyScalar(xt).round(),_t.copy(Kt).multiplyScalar(xt).round(),Ht=se;if(Y!==0&&(k=D),nt.bindFramebuffer(R.FRAMEBUFFER,k)&&nt.drawBuffers(M,k),nt.viewport(dt),nt.scissor(_t),nt.setScissorTest(Ht),z){let At=Mt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,At.__webglTexture,Y)}else if(gt){let At=L;for(let wt=0;wt<M.textures.length;wt++){let Gt=Mt.get(M.textures[wt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+wt,Gt.__webglTexture,Y,At)}}else if(M!==null&&Y!==0){let At=Mt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,At.__webglTexture,Y)}W=-1};function Qc(M){let L=Mt.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Pt.textureFormatReadable(M.format),L.__typeReadable=Pt.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,Y,k,z,gt,Lt,At=0){if(!(M&&M.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Gt=nt.getBoundFramebuffer(R.READ_FRAMEBUFFER);nt.bindFramebuffer(R.READ_FRAMEBUFFER,wt);try{let Xt=M.textures[At],oe=Xt.format,Nt=Xt.type;M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+At);let re=Qc(Xt);if(re.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-k&&Y>=0&&Y<=M.height-z&&R.readPixels(L,Y,k,z,ht.convert(oe),ht.convert(Nt),gt)}finally{nt.bindFramebuffer(R.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(M,L,Y,k,z,gt,Lt,At=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(L>=0&&L<=M.width-k&&Y>=0&&Y<=M.height-z){let Gt=nt.getBoundFramebuffer(R.READ_FRAMEBUFFER);nt.bindFramebuffer(R.READ_FRAMEBUFFER,wt);let Xt=M.textures[At],oe=Xt.format,Nt=Xt.type;M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+At);let re=Qc(Xt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,_e),R.bufferData(R.PIXEL_PACK_BUFFER,gt.byteLength,R.STREAM_READ),R.readPixels(L,Y,k,z,ht.convert(oe),ht.convert(Nt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),nt.bindFramebuffer(R.READ_FRAMEBUFFER,Gt);let Ae=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await hu(R,Ae,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,_e),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,gt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(_e),R.deleteSync(Ae),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,Y=0){let k=Math.pow(2,-Y),z=Math.floor(M.image.width*k),gt=Math.floor(M.image.height*k),Lt=L!==null?L.x:0,At=L!==null?L.y:0;kt.setTexture2D(M,0),nt.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Lt,At,z,gt),nt.unbindTexture()},this.copyTextureToTexture=function(M,L,Y=null,k=null,z=0,gt=0){let Lt,At,wt,Gt,Xt,oe,Nt,re,_e,Ae=M.isCompressedTexture?M.mipmaps[gt]:M.image;if(Y!==null)Lt=Y.max.x-Y.min.x,At=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Gt=Y.min.x,Xt=Y.min.y,oe=Y.isBox3?Y.min.z:0;else{let ce=Math.pow(2,-z);Lt=Math.floor(M.width*ce),At=Math.floor(M.height*ce),M.isDataArrayTexture?wt=Ae.depth:M.isData3DTexture?wt=Math.floor(Ae.depth*ce):wt=1,Gt=0,Xt=0,oe=0}k!==null?(Nt=k.x,re=k.y,_e=k.z):(Nt=0,re=0,_e=0);let ge=ht.convert(L.format),Ve=ht.convert(L.type),Ut;L.isData3DTexture?(kt.setTexture3D(L,0),Ut=R.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),Ut=R.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),Ut=R.TEXTURE_2D),nt.activeTexture(R.TEXTURE0),nt.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),nt.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),nt.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);let We=nt.getParameter(R.UNPACK_ROW_LENGTH),ue=nt.getParameter(R.UNPACK_IMAGE_HEIGHT),pi=nt.getParameter(R.UNPACK_SKIP_PIXELS),Oe=nt.getParameter(R.UNPACK_SKIP_ROWS),Ur=nt.getParameter(R.UNPACK_SKIP_IMAGES);nt.pixelStorei(R.UNPACK_ROW_LENGTH,Ae.width),nt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ae.height),nt.pixelStorei(R.UNPACK_SKIP_PIXELS,Gt),nt.pixelStorei(R.UNPACK_SKIP_ROWS,Xt),nt.pixelStorei(R.UNPACK_SKIP_IMAGES,oe);let Zn=M.isDataArrayTexture||M.isData3DTexture,mi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let ce=Mt.get(M),Fe=Mt.get(L),mn=Mt.get(ce.__renderTarget),ye=Mt.get(Fe.__renderTarget);nt.bindFramebuffer(R.READ_FRAMEBUFFER,mn.__webglFramebuffer),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ie=0;Ie<wt;Ie++)Zn&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(M).__webglTexture,z,oe+Ie),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(L).__webglTexture,gt,_e+Ie)),R.blitFramebuffer(Gt,Xt,Gt+Lt,Xt+At,Nt,re,Nt+Lt,re+At,R.DEPTH_BUFFER_BIT,R.NEAREST);nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Mt.has(M)){let ce=Mt.get(M),Fe=Mt.get(L);nt.bindFramebuffer(R.READ_FRAMEBUFFER,N),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,G);for(let mn=0;mn<wt;mn++)Zn?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.__webglTexture,z,oe+mn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ce.__webglTexture,z),mi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Fe.__webglTexture,gt,_e+mn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Fe.__webglTexture,gt),z!==0?R.blitFramebuffer(Gt,Xt,Gt+Lt,Xt+At,Nt,re,Nt+Lt,re+At,R.COLOR_BUFFER_BIT,R.NEAREST):mi?R.copyTexSubImage3D(Ut,gt,Nt,re,_e+mn,Gt,Xt,Lt,At):R.copyTexSubImage2D(Ut,gt,Nt,re,Gt,Xt,Lt,At);nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else mi?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(Ut,gt,Nt,re,_e,Lt,At,wt,ge,Ve,Ae.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(Ut,gt,Nt,re,_e,Ae.width,Ae.height,wt,ge,Ae.data):R.texSubImage3D(Ut,gt,Nt,re,_e,Lt,At,wt,ge,Ve,Ae):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,gt,Nt,re,Lt,At,ge,Ve,Ae.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,gt,Nt,re,Ae.width,Ae.height,ge,Ae.data):R.texSubImage2D(R.TEXTURE_2D,gt,Nt,re,Lt,At,ge,Ve,Ae);nt.pixelStorei(R.UNPACK_ROW_LENGTH,We),nt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ue),nt.pixelStorei(R.UNPACK_SKIP_PIXELS,pi),nt.pixelStorei(R.UNPACK_SKIP_ROWS,Oe),nt.pixelStorei(R.UNPACK_SKIP_IMAGES,Ur),gt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&R.generateMipmap(Ut),nt.unbindTexture()},this.initRenderTarget=function(M){Mt.get(M).__webglFramebuffer===void 0&&kt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?kt.setTextureCube(M,0):M.isData3DTexture?kt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?kt.setTexture2DArray(M,0):kt.setTexture2D(M,0),nt.unbindTexture()},this.resetState=function(){Q=0,O=0,tt=null,nt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Di=matchMedia("(prefers-reduced-motion: reduce)"),wc=window.SCENE_BASE||"/static/Assets/Images/Services/scenes/",Go=window.SCENE_PACKS,Tc="4",zA={"branding-design":"branding","web-development":"web","social-media":"social","paid-advertising":"ads","video-editing":"content",seo:"seo","lead-generation":"leads",analytics:"analytics","ai-automation":"ai"},GA={branding:[-.192,.214,-.093,.131],web:[-.157,.211,-.128,.119],social:[-.208,.204,-.105,.108],ads:[-.184,.256,-.117,.15],content:[-.156,.218,-.113,.135],seo:[-.255,.256,-.114,.137],leads:[-.217,.238,-.111,.129],analytics:[-.264,.163,-.094,.096],ai:[-.191,.198,-.095,.104]},HA=9,WA=.7,YA=.7,JA=`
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
  .cc-eco-card__visual.is-scene canvas{opacity:0;transition:opacity .35s}.cc-eco-card__visual.is-scene canvas.is-on{opacity:1}`,Ue=null,td=null,ed=2,_s=[];function Rc(){if(Ue)return Ue;Ue=new Ss({antialias:!0,powerPreference:"high-performance"}),Ue.domElement.addEventListener("webglcontextlost",()=>{_s.forEach(n=>n.cv.remove()),_s=[]}),Ue.shadowMap.enabled=!0,Ue.shadowMap.type=Ti,Ue.autoClear=!1;let i=new Mn,t=(n,s,r,a,o,l)=>{let c=new ve(new Sn(a,o),new Si({color:new Zt(l,l,l),side:2}));c.position.set(n,s,r),c.lookAt(0,0,1.4),i.add(c)};i.background=new Zt(.62,.62,.62),t(-6.5,-5,8.5,3.4,3.4,13),t(8,-4,5,2,7,4.5),t(0,3,10,9,2.4,4);let e=new Ms(Ue);return td=e.fromScene(i,.012).texture,e.dispose(),Ue}async function QA(i){if(Go)return Uint8Array.from(atob(Go[i]),e=>e.charCodeAt(0)).buffer;let t=await fetch(`${wc}${i}.bin?v=${Tc}`);if(!t.ok)throw new Error(t.status);return t.arrayBuffer()}var XA=i=>new Promise((t,e)=>new _i().load(Go?window.SCENE_TEX[i]:`${wc}${i}.tex.webp?v=${Tc}`,n=>{n.colorSpace=Je,n.anisotropy=4,t(n)},0,e));async function ZA(i){let t=await QA(i),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e;Rc();let r=new Mn,a=new Map,o=new Map,l=[];r.environment=td,r.environmentIntensity=.6;let c=new Zt().setRGB(...n.c,Pn);for(let p of n.o){let v=p.g,_=v.p,S=a.get(_);if(!S){S=new Be;let q=new rs(new Int16Array(t,s+v.p,v.nv*4),4),F=new rs(new Int8Array(t,s+v.n,v.nv*4),4);S.setAttribute("position",new as(q,3,0,!0)),S.setAttribute("normal",new as(F,3,0,!0)),v.u>=0&&S.setAttribute("uv",new Ee(new Float32Array(t,s+v.u,v.nv*2),2)),S.setIndex(new Ee(v.big?new Uint32Array(t,s+v.i,v.ni):new Uint16Array(t,s+v.i,v.ni),1)),S.boundingSphere=new Un(new U,1.8),a.set(_,S)}let w=p.mat,b=JSON.stringify(w)+(p.o===void 0?"":"f"+p.k),m=o.get(b);if(!m){let q=new Zt().setRGB(...w.c,Pn);m=w.t?new Si({map:await XA(w.t)}):new pr({color:q,roughness:Math.max(w.r,.12),metalness:w.m,clearcoat:w.k,clearcoatRoughness:.06,emissive:w.e?q:0,emissiveIntensity:Math.min(w.e,1)}),m.side=fn,p.o!==void 0&&(m.transparent=!0),o.set(b,m)}let E=new ve(S,m);E.castShadow=!w.t&&p.o===void 0,E.receiveShadow=!w.t,E.frustumCulled=!1;let P=new Float32Array(t,s+p.k,p.nk*10),C={mesh:E,k:P,n:p.nk,s:v.s,o:p.o===void 0?null:new Float32Array(t,s+p.o,n.n)};_c(C,0),(p.nk>1||C.o)&&l.push(C),r.add(E)}let h=[[-14,0],[5,0]];for(let p=1;p<=16;p++){let v=Math.PI/2*p/16;h.push([5+3*Math.sin(v),3-3*Math.cos(v)])}h.push([8,24]);let d=[],u=[];h.forEach(([p,v],_)=>{if(d.push(-40,p,v,40,p,v),_){let S=_*2;u.push(S-2,S-1,S+1,S-2,S+1,S)}});let f=new Be;f.setAttribute("position",new xe(d,3)),f.setIndex(u),f.computeVertexNormals();let A=new ve(f,new ds({color:c,roughness:.85,emissive:c,emissiveIntensity:0}));A.receiveShadow=!0,r.add(A);let y=new xr(16777215,1.75);y.position.set(-6.5,-5,8.5).multiplyScalar(1.4),y.target.position.set(0,0,1),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.radius=9,y.shadow.intensity=.5,y.shadow.bias=-6e-4,y.shadow.normalBias=.03,Object.assign(y.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:1,far:34}),r.add(y,y.target,new vr(c,1.05));let g=new qe(20,1,5,60);return g.up.set(0,0,1),g.position.set(0,-19,5.6),g.lookAt(0,0,n.z),{scene:r,moving:l,cam:g,H:n,place:_c,dist:Math.hypot(19,5.6-n.z)}}var KA=new Xe,jA=new Xe;function _c(i,t){let{k:e,n,mesh:s}=i,r=t*(n-1),a=Math.min(Math.floor(r),Math.max(n-2,0)),o=n>1?r-a:0,l=a*10,c=n>1?l+10:l,h=d=>e[l+d]+(e[c+d]-e[l+d])*o;if(s.position.set(h(0),h(1),h(2)),s.quaternion.copy(KA.fromArray(e,l+3)).slerp(jA.fromArray(e,c+3),o),s.scale.set(h(7),h(8),h(9)).multiplyScalar(i.s),i.o){let d=t*(i.o.length-1),u=Math.min(Math.floor(d),i.o.length-2);s.material.opacity=i.o[u]+(i.o[u+1]-i.o[u])*(d-u),s.visible=s.material.opacity>.01}}function $A(i,t){let e=i.dataset.scene||zA[(i.getAttribute("href")||"").split(/[#/]/).pop().replace(/^service-|\.html$/g,"")],n=i.dataset.scene?i:i.querySelector(".cc-eco-card__visual");if(!e||!n||n.classList.contains("is-scene"))return;let s=n.querySelector("img");if(s||(s=new Image,s.alt="",n.replaceChildren(s)),s.src=Go?window.SCENE_POSTERS[e]:`${wc}${e}.webp?v=${Tc}`,n.classList.add("is-scene"),Di.matches)return;let r=document.createElement("canvas");n.append(r);let a={box:n,name:e,cv:r,cx:r.getContext("2d"),t:0,wait:0,fade:0,seen:!1,near:!1,s:null,old:null,idx:t};_s.push(a),tx.observe(n)}var tx=new IntersectionObserver(i=>i.forEach(t=>{let e=_s.find(s=>s.box===t.target);e.near=t.isIntersecting;let n=t.boundingClientRect;e.near&&!e.s&&!e.load&&(e.load=ZA(e.name).then(s=>{e.s=s}).catch(s=>{console.warn("scene",e.name,s)}))}),{rootMargin:"60% 0px"});function nd(i,t,e){let{s:n}=i,s=t/e,r=GA[i.name],a=(r[1]-r[0])/2*1.13,o=(r[3]-r[2])/2*1.2,l=Math.max(o,a/s);n.cam.fov=2*Math.atan(l)*180/Math.PI,n.cam.aspect=s,n.cam.updateProjectionMatrix(),n.cam.projectionMatrix.elements[8]=(r[0]+r[1])/2/(l*s),n.cam.projectionMatrix.elements[9]=(r[2]+r[3])/2/l;for(let c of n.moving)_c(c,i.t);Ue.setViewport(0,0,t,e),Ue.setScissor(0,0,t,e),Ue.setScissorTest(!0),Ue.clear(),Ue.render(n.scene,n.cam)}function id(i,t){let e=0;for(let n of _s){if(!n.near||!n.s)continue;let s=n.box.getBoundingClientRect();if(s.bottom<0||s.top>innerHeight)continue;e++;let r=t>=0?1:0;n.t!==r?(n.t=Math.max(0,Math.min(1,n.t+i*t/HA)),n.wait=0):(n.wait+=i*Math.max(Math.abs(t),.5))>WA&&(n.old=n.old||document.createElement("canvas"),n.old.width=n.cv.width,n.old.height=n.cv.height,n.old.getContext("2d").drawImage(n.cv,0,0),n.t=1-r,n.wait=0,n.fade=1);let a=Math.min(devicePixelRatio||1,ed),o=Math.round(n.box.clientWidth*a),l=Math.round(n.box.clientHeight*a);if(!o||!l)continue;(n.cv.width!==o||n.cv.height!==l)&&(n.cv.width=o,n.cv.height=l);let c=Ue.domElement;(c.width<o||c.height<l)&&(Ue.setPixelRatio(1),Ue.setSize(Math.max(c.width,o),Math.max(c.height,l),!1)),nd(n,o,l),n.cx.globalAlpha=1,n.cx.drawImage(c,0,c.height-l,o,l,0,0,o,l),n.fade>0&&(n.fade=Math.max(0,n.fade-i/YA),n.cx.globalAlpha=n.fade*n.fade*(3-2*n.fade),n.cx.drawImage(n.old,0,0,o,l)),n.cv.classList.add("is-on")}return e}function sd(i){ed=i}function rd(){document.querySelectorAll(".cc-eco-card, [data-scene]").forEach($A)}window.__drawCard=(i,t,e)=>(Ue.setSize(t,e,!1),nd(i,t,e),Ue.domElement.toDataURL("image/webp",.9));function ad(){let i=document.createElement("style");i.textContent=JA,document.head.append(i)}window.__cards=_s;var ld=i=>Math.max(0,Math.min(1,i)),Li=(i,t,e)=>{let n=ld((i-t)/(e-t));return n*n*n*(n*(6*n-15)+10)},cd=[],ex="http://www.w3.org/2000/svg",cn=[230,172],nx=[["M504 213H1238L1157 305H421Z"],["M604 362H790L708 454H519Z","M799 378L857 474.500 723 633.500H342L431 536.500H684L742 472Z"],["M838.500 362H1158L1079 454H893.500Z","M905.500 474H1029L873 655.500 824.500 570Z"]],Ho=[[829.5,259],[605,498],[998,509]],Wo=[790,434],od=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),ix=(i,t,e)=>`rgb(${od(i).map((n,s)=>Math.round(n+(od(t)[s]-n)*e)).join()})`;function sx(i){let t=i.querySelector(".ai-diagram-svg"),e=[...i.querySelectorAll(".ai-diagram-node")],n=i.querySelector(".ai-diagram-core");if(!t||e.length!==3||!n||i.classList.contains("is-formula"))return;i.classList.add("is-formula");let s=(u,f)=>{let A=document.createElementNS(ex,u);for(let y in f)A.setAttribute(y,f[y]);return A},r=s("circle",{cx:cn[0],cy:cn[1],r:40,fill:"none",stroke:"#1670FF","stroke-width":2,opacity:0});t.insertBefore(r,n),n.setAttribute("r",42);let a=["#854DFF","#FFA51F","#1FC9AE"],o=["#FFFFFF","#FFFFFF","#2E80FF"],l=nx.map(u=>{let f=s("g",{});return u.forEach(A=>f.append(s("path",{d:A}))),t.append(f),f}),c=e.map(u=>{let f=u.querySelector("circle");return[+f.getAttribute("cx"),+f.getAttribute("cy")]}),h=e.map(u=>u.querySelector("text"));[-9,9,0].forEach((u,f)=>h[f].setAttribute("dx",u));let d=u=>{let f=Li(u,0,.72),A=(1-f)*-1.15,y=1+(1-f)*.7,g=Li(u,.42,.84),p=Li(u,.36,.7),v=Li(u,.8,1);e.forEach((S,w)=>{let b=c[w][0]-cn[0],m=c[w][1]-cn[1],E=cn[0]+y*(b*Math.cos(A)-m*Math.sin(A)),P=cn[1]+y*(b*Math.sin(A)+m*Math.cos(A));S.setAttribute("transform",`translate(${E-c[w][0]} ${P-c[w][1]})`),h[w].style.opacity=v,S.style.opacity=l[w].style.opacity=Li(u,0,.22);let C=.165+(.074-.165)*g,q=Ho[w][0]+(Wo[0]-Ho[w][0])*g,F=Ho[w][1]+(Wo[1]-Ho[w][1])*g,D=E+(cn[0]-E)*g,N=P+(cn[1]-P)*g;l[w].setAttribute("transform",`translate(${D} ${N}) rotate(${(1-g)*(w-1)*14}) scale(${C}) translate(${-q} ${-F})`),l[w].setAttribute("fill",ix(a[w],o[w],Li(u,.6,.84)))});let _=p+.16*Math.sin(Math.PI*Li(u,.72,.92));n.setAttribute("transform",`translate(${cn}) scale(${_}) translate(${-cn[0]} ${-cn[1]})`),r.setAttribute("r",42+78*v),r.setAttribute("opacity",v>0?(1-v)*.7:0)};if(Di.matches){d(1),l.forEach((u,f)=>{let A=s("svg",{x:cn[0]-(Wo[0]-342)*.074,y:cn[1]-(Wo[1]-213)*.074,width:66.304,height:32.782,viewBox:"342 213 896 443"});u.removeAttribute("transform"),A.append(u),t.append(A)});return}d(0),cd.push({el:t,cur:-1,paint:d})}function hd(){let i=document.createElement("style");i.textContent=`.ai-section{overflow-x:clip}
    .ai-diagram.is-formula{border:0;border-radius:0;background:none;box-shadow:none;padding-inline:0;overflow:visible}
    .is-formula .ai-diagram-svg{max-width:540px;margin-block:28px}.is-formula .ai-core-label{display:none}`,document.head.append(i)}function ud(){document.querySelectorAll(".ai-diagram").forEach(sx)}function dd(i){for(let t of cd){let e=t.el.getBoundingClientRect();if(e.bottom<-innerHeight||e.top>innerHeight*1.5)continue;let n=ld((.95-(e.top+e.height/2)/innerHeight)/.45);t.cur!==n&&(t.cur=t.cur<0||Math.abs(n-t.cur)<3e-4?n:t.cur+(n-t.cur)*(1-Math.exp(-i*8)),t.paint(t.cur))}}var fd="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7f///Uiff/reixmSCImoRUT8bySPspluLMWokT8Jnh4mIgHAojYACtH8hKZECFEgEoqAA4meTR6gfRhP/+3/X/9tTt2pGiIeHZW1ctjDXi5K87BvjWSB0EwcENDkkXJNS3mRDBqcxKYo4AEO5SzXiWZP7Bj3ob5pp48GiKfzlW9DXo01Nd0NpNo+hn7t+3///6t//6aB5v48KygOlV5mIqKgBwP8FCWIJktBATzMrnTfE54dhMjjw5eMww3/V/+U7L2rooIgf6f///+znygBWHiWdEssFoA88+IElW3lT4VExP/7cGQKAAIHWFv5ITxARGrbrTAleMidR4vnmEzYzIZwtPYYEqh3qTyPHsiQKqX5wsiyspOyr///vf/q9v0m//////b//z0QVhw0fVBYhccG7lyWWyiQNtgBaAIPgkHheD5wS0I/iLh88fMNgdgNv/wJdn/+rKLu7amVrvU+Z/tlb7t9zfv///////5LsdBABSn6HQUAzWKeIZ2f/XcBHH1TBcR1rikY7DsP9mYyErDKW7VuXKvhjstDiGfCr17otVRGT/r+n35KNdRH/////////+pFEA4y/9rKPfXbfgcS2gEOM/QpMx4SEo6J8DNubwqbltoxjv0VhH5cyZUPyx+r6O3BnZTSR///89yKKgWHqIZmf/3bAr+BoyG2qkN4cyF5KFXqMeZbNyPLSvEhBDJylqUvuCkzHVv/+3JkFYAChFdheekrVifhfB0wAmGKTWF5p5jtEKQFsDz3jC59c3XqjBM1lS+nplayX6neqNRaJ0Rz/9l//////9D1HBP6lD4+ZTbfDYABwIAAVTm7wXEogobaEkJJ1FudQ7m//8rAedNPcWNn/+ssswtb/pJba7IgswCJRkJ/RWJFKmeqlAcKdGJF6kTMqs2HotOYa8geRqnvuru33nGECVz+cfOWjoz/+7VRqok9eZ//v//////QzQdCzHPzjQASA3SglZmeWdQAojQAKh8W6DEQlEMWJmXRzjiKkFWWiBbv/6//oQM/nDqWyyYvX62uWtRtCXceOgYwR2URni1uLExSGiivnvczFyOqzFEjmWYvvv3QWRv/17//bub5ev/9yK////T//qm5WSYahM38kRxi+MQli+nFCv/7cGQmgBJvWV5pIm12J+E8Lz2IQYoVYYfmILFYl4Rs9MYwAhqPEREM4AABQwAZQDEBKMZjE1Q1Al5XyYLQgVlmSxH///+FH//1PR+pWd5h1dl312oFIBOLzSQMHk5uNRYLMkUkH28u91JcTDd3iyfckjLmuG/7tr2+2B4xuKn/9VJILsnVDu9CGaTX/////////toZ/hMSI4cyLsMgtyOMAcAA+BUYmJNBq4LyeyygomkhZOFq/yv/////////4qARE+o7f/7SWySQAuOc4VEhrg4F4J0N03W9TqI3fBiXQ6FbiDp7OrRQ4cZ5uWb/l/ujwbKZhkJyWkDFy6lSkKsFQsFt0Elgv///WLLFT1LxO0GAkGgAAAG9KiURxGwkcfQxQs9KCzwqIgZdP4ycf/////////+LBwD/+3JkOoAydCHe6C8YdCgg+pdl6QKKIWV7pgxREJ8FqmGXpFCg0Zf7pZZa5IAt22oYRDmEwHScbH5OKEB45VqjsbJFAMIgpEteKpdhVR/IEZR9VHbpcnCNzhzPtk3hm6roxQrI2ur+i//////7aglGEB+txdnGKA9lJr1AhZDV2ROUEZCDUR7HGARVeu310Wql1Sc//+K/////////85WW/fa221yQAuLDajLRgVz1KWQzEThKJw+HJoscocnNd2yIEkNmDLN1S9b2XUggKp8v+OMv70spDKX/Y62/fMb//////7UUFD34WHx7jAAAoAAQME2vlBD6UeEtuVvzv6/vf+3/6BkBYlDRo5///////1FybdrZHLpYwBfqSXRs8ORBOBEZMojNBf5FR+vUZZeikOFiEX4UQmday//7cGRNgBJhWF9phiwkJmUa92AHeomJY3emBPLQlpAwNPYINgPgJi5rnHLPa6OpzTftWcz//To3///////+tlOVyPxWEQIlHd33/wFAzHEP8aCSBM+YCQqHp1G4wcO/0t/+3X///1cCCjkATPJKSt+tst/llACVBbpx6aJgMEspuk6Bg8RrHNSWvYmzXm6Na52jiuoqruuPn+YFgTHpS0dEJlfS//b9u0jspP0qlf//////9XFH2qUhQAI2zpygcABMEIoeg2LmhkPZ6TH+FqCkU1u223////1QBAmRaFYou7d3+t1tAA9Gl1jozfSl8/Ph3SGjyPoUlRjxZ9lxM6f2ektUVo44WCB2Mo2+8aw8zLfUXDBt/9c9sfojNZM59P7/7///////2mEBHD/pCgwvWa3bgWBnNNb/+3JkZYIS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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//twZHUP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cmR0j/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//twZHUP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cmR0j/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",pd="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rb/7v8Jfxc9///8qLqsRCsy61OSA/K+lKJqjeUo3C+GGXdVN7BTUKVhiyKVsq5S6pbHq45XDMVtcrjAwuiuf/1hAdpthmTuuDHmZU/jKyPcq2r2tIV4zfy93q9P9f///O6PHezlpfoelHCiDIOKDclsilABAYBVyAw+AUHwqgI7GrCiQvUtL/IulDLO//t/o///8UihpL2+901lTkYG/bLktsJdx1m21I0mxfCFIvx25UnNJJFTB0CajDPvPNvGd9+61CX18d///ky4Onu9qW9M7qURpio6uZ0UWrVbXlfQk4xFf/7Sf////95pwb//b52BFkjI7xEvEO4oYAAAtiGtphikmiPEiCYIQwnu6hM41bFL/+3BkyAADFmDb+YI88iYhW48xhgkMTYN754xXEJ4IbnT0jCpN25J/9////kBCntqvqi4fft2sASEawlF6Zoubxjxx1i6ODUrlDHTqgUzKuGLY+zaJlu5okehtWrHHZiyNr54++eQIiP1d18NNkqd13FI7O6LP3++c2x7Ke//6dv////mS7KcWEoeDBdD2Z50fMn5ehcebwJniJdYdzukXzNMk4HEchPmEliroJO5IJYHhght//6QTEaoXp4u5mH/6lqAYxxceLaNNxjiThEHgUBQbHI8ORVIEU48h1OY364MrYh8hqjQ0a9/bojDBK/qo+YYa7JRJg7NeyI/+va60Rmf/3///7f/RSWo+Jio+cxWcx9Qcr1ICgsO9YJVEeXZgAAAAz1gTAkBZEdTVHJBgFHqgGr+7ODwD//tyZMkAMvVfXmnmFGYopAxfPGJnzTF/b+eg8ciFhXD48ZlO//+MJP5C4kiYh3dW2slsC1zPu2GPOOChlgi9l+RGD4PAsF5ZBYdD7KerJehop7uw00kY5taXFrV9X9Ry1yC8fDt6h3DC7WSdXglIxVL37bIh6FuVkt/lrT8pf////ZEKVbXUGere64fSRVM29+9gEAQABBPx2XoJXDZIJJZZJwYjclhS4QKxAFm3fz7Wf/hAVuWuOMm5uXhf8ndALq8eKED1FwTSwmkYrlpUnJGiojTAiYesA8zohYCfucVnSByRS2jfqUFDkS778gNAWipzKq1T1OU2eanRNWW7qyXMz2X+5v///f//5o8TFrucZICk8dFzoatxsEsLrbdl221oAQAPgFiWDg4AsiE8RygSh+bQ0CxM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/JRSLSA1ISRWlf7Z/gRn/h/bd1iLn07v//LrE5GDql9LhkUiwOpGHWWBBtDWZ8KIFwXCUzOxAPD3k42Ih+1bExtDCEzVphjf6R+/9ek5TWOKkY4chcrmJWY1X/c/b//6p////913tp/3TYnk4w0XoN2SywWBAoAaBsSwrUIS8qMY8cyb2enVU5zKZ/sc7MVcyu6f//Dhxjv/b9XQAZJbvt7rJJW4224AQB+fu6P/+3Jk0oADEV3eaeZURidha9w8yUGLNXl7piBR2KuE8XzEmI7AkDiOUUQ5jsWQKiKkJeSwt4spQbG8GEO1UqNIExgFofnon1c1PGCR7NHVlZnznPhWItwUyILpK1wRNN3xmOdbqPCakSHWt9jisLthisVsx6MTA91EjRfiF4md4zD/+Pj53/G8tryX8mpf////////////jP/+deBl1Lnz28SfX+Lr8S+JHDElKa/7uW9/eD4V4oASozMzu7NCq2lzlbjgJAKe0jdFgio0xpmkUSriPx9Lo10fEL6yMSHngzVkU8SAEoBaD16xjGKfbuPaVrisaXr/96kiYj5QsNk22JUpHT62t5XDk63W16nI7fus72+pvOYmjo+eWEhZNMRA4HK/y3TR2f/61QAEEIEAMAAAAAukG3eOsf/7cGTWgALMXt5tPUAGLGQbnaYIAJRpk2+4x4AR0JevPx7wAmd40iK+URcviyTg534oUR0PYuX/GNFKhkIXKNbV/Djw/UZAS8ZYbv/4rUhw5xPEOIkM7//iziJFEhxBjNIojm///lEgpKF1IY0mh0jtLgC4T///wMiaAwQ8CAIAYkOaKHAyz0DFoAWPAYQqWxmRatJT7mJi1bAAjDggEAgDAIGAgAAAAWBDlUnw3AlFSsUkON0cAcF34DIqhe/hOHoXQt/4rE4iSEk/8F4QIskJy//iwRD4Xzl//zSUQQqkAipEd///0OnHLN///8hDuVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3JkkgAEJ1vPzkKAAlaqCr3IKAAAAAGkHAAAIAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==";var Cc=.25,rx=5,fe=null,Ts=null,Pr=null,_n=null,wn=null,Ui=null,qr=null,Rs=null,md=0,Fi=0,Ic=!1,Yo=6.5,ws=null,Ke={on:!0,count:0},ax=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},gd=i=>new Promise((t,e)=>fe.decodeAudioData(ax(i),t,e));function Cs(){try{if(!fe){fe=new(window.AudioContext||window.webkitAudioContext),Ts=fe.createGain(),Ts.gain.value=.9;let i=fe.createDynamicsCompressor();Ts.connect(i),i.connect(fe.destination),Promise.all([gd(fd),gd(pd)]).then(([t,e])=>{Pr=t,wn=fe.createGain(),wn.gain.value=0,Ui=fe.createBiquadFilter(),Ui.type="lowpass",Ui.frequency.value=900,_n=fe.createBufferSource(),_n.buffer=e,_n.loop=!0,_n.loopStart=Cc,_n.loopEnd=Cc+rx,_n.connect(Ui),Ui.connect(wn),wn.connect(Ts),_n.start(0,Cc),qr&&performance.now()-qr.at<700&&Jo(qr.pos),qr=null}).catch(()=>{})}fe.state==="suspended"&&fe.resume()}catch{fe=null}}function Jo(i=.5,t=1){if(!Ke.on||!fe)return;if(!Pr){qr={pos:i,at:performance.now()};return}let e=fe.currentTime,n=fe.createBufferSource(),s=fe.createGain(),r=fe.createStereoPanner?fe.createStereoPanner():fe.createGain();Ke.count++,Yo=0,Rs&&(Rs.gain.cancelScheduledValues(e),Rs.gain.setTargetAtTime(0,e,.18)),n.buffer=Pr,n.playbackRate.value=.94+.14*Math.max(0,Math.min(1,i)),s.gain.value=t,r.pan&&(r.pan.value=Math.max(-.5,Math.min(.5,i-.5))),n.connect(s),s.connect(r),r.connect(Ts),n.start(e),Rs=s}function Ad(i,t=.5){Jo(i,t)}function xd(i,t){if(!Ke.on||!_n)return;let e=fe.currentTime,n=Math.min(1,t/7);Ke.count++,wn.gain.cancelScheduledValues(e),wn.gain.setTargetAtTime(.25+.75*n,e,.09),Ui.frequency.setTargetAtTime(700+12e3*n*n+1800*n,e,.12),_n.playbackRate.setTargetAtTime(.86+.34*n,e,.15),Ic=!0,clearTimeout(md),md=setTimeout(vd,140)}function vd(){if(Ic=!1,wn){let i=fe.currentTime;wn.gain.cancelScheduledValues(i),wn.gain.setTargetAtTime(Fi*ox,i,.35),Ui.frequency.setTargetAtTime(700,i,.4),_n.playbackRate.setTargetAtTime(.86,i,.5)}}var ox=.2,lx=7.93;function yd(i,t){if(!_n)return;let e=Ke.on?Math.round(i*20)/20:0,n=fe.currentTime;if(e!==Fi&&(Fi=e,Ic||vd(),ws&&ws.gain.setTargetAtTime(Fi*.5,n,.3),!Ke.on&&Rs&&Rs.gain.setTargetAtTime(0,n,.1)),!Fi||(Yo+=t)<lx)return;Yo=0;let s=fe.createBufferSource();ws=fe.createGain(),ws.gain.value=Fi*.5,s.buffer=Pr,s.connect(ws),ws.connect(Ts),s.start(n)}var cx=()=>({state:fe&&fe.state,ready:!!Pr,hum:wn&&+wn.gain.value.toFixed(3),base:Fi,clock:+Yo.toFixed(1)});document.addEventListener("visibilitychange",()=>{fe&&(document.hidden?fe.suspend():Ke.on&&fe.resume())});Ke.meter=cx;var hi=`
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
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
`,hx=`
vec3 tint(vec3 p){float a=atan(p.y,p.x);vec3 c=vec3(.95,.25,.95);
 c=mix(c,vec3(1.,.45,.13),smoothstep(1.05,.15,abs(a-1.9)));
 c=mix(c,vec3(.42,.16,1.),smoothstep(1.3,.1,min(abs(a-3.3),abs(a+2.98))));
 c=mix(c,vec3(.12,.9,.82),smoothstep(.85,.1,abs(a+.42)));
 c=mix(c,vec3(.45,.35,1.),smoothstep(.6,0.,abs(a-.75)));return c*c;}
`,qc=`varying vec3 vN,vP;varying vec2 vU;attribute vec2 q;attribute vec3 aC;attribute vec4 aR;uniform float born;
vec3 spinV(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec3 n=mat3(modelMatrix)*normal;vU=q;
 if(born<1.){float k=clamp((born*1.5-aR.w*.5),0.,1.),e=1.-k;e=e*e*e;vec3 c=(modelMatrix*vec4(aC,1.)).xyz,ax=normalize(aR.xyz+vec3(.001,.002,.003));
  vec3 o=spinV((w.xyz-c)*(1.-.35*e),ax,e*7.);n=spinV(n,ax,e*7.);
  vec3 far=normalize(vec3(c.xy,0.)+aR.xyz*1.3)*(4.5+3.5*abs(aR.y))+vec3(0.,0.,aR.z*3.);
  c=spinV(c+far*e,vec3(0.,0.,1.),e*1.5);w=vec4(c+o,1.);}
 vN=normalize(n);gl_Position=projectionMatrix*viewMatrix*w;}`;function Qo(i,t,e,n,s){let r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=i.index.array,l=i.attributes.position.array,c=t+1,h=l.length/3/c-1,d=[];for(let b=0;b<e*n;b++)d.push([a()*.9+.05,a()*.9+.05]);let u=Object.keys(i.attributes),f={},A=new Map,y=new Uint32Array(o.length),g=new Float32Array(e*n*4),p=[];for(let b of u)f[b]=[];for(let b=0;b<o.length;b+=3){let m=0,E=0;for(let D=0;D<3;D++)m+=Math.floor(o[b+D]/c),E+=o[b+D]%c;m=m/3/h*e,E=E/3/t*n;let P=Math.floor(m),C=Math.floor(E),q=1e9,F=0;for(let D=-1;D<2;D++)for(let N=-1;N<2;N++){let G=P+D,Q=C+N,O=s?(G+e)%e:Math.max(0,Math.min(e-1,G)),tt=(Q+n)%n;if(!s&&O!==G)continue;let W=d[O*n+tt],j=(G+W[0]-m)**2+(Q+W[1]-E)**2;j<q&&(q=j,F=O*n+tt)}for(let D=0;D<3;D++){let N=o[b+D],G=F*1e6+N,Q=A.get(G);if(Q===void 0){Q=p.length,A.set(G,Q),p.push(F);for(let O of u){let tt=i.attributes[O],W=tt.itemSize;for(let j=0;j<W;j++)f[O].push(tt.array[N*W+j])}for(let O=0;O<3;O++)g[F*4+O]+=l[N*3+O];g[F*4+3]++}y[b+D]=Q}}let v=new Be,_=new Float32Array(p.length*3),S=new Float32Array(p.length*4),w=d.map(()=>[a()*2-1,a()*2-1,a()*2-1,a()]);p.forEach((b,m)=>{for(let E=0;E<3;E++)_[m*3+E]=g[b*4+E]/g[b*4+3];for(let E=0;E<4;E++)S[m*4+E]=w[b][E]});for(let b of u)v.setAttribute(b,new xe(f[b],i.attributes[b].itemSize));return v.setAttribute("aC",new Ee(_,3)),v.setAttribute("aR",new Ee(S,4)),v.setIndex(new Ee(y,1)),i.dispose(),v}var ux=`precision highp float;varying vec3 vN,vP;varying vec2 vU;uniform float side,back,flare,time;uniform vec3 eye;uniform sampler2D film;vec3 shot(vec2 p){return pow(texture2D(film,vec2(.4964+p.x*.16345,.511+p.y*.1628)).rgb,vec3(2.2));}${hi}${hx}
void main(){ if((vP.z)*side<0.)discard; vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 float f=1.-abs(dot(n,v)),F=.05+.95*pow(f,4.);
 vec3 t=refract(v,normalize(n+.22*(vec3(n3(vP*1.6),n3(vP*1.6+7.),n3(vP*1.6+13.))-.5)),.69),r=reflect(v,n);
 vec2 ua=vec2(cos(vU.x*6.2832),sin(vU.x*6.2832)); float flow=n3(vec3(ua*1.5+4.,vU.y*1.2+vP.z*.8));
 vec3 T=tint(vP+vec3(flow-.5)*.9); float e=abs(vU.y),sg=vU.y<0.?-1.:1.;
 // what you see through the glass is the film's own picture, bent by the surface
 vec2 look=vP.xy*vec2(1.,.97)+t.xy*.32+n.xy*.16; look*=min(1.,2.75/max(length(look),.001));
 vec3 g=shot(look),g2=shot(vP.xy*.86-n.xy*.55+vec2(flow-.5)*.7);
 vec3 sheen=.5+.5*cos(6.283*(f*1.35+flow*.35+vec3(0.,.33,.67)));
 float w1=fract(n3(vec3(ua*1.35+9.+t.xy*.6,vU.y*1.1+t.z))*2.6+vU.y*.25),fold=pow(w1,3.)*smoothstep(1.,.955,w1);
 g=g*g*1.1+g*.45;vec3 c=g*1.35+g2*g2*.5+T*(.015+.4*fold)+room(r)*room(r)*F*.2+glint(r)*(.05+F*.6)+T*sheen*F*.7;
 c*=1.-.6*smoothstep(.6,.74,e)*smoothstep(.93,.86,e);
 c+=mix(T*2.,vec3(1.,.65,.65),.45)*smoothstep(.035,.0,abs(e-.93))*(.2+1.5*n3(vec3(ua*4.,vP.y)))*.7;
 float rim=smoothstep(.72,1.,f);c+=mix(T,vec3(1.,.8,.9),.35)*rim*.5;c+=mix(T*2.,vec3(1.,.7,.75),.5)*smoothstep(.035,.0,abs(e-.93))*(.25+1.6*n3(vec3(ua*4.,vP.y)))*.75;
 float d=length(vP);c+=vec3(.55,.75,1.)*flare*.4*exp(-d*d*.7)*(.35+.65*abs(dot(n,normalize(vP))));
 float a=mix(.72,.45,back)+.25*F;c*=mix(1.,.42,back);if(side<0.){c*=.6;}
 gl_FragColor=vec4(c,a);}`,dx=`precision highp float;varying vec3 vN,vP;uniform float flare,time;uniform vec3 eye;uniform mat3 spin;uniform sampler2D film;${hi}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);float k=abs(dot(n,v)),f=1.-k;
 vec3 t=refract(v,n,.72),r=reflect(v,n),q=spin*n;
 float w=n3(q*3.+time*.1); vec2 d=q.xy/max(length(q),1.)+vec2(w-.5,n3(q*3.+20.-time*.1)-.5)*.12; d*=min(1.,.93/max(length(d),.001));
 vec3 c=pow(texture2D(film,d*.5+.5).rgb,vec3(2.4))*1.6;
 c+=vec3(1.,.85,1.)*box(r,vec3(-.35,.8,.55),.88,.98)*.35+vec3(1.,.22,.04)*pow(f,3.)*smoothstep(.3,-.6,n.y)+vec3(.35,.15,1.)*pow(f,3.)*smoothstep(-.4,.5,n.y);
 // flare: white core with a bright bar, blue-white edge
 float bar=exp(-pow(dot(n.xy,normalize(vec2(.45,.9)))*3.2,2.));
 c+=flare*(vec3(.85,.7,1.)*(.18*k+1.3*bar*k)+vec3(.55,.85,1.)*2.6*pow(f,3.));
 c*=1.-.8*smoothstep(.42,.9,k);   // the middle is clear, so the 3F inside can be seen
 gl_FragColor=vec4(c,mix(.82,.96,f));}`,fx="varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",px=`precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float flare,back;${hi}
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
 c*=1.28+flare*.9;gl_FragColor=vec4(c*mix(1.,.5,back),mix(.86,.6,back));}`,Dc=[[[504,213],[1238,213],[1157,305],[421,305]],[[604,362],[790,362],[708,454],[519,454]],[[799,378],[857,474.5],[723,633.5],[342,633.5],[431,536.5],[684,536.5],[742,472]],[[838.5,362],[1158,362],[1079,454],[893.5,454]],[[905.5,474],[1029,474],[873,655.5],[824.5,570]]],mx=`precision highp float;varying vec3 vN,vP;uniform vec3 eye;${hi}
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));vec3 v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;float f=1.-abs(dot(n,v));vec3 r=reflect(v,n);
 vec3 c=vec3(.75,.5,.85)*(.1+.5*pow(f,2.))+room(r)*.3+vec3(1.,.8,.95)*smoothstep(.5,.95,n3(n*3.+vP*.4))*.8;gl_FragColor=vec4(c,.8);}`,gx="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";function Pc(i,t,e,n,s=900,r=32){let a=[],o=[],l=[],c=[],h=new U(0,0,1);for(let A=0;A<=s;A++){let y=A/s*Math.PI*2,g=i(y),p=i(y+.004).sub(i(y-.004)).normalize(),v=new U().crossVectors(h,p).normalize(),_=new U().crossVectors(p,v).normalize(),S=n(y),w=Math.cos(S),b=Math.sin(S),m=_.clone().multiplyScalar(w).addScaledVector(v,b),E=v.clone().multiplyScalar(w).addScaledVector(_,-b);for(let P=0;P<=r;P++){let C=P/r*Math.PI*2,q=N=>Math.sign(N)*Math.pow(Math.abs(N),.55),F=q(Math.cos(C))*t,D=q(Math.sin(C))*e*(1-.35*(1-Math.pow(Math.abs(Math.cos(C)),2)));if(a.push(g.x+m.x*F+E.x*D,g.y+m.y*F+E.y*D,g.z+m.z*F+E.z*D),o.push(A/s,F/t),A&&P){let N=A*(r+1)+P;l.push(N,N-1,N-r-2,N,N-r-2,N-r-1)}}}let d=new Be;d.setAttribute("position",new xe(a,3)),d.setAttribute("q",new xe(o,2)),d.setIndex(l),d.computeVertexNormals();let u=d.attributes.normal,f=(A,y)=>{let g=u.getX(A)+u.getX(y),p=u.getY(A)+u.getY(y),v=u.getZ(A)+u.getZ(y),_=Math.hypot(g,p,v)||1;u.setXYZ(A,g/_,p/_,v/_),u.setXYZ(y,g/_,p/_,v/_)};for(let A=0;A<=s;A++)f(A*(r+1),A*(r+1)+r);for(let A=0;A<=r;A++)f(A,s*(r+1)+A);return d}var V=null,Ax=i=>setTimeout(i,30);function Md(){let i=document.querySelector(".cc-hero"),t=i&&i.querySelector(".cc-hero__media");if(!t||V)return;if(Di.matches)return i.classList.add("no-3d");let e=document.createElement("canvas");e.className="cc-hero__3d";let n;try{n=new Ss({canvas:e,antialias:!1,powerPreference:"high-performance"})}catch{i.classList.add("no-3d");return}n.autoClear=!1,n.outputColorSpace=Pn;let s=document.createElement("style");s.textContent=`.cc-hero__3d{position:absolute;inset:0;z-index:-3;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .25s}.cc-hero.is-3d{background:#000!important}.cc-hero.is-3d .cc-hero__media{display:none}.cc-hero.is-3d .cc-hero__bottom{border-top-color:transparent}.cc-hero.is-3d .cc-hero__overlay{background:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.35) 40%,transparent 60%)}@media(min-width:1025px),(max-width:640px){.cc-hero.is-3d .cc-hero__overlay{background:none}}@media(max-width:640px){.cc-hero__3d{height:556px;bottom:auto}}.cc-hero__3d.is-on{opacity:1}.cc-hero.is-3d{touch-action:pan-y}.cc-hero.is-3d .cc-hero__video{display:none}.cc-hero.is-near{cursor:none}.cc-hero.is-3d .cc-hero__inner{pointer-events:none}.cc-hero.is-3d .cc-hero__inner :is(a,button,h1,p,.cc-hero__stats){pointer-events:auto}
    .cc-hero__tip,.cc-hero__badge,.cc-hero__label{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:2}
    .cc-hero__tip{width:46px;height:46px;margin:-23px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0 22%,rgba(214,196,255,.55) 42%,rgba(150,110,255,.12) 68%,transparent 72%);box-shadow:0 0 26px 6px rgba(190,160,255,.55)}
    .cc-hero__label{transform:translate(-50%,-50%);white-space:nowrap;padding:7px 15px;border-radius:99px;background:rgba(20,18,34,.62);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#f5f3ef;font:500 13px/1.3 Inter,sans-serif;transition:opacity .7s}.cc-hero__label.is-on{opacity:1}
    .cc-hero__badge{display:grid;place-items:center;width:78px;height:78px;margin:-39px;border-radius:50%;background:rgba(14,12,26,.55);border:1px solid rgba(255,255,255,.5);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);color:#fff;font:600 13px Inter,sans-serif;transition:opacity .25s}.cc-hero__badge.is-on{opacity:1}
    @media(max-width:640px){.cc-hero.is-3d .cc-hero__inner{padding-top:420px}}.cc-hero.is-drag,.cc-hero.is-drag *{cursor:none!important;user-select:none;-webkit-user-select:none}.cc-hero.no-badge.is-near{cursor:grab}.cc-hero.no-badge.is-drag,.cc-hero.no-badge.is-drag *{cursor:grabbing!important}`,document.head.append(s);let r=t.querySelector("video");r&&(r.pause(),r.removeAttribute("data-src"),r.removeAttribute("autoplay")),t.after(e),i.classList.add("is-3d");let a=i.querySelector(".cc-hero__controls"),o=a&&a.querySelector("button");if(o){let H=a.cloneNode(!1),R=o.cloneNode(!1);a.style.display="none",H.hidden=!1,H.classList.add("is-3d-controls"),R.removeAttribute("id"),R.textContent="Pause",R.addEventListener("click",()=>{V.paused=!V.paused,R.textContent=V.paused?"Play":"Pause"}),H.append(R);let vt=R.cloneNode(!1);vt.textContent="Sound on",vt.setAttribute("aria-pressed","true"),vt.addEventListener("click",()=>{Ke.on=!Ke.on,vt.textContent=Ke.on?"Sound on":"Sound off",vt.setAttribute("aria-pressed",String(Ke.on)),Ke.on&&(Cs(),Ad(.5,.6))}),H.append(vt),a.after(H)}let l=new qe(26,16/9,1,60);l.position.set(0,.1,13);let c={value:l.position},h=2,d=(H,R)=>{let vt=new _i().load((window.HERO_TEX||{})[R]||H,()=>h--,void 0,()=>h--);return vt.minFilter=Qn,vt.anisotropy=8,{value:vt}},u=d("/static/Assets/Images/Chromatic/chromatic-knot.webp?v=1","film"),f=d("/static/Assets/Images/Chromatic/chromatic-orb.webp?v=2","orb"),A={value:0},y={born:A,flare:{value:0},time:{value:0},eye:c},g=new Mn,p=new Ne,v=new Ne,_=new Ne,S=new Ne,w=new Ne;g.add(p),p.add(v,_,S,w);let b={transparent:!0,blending:As,blendSrc:xs,blendDst:Ii},m=H=>{let R=new hs(H.map(vt=>new U(...vt)),!0,"centripetal");return R.arcLengthDivisions=900,vt=>R.getPointAt((vt/(Math.PI*2)%1+1)%1)},E=Pc(m([[.1,2.42,0],[.85,1.75,.15],[1.7,.4,.3],[2.4,-.85,.35],[2.5,-1.75,.35],[1.75,-2.02,.5],[.6,-1.5,.6],[-.5,-1.12,.25],[-1.2,-.35,-.4],[-1.12,.75,-.55],[-.72,1.85,-.3]]),.4,.085,H=>1+.42*Math.sin(2*H+2.4)),P=Pc(m([[-.25,1.22,.75],[-1.35,.72,.65],[-2.35,-.05,.45],[-2.82,-.95,.15],[-2.25,-1.62,-.05],[-.9,-1.75,-.2],[.5,-1.72,-.4],[1.5,-1.3,-.7],[1.6,-.2,-1.05],[1.15,.8,-.85],[.5,1.32,-.1]]),.37,.08,H=>.85+.5*Math.sin(2*H+.6)),C=Pc(H=>{let R=2.3+.14*Math.cos(3*H+.4);return new U(R*Math.cos(H),R*Math.sin(H),.2*Math.sin(3*H))},.2,.05,H=>.35+.5*Math.sin(2*H),640,24);_.rotation.order="ZXY";for(let[H,R]of[[Qo(E,32,22,3,!0),v],[Qo(P,32,20,3,!0),w],[Qo(C,24,18,2,!0),_]])for(let vt of[-1,1])for(let Ct of[1,0]){let Pt=new ve(H,new we({vertexShader:qc,fragmentShader:ux,side:Ct?Te:je,depthWrite:!Ct,uniforms:{...y,film:u,side:{value:vt},back:{value:Ct}},...b}));Pt.renderOrder=(vt<0?0:10)+(Ct?0:1),Pt.frustumCulled=!1,R.add(Pt)}let q={value:new Yt},F=new ve(Qo(new fr(.98,128,96),128,6,9,!1),new we({vertexShader:qc,fragmentShader:dx,uniforms:{...y,spin:q,film:f},...b}));F.renderOrder=5,g.add(F);let D=new bi(Dc.map(H=>new ii(H.map(([R,vt])=>new ot((R-790)/900,(434-vt)/900)))),{depth:.1,bevelEnabled:!0,bevelThickness:.045,bevelSize:.026,bevelOffset:-.026,bevelSegments:1,steps:1});D.translate(0,0,-.05),D.computeVertexNormals();let N=new Ne;g.add(N);for(let H of[1,0]){let R=new ve(D,new we({vertexShader:fx,fragmentShader:px,side:H?Te:je,depthWrite:!H,uniforms:{...y,back:{value:H}},...b}));R.renderOrder=7-H,R.frustumCulled=!1,H&&(R.onBeforeRender=()=>n.clearDepth()),N.add(R)}let G=new dr(1,0),Q=new we({vertexShader:qc,fragmentShader:mx,uniforms:{...y,born:{value:1}},side:2,...b}),O=[],tt=7,W=()=>(tt=tt*16807%2147483647)/2147483647;for(let[H,R,vt,Ct]of[[2.75,1.65,.8,.4],[-2.45,1.4,.4,.3],[-3,.35,-.3,.2],[3.55,-1.35,.2,.19],[.55,-2.45,1.2,.34],[-1.6,-2.2,-2,.2],[1.8,2.3,-2.2,.22],[-1.2,2.2,-2.4,.2],[2.6,-.2,-2.8,.24],[-2.6,-.9,2.2,.18]]){let Pt=new ve(G,Q);Pt.scale.set(Ct*.42,Ct,Ct*.36),Pt.rotation.set(W()*6,W()*6,-.7+W()),Pt.renderOrder=vt<0?2:12,Pt.userData={h:new U(H,R,vt),w:.2+W()*.5,o:W()*6},O.push(Pt),S.add(Pt)}let j={type:tn,depthBuffer:!1},dt=new Pe(4,4,{type:tn,samples:4}),_t=new Pe(4,4,j),Ht=new Pe(4,4,j),J=new Pe(4,4,j),ft=new Pe(4,4,j),It=new Mn,Ot=new ve(new Sn(2,2)),xt=new wi;Ot.frustumCulled=!1,It.add(Ot);let zt=(H,R)=>new we({vertexShader:gx,fragmentShader:"precision highp float;varying vec2 u;"+H,uniforms:R,depthTest:!1,depthWrite:!1}),pe=zt("uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u)*.204;c+=(texture2D(t,u+d*1.407)+texture2D(t,u-d*1.407))*.304;c+=(texture2D(t,u+d*3.294)+texture2D(t,u-d*3.294))*.094;gl_FragColor=vec4(min(c.rgb,vec3(6.)),1.);}",{t:{value:null},d:{value:new ot}}),Vt=zt(`uniform sampler2D a,b,c;uniform vec4 m;uniform vec2 ctr;uniform float flare,ring,asp;uniform vec2 px;
   vec3 T(vec2 o){vec3 c=texture2D(a,u+o*px).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec3 k=(T(vec2(.125,.375))+T(vec2(-.375,.125))+T(vec2(-.125,-.375))+T(vec2(.375,-.125)))*.25,wd=(T(vec2(1.1,0.))+T(vec2(-1.1,0.))+T(vec2(0.,1.1))+T(vec2(0.,-1.1)))*.25;
   k=clamp(k+(k-wd)*.45,0.,.93);vec3 s=k/(1.-max(k.r,max(k.g,k.b)))+texture2D(b,u).rgb*.08+texture2D(c,u).rgb*.035;
   vec2 p=(u-ctr)*vec2(asp,1.);float r=length(p);
   s+=vec3(.12,.2,1.)*flare*(exp(-abs(p.y)*90.)*exp(-abs(p.x)*2.2)*.35+exp(-r*7.)*.07);
   s+=vec3(.45,.55,1.)*exp(-pow((r-ring*1.1)*22.,2.))*.35*smoothstep(1.,.05,ring)*step(.001,ring);
   // soft pool of light underneath, with no edge anywhere
   float dy=(m.x-m.y*.12-u.y)/m.y; vec3 q=vec3(0.);for(int i=-3;i<=3;i++){q+=texture2D(c,vec2(u.x,m.x+m.y*(.35+float(i)*.09))).rgb;}
   s+=q/7.*.05*exp(-dy*dy*22.)*exp(-pow((u.x-ctr.x)*asp/m.y,2.)*.9);
   s*=.46;s=clamp(s*(2.51*s+.03)/(s*(2.43*s+.59)+.14),0.,1.);s=pow(s,vec3(1./2.2));s*=smoothstep(0.,.2,u.y);
   s=max(s-.012,0.)/.988;   // true black around the shape
   gl_FragColor=vec4(s+(h(u*917.)-.5)/255.,1.);}`,{a:{value:dt.texture},b:{value:Ht.texture},c:{value:ft.texture},m:{value:new me},ctr:{value:new ot},flare:y.flare,ring:{value:0},asp:{value:1},px:{value:new ot}}),Kt=(H,R)=>{Ot.material=H,n.setRenderTarget(R),n.render(It,xt)},se=(H,R)=>{let vt=document.createElement("div");return vt.className=H,vt.textContent=R,vt.setAttribute("aria-hidden","true"),i.append(vt),vt},et=se("cc-hero__tip",""),ct=se("cc-hero__label","Drag to turn \xB7 Tap to light up"),at=se("cc-hero__badge","Drag"),Rt=(H,R,vt,Ct)=>{H.style.transform=`translate3d(${R}px,${vt}px,0) scale(${Ct})`},lt=(H,R,vt)=>(vt=Math.max(0,Math.min(1,(vt-H)/(R-H))),vt*vt*(3-2*vt)),Tt={shows:[.7],from:0,t:-1,prev:0,tapped:!1,done:!1,stop(){Tt.done||(Tt.done=!0,Tt.t=-1,et.style.transition="opacity .25s",et.style.opacity=0,ct.classList.remove("is-on"))},step(H){if(Tt.done||!V.px)return;if(Tt.from&&V.time-Tt.from>5)return Tt.stop();let[R,vt,Ct]=V.px;if(Tt.t<0)if(Tt.shows.length&&V.time>Tt.shows[0]&&V.open<.1)Tt.shows.shift(),Tt.from=V.time,Tt.t=0,Tt.prev=0,Tt.tapped=!1,ct.classList.add("is-on");else return;Tt.t+=H;let Pt=Tt.t,nt=lt(.5,1.75,Pt),ae=lt(1.95,2.5,Pt),Mt=R+Ct*(-.42+.95*nt-.5*ae),kt=vt+Ct*(.12-.14*Math.sin(nt*3.14)-.1*ae),T=lt(2.6,2.75,Pt)*(1-lt(2.8,3,Pt));V.yaw+=(nt-Tt.prev)*1.5,Tt.prev=nt,et.style.opacity=lt(0,.4,Pt)*(1-lt(3.1,3.7,Pt)),Rt(et,Mt,kt,1-.3*T-.12*lt(.35,.5,Pt)*(1-lt(1.75,1.95,Pt))),Pt>2.78&&!Tt.tapped&&(Tt.tapped=!0,V.target=1.5,V.ring=.02,V.next=V.time+9),Pt>3.8&&(Tt.t=-1)}};addEventListener("pointerup",Cs,{passive:!0}),addEventListener("keydown",Cs,{once:!0}),V={hero:i,media:t,cv:e,hint:Tt,chime:Ke,bx:0,by:0,bk:1,R:n,w:0,h:0,q:2,yaw:0,pitch:0,vy:0,vx:0,mx:0,my:0,tx:0,ty:0,open:0,flare:0,target:0,ring:0,next:9,time:0,born:0,wait:0,gy:0,drag:null,on:!0,paused:!1,ctr:Vt.uniforms.ctr.value,size(){let H=e.clientWidth,R=e.clientHeight,vt=Math.min(devicePixelRatio||1,V.q,Math.sqrt(37e5/Math.max(1,e.clientWidth*e.clientHeight))),Ct=innerWidth;if(!H||!R||V.w===H*vt&&V.h===R*vt&&V.at===V.q)return;V.w=H*vt,V.h=R*vt,V.at=V.q;let Pt=Math.round(H*vt),nt=Math.round(R*vt);n.setPixelRatio(1),n.setSize(Pt,nt,!1);let ae=V.q>=2?Math.min(2,Math.max(1,Math.sqrt(62e5/(Pt*nt)))):V.q>1.4?Math.min(1.35,Math.max(1,Math.sqrt(4e6/(Pt*nt)))):1;dt.setSize(Math.round(Pt*ae),Math.round(nt*ae)),Vt.uniforms.px.value.set(1/Pt,1/nt);let Mt=Math.ceil(Pt/4),kt=Math.ceil(nt/4);_t.setSize(Mt,kt),Ht.setSize(Mt,kt),J.setSize(Mt>>2,kt>>2),ft.setSize(Mt>>2,kt>>2);let[T,x,B]=Ct<=640?[H*.5,240,Math.min(H*.41,160)]:Ct<=1024?[H*.7,R*.46,Math.min(H*.33,R*.36)]:[H*.715,R*.48,Math.min(R*.4,H*.245)],it=B/335,$=1280*it,ut=720*it;l.aspect=16/9,l.setViewOffset($,ut,$/2-T,ut/2-x,H,R),V.ctr.set(T/H,1-x/R),Vt.uniforms.asp.value=H/R,Vt.uniforms.m.value.set(1-(x+B*.84)/R,B/R,0,0),V.px=[T,x,B],ct.style.left=T+"px",ct.style.top=Math.min(x+B*(Ct<=640?1:1.02),R-24)+"px",ct.style.transform=""},frame(H){let R=i.getBoundingClientRect();if(yd(V.paused||document.hidden?0:Math.max(0,Math.min(1,R.bottom/(R.height*.6)-.25)),H),R.bottom<0||R.top>innerHeight||document.hidden||(V.size(),!V.w)||V.born===0&&h>0&&(V.wait+=H)<2.5)return 0;let vt=V.paused?0:1;V.born<1&&vt&&(V.born=Math.min(1,V.born+H/2.6),V.born===1&&(V.time=0,V.next=9,V.target=1.7,V.ring=.02)),A.value=V.born;let Ct=1-V.born,Pt=1-lt(.55,.95,V.born);V.born===1?V.time+=H*vt:V.time=-Ct*2.6;let nt=x=>1-Math.exp(-H*x);vt&&V.born===1&&Tt.step(H),V.bk+=((V.drag?.72:1)-V.bk)*nt(12),V.cur&&(V.bx+=(V.cur[0]-V.bx)*nt(22),V.by+=(V.cur[1]-V.by)*nt(22),Rt(at,V.bx,V.by,V.bk)),V.drag||(V.yaw+=(V.vy+.32*vt)*H,V.pitch+=V.vx*H,V.vy*=Math.exp(-H*1.6),V.vx*=Math.exp(-H*1.6),V.pitch+=(0-V.pitch)*nt(1.1)),V.mx+=(V.tx-V.mx)*nt(5),V.my+=(V.ty-V.my)*nt(5);let ae=Math.max(0,Math.min(1,-R.top/(i.clientHeight*.7)));V.open+=(ae*ae*(3-2*ae)-V.open)*nt(7);let Mt=V.open;if(vt&&V.born===1&&V.time>V.next&&(V.next=V.time+9,V.target=Math.max(V.target,.6)),V.target*=Math.exp(-H*1.5),V.flare+=(V.target-V.flare)*nt(9),y.flare.value=V.flare,y.time.value=V.time,V.ring>0&&(V.ring=V.ring>1?0:V.ring+H*.85),Vt.uniforms.ring.value=V.ring,p.rotation.set(V.pitch+V.my*.3+Math.sin(V.time*.5)*.04,V.yaw+V.mx*.45-Ct*Ct*1.4,0),p.position.y=.07+Math.sin(V.time*.8)*.05,p.scale.setScalar(.95-Mt*.2),F.position.y=p.position.y,v.rotation.set(Mt*.9,0,-Mt*.5),v.scale.setScalar(1+Mt*.42),w.rotation.set(-Mt*.7,Mt*.8,Mt*.6),w.scale.setScalar(1+Mt*.3),_.rotation.set(-1.17-Mt*.7,Mt*.6,.42+Math.sin(V.time*.35)*.06-Mt*1.3),_.scale.setScalar(1+Mt*.12),S.scale.setScalar(1+Mt*.5),!V.drag){V.gy+=V.vy*H;let x=Math.round(V.gy/(Math.PI*2))*Math.PI*2;Math.abs(V.vy)<1.5&&(V.gy+=(x-V.gy)*nt(1.6))}N.position.copy(F.position),N.rotation.set(V.pitch*.8+V.my*.2+Math.sin(V.time*.7)*.1,V.gy+Math.sin(V.time*.55)*.5+V.mx*.3,0),N.scale.setScalar(Math.max(.001,1.6*(1-Pt)*(1+V.flare*.05+Mt*.12))),N.visible=Pt<.999,N.rotation.y+=Pt*5,F.scale.setScalar(1+V.flare*.035+Mt*.12),q.value.setFromMatrix4(new he().makeRotationFromEuler(new sn(-V.pitch*.6,-V.yaw*.6,0)));for(let x of O){let B=x.userData;x.rotation.y+=H*B.w*vt,x.rotation.x+=H*B.w*.4*vt,x.position.copy(B.h),x.position.y+=Math.sin(V.time*B.w+B.o)*.12,x.position.multiplyScalar(1+Ct*Ct*Ct*3)}n.setRenderTarget(dt),n.setClearColor(0,1),n.clear(),n.render(g,l);let kt=pe.uniforms,T=(x,B,it,$)=>{kt.t.value=x.texture,kt.d.value.set(it/B.width,$/B.height),Kt(pe,B)};return T(dt,_t,.6,0),T(_t,Ht,0,1),T(Ht,J,.8,0),T(J,ft,0,1),T(ft,J,1.6,0),T(J,ft,0,1.6),Kt(Vt,null),e.classList.add("is-on"),1}},window.__hero=V,e.addEventListener("webglcontextlost",()=>{V.frame=()=>0,e.remove(),i.classList.remove("is-3d"),i.classList.add("no-3d")});let Ft=H=>H.target.closest("a,button,input,textarea,select"),jt=H=>{if(!V.px)return!1;let R=e.getBoundingClientRect();return Math.hypot(H.clientX-R.left-V.px[0],H.clientY-R.top-V.px[1])<V.px[2]*1.1};i.addEventListener("pointerdown",H=>{H.button||Ft(H)||!jt(H)||(V.drag={x:H.clientX,y:H.clientY,X:H.clientX,Y:H.clientY,t:H.timeStamp,id:H.pointerId},V.vy=V.vx=0,V.turn=0,H.pointerType==="mouse"&&Cs(),H.pointerType==="mouse"&&(H.preventDefault(),i.classList.add("is-drag")))}),addEventListener("pointermove",H=>{if(H.pointerType==="mouse"){V.tx=H.clientX/innerWidth*2-1,V.ty=H.clientY/innerHeight*2-1;let ae=!!V.drag||i.contains(H.target)&&!Ft(H)&&jt(H),Mt=i.getBoundingClientRect();V.cur=[H.clientX-Mt.left,H.clientY-Mt.top],ae&&!i.classList.contains("is-near")&&(V.bx=V.cur[0],V.by=V.cur[1]),i.classList.toggle("is-near",ae),ae&&!V.badge&&(V.badge=setTimeout(()=>{V.badge=-1,at.classList.remove("is-on"),i.classList.add("no-badge")},5e3)),at.classList.toggle("is-on",ae&&V.badge!==-1)}let R=V.drag;if(!R||R.id!==H.pointerId)return;let vt=3.2/V.px[2]/1.6,Ct=(H.clientX-R.x)*vt,Pt=(H.clientY-R.y)*vt,nt=Math.max((H.timeStamp-R.t)/1e3,.004);Tt.stop(),V.turn+=Math.abs(Ct)+Math.abs(Pt),V.turn>.05&&(V.turn=0,xd(.5+(H.clientX-e.getBoundingClientRect().left-V.px[0])/V.px[2]*.5,Math.hypot(Ct,Pt)/nt)),V.yaw+=Ct,V.gy+=Ct,V.pitch=Math.max(-1.1,Math.min(1.1,V.pitch+Pt*.7)),V.vy+=(Math.max(-9,Math.min(9,Ct/nt))-V.vy)*.4,V.vx+=(Pt*.7/nt-V.vx)*.3,R.x=H.clientX,R.y=H.clientY,R.t=H.timeStamp},{passive:!0});let ne=H=>{let R=V.drag;if(!(!R||R.id!==H.pointerId)&&(V.drag=null,i.classList.remove("is-drag"),H.timeStamp-R.t>90&&(V.vy=V.vx=0),H.type==="pointerup"&&Math.hypot(H.clientX-R.X,H.clientY-R.Y)<7)){V.target=1.7,V.ring=.02,V.next=V.time+9,Tt.stop(),Cs();let vt=.5+(H.clientX-e.getBoundingClientRect().left-V.px[0])/V.px[2]*.5;Ax(()=>Jo(vt))}};addEventListener("pointerup",ne),addEventListener("pointercancel",ne)}var Sd=i=>V?V.frame(i):0,Ed=i=>{V&&(V.q=Math.max(.7,Math.min(2,i)))};var ui=i=>Math.max(0,Math.min(1,i)),He=(i,t,e)=>(e=ui((e-i)/(t-i)),e*e*(3-2*e)),xx="vec3(.0667,.0667,.0941)",Lc=Math.PI/180,di=Math.PI/8,Nc=[[0,90,.4],[0,52,.616],[di,68,.52],[di/2,45,.722],[di/2,0,.985],[0,-47,.682],[di/2,-50,.672]].map(([i,t,e])=>[Math.cos(t*Lc)*Math.cos(i),Math.sin(t*Lc),Math.cos(t*Lc)*Math.sin(i),e]),vx=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(t,i),s=Math.round(n/(2*di)),r=Math.abs(n-s*2*di);return[e*Math.cos(r),e*Math.sin(r),s,n-s*2*di<0?-1:1]};function bd(i,t,e){let[n,s,r,a]=vx(i,e),o=9,l=0;Nc.forEach((A,y)=>{let g=A[0]*n+A[1]*t+A[2]*s;g>.01&&A[3]/g<o&&(o=A[3]/g,l=y)});let c=Nc[l],h=r*2*di,d=Math.cos(h),u=Math.sin(h),f=c[2]*a;return[o,c[0]*d-f*u,c[1],c[0]*u+f*d]}function yx(){let i=5,t=()=>(i=i*16807%2147483647)/2147483647,e=[];for(let h=0;h<30;h++){let d=1-2*(h+.5)/30,u=h*2.39996+t()*.5,f=Math.sqrt(1-d*d);e.push([f*Math.cos(u),d,f*Math.sin(u),.93+t()*.27])}let n=(h,d,u)=>Math.sin(h*5+d*3)*Math.sin(d*6-u*4)*Math.sin(u*5+h*2),s=new ur(1,38),r=s.attributes.position,a=r.count,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a*3);for(let h=0;h<a;h++){let d=Math.hypot(r.getX(h),r.getY(h),r.getZ(h)),u=r.getX(h)/d,f=r.getY(h)/d,A=r.getZ(h)/d;r.setXYZ(h,u,f,A);let y=9;for(let g of e){let p=g[0]*u+g[1]*f+g[2]*A;p>.01&&(y=Math.min(y,g[3]/p))}o[h]=Math.min(y,1.35)*(1.02+.035*n(u*2,f*2,A*2)),l[h]=bd(u,f,A)[0]*1.12}for(let h=0;h<a;h+=3){let d=0,u=0,f=0;for(let y=0;y<3;y++)d+=r.getX(h+y),u+=r.getY(h+y),f+=r.getZ(h+y);let A=bd(d/3,u/3,f/3);for(let y=0;y<3;y++)c.set(A.slice(1),(h+y)*3)}return s.deleteAttribute("uv"),s.deleteAttribute("normal"),s.setAttribute("aRock",new Ee(o,1)),s.setAttribute("aCut",new Ee(l,1)),s.setAttribute("aF",new Ee(c,3)),s}var Is=i=>i.toFixed(5),Mx=Nc.map((i,t)=>`t(vec3(${i.slice(0,3).map(Is)}),${Is(i[3])},${t}.);`+(i[2]>.001?`t(vec3(${Is(i[0])},${Is(i[1])},${Is(-i[2])}),${Is(i[3])},-9.);`:"")).join(`
`),Sx=`attribute float aRock,aCut;attribute vec3 aF;uniform float cut,burst;varying vec3 vP,vL,vO;varying float vH;
void main(){float h=fract(sin(dot(aF,vec3(12.98,78.2,37.7)))*4375.5);vec3 p=position*mix(aRock,aCut,cut);vO=p;vL=position;vH=h;
 vec3 f=normalize(aF);p+=f*burst*burst*(1.6+2.6*h)+vec3(0.,burst*burst*(h-.4)*1.2,0.);
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,_d="vec3 lamp(vec3 d){return room(d)*.62+vec3(.8,.88,1.)*(1.7*box(d,vec3(-.4,.7,.6),.74,.86)+1.1*box(d,vec3(.7,-.2,.7),.8,.9)+1.*box(d,vec3(.1,.5,-.9),.7,.9)+.7*box(d,vec3(-.8,-.5,-.3),.75,.9));}",Ex=`precision highp float;varying vec3 vP,vL,vO;varying float vH;uniform vec3 eye;uniform float cut,burst,scan,seek,lines,draw,time,back;uniform mat3 rot;${hi}${_d}
float m1,m2,id;vec3 N,D;
void t(vec3 n,float d,float i){float r=dot(n,D);if(r<.01)return;r=d/r;if(r<m1){m2=m1;m1=r;N=n;id=i;}else if(r<m2)m2=r;}
void main(){vec3 v=normalize(vP-eye),l=normalize(vL);
 float k=.392699,a=atan(l.z,l.x),w=floor(a/(2.*k)+.5),b=a-w*2.*k,s=b<0.?-1.:1.,q=length(l.xz);D=vec3(q*cos(b),l.y,q*sin(b)*s);m1=m2=9.;N=vec3(0.,1.,0.);id=0.;
 ${Mx}
 if(id<0.){s=-s;}float ca=cos(w*2.*k),sa=sin(w*2.*k);vec3 nc=vec3(N.x,N.y,N.z*s);nc=normalize(rot*vec3(nc.x*ca-nc.z*sa,nc.y,nc.x*sa+nc.z*ca));
 float e=m2-m1;                                              // distance to the nearest edge of the future cut
 // rough stone
 vec3 nr=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(nr,v)>0.)nr=-nr;
 float g1=n3(vO*7.),g2=n3(vO*19.),g3=n3(vO*46.);nr=normalize(nr+(vec3(g1,g2,n3(vO*13.+5.))-.5)*.5+(vec3(g3,n3(vO*40.+9.),n3(vO*52.+3.))-.5)*.35);
 float key=max(dot(nr,normalize(vec3(-.55,.75,.6))),0.),rim=pow(1.-abs(dot(nr,v)),3.);
 vec3 stone=mix(vec3(.17,.15,.2),vec3(.34,.3,.36),g1*.6+g2*.4)*(.16+1.25*key)+vec3(.5,.3,1.)*rim*.5+vec3(1.,.4,.45)*.16*max(dot(nr,normalize(vec3(.8,-.3,.35))),0.);
 stone*=.72+.5*g3;
 // the searching light, and the crystal it finds inside
 float y=vO.y-scan,band=exp(-y*y*60.),near=exp(-y*y*5.),ve=abs(n3(vO*2.6+3.)-.5)+.35*abs(n3(vO*6.)-.5),vein=smoothstep(.085,.0,ve);
 vec3 vc=mix(vec3(.55,.3,1.),vec3(.2,.95,.85),n3(vO*1.7+8.));
 stone+=seek*(vec3(.75,.62,1.)*band*.85*(.35+.65*g2)+vc*vein*(near*2.4+.16))+vc*vein*lines*.35;
 // the plan: lines of the future cut, drawn from the top down
 float px=fwidth(e)+.0006,on=smoothstep(draw+.05,draw-.05,-vO.y),ln=(1.-smoothstep(px*.5,px*1.5,e))*on,halo=exp(-e*26.)*on;
 float tip=exp(-pow((-vO.y-draw)*14.,2.));
 stone=mix(stone,stone*.34,lines)+lines*(vec3(.8,.74,1.)*ln*2.6+vec3(.45,.25,1.)*halo*.8+vec3(.9,.8,1.)*tip*.25);
 // cut crystal
 if(back>.5)nc=-nc;float f=1.-abs(dot(nc,v)),F=.06+.94*pow(f,4.);vec3 j=vec3(h3(vec3(w+8.,s,id+2.)),h3(vec3(w+3.,s*2.,id+7.)),h3(vec3(w+5.,s*3.,id+4.)))-.5;
 vec3 r=reflect(v,nc),x=refract(v,normalize(nc+j*.2),.42),m=normalize(rot*vec3(cos(w*.785+j.x*3.),.62,sin(w*.785+j.y*3.))),x2=reflect(x,-m),x3=reflect(x2,normalize(rot*(j+vec3(0.,.8,0.))));
 vec3 c=vec3(lamp(x2+.035).r,lamp(x2).g,lamp(x2-.035).b)*1.1+vec3(lamp(x3-.04).r,lamp(x3).g,lamp(x3+.04).b)*.75;
 float tq=clamp(.5+l.y*.55+(j.x+j.z)*.42,0.,1.)*3.,val=dot(c,vec3(.33));
 vec3 hue=mix(mix(vec3(.05,.5,.75),vec3(.06,.2,1.),clamp(tq,0.,1.)),mix(vec3(.36,.1,1.),vec3(1.,.22,.6),clamp(tq-2.,0.,1.)),clamp(tq-1.,0.,1.));
 val=val*val*.16+val*.07;float ramp=.35+.65*clamp(dot(l,normalize(vec3(-.5,.7,0.)*rot))*.6+.5+j.y*.7,0.,1.);
 val=min(val,1.6);c=hue*(.05+val*.95*ramp+.22*ramp*ramp)+c*.006+vec3(.9,.95,1.)*pow(val*.72,4.)*.4+lamp(r)*(.03+F*.16);
 c+=mix(hue,vec3(1.),.5)*(1.-smoothstep(px*.5,px*1.6,e))*.4;c+=vec3(1.)*pow(max(dot(r,normalize(vec3(-.4,.7,.6))),0.),70.)*1.6;
 float show=smoothstep(.02,.0,vH*.0+.0),al=mix(.9,.7,back);c*=mix(1.,.45,back);
 // from stone to crystal along an uneven, glowing front
 float fr=cut*1.5-.25-(n3(vO*2.4+2.)*.55+(.5-l.y*.5)*.45),mx=smoothstep(-.02,.02,fr);if(back>.5&&mx<.5)discard;
 if(e<.017*smoothstep(0.,.03,burst))discard;vec3 o=mix(stone,c,mx)+vec3(1.,.6,.95)*exp(-fr*fr*900.)*1.3*step(.001,cut)*step(cut,.999);
 float gone=1.-smoothstep(.45,1.,burst);al=mix(1.,al,mx)*gone;if(al<.01)discard;
 o*=mix(.5,1.,mx);o=o*(2.51*o+.03)/(o*(2.43*o+.59)+.14);gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(1./2.2))*al,al);}`,bx="varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",_x=`precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float back,flare,alpha,blue,time;${hi}${_d}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 vec2 g=vL.xy*4.6+vL.z*3.,q=vec2(g.x+g.y*.577,g.y*1.155),i=floor(q),f=fract(q);float up=step(1.,f.x+f.y);vec3 id=vec3(i,up*3.+back*9.),j=vec3(h3(id+.5),h3(id+5.5),h3(id+9.5))-.5;
 vec3 m=normalize(n+j*.5),r=reflect(v,normalize(n+j*.1)),x=refract(v,m,.42),t=reflect(x,normalize(j+vec3(0.,0.,-.6)));
 vec3 c=vec3(lamp(x+.03).r,lamp(x).g,lamp(x-.03).b)+vec3(lamp(t+.03).r,lamp(t).g,lamp(t-.03).b)*.7;float F=.06+.94*pow(1.-abs(dot(n,v)),4.),k=dot(c,vec3(.33));
 vec3 base=mix(vec3(.8,.86,1.),vec3(.03,.2,1.),blue);float cutv=clamp(.5+j.y*1.1,0.,1.);k=min(k*k*.1+k*.12,1.5);
 c=base*(.05+k*.8+.75*cutv*cutv*cutv)+mix(c*.05,c*vec3(.005,.02,.06),blue)+lamp(r)*mix(vec3(.6),vec3(.2,.4,.9),blue)*(.06+F*.6);
 c+=pow(max(dot(r,normalize(vec3(-.3,.6,.8))),0.),60.)*2.5;
 float sw=exp(-pow((vL.x*.8+vL.y*.6-fract(time*.16)*4.+2.)*4.5,2.));c+=sw*.5*mix(vec3(1.),vec3(.4,.7,1.),blue);
 c*=(.52+flare*.4)*mix(1.,.45,back);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))*alpha,alpha);}`,wx=`precision highp float;varying vec3 vP;uniform vec3 eye;uniform float alpha;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP))),v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;
 vec3 c=vec3(.42,.38,.5)*(.25+1.2*max(dot(n,normalize(vec3(-.55,.75,.6))),0.))+vec3(.5,.3,1.)*pow(1.-abs(dot(n,v)),3.)*.6;gl_FragColor=vec4(pow(c,vec3(.6))*alpha,alpha);}`,Tx="varying vec3 vP;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Rx=`precision highp float;varying vec2 u;uniform vec2 ctr;uniform float asp,unit,time,glow,plan,launch,lift,ring,pr;${hi}
float ln(float d,float w){return 1.-smoothstep(w*.5,w*1.6,abs(d));}
void main(){vec2 p=(u-ctr)*vec2(asp,1.)/unit;float r=length(p),px=pr/unit;vec3 c=vec3(0.);
 vec3 tone=mix(vec3(.42,.24,.95),vec3(.1,.4,1.),launch);c+=tone*glow*exp(-r*r*.7)*.42;
 if(plan>.001){float a=atan(p.y,p.x)+time*.08,da=smoothstep(.3,.5,abs(fract(a*9.549)-.5));vec3 k=vec3(.77,.71,.99);
  c+=k*plan*(ln(r-1.62,px)*.55+ln(r-1.78,px)*da*.4*step(1.7,r)+smoothstep(.93,.96,abs(fract(a*5.73)-.5)*2.)*smoothstep(.0,.01,.05-abs(r-1.67))*.55);
  float ax=smoothstep(2.05,1.9,r)*step(.5,fract(r*9.));c+=k*plan*.26*ax*(ln(p.x,px)+ln(p.y,px));
  float s=time*.5;vec2 d1=vec2(cos(s),sin(s))*1.62,d2=-vec2(cos(s*.7+1.),sin(s*.7+1.))*1.78;c+=vec3(1.)*plan*(smoothstep(.05,.03,length(p-d1))+smoothstep(.04,.025,length(p-d2)));}
 if(launch>.001){float y=p.y-lift,b=exp(-p.x*p.x*(3.5+3.*smoothstep(-2.,0.,y)))*smoothstep(.2,-.5,y);c+=vec3(.2,.5,1.)*launch*b*.5*(.75+.25*n3(vec3(p.x*5.,y*2.+time*5.,time)));c+=vec3(.75,.9,1.)*launch*exp(-p.x*p.x*55.)*smoothstep(.0,-.6,y)*.4;
  for(int i=0;i<16;i++){float f=float(i),h=h3(vec3(f,3.,1.)),k=fract(h+time*(.12+.2*h3(vec3(f,5.,2.))));vec2 s=vec2((h3(vec3(f,7.,4.))-.5)*3.6*(1.-.35*k),-2.3+4.6*k);c+=mix(vec3(.45,.7,1.),vec3(1.),h)*launch*smoothstep(.03+.02*h,.0,length((p-s)*vec2(1.,.45)))*sin(k*3.14);}}
 if(ring>0.&&ring<1.){float R=ring*3.;c+=vec3(.5,.6,1.)*exp(-pow((r-R)*9.,2.))*(1.-ring)*.7;}
 vec2 e=min(u,1.-u);c*=smoothstep(0.,.3,e.x)*smoothstep(0.,.12,e.y);
 gl_FragColor=vec4(1.-(1.-${xx})*exp(-c*1.1)+(fract(sin(dot(u,vec2(12.9,78.2))*917.)*43758.5)-.5)/255.,1.);}`,Cx=`
 .fm-process.is-journey{overflow:clip}.is-journey header{position:relative;z-index:1;pointer-events:none}.fm-journey{position:relative;margin-top:-56px;height:calc(100vh + 270vh)}
 .fm-process.is-journey{padding-bottom:0!important}
 .fm-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
 .fm-stage{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab}.fm-stage:active{cursor:grabbing}
 .is-journey .fm-steps{margin:0!important;border:0}.is-journey .fm-step{border:0;opacity:1!important;transform:none!important;visibility:visible!important}.is-journey .fm-plus{display:none}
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
 }`,qt=null,wd=2;function Td(i){wd=i}function Rd(){let i=document.querySelector(".fm-process"),t=i&&i.querySelector(".fm-steps");if(!t||qt||Di.matches||document.querySelector(".cc-hero.no-3d"))return;let e=document.createElement("style");e.textContent=Cx,document.head.append(e);let n=t.parentElement,s=document.createElement("div"),r=document.createElement("div"),a=document.createElement("div"),o=document.createElement("canvas"),l=document.createElement("div");s.className="fm-journey",r.className="fm-pin",a.className="fm-wrap fm-in",o.className="fm-stage",o.setAttribute("aria-hidden","true"),l.className="fm-bar",l.setAttribute("aria-hidden","true"),l.innerHTML="<i></i><i></i><i></i><i></i><i></i>";let c=document.createElement("div");c.style.cssText="position:relative;width:100%;height:100%;display:flex;align-items:center",c.append(t,l),a.append(c),r.append(o,a),s.append(r),n.after(s),i.classList.add("is-journey");let h=[...t.querySelectorAll(".fm-step")];h.forEach((u,f)=>{u.open=!0,u.querySelector("summary").addEventListener("click",A=>{A.preventDefault();let y=s.getBoundingClientRect();scrollTo({top:scrollY+y.top+(y.height-innerHeight)*(f+.5)/5,behavior:"smooth"})})}),qt={road:s,pin:r,cv:o,cx:o.getContext("2d"),items:h,bars:[...l.children],p:-1,now:-1,t:0,yaw:0,vy:0,tilt:0,tx:0,ty:0,mx:0,my:0,ring:0,G:null};let d=null;o.addEventListener("pointerdown",u=>{d=[u.clientX,u.clientY];try{o.setPointerCapture(u.pointerId)}catch{}}),o.addEventListener("pointermove",u=>{if(!d)return;let f=(u.clientX-d[0])*.011;qt.yaw+=f,qt.vy=f*40,qt.tilt=Math.max(-.5,Math.min(.5,qt.tilt+(u.clientY-d[1])*.004)),d=[u.clientX,u.clientY]});for(let u of["pointerup","pointercancel"])o.addEventListener(u,()=>{d=null});matchMedia("(hover:hover)").matches&&r.addEventListener("pointermove",u=>{qt.tx=u.clientX/innerWidth*2-1,qt.ty=u.clientY/innerHeight*2-1},{passive:!0})}function Ix(){let i=new Mn,t=new qe(24,1,1,60);t.position.set(0,0,12);let e={value:t.position},n={transparent:!0,blending:As,blendSrc:xs,blendDst:Ii},s={eye:e,cut:{value:0},burst:{value:0},scan:{value:0},seek:{value:1},lines:{value:0},draw:{value:-2},time:{value:0},rot:{value:new Yt}},r=yx(),a=new Ne;i.add(a);for(let v of[1,0]){let _=new ve(r,new we({vertexShader:Sx,fragmentShader:Ex,side:v?Te:je,depthWrite:!v,uniforms:{...s,back:{value:v}},...n}));_.renderOrder=6-v,_.frustumCulled=!1,a.add(_)}let o=new Ne,l=[];i.add(o);let c=9,h=()=>(c=c*16807%2147483647)/2147483647,d={flare:{value:0},alpha:{value:0}};Dc.forEach((v,_)=>{let S=v.reduce((q,F)=>q+F[0],0)/v.length,w=v.reduce((q,F)=>q+F[1],0)/v.length,b=270,m=new bi(new ii(v.map(([q,F])=>new ot((q-S)/b,(w-F)/b))),{depth:.3,bevelEnabled:!0,bevelThickness:.1,bevelSize:.055,bevelOffset:-.055,bevelSegments:1,steps:1});m.translate(0,0,-.15),m.computeVertexNormals();let E=new Ne;for(let q of[1,0]){let F=new ve(m,new we({vertexShader:bx,fragmentShader:_x,side:q?Te:je,depthWrite:!q,uniforms:{eye:e,time:s.time,...d,blue:{value:_>2?1:0},back:{value:q}},...n}));F.renderOrder=9-q,F.frustumCulled=!1,E.add(F)}let P=new U((S-790)/b,(434-w)/b,0),C=_*1.2566+.6;l.push({G:E,h:P,f:new U(Math.cos(C)*2.1,Math.sin(C)*1.7,.8-h()*1.6),r:[h()*5-2.5,h()*6-3,h()*5-2.5],d:_*.09}),o.add(E)});let u=46,f=new we({vertexShader:Tx,fragmentShader:wx,uniforms:{eye:e,alpha:{value:1}},side:2,...n}),A=new js(new nr(1,0),f,u);A.frustumCulled=!1,A.renderOrder=8,i.add(A);let y=[];for(let v=0;v<u;v++){let _=1-2*(v+.5)/u,S=v*2.4,w=Math.sqrt(1-_*_);y.push({d:new U(w*Math.cos(S),_,w*Math.sin(S)),s:.045+h()*h()*.2,w:h()*6,k:h()})}let g={ctr:{value:new ot(.5,.5)},asp:{value:1},unit:{value:.2},time:s.time,glow:{value:.5},plan:{value:0},launch:{value:0},lift:{value:0},ring:{value:0},pr:{value:.001}},p=new ve(new Sn(2,2),new we({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Rx,uniforms:g,depthTest:!1,depthWrite:!1}));return p.renderOrder=-1,p.frustumCulled=!1,i.add(p),{scene:i,cam:t,U:s,B:g,P:d,stone:a,mark:o,pieces:l,chips:A,chipM:f,cd:y}}var Uc=new he,qx=new Xe,Px=new sn,Fc=new U,Dx=new U;function Cd(i,t){let{U:e,B:n,P:s,stone:r,mark:a,pieces:o,chips:l,chipM:c,cd:h}=qt.G,d=qt.t,u=He(1.3,1.95,i),f=He(2.3,3.02,i),A=ui((i-2.42)/.62),y=He(3.3,3.95,i);e.time.value=d,e.cut.value=u,e.burst.value=f,e.scan.value=Math.sin(d*1.15)*1.15,e.seek.value=1-He(.45,.9,i),e.lines.value=He(.4,.8,i)*(1-He(1.5,1.8,i)),e.draw.value=-1.4+2.9*He(.42,1.02,i);let g=He(2.35,3,i);r.visible=f<1,r.children[1].material.depthWrite=f<.12,r.rotation.set(.34+qt.tilt+qt.my*.12+Math.sin(d*.6)*.03,qt.yaw+qt.mx*.3,.1*Math.sin(d*.4)),r.position.y=Math.sin(d*.9)*.05,r.scale.setScalar(1.18+.05*Math.sin(Math.PI*He(1.6,2.05,i))),r.updateMatrixWorld(),e.rot.value.setFromMatrix4(Uc.extractRotation(r.matrixWorld)),a.visible=A>0;let p=y*.42;a.rotation.set(qt.tilt*.7+qt.my*.12,Math.sin(d*.7)*.34*(.4+.6*g)+qt.mx*.22+(qt.turn||0),0),a.position.y=p+Math.sin(d*.9)*.05+y*Math.sin(d*1.7)*.04,a.scale.setScalar(.88+.05*y),s.alpha.value=He(0,.1,A)*.96,s.flare.value=.15+y*(.8+.15*Math.sin(d*3))+.9*Math.exp(-Math.pow((i-3.02)*9,2));for(let _ of o){let S=ui((A-_.d*.75)/.66),w=1-S,b=w*w*w,m=Math.sin(Math.PI*ui(S*1.02))*.55;_.G.position.copy(_.h).multiplyScalar(1-.75*b).addScaledVector(_.f,m*.8+b*.08),_.G.rotation.set(_.r[0]*b,_.r[1]*b,_.r[2]*b),_.G.scale.setScalar(.28+.72*(1-b))}let v=ui((i-1.32)/.72);l.visible=v>0&&v<1,l.visible&&(c.uniforms.alpha.value=He(0,.06,v)*(1-He(.55,.95,v)),h.forEach((_,S)=>{let w=ui(v*1.3-_.k*.3),b=1-(1-w)*(1-w);Fc.copy(_.d).applyEuler(r.rotation).multiplyScalar(1.2+b*2.1),Fc.y-=w*w*1.7,Uc.compose(Fc,qx.setFromEuler(Px.set(_.w+w*5,_.w*2+w*4,0)),Dx.set(_.s,_.s*.7,_.s*.85)),l.setMatrixAt(S,Uc)}),l.instanceMatrix.needsUpdate=!0),n.glow.value=.35+.35*u+.3*y,n.plan.value=He(.45,.95,i)*(1-He(1.5,1.85,i)),n.launch.value=y,n.lift.value=p,n.ring.value=qt.ring}function Id(i){if(!qt)return 0;let t=qt.road.getBoundingClientRect(),e=innerHeight;if(t.bottom<-e*.5||t.top>e*2||document.hidden)return 0;if(!qt.G)try{let C=performance.now();qt.G=Ix(),qt.built=performance.now()-C}catch(C){throw qt=null,C}if(t.bottom<0||t.top>e)return 0;let n=Math.max(1,t.height-qt.pin.clientHeight),s=ui(-t.top/n)*5,r=Math.min(4,Math.floor(s)),a=s-r,o=Math.max(0,Math.min(4,r-.5+He(-.02,.42,a)*.5+He(.58,1.02,a)*.5));qt.p<0&&(qt.p=o);let l=qt.p;qt.p+=(o-qt.p)*(1-Math.exp(-i*7)),l<3.01&&qt.p>=3.01&&(qt.ring=.02),qt.ring>0&&(qt.ring=qt.ring>1?0:qt.ring+i*.9),r!==qt.now&&(qt.now=r,qt.items.forEach((C,q)=>{C.classList.toggle("is-now",q===r),C.classList.toggle("is-past",q<r)})),qt.bars.forEach((C,q)=>C.style.setProperty("--k",ui(s-q).toFixed(3)));let c=C=>1-Math.exp(-i*C);qt.t+=i,qt.yaw+=(.28+qt.vy)*i,qt.turn=(qt.turn||0)+qt.vy*i,qt.turn+=(Math.round(qt.turn/6.2832)*6.2832-qt.turn)*c(1.6),qt.vy*=Math.exp(-i*2),qt.tilt*=Math.exp(-i*.8),qt.mx+=(qt.tx-qt.mx)*c(4),qt.my+=(qt.ty-qt.my)*c(4),Cd(qt.p,i);let h=Rc(),d=Math.min(devicePixelRatio||1,wd),u=qt.cv.clientWidth,f=qt.cv.clientHeight,A=Math.min(1,Math.sqrt(22e5/Math.max(1,u*f*d*d))),y=Math.round(u*d*A),g=Math.round(f*d*A);if(!y||!g)return 0;(qt.cv.width!==y||qt.cv.height!==g)&&(qt.cv.width=y,qt.cv.height=g);let p=h.domElement;(p.width<y||p.height<g)&&(h.setPixelRatio(1),h.setSize(Math.max(p.width,y),Math.max(p.height,g),!1));let{scene:v,cam:_,B:S}=qt.G,w=innerWidth<=1024,b=w?96:40,m=f-b-(w?14:20),E=b+m/2,P=Math.min(m/3.9,u/(w?3.75:4.3));return _.aspect=y/g,_.fov=2*Math.atan(f/P/2/12)*180/Math.PI,_.updateProjectionMatrix(),_.projectionMatrix.elements[9]=-(1-2*E/f),S.ctr.value.set(.5,1-E/f),S.asp.value=y/g,S.unit.value=P/f,S.pr.value=1.1/f,h.setViewport(0,0,y,g),h.setScissor(0,0,y,g),h.setScissorTest(!0),h.clear(),h.render(v,_),qt.cx.drawImage(p,0,p.height-g,y,g,0,0,y,g),1}window.__method={get S(){return qt},pose:Cd};var qd=null,Pd=0,Dd=scrollY,Dr=0,Bc=1,Xo=0,qs=2;function Fd(i){let t=(i-Pd)/1e3,e=Math.max(.001,Math.min(t||.016,.05));Pd=i;let n=scrollY;Dr+=((n-Dd)/innerHeight/e-Dr)*(1-Math.exp(-e*9)),Dd=n;let s=Dr>0?1+Math.min(Dr*2.4,5):1+Math.max(Dr*3.4,-6);Bc+=(s-Bc)*(1-Math.exp(-e*6)),requestAnimationFrame(Fd);let r=0;for(let a of[()=>{r+=Sd(e)},()=>{r+=id(e,Bc)},()=>{r+=Id(e)},()=>dd(e)])try{a()}catch(o){qd||console.warn("3d",qd=o)}r&&t<.2&&(Xo+=((t>.024?1:0)-Xo)*.03,Xo>.6&&qs>.75&&(qs-=qs>1?.5:.25,sd(Math.max(qs,1)),Ed(qs),Td(Math.max(qs,1)),Xo=0))}function Ld(){rd(),ud()}function Ud(){for(let t of[ad,hd,Ld,Md,Rd])try{t()}catch(e){console.warn("3d",e)}let i=0;new MutationObserver(()=>{i=i||requestAnimationFrame(()=>{i=0,Ld()})}).observe(document.body,{childList:!0,subtree:!0}),requestAnimationFrame(Fd)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ud):Ud();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
