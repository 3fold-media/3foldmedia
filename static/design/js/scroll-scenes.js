(()=>{var hh=0,Sl=1,uh=2;var yi=1,dh=2,rs=3,xn=0,De=1,ln=2,Mi=0,as=1,_l=2,El=3,bl=4,Da=5;var Si=100,fh=101,ph=102,mh=103,gh=104,Ah=200,Ua=201,xh=202,vh=203,Tl=204,tr=205,yh=206,Mh=207,Sh=208,_h=209,Eh=210,bh=211,Th=212,wh=213,Ch=214,Xr=0,Zr=1,Kr=2,Gi=3,jr=4,$r=5,ta=6,ea=7,wl=0,Rh=1,Ih=2,In=0,Cl=1,Rl=2,Il=3,ql=4,Pl=5,Dl=6,Ul=7;var Ll=300,Gn=301,si=302,er=303,nr=304,na=1e3,Tn=1001,ia=1002,Me=1003,La=1004;var Fl=1005;var We=1006,qh=1007;var Hn=1008;var Xe=1009,Nl=1010,Bl=1011,os=1012,Fa=1013,vn=1014,cn=1015,Ze=1016,Na=1017,Ba=1018,_i=1020,Vl=35902,Ol=35899,kl=1021,zl=1022,yn=1023,wn=1026,qn=1027,Gl=1028,Va=1029,ri=1030,Oa=1031;var ka=1033,ir=33776,sr=33777,rr=33778,ar=33779,za=35840,Ga=35841,Ha=35842,Wa=35843,Ya=36196,Ja=37492,Qa=37496,Xa=37488,Za=37489,or=37490,Ka=37491,ja=37808,$a=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,fo=36492,po=36494,mo=36495,go=36283,Ao=36284,lr=36285,xo=36286;var Ts=2300,sa=2301,Yr=2302,ul=2303,dl=2400,fl=2401,pl=2402;var Ph=3200;var vo=0,Dh=1,Wn="",He="srgb",Cn="srgb-linear",ws="linear",he="srgb";var Jr=7680;var Uh=519,Lh=512,Fh=513,Nh=514,Hl=515,Bh=516,Vh=517,Wl=518,Yl=519,Jl=35044;var Ql="300 es",an=2e3,Hi=2001;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var md={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(md.Float16Array=Float16Array);function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){let i=Wi("canvas");return i.style.display="block",i}var Ic={},Yi=null;function Cs(...i){let t="THREE."+i.shift();Yi?Yi("log",t,...i):console.log(t,...i)}function kh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=kh(i);let t="THREE."+i.shift();if(Yi)Yi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=kh(i);let t="THREE."+i.shift();if(Yi)Yi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function on(...i){let t=i.join(" ");t in Ic||(Ic[t]=!0,Yt(...i))}function zh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gh={[Xr]:Xr,[Kr]:ta,[jr]:jr,[Gi]:$r,[Zr]:Zr,[ta]:Kr,[ea]:ea,[$r]:Gi},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bo=Math.PI/180,ra=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ad(i,t){return(i%t+t)%t}function Vo(i,t,e){return(1-e)*i+e*t}function yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],A=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==m||h!==A){let g=l*u+c*m+h*A+d*_;g<0&&(u=-u,m=-m,A=-A,_=-_,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,l=l*p+u*o,c=c*p+m*o,h=h*p+A*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+A*o,d=d*p+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],A=r[a+3];return t[e]=o*A+h*d+l*m-c*u,t[e+1]=l*A+h*u+c*d-o*m,t[e+2]=c*A+h*m+o*u-l*d,t[e+3]=h*A-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*A,this._y=c*m*d-u*h*A,this._z=c*h*A+u*m*d,this._w=c*h*d-u*m*A;break;case"YXZ":this._x=u*h*d+c*m*A,this._y=c*m*d-u*h*A,this._z=c*h*A-u*m*d,this._w=c*h*d+u*m*A;break;case"ZXY":this._x=u*h*d-c*m*A,this._y=c*m*d+u*h*A,this._z=c*h*A+u*m*d,this._w=c*h*d-u*m*A;break;case"ZYX":this._x=u*h*d-c*m*A,this._y=c*m*d+u*h*A,this._z=c*h*A-u*m*d,this._w=c*h*d+u*m*A;break;case"YZX":this._x=u*h*d+c*m*A,this._y=c*m*d+u*h*A,this._z=c*h*A-u*m*d,this._w=c*h*d-u*m*A;break;case"XZY":this._x=u*h*d-c*m*A,this._y=c*m*d-u*h*A,this._z=c*h*A+u*m*d,this._w=c*h*d+u*m*A;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new L,qc=new $e,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],A=n[8],_=s[0],g=s[3],p=s[6],v=s[1],b=s[4],S=s[7],w=s[2],E=s[5],f=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*g+o*b+l*E,r[6]=a*p+o*S+l*f,r[1]=c*_+h*v+d*w,r[4]=c*g+h*b+d*E,r[7]=c*p+h*S+d*f,r[2]=u*_+m*v+A*w,r[5]=u*g+m*b+A*E,r[8]=u*p+m*S+A*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,A=e*d+n*u+s*m;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/A;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ko.makeScale(t,e)),this}rotate(t){return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ko.makeRotation(-t)),this}translate(t,e){return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ko=new Qt,Pc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let i={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var oe=xd();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ci,aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Wi("canvas")),Ci.width=t.width,Ci.height=t.height;let s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vd=0,Ji=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zo(s[a].image)):r.push(zo(s[a]))}else r=zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var yd=0,Go=new L,Ye=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=We,a=Hn,o=yn,l=Xe,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ai(),this.name="",this.source=new Ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case na:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case na:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Ll;Ye.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],A=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(A-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(A+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(m+1)/2,w=(p+1)/2,E=(h+u)/4,f=(d+_)/4,M=(A+g)/4;return b>S&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=f/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=f/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-A)*(g-A)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-A)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends Rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ji(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},we=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,A,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,A,_,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,A,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=A,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,A=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+A*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=A+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,A=c*h,_=c*d;e[0]=u+_*o,e[4]=A*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-A,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,A=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=A+m*o,e[1]=m+A*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*d,A=o*h,_=o*d;e[0]=l*h,e[4]=A*c-m,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=m*c-A,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,A=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=A*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+A,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,m=a*c,A=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=m*d-A,e[2]=A*d-m,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Jn.crossVectors(n,Ke),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Jn.crossVectors(n,Ke)),Jn.normalize(),vr.crossVectors(Ke,Jn),s[0]=Jn.x,s[4]=vr.x,s[8]=Ke.x,s[1]=Jn.y,s[5]=vr.y,s[9]=Ke.y,s[2]=Jn.z,s[6]=vr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],A=n[2],_=n[6],g=n[10],p=n[14],v=n[3],b=n[7],S=n[11],w=n[15],E=s[0],f=s[4],M=s[8],q=s[12],R=s[1],U=s[5],V=s[9],P=s[13],F=s[2],G=s[6],Q=s[10],O=s[14],tt=s[3],W=s[7],j=s[11],dt=s[15];return r[0]=a*E+o*R+l*F+c*tt,r[4]=a*f+o*U+l*G+c*W,r[8]=a*M+o*V+l*Q+c*j,r[12]=a*q+o*P+l*O+c*dt,r[1]=h*E+d*R+u*F+m*tt,r[5]=h*f+d*U+u*G+m*W,r[9]=h*M+d*V+u*Q+m*j,r[13]=h*q+d*P+u*O+m*dt,r[2]=A*E+_*R+g*F+p*tt,r[6]=A*f+_*U+g*G+p*W,r[10]=A*M+_*V+g*Q+p*j,r[14]=A*q+_*P+g*O+p*dt,r[3]=v*E+b*R+S*F+w*tt,r[7]=v*f+b*U+S*G+w*W,r[11]=v*M+b*V+S*Q+w*j,r[15]=v*q+b*P+S*O+w*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],A=t[3],_=t[7],g=t[11],p=t[15],v=l*m-c*u,b=o*m-c*d,S=o*u-l*d,w=a*m-c*h,E=a*u-l*h,f=a*d-o*h;return e*(_*v-g*b+p*S)-n*(A*v-g*w+p*E)+s*(A*b-_*w+p*f)-r*(A*S-_*E+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],A=t[12],_=t[13],g=t[14],p=t[15],v=e*o-n*a,b=e*l-s*a,S=e*c-r*a,w=n*l-s*o,E=n*c-r*o,f=s*c-r*l,M=h*_-d*A,q=h*g-u*A,R=h*p-m*A,U=d*g-u*_,V=d*p-m*_,P=u*p-m*g,F=v*P-b*V+S*U+w*R-E*q+f*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(o*P-l*V+c*U)*G,t[1]=(s*V-n*P-r*U)*G,t[2]=(_*f-g*E+p*w)*G,t[3]=(u*E-d*f-m*w)*G,t[4]=(l*R-a*P-c*q)*G,t[5]=(e*P-s*R+r*q)*G,t[6]=(g*S-A*f-p*b)*G,t[7]=(h*f-u*S+m*b)*G,t[8]=(a*V-o*R+c*M)*G,t[9]=(n*R-e*V-r*M)*G,t[10]=(A*E-_*S+p*v)*G,t[11]=(d*S-h*E-m*v)*G,t[12]=(o*q-a*U-l*M)*G,t[13]=(e*U-n*q+s*M)*G,t[14]=(_*b-A*w-g*v)*G,t[15]=(h*w-d*b+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,A=r*d,_=a*h,g=a*d,p=o*d,v=l*c,b=l*h,S=l*d,w=n.x,E=n.y,f=n.z;return s[0]=(1-(_+p))*w,s[1]=(m+S)*w,s[2]=(A-b)*w,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(u+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(A+b)*f,s[9]=(g-v)*f,s[10]=(1-(u+_))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ri.set(s[0],s[1],s[2]).length(),o=Ri.set(s[4],s[5],s[6]).length(),l=Ri.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);let c=1/a,h=1/o,d=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,e.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=an,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),A,_;if(l)A=r/(a-r),_=a*r/(a-r);else if(o===an)A=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Hi)A=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=an,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),A,_;if(l)A=1/(a-r),_=a/(a-r);else if(o===an)A=-2/(a-r),_=-(a+r)/(a-r);else if(o===Hi)A=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=A,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new L,dn=new me,Md=new L(0,0,0),Sd=new L(1,1,1),Jn=new L,vr=new L,Ke=new L,Uc=new me,Lc=new $e,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lc.setFromEuler(this),this.setFromQuaternion(Lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,Fc=new L,Ii=new $e,Un=new me,yr=new L,vs=new L,Ed=new L,bd=new $e,Nc=new L(1,0,0),Bc=new L(0,1,0),Vc=new L(0,0,1),Oc={type:"added"},Td={type:"removed"},qi={type:"childadded",child:null},Ho={type:"childremoved",child:null},Wo=!0,Yo=!0,tn=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new An,n=new $e,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Qt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Wo,this.matrixWorldAutoUpdate=Yo,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Nc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(vs,yr,this.up):Un.lookAt(yr,vs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Un),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oc),qi.child=t,this.dispatchEvent(qi),qi.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),A=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yo=t}};tn.DEFAULT_UP=new L(0,1,0);var Qe=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wd={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,A=.005;c.inputState.pinching&&u>m+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},hi={h:0,s:0,l:0};function Jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Ad(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jo(a,r,t+1/3),this.g=Jo(a,r,t),this.b=Jo(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return oe.workingToColorSpace(Ve.copy(this),t),Math.round(ne(Ve.r*255,0,255))*65536+Math.round(ne(Ve.g*255,0,255))*256+Math.round(ne(Ve.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=He){oe.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(hi),fn.s===0&&(fn.h=hi.h),hi.s===0&&(hi.h=fn.h);let n=Vo(fn.h,hi.h,e),s=Vo(fn.s,hi.s,e),r=Vo(fn.l,hi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Xt;Xt.NAMES=Yh;var On=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pn=new L,Ln=new L,Qo=new L,Fn=new L,Pi=new L,Di=new L,kc=new L,Xo=new L,Zo=new L,Ko=new L,jo=new fe,$o=new fe,tl=new fe,qs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),Ln.subVectors(n,e),Qo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(Ln),l=pn.dot(Qo),c=Ln.dot(Ln),h=Ln.dot(Qo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,A=(a*h-o*l)*u;return r.set(1-m-A,A,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return jo.setScalar(0),$o.setScalar(0),tl.setScalar(0),jo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector($o,r.y),a.addScaledVector(tl,r.z),a}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),Ln.subVectors(t,e),pn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),pn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pi.subVectors(s,n),Di.subVectors(r,n),Xo.subVectors(t,n);let l=Pi.dot(Xo),c=Di.dot(Xo);if(l<=0&&c<=0)return e.copy(n);Zo.subVectors(t,s);let h=Pi.dot(Zo),d=Di.dot(Zo);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Pi,a);Ko.subVectors(t,r);let m=Pi.dot(Ko),A=Di.dot(Ko);if(A>=0&&m<=A)return e.copy(r);let _=m*c-l*A;if(_<=0&&c>=0&&A<=0)return o=c/(c-A),e.copy(n).addScaledVector(Di,o);let g=h*A-m*d;if(g<=0&&d-h>=0&&m-A>=0)return kc.subVectors(r,s),o=(d-h)/(d-h+(m-A)),e.copy(s).addScaledVector(kc,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(Pi,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ys),Sr.subVectors(this.max,ys),Ui.subVectors(t.a,ys),Li.subVectors(t.b,ys),Fi.subVectors(t.c,ys),!el(Cd,Ui,Li,Fi,Sr)))return!1;Qn.subVectors(Li,Ui),Xn.subVectors(Fi,Li),ui.subVectors(Ui,Fi);let e=[0,-Qn.z,Qn.y,0,-Xn.z,Xn.y,0,-ui.z,ui.y,Qn.z,0,-Qn.x,Xn.z,0,-Xn.x,ui.z,0,-ui.x,-Qn.y,Qn.x,0,-Xn.y,Xn.x,0,-ui.y,ui.x,0];return el(e,Ui,Li,Fi,Sr)?(_r.crossVectors(Qn,Xn),e=[_r.x,_r.y,_r.z],el(e,Ui,Li,Fi,Sr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new L,new L,new L,new L,new L,new L,new L,new L],mn=new L,Mr=new Kn,Ui=new L,Li=new L,Fi=new L,Qn=new L,Xn=new L,ui=new L,ys=new L,Sr=new L,_r=new L,di=new L,Cd=[1,0,0,0,1,0,0,0,1];function el(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ee=new L,Er=new ht,Rd=0,Pe=class extends Rn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?Mo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wh(t,this.array)}};var Ps=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Id=new Kn,Ms=new L,nl=new L,jn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(nl)),this.expandByPoint(Ms.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qd=0,rn=new me,il=new tn,Ni=new L,je=new Kn,Ss=new Kn,En=new L,br=new L,Tr=new L,Le=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?Ds:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,je.min),Tr.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(br),this.boundingBox.expandByPoint(Tr)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(br.addVectors(je.min,Ss.min),Tr.addVectors(je.max,Ss.max),je.expandByPoint(br),je.expandByPoint(Tr)):(je.expandByPoint(Ss.min),je.expandByPoint(Ss.max))}je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)En.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(t,c),En.add(Ni)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let q=0;q<n.count;q++)o[q]=new L,l[q]=new L;let h=new L,d=new L,u=new L,m=new ht,A=new ht,_=new ht,g=new L,p=new L;function v(q,R,U){c[q]=c[R]=c[U]=1,h.fromBufferAttribute(n,q),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),m.fromBufferAttribute(r,q),A.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),d.sub(h),u.sub(h),A.sub(m),_.sub(m);let V=1/(A.x*_.y-_.x*A.y);isFinite(V)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-A.y).multiplyScalar(V),p.copy(u).multiplyScalar(A.x).addScaledVector(d,-_.x).multiplyScalar(V),o[q].add(g),o[R].add(g),o[U].add(g),l[q].add(p),l[R].add(p),l[U].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let q=0,R=b.length;q<R;++q){let U=b[q],V=U.start,P=U.count;for(let F=V,G=Math.min(t.count,V+P);F<G;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new L,w=new L,E=new L,f=new L;function M(q){E.fromBufferAttribute(s,q),f.copy(E);let R=o[q];S.copy(R),S.sub(E.multiplyScalar(E.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),w.crossVectors(f,R);let V=w.dot(l[q])<0?-1:1;a.setXYZW(q,S.x,S.y,S.z,V)}for(let q=0,R=n.count;q<R;++q)c[q]&&M(q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,m=t.count;u<m;u+=3){let A=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,A=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)u[A++]=c[m++]}return new Pe(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ge=new L,Zi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Mo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Cs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Cs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wh(t,this.data.array)}},sl=new L,Pd=new L,Dd=new Qt,gn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sl.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dd.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ud=0,$n=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=as,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=tr,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new L,rl=new L,wr=new L,Cr=new L,ca=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rl.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=Cr.dot(this.direction),l=-Cr.dot(wr),c=Cr.lengthSq(),h=Math.abs(1-a*a),d,u,m,A;if(h>0)if(d=a*l-o,u=a*o-l,A=r*h,d>=0)if(u>=-A)if(u<=A){let _=1/h;d*=_,u*=_,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-A?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=A?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rl).addScaledVector(wr,u),m}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,A=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,b=n.z-a.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(h),f,M,q,R,U,V,P,F,G,Q,O,tt;if(S>=w&&S>=E?(q=l,V=d,G=A,tt=p,l>=0?(f=c,M=h,R=u,U=m,P=_,F=g,Q=v,O=b):(f=h,M=c,R=m,U=u,P=g,F=_,Q=b,O=v)):w>=E?(q=c,V=u,G=_,tt=v,c>=0?(f=h,M=l,R=m,U=d,P=g,F=A,Q=b,O=p):(f=l,M=h,R=d,U=m,P=A,F=g,Q=p,O=b)):(q=h,V=m,G=g,tt=b,h>=0?(f=l,M=c,R=d,U=u,P=A,F=_,Q=p,O=v):(f=c,M=l,R=u,U=d,P=_,F=A,Q=v,O=p)),q===0)return null;let W=f/q,j=M/q,dt=1/q,bt=R-W*V,Gt=U-j*V,J=P-W*G,ft=F-j*G,It=Q-W*tt,Vt=O-j*tt,xt=It*ft-Vt*J,kt=bt*Vt-Gt*It,de=J*Gt-ft*bt;if(s){if(xt<0||kt<0||de<0)return null}else if((xt<0||kt<0||de<0)&&(xt>0||kt>0||de>0))return null;let Bt=xt+kt+de;if(Bt===0)return null;let Zt=dt*(xt*V+kt*G+de*tt);return(Bt>0?Zt<0:Zt>0)?null:this.at(Zt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gc=new me,fi=new ca,Rr=new jn,Hc=new L,Ir=new L,qr=new L,Pr=new L,Wc=new L,Yc=new L,Jc=new L,Dr=new ht,Ur=new ht,Lr=new ht,al=new fe,Fr=new fe,Qc=new L,Nr=new L,be=class extends tn{constructor(t=new Le,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Fr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(al.fromBufferAttribute(a[c],e),o?Fr.addScaledVector(al,d):Fr.addScaledVector(al.sub(n),d))}n.add(Fr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(Rr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Rr,Hc)===null||fi.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),fi.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,_=u.length;A<_;A++){let g=u[A],p=a[g.materialIndex],v=Math.max(g.start,m.start),b=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let S=v,w=b;S<w;S+=3){let E=o.getX(S),f=o.getX(S+1),M=o.getX(S+2);s=Br(this,p,t,n,c,h,d,E,f,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let A=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=A,p=_;g<p;g+=3){let v=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=Br(this,a,t,n,c,h,d,v,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,_=u.length;A<_;A++){let g=u[A],p=a[g.materialIndex],v=Math.max(g.start,m.start),b=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=v,w=b;S<w;S+=3){let E=S,f=S+1,M=S+2;s=Br(this,p,t,n,c,h,d,E,f,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let A=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=A,p=_;g<p;g+=3){let v=g,b=g+1,S=g+2;s=Br(this,a,t,n,c,h,d,v,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ld(i,t,e,n,s,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xn,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nr);return c<e.near||c>e.far?null:{distance:c,point:Nr.clone(),object:i}}function Br(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ir),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Pr);let h=Ld(i,t,e,n,Ir,qr,Pr,Qc);if(h){let d=new L;qs.getBarycoord(Qc,Ir,qr,Pr,d),s&&(i.getVertexAttribute("uv",o,Dr),i.getVertexAttribute("uv",l,Ur),i.getVertexAttribute("uv",c,Lr),h.uv=new ht().addScaledVector(Dr,d.x).addScaledVector(Ur,d.y).addScaledVector(Lr,d.z)),r&&(i.getVertexAttribute("uv1",o,Dr),i.getVertexAttribute("uv1",l,Ur),i.getVertexAttribute("uv1",c,Lr),h.uv1=new ht().addScaledVector(Dr,d.x).addScaledVector(Ur,d.y).addScaledVector(Lr,d.z)),a&&(i.getVertexAttribute("normal",o,Wc),i.getVertexAttribute("normal",l,Yc),i.getVertexAttribute("normal",c,Jc),h.normal=new L().addScaledVector(Wc,d.x).addScaledVector(Yc,d.y).addScaledVector(Jc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};qs.getNormal(Ir,qr,Pr,u.normal),h.face=u,h.barycoord=d}return h}var ha=class extends Ye{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Me,h=Me,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=new jn,Fd=new ht(.5,.5),Vr=new L,ti=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=an,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],A=r[8],_=r[9],g=r[10],p=r[11],v=r[12],b=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,m-h,p-A,w-v).normalize(),s[1].setComponents(c+a,m+h,p+A,w+v).normalize(),s[2].setComponents(c+o,m+d,p+_,w+b).normalize(),s[3].setComponents(c-o,m-d,p-_,w-b).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,m-u,p-g,w-S).normalize();else if(s[4].setComponents(c-l,m-u,p-g,w-S).normalize(),e===an)s[5].setComponents(c+l,m+u,p+g,w+S).normalize();else if(e===Hi)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){pi.center.set(0,0,0);let e=Fd.distanceTo(t.center);return pi.radius=.7071067811865476+e,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xc=new me,ua=class i{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ti),n[s].setFromProjectionMatrix(Xc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ti),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Us=class extends Ye{constructor(t=[],e=Gn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var kn=class extends Ye{constructor(t,e,n=vn,s,r,a,o=Me,l=Me,c,h=wn,d=1){if(h!==wn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ls=class extends kn{constructor(t,e=vn,n=Gn,s,r,a=Me,o=Me,l,c=wn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ki=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;A("z","y","x",-1,-1,n,e,t,a,r,0),A("z","y","x",1,-1,n,e,-t,a,r,1),A("x","z","y",1,1,t,n,e,s,a,2),A("x","z","y",1,-1,t,n,-e,s,a,3),A("x","y","z",1,-1,t,e,n,s,r,4),A("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2));function A(_,g,p,v,b,S,w,E,f,M,q){let R=S/f,U=w/M,V=S/2,P=w/2,F=E/2,G=f+1,Q=M+1,O=0,tt=0,W=new L;for(let j=0;j<Q;j++){let dt=j*U-P;for(let bt=0;bt<G;bt++){let Gt=bt*R-V;W[_]=Gt*v,W[g]=dt*b,W[p]=F,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),d.push(bt/f),d.push(1-j/M),O+=1}}for(let j=0;j<M;j++)for(let dt=0;dt<f;dt++){let bt=u+dt+G*j,Gt=u+dt+G*(j+1),J=u+(dt+1)+G*(j+1),ft=u+(dt+1)+G*j;l.push(bt,Gt,ft),l.push(Gt,J,ft),tt+=6}o.addGroup(m,tt,q),m+=tt,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var da=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new L,S=new L,w=new L;for(let E=0;E<e.length;E+=3)m(e[E+0],b),m(e[E+1],S),m(e[E+2],w),l(b,S,w,v)}function l(v,b,S,w){let E=w+1,f=[];for(let M=0;M<=E;M++){f[M]=[];let q=v.clone().lerp(S,M/E),R=b.clone().lerp(S,M/E),U=E-M;for(let V=0;V<=U;V++)V===0&&M===E?f[M][V]=q:f[M][V]=q.clone().lerp(R,V/U)}for(let M=0;M<E;M++)for(let q=0;q<2*(E-M)-1;q++){let R=Math.floor(q/2);q%2===0?(u(f[M][R+1]),u(f[M+1][R]),u(f[M][R])):(u(f[M][R+1]),u(f[M+1][R+1]),u(f[M+1][R]))}}function c(v){let b=new L;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(v),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){let v=new L;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let S=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(S,1-w)}A(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],S=a[v+2],w=a[v+4],E=Math.max(b,S,w),f=Math.min(b,S,w);E>.9&&f<.1&&(b<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,b){let S=v*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function A(){let v=new L,b=new L,S=new L,w=new L,E=new ht,f=new ht,M=new ht;for(let q=0,R=0;q<r.length;q+=9,R+=6){v.set(r[q+0],r[q+1],r[q+2]),b.set(r[q+3],r[q+4],r[q+5]),S.set(r[q+6],r[q+7],r[q+8]),E.set(a[R+0],a[R+1]),f.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),w.copy(v).add(b).add(S).divideScalar(3);let U=g(w);_(E,R+0,v,U),_(f,R+2,b,U),_(M,R+4,S,U)}}function _(v,b,S,w){w<0&&v.x===1&&(a[b]=v.x-1),S.x===0&&S.z===0&&(a[b]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new me;for(let m=0;m<=t;m++){let A=m/t;s[m]=this.getTangentAt(A,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let A=Math.acos(ne(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,A))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ne(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let A=1;A<=t;A++)r[A].applyMatrix4(l.makeRotationAxis(s[A],m*A)),a[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ji=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fa=class extends ji{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zc=new L,Kc=new L,ol=new Xl,ll=new Xl,cl=new Xl,$i=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),c=Kc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,A=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);_<1e-4&&(_=1),A<1e-4&&(A=_),g<1e-4&&(g=_),ol.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,A,_,g),ll.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,A,_,g),cl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,A,_,g)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ll.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),cl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ol.calc(l),ll.calc(l),cl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Nd(i,t){let e=1-i;return e*e*t}function Bd(i,t){return 2*(1-i)*i*t}function Vd(i,t){return i*i*t}function Es(i,t,e,n){return Nd(i,t)+Bd(i,e)+Vd(i,n)}function Od(i,t){let e=1-i;return e*e*e*t}function kd(i,t){let e=1-i;return 3*e*e*i*t}function zd(i,t){return 3*(1-i)*i*i*t}function Gd(i,t){return i*i*i*t}function bs(i,t,e,n,s){return Od(i,t)+kd(i,e)+zd(i,n)+Gd(i,s)}var Ns=class extends en{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends en{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y),bs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bs=class extends en{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends en{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vs=class extends en{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends en{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y),Es(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(jc(o,l.x,c.x,h.x,d.x),jc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:$i,CubicBezierCurve:Ns,CubicBezierCurve3:pa,EllipseCurve:ji,LineCurve:Bs,LineCurve3:ma,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:ga,SplineCurve:Os}),Aa=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ks=class extends Aa{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bs(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vs(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ns(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Os(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ji(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ts=class extends ks{constructor(t){super(t),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ks().fromJSON(s))}return this}};function Hd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let m=i[u],A=i[u+1];m<o&&(o=m),A<l&&(l=A),m>h&&(h=m),A>d&&(d=A)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return zs(r,a,e,o,l,c,0),a}function Jh(i,t,e,n,s){let r;if(s===of(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$c(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$c(a/n|0,i[a],i[a+1],r);return r&&es(r,r.next)&&(Hs(r),r=r.next),r}function Ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(es(e,e.next)||ye(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Yd(i,n,s,r):Wd(i)){t.push(l.i,i.i,c.i),Hs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jd(Ai(i),t),zs(i,t,e,n,s,r,2)):a===2&&Qd(i,t,e,n,s,r):zs(Ai(i),t,e,n,s,r,1);break}}}function Wd(i){let t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=u&&A.y>=d&&A.y<=m&&_s(s,o,r,l,a,c,A.x,A.y)&&ye(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function Yd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,m=Math.min(o,l,c),A=Math.min(h,d,u),_=Math.max(o,l,c),g=Math.max(h,d,u),p=gl(m,A,t,e,n),v=gl(_,g,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=p&&S&&S.z<=v;){if(b.x>=m&&b.x<=_&&b.y>=A&&b.y<=g&&b!==s&&b!==a&&_s(o,h,l,d,c,u,b.x,b.y)&&ye(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=m&&S.x<=_&&S.y>=A&&S.y<=g&&S!==s&&S!==a&&_s(o,h,l,d,c,u,S.x,S.y)&&ye(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=_&&b.y>=A&&b.y<=g&&b!==s&&b!==a&&_s(o,h,l,d,c,u,b.x,b.y)&&ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=m&&S.x<=_&&S.y>=A&&S.y<=g&&S!==s&&S!==a&&_s(o,h,l,d,c,u,S.x,S.y)&&ye(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Jd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!es(n,s)&&Xh(n,e,e.next,s)&&Gs(n,s)&&Gs(s,n)&&(t.push(n.i,e.i,s.i),Hs(e),Hs(e.next),e=i=s),e=e.next}while(e!==i);return Ai(e)}function Qd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sf(a,o)){let l=Zh(a,o);a=Ai(a,a.next),l=Ai(l,l.next),zs(a,t,e,n,s,r,0),zs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(nf(c))}s.sort(Zd);for(let r=0;r<s.length;r++)e=Kd(s[r],e);return e}function Zd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Kd(i,t){let e=jd(i,t);if(!e)return t;let n=Zh(e,i);return Ai(n,n.next),Ai(e,e.next)}function jd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(es(i,e))return e;do{if(es(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Gs(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&$d(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function $d(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function tf(i,t,e,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _s(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Qh(i,t,e,n,s,r,a,o)}function sf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rf(i,t)&&(Gs(i,t)&&Gs(t,i)&&af(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||es(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function es(i,t){return i.x===t.x&&i.y===t.y}function Xh(i,t,e,n){let s=kr(ye(i,t,e)),r=kr(ye(i,t,n)),a=kr(ye(e,n,i)),o=kr(ye(e,n,t));return!!(s!==r&&a!==o||s===0&&Or(i,e,t)||r===0&&Or(i,n,t)||a===0&&Or(e,i,n)||o===0&&Or(e,t,n))}function Or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function kr(i){return i>0?1:i<0?-1:0}function rf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function af(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zh(i,t){let e=Al(i.i,i.x,i.y),n=Al(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $c(i,t,e,n){let s=Al(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xl=class{static triangulate(t,e,n=2){return Hd(t,e,n)}},mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];th(t),eh(n,t);let a=t.length;e.forEach(th);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,eh(n,e[l]);let o=xl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function th(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function eh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ws=class i extends Le{constructor(t=new ts([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:lf,b,S=!1,w,E,f,M;if(p){b=p.getSpacedPoints(h),S=!0,u=!1;let et=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,et),E=new L,f=new L,M=new L}u||(g=0,m=0,A=0,_=0);let q=o.extractPoints(c),R=q.shape,U=q.holes;!mi.isClockWise(R)&&(R=R.reverse());for(let et=0,lt=U.length;et<lt;et++){let at=U[et];mi.isClockWise(at)&&(U[et]=at.reverse())}function P(et){let at=10000000000000001e-36,Ct=et[0];for(let ot=1;ot<=et.length;ot++){let wt=ot%et.length,Lt=et[wt],Kt=Lt.x-Ct.x,ee=Lt.y-Ct.y,H=Kt*Kt+ee*ee,C=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Ct.x),Math.abs(Ct.y)),vt=at*C*C;if(H<=vt){et.splice(wt,1),ot--;continue}Ct=Lt}}P(R),U.forEach(P);let F=U.length,G=R;for(let et=0;et<F;et++){let lt=U[et];R=R.concat(lt)}function Q(et,lt,at){return lt||Ht("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(lt,at)}let O=R.length;function tt(et,lt,at){let Ct,ot,wt,Lt=et.x-lt.x,Kt=et.y-lt.y,ee=at.x-et.x,H=at.y-et.y,C=Lt*Lt+Kt*Kt,vt=Lt*H-Kt*ee;if(Math.abs(vt)>Number.EPSILON){let Rt=Math.sqrt(C),qt=Math.sqrt(ee*ee+H*H),nt=lt.x-Kt/Rt,re=lt.y+Lt/Rt,Mt=at.x-H/qt,Ot=at.y+ee/qt,T=((Mt-nt)*H-(Ot-re)*ee)/(Lt*H-Kt*ee);Ct=nt+Lt*T-et.x,ot=re+Kt*T-et.y;let x=Ct*Ct+ot*ot;if(x<=2)return new ht(Ct,ot);wt=Math.sqrt(x/2)}else{let Rt=!1;Lt>Number.EPSILON?ee>Number.EPSILON&&(Rt=!0):Lt<-Number.EPSILON?ee<-Number.EPSILON&&(Rt=!0):Math.sign(Kt)===Math.sign(H)&&(Rt=!0),Rt?(Ct=-Kt,ot=Lt,wt=Math.sqrt(C)):(Ct=Lt,ot=Kt,wt=Math.sqrt(C/2))}return new ht(Ct/wt,ot/wt)}let W=[];for(let et=0,lt=G.length,at=lt-1,Ct=et+1;et<lt;et++,at++,Ct++)at===lt&&(at=0),Ct===lt&&(Ct=0),W[et]=tt(G[et],G[at],G[Ct]);let j=[],dt,bt=W.concat();for(let et=0,lt=F;et<lt;et++){let at=U[et];dt=[];for(let Ct=0,ot=at.length,wt=ot-1,Lt=Ct+1;Ct<ot;Ct++,wt++,Lt++)wt===ot&&(wt=0),Lt===ot&&(Lt=0),dt[Ct]=tt(at[Ct],at[wt],at[Lt]);j.push(dt),bt=bt.concat(dt)}let Gt;if(g===0)Gt=mi.triangulateShape(G,U);else{let et=[],lt=[];for(let at=0;at<g;at++){let Ct=at/g,ot=m*Math.cos(Ct*Math.PI/2),wt=A*Math.sin(Ct*Math.PI/2)+_;for(let Lt=0,Kt=G.length;Lt<Kt;Lt++){let ee=Q(G[Lt],W[Lt],wt);kt(ee.x,ee.y,-ot),Ct===0&&et.push(ee)}for(let Lt=0,Kt=F;Lt<Kt;Lt++){let ee=U[Lt];dt=j[Lt];let H=[];for(let C=0,vt=ee.length;C<vt;C++){let Rt=Q(ee[C],dt[C],wt);kt(Rt.x,Rt.y,-ot),Ct===0&&H.push(Rt)}Ct===0&&lt.push(H)}}Gt=mi.triangulateShape(et,lt)}let J=Gt.length,ft=A+_;for(let et=0;et<O;et++){let lt=u?Q(R[et],bt[et],ft):R[et];S?(f.copy(w.normals[0]).multiplyScalar(lt.x),E.copy(w.binormals[0]).multiplyScalar(lt.y),M.copy(b[0]).add(f).add(E),kt(M.x,M.y,M.z)):kt(lt.x,lt.y,0)}for(let et=1;et<=h;et++)for(let lt=0;lt<O;lt++){let at=u?Q(R[lt],bt[lt],ft):R[lt];S?(f.copy(w.normals[et]).multiplyScalar(at.x),E.copy(w.binormals[et]).multiplyScalar(at.y),M.copy(b[et]).add(f).add(E),kt(M.x,M.y,M.z)):kt(at.x,at.y,d/h*et)}for(let et=g-1;et>=0;et--){let lt=et/g,at=m*Math.cos(lt*Math.PI/2),Ct=A*Math.sin(lt*Math.PI/2)+_;for(let ot=0,wt=G.length;ot<wt;ot++){let Lt=Q(G[ot],W[ot],Ct);kt(Lt.x,Lt.y,d+at)}for(let ot=0,wt=U.length;ot<wt;ot++){let Lt=U[ot];dt=j[ot];for(let Kt=0,ee=Lt.length;Kt<ee;Kt++){let H=Q(Lt[Kt],dt[Kt],Ct);S?kt(H.x,H.y+b[h-1].y,b[h-1].x+at):kt(H.x,H.y,d+at)}}}It(),Vt();function It(){let et=s.length/3;if(u){let lt=0,at=O*lt;for(let Ct=0;Ct<J;Ct++){let ot=Gt[Ct];de(ot[2]+at,ot[1]+at,ot[0]+at)}lt=h+g*2,at=O*lt;for(let Ct=0;Ct<J;Ct++){let ot=Gt[Ct];de(ot[0]+at,ot[1]+at,ot[2]+at)}}else{for(let lt=0;lt<J;lt++){let at=Gt[lt];de(at[2],at[1],at[0])}for(let lt=0;lt<J;lt++){let at=Gt[lt];de(at[0]+O*h,at[1]+O*h,at[2]+O*h)}}n.addGroup(et,s.length/3-et,0)}function Vt(){let et=s.length/3,lt=0;xt(G,lt),lt+=G.length;for(let at=0,Ct=U.length;at<Ct;at++){let ot=U[at];xt(ot,lt),lt+=ot.length}n.addGroup(et,s.length/3-et,1)}function xt(et,lt){let at=et.length;for(;--at>=0;){let Ct=at,ot=at-1;ot<0&&(ot=et.length-1);for(let wt=0,Lt=h+g*2;wt<Lt;wt++){let Kt=O*wt,ee=O*(wt+1),H=lt+Ct+Kt,C=lt+ot+Kt,vt=lt+ot+ee,Rt=lt+Ct+ee;Bt(H,C,vt,Rt)}}}function kt(et,lt,at){l.push(et),l.push(lt),l.push(at)}function de(et,lt,at){Zt(et),Zt(lt),Zt(at);let Ct=s.length/3,ot=v.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);ie(ot[0]),ie(ot[1]),ie(ot[2])}function Bt(et,lt,at,Ct){Zt(et),Zt(lt),Zt(Ct),Zt(lt),Zt(at),Zt(Ct);let ot=s.length/3,wt=v.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);ie(wt[0]),ie(wt[1]),ie(wt[3]),ie(wt[1]),ie(wt[2]),ie(wt[3])}function Zt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ie(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ml[s.type]().fromJSON(s)),new i(n,t.options)}},lf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],m=t[s*3+1],A=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-d),new ht(u,1-A),new ht(_,1-p)]:[new ht(o,1-l),new ht(h,1-d),new ht(m,1-A),new ht(g,1-p)]}};function cf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ys=class i extends da{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},zn=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],A=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let b=0;b<c;b++){let S=b*d-r;A.push(S,-v,0),_.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let b=v+c*p,S=v+c*(p+1),w=v+1+c*(p+1),E=v+1+c*p;m.push(b,S,E),m.push(S,w,E)}this.setIndex(m),this.setAttribute("position",new Ae(A,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Js=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,m=[],A=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],b=p/n,S=a+b*o,w=t*Math.cos(S),E=Math.sqrt(t*t-w*w),f=0;p===0&&a===0?f=.5/e:p===n&&l===Math.PI&&(f=-.5/e);for(let M=0;M<=e;M++){let q=M/e,R=s+q*r;d.x=-E*Math.cos(R),d.y=w,d.z=E*Math.sin(R),A.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(q+f,1-b),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=h[p][v+1],S=h[p][v],w=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&m.push(b,S,E),(p!==n-1||l<Math.PI)&&m.push(S,w,E)}this.setIndex(m),this.setAttribute("position",new Ae(A,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ei(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nh(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=Ei(i[e]);for(let s in n)t[s]=n[s]}return t}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Kh={clone:Ei,merge:ke},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ei(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xa=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ns=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qs=class extends ns{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return on('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){on('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var va=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fl:r=t,o=2*e-n;break;case pl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fl:a=t,l=2*n-e;break;case pl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,A=(n-e)/(s-e),_=A*A,g=_*A,p=-u*g+2*u*_-u*A,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*A+1,b=(-1-m)*g+(1.5+m)*_+.5*A,S=m*g-m*_;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+v*a[c+w]+b*a[l+w]+S*a[d+w];return r}},Sa=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_a=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends ei{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let A=(n-e)/(s-e),_=1-A;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*A;return r}let u=o*2,m=t-1;for(let A=0;A!==o;++A){let _=a[c+A],g=a[l+A],p=m*u+A*2,v=d[p],b=d[p+1],S=t*u+A*2,w=h[S],E=h[S+1],f=pf(n,e,v,w,s);r[A]=jh(f,_,b,E,g)}return r}};function jh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ff(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=jh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ff(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bi(e,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bi(t.times,Array),values:Bi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zr(t.settings)&&(n.settings={inTangents:Bi(t.settings.inTangents,Array),outTangents:Bi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case Yr:e=this.InterpolantFactoryMethodSmooth;break;case ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Yr;case this.InterpolantFactoryMethodBezier:return ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zr(this.settings)&&(ih(this.settings.inTangents,t),ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zr(this.settings)&&(sh(this.settings.inTangents,t),sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,m=d+n;for(let A=0;A!==n;++A){let _=e[d+A];if(_!==e[u+A]||_!==e[m+A]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=sa;var ni=class extends nn{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Ts;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="color";var Ta=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="number";var wa=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xs=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends nn{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Ts;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="vector";var Qr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(rh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!rh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function rh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ra=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],A=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$h=new Ra,is=class{constructor(t){this.manager=t!==void 0?t:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi=new WeakMap,Ia=class extends is{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Qr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Vi.get(a);d===void 0&&(d=[],Vi.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Wi("img");function l(){h(),e&&e(this);let d=Vi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onLoad&&m.onLoad(this)}Vi.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Qr.remove(`image:${t}`);let u=Vi.get(this)||[];for(let m=0;m<u.length;m++){let A=u[m];A.onError&&A.onError(d)}Vi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var xi=class extends is{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,a=new Ia(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zs=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var hl=new me,ah=new L,oh=new L,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Xe,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ti,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(ah),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gr=new L,Hr=new $e,bn=new L,vi=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gr,Hr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gr,Hr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zn=new L,lh=new ht,ch=new ht,Ue=class extends vi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,lh,ch),e.subVectors(ch,lh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends vi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vl=class extends qa{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},$s=class extends Zs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Oi=-90,ki=1,ss=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Oi,ki,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Oi,ki,t,e);r.layers=this.layers,this.add(r);let a=new Ue(Oi,ki,t,e);a.layers=this.layers,this.add(a);let o=new Ue(Oi,ki,t,e);o.layers=this.layers,this.add(o);let l=new Ue(Oi,ki,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Oi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Pa=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kl="\\[\\]\\.:\\/",mf=new RegExp("["+Kl+"]","g"),jl="[^"+Kl+"]",gf="[^"+Kl.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",jl),xf=/(WCOD+)?/.source.replace("WCOD",gf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),Mf=new RegExp("^"+Af+xf+vf+yf+"$"),Sf=["material","materials","bones","map"],Wr=["__proto__","constructor","prototype"],yl=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(t){let e=Mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wr.includes(n)||Wr.includes(e.objectIndex)||Wr.includes(s)||Wr.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=yl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WA=new Float32Array(1);var Ml=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function $l(i,t,e,n){let s=_f(n);switch(e){case kl:return i*t;case Gl:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case ri:return i*t*2/s.components*s.byteLength;case Oa:return i*t*2/s.components*s.byteLength;case zl:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case ka:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(i,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Ya:case Ja:case Xa:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case or:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case go:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lr:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _f(i){switch(i){case Xe:case Nl:return{byteLength:1,components:1};case os:case Bl:case Ze:return{byteLength:2,components:1};case Na:case Ba:return{byteLength:2,components:4};case vn:case Fa:case cn:return{byteLength:4,components:1};case Vl:case Ol:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let A;if(h instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)A=i.HALF_FLOAT;else if(h instanceof Uint16Array)A=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)A=i.SHORT;else if(h instanceof Uint32Array)A=i.UNSIGNED_INT;else if(h instanceof Int32Array)A=i.INT;else if(h instanceof Int8Array)A=i.BYTE;else if(h instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:A,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let A=1;A<u.length;A++){let _=u[m],g=u[A];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,u[m]=g)}u.length=m+1;for(let A=0,_=u.length;A<_;A++){let g=u[A];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ANISOTROPY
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,_p=`uniform sampler2D dfgLUT;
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
}`,Ep=`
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform float backgroundBlurriness;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Dm=`#define DISTANCE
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
}`,Um=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,jm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Tf,alphahash_pars_fragment:wf,alphamap_fragment:Cf,alphamap_pars_fragment:Rf,alphatest_fragment:If,alphatest_pars_fragment:qf,aomap_fragment:Pf,aomap_pars_fragment:Df,batching_pars_vertex:Uf,batching_vertex:Lf,begin_vertex:Ff,beginnormal_vertex:Nf,bsdfs:Bf,iridescence_fragment:Vf,bumpmap_pars_fragment:Of,clipping_planes_fragment:kf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Hf,color_fragment:Wf,color_pars_fragment:Yf,color_pars_vertex:Jf,color_vertex:Qf,common:Xf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:$f,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:Ap,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_pars_fragment:fp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:_p,lights_fragment_begin:Ep,lights_fragment_maps:bp,lights_fragment_end:Tp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:qp,map_fragment:Pp,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Lp,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Bp,morphcolor_vertex:Vp,morphnormal_vertex:Op,morphtarget_pars_vertex:kp,morphtarget_vertex:zp,normal_fragment_begin:Gp,normal_fragment_maps:Hp,normal_pars_fragment:Wp,normal_pars_vertex:Yp,normal_vertex:Jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:$p,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:Am,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:Sm,uv_vertex:_m,worldpos_vertex:Em,background_vert:bm,background_frag:Tm,backgroundCube_vert:wm,backgroundCube_frag:Cm,cube_vert:Rm,cube_frag:Im,depth_vert:qm,depth_frag:Pm,distance_vert:Dm,distance_frag:Um,equirect_vert:Lm,equirect_frag:Fm,linedashed_vert:Nm,linedashed_frag:Bm,meshbasic_vert:Vm,meshbasic_frag:Om,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Gm,meshmatcap_frag:Hm,meshnormal_vert:Wm,meshnormal_frag:Ym,meshphong_vert:Jm,meshphong_frag:Qm,meshphysical_vert:Xm,meshphysical_frag:Zm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:$m,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},ur=class extends we{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Mi});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=We),new ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Eo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ss(1,10,null),this._boxMesh=new be(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gn||t.mapping===si?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bo(i,t,e){return new ur(i,{minFilter:Hn,generateMipmaps:t,type:Ze,colorSpace:Cn,depthBuffer:e})}function us(i,t,e){return new Oe({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:De,blending:Mi,depthTest:!1,depthWrite:!1})}function tu(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rg=256,nu=256,ag=512,nc=class{constructor(t){this._cubeMapGenerator=new Eo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yo(6/r),16),rg),o=Math.min(2*a,nu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bo(a,!1,!1),n.texture.minFilter=We);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=og());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gn||t.mapping===si?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yo(s),nu),ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function og(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Dn={basic:{uniforms:ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ke([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ke([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ke([Et.points,Et.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ke([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ke([Et.common,Et.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ke([Et.sprite,Et.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ke([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ke([Et.lights,Et.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Dn.physical={uniforms:ke([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var So={r:0,b:0,g:0},lg=new me,Su=new Qt;Su.set(-1,0,0,0,1,0,0,0,1);function cg(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,A=null;function _(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let f=E.mapping;(f===Gn||f===si||f===er||f===nr)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(w):E=t.get(E)}return E}function g(w){let E=w.background,f=m.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(w,f));let M=w.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==M){let q=E.image;if(!(q&&(E.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;A===null&&(A=new nc(i)),f.renderTarget=A.fromTexture(E,M,f.renderTarget),f.texture!==E&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),E.addEventListener("dispose",f.onTextureDispose),f.texture=E),f.version=E.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function p(w){let E=!1,f=_(w);f===null?b(a,o):f&&f.isColor&&(b(f,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,E){let f=_(E);f&&f.isCubeTexture?(c===void 0&&(c=new be(new Ki(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Ei(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,q,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Su),c.material.toneMapped=oe.getTransfer(f.colorSpace)!==he,(h!==f||d!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new be(new zn(2,2),new Oe({name:"BackgroundMaterial",uniforms:Ei(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=oe.getTransfer(f.colorSpace)!==he,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,E){w.getRGB(So,Zl(i)),e.buffers.color.setClear(So.r,So.g,So.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:p,addToRenderList:v,dispose:S}}function hg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,V,P,F,G){let Q=!1,O=d(U,F,P,V);r!==O&&(r=O,c(r.object)),Q=m(U,F,P,G),Q&&A(U,F,P,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,S(U,V,P,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,V,P,F){let G=F.wireframe===!0,Q=n[V.id];Q===void 0&&(Q={},n[V.id]=Q);let O=U.isInstancedMesh===!0?U.id:0,tt=Q[O];tt===void 0&&(tt={},Q[O]=tt);let W=tt[P.id];W===void 0&&(W={},tt[P.id]=W);let j=W[G];return j===void 0&&(j=u(l()),W[G]=j),j}function u(U){let V=[],P=[],F=[];for(let G=0;G<e;G++)V[G]=0,P[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:P,attributeDivisors:F,object:U,attributes:{},index:null}}function m(U,V,P,F){let G=r.attributes,Q=V.attributes,O=0,tt=P.getAttributes();for(let W in tt)if(tt[W].location>=0){let dt=G[W],bt=Q[W];if(bt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),dt===void 0||dt.attribute!==bt||bt&&dt.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function A(U,V,P,F){let G={},Q=V.attributes,O=0,tt=P.getAttributes();for(let W in tt)if(tt[W].location>=0){let dt=Q[W];dt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor));let bt={};bt.attribute=dt,dt&&dt.data&&(bt.data=dt.data),G[W]=bt,O++}r.attributes=G,r.attributesNum=O,r.index=F}function _(){let U=r.newAttributes;for(let V=0,P=U.length;V<P;V++)U[V]=0}function g(U){p(U,0)}function p(U,V){let P=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;P[U]=1,F[U]===0&&(i.enableVertexAttribArray(U),F[U]=1),G[U]!==V&&(i.vertexAttribDivisor(U,V),G[U]=V)}function v(){let U=r.newAttributes,V=r.enabledAttributes;for(let P=0,F=V.length;P<F;P++)V[P]!==U[P]&&(i.disableVertexAttribArray(P),V[P]=0)}function b(U,V,P,F,G,Q,O){O===!0?i.vertexAttribIPointer(U,V,P,G,Q):i.vertexAttribPointer(U,V,P,F,G,Q)}function S(U,V,P,F){_();let G=F.attributes,Q=P.getAttributes(),O=V.defaultAttributeValues;for(let tt in Q){let W=Q[tt];if(W.location>=0){let j=G[tt];if(j===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let dt=j.normalized,bt=j.itemSize,Gt=t.get(j);if(Gt===void 0)continue;let J=Gt.buffer,ft=Gt.type,It=Gt.bytesPerElement,Vt=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===Fa;if(j.isInterleavedBufferAttribute){let xt=j.data,kt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,de=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Bt=0;Bt<W.locationSize;Bt++)p(W.location+Bt,xt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)g(W.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Bt=0;Bt<W.locationSize;Bt++)b(W.location+Bt,bt/W.locationSize,ft,dt,kt*It,(de+bt/W.locationSize*Bt)*It,Vt)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt,j.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<W.locationSize;xt++)b(W.location+xt,bt/W.locationSize,ft,dt,bt*It,bt/W.locationSize*xt*It,Vt)}}else if(O!==void 0){let dt=O[tt];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(W.location,dt);break;case 3:i.vertexAttrib3fv(W.location,dt);break;case 4:i.vertexAttrib4fv(W.location,dt);break;default:i.vertexAttrib1fv(W.location,dt)}}}}v()}function w(){q();for(let U in n){let V=n[U];for(let P in V){let F=V[P];for(let G in F){let Q=F[G];for(let O in Q)h(Q[O].object),delete Q[O];delete F[G]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let V=n[U.id];for(let P in V){let F=V[P];for(let G in F){let Q=F[G];for(let O in Q)h(Q[O].object),delete Q[O];delete F[G]}}delete n[U.id]}function f(U){for(let V in n){let P=n[V];for(let F in P){let G=P[F];if(G[U.id]===void 0)continue;let Q=G[U.id];for(let O in Q)h(Q[O].object),delete Q[O];delete G[U.id]}}}function M(U){for(let V in n){let P=n[V],F=U.isInstancedMesh===!0?U.id:0,G=P[F];if(G!==void 0){for(let Q in G){let O=G[Q];for(let tt in O)h(O[tt].object),delete O[tt];delete G[Q]}delete P[F],Object.keys(P).length===0&&delete n[V]}}}function q(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function ug(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==yn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let M=f===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Xe&&f!==cn&&!M&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:A,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:w,samples:E}}function fg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let A=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||A===null||A.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,b=v*4,S=p.clippingState||null;l.value=S,S=h(A,u,b,m);for(let w=0;w!==b;++w)S[w]=e[w];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,A){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,A!==!0||g===null){let p=m+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,S=m;b!==_;++b,S+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var iu=256,pg=3,mg=20,_u=256,Eu=16,gg=3,Ag=new L,xg=new Xt,cs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ag}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,A=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(xg));let g=new ss(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=A,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(iu,yo(t))}_fromTexture(t,e){t.mapping===Gn||t.mapping===si?this._setSize(t.image.length===0?iu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bo(t,!1,!1),n=Math.log2(t)-pg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=yg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Eu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(_u*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function vg(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_u}u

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
	`)}function yg(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eu}},`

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
	`)}function Mg(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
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
	`)}function Sg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===er||m===nr)if(t.has(u)){let A=t.get(u).texture;return o(A,u.mapping)}else{let A=u.image;if(A&&A.height>0){let _=new ur(A.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,A=m===er||m===nr,_=m===Gn||m===si;if(A||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new cs(i)),g=A?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return A&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new cs(i)),g=A?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,m){return m===er?u.mapping=Gn:m===nr&&(u.mapping=si),u}function l(u){let m=0,A=6;for(let _=0;_<A;_++)u[_]!==void 0&&m++;return m===A}function c(u){let m=u.target;m.removeEventListener("dispose",c);let A=t.get(m);A!==void 0&&(t.delete(m),A.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let A=e.get(m);A!==void 0&&(e.delete(m),A.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&on("WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let g in A.attributes)t.remove(A.attributes[g]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let _=r.get(A);_&&(t.remove(_),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(A){let _=A.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(A){let _=A.index,g=A.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,b=g.count>=65535?Ds:Ps,S=new b(Math.ceil(v/3)*6,1),w=S.array;if(_!==null){let f=_.array;p=_.version;for(let M=0,q=0;M<v;M+=3){let R=f[M+0],U=f[M+1],V=f[M+2];w[q++]=R,w[q++]=U,w[q++]=U,w[q++]=V,w[q++]=V,w[q++]=R}}else{p=g.version;for(let f=0,M=0;f<v;f+=3){let q=f+0,R=f+1,U=f+2;w[M++]=q,w[M++]=R,w[M++]=R,w[M++]=U,w[M++]=U,w[M++]=q}}S.version=p;let E=r.get(A);E&&t.remove(E),r.set(A,S)}function u(A){let _=r.get(A);if(_){let g=A.index;g!==null&&_.version<g.version&&d(A)}else d(A);return r.get(A)}function m(){for(let A in s){let _=s[A].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function bg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let _=0;for(let g=0;g<m;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Tg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wg(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let q=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",q)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;m===!0&&(b=1),A===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*w*4*d),f=new Rs(E,S,w,d);f.type=cn,f.needsUpdate=!0;let M=b*4;for(let R=0;R<d;R++){let U=g[R],V=p[R],P=v[R],F=S*w*4*R;for(let G=0;G<U.count;G++){let Q=G*M;m===!0&&(s.fromBufferAttribute(U,G),E[F+Q+0]=s.x,E[F+Q+1]=s.y,E[F+Q+2]=s.z,E[F+Q+3]=0),A===!0&&(s.fromBufferAttribute(V,G),E[F+Q+4]=s.x,E[F+Q+5]=s.y,E[F+Q+6]=s.z,E[F+Q+7]=0),_===!0&&(s.fromBufferAttribute(P,G),E[F+Q+8]=s.x,E[F+Q+9]=s.y,E[F+Q+10]=s.z,E[F+Q+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new ht(S,w)},n.set(o,u),o.addEventListener("dispose",q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let A=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Cg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Rg={[Cl]:"LINEAR_TONE_MAPPING",[Rl]:"REINHARD_TONE_MAPPING",[Il]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Ul]:"NEUTRAL_TONE_MAPPING",[Pl]:"CUSTOM_TONE_MAPPING"};function Ig(i,t,e,n,s,r){let a=new we(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new be(h,d),m=new Ks(-1,1,1,-1,0,1),A=null,_=null,g=!1,p,v=null,b=[],S=!1,w=performance.now();this.setSize=function(E,f){a.setSize(E,f),o!==null&&o.setSize(E,f),l!==null&&l.setSize(E,f);for(let M=0;M<b.length;M++){let q=b[M];q.setSize&&q.setSize(E,f)}},this.setEffects=function(E){b=E,S=b.length>0&&b[0].isRenderPass===!0;let f=a.width,M=a.height;b.length>0&&o===null&&(o=new we(f,M,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),l=new we(f,M,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let q=s===!0&&b.some(R=>R.needsDepthTexture===!0);q!==(a.depthTexture!==null)&&(q===!0&&c===null&&(c=new kn(f,M),r===!0&&(c.format=qn,c.type=_i)),a.dispose(),a.depthTexture=q?c:null,a.resolveDepthBuffer=q,a.storeMultisampledDepthBuffer=q);for(let R=0;R<b.length;R++){let U=b[R];U.setSize&&U.setSize(f,M),q&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(E,f){if(g||E.toneMapping===In&&b.length===0)return!1;if(v=f,f!==null){let M=f.width,q=f.height;(a.width!==M||a.height!==q)&&this.setSize(M,q)}return S===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=In,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=p,g=!0;let f=performance.now(),M=(f-w)/1e3;w=f;let q=a,R=o;for(let U=0;U<b.length;U++){let V=b[U];V.enabled!==!1&&(V.render(E,R,q,M),V.needsSwap!==!1&&(q=R,R=R===o?l:o))}if(A!==E.outputColorSpace||_!==E.toneMapping){A=E.outputColorSpace,_=E.toneMapping,d.defines={},oe.getTransfer(A)===he&&(d.defines.SRGB_TRANSFER="");let U=Rg[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=q.texture,E.setRenderTarget(v),E.render(u,m),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var bu=new Ye,Tu=new kn(1,1),wu=new Ls(1),Cu=new Rs,Ru=new la,Iu=new Us,su=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),lu=new Float32Array(4);function ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Re(e,n)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;ou.set(n),i.uniformMatrix3fv(this.addr,!1,ou),Re(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),Re(e,n)}}function Bg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function wo(i){return i.version===0&&(i.compareFunction=Yl,i.needsUpdate=!0),i}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wo(Tu):r=bu,e.setTexture2D(t||r,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ru,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wo(wu):r=Iu,e.setTextureCube(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cu,s)}function Zg(i){switch(i){case 5126:return qg;case 35664:return Pg;case 35665:return Dg;case 35666:return Ug;case 35674:return Lg;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return Bg;case 35667:case 35671:return Vg;case 35668:case 35672:return Og;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Gg;case 36295:return Hg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Kg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){let e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){let e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function t0(i,t){let e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function e0(i,t){let e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n0(i,t){let e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i0(i,t){let e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function a0(i,t){i.uniform3iv(this.addr,t)}function o0(i,t){i.uniform4iv(this.addr,t)}function l0(i,t){i.uniform1uiv(this.addr,t)}function c0(i,t){i.uniform2uiv(this.addr,t)}function h0(i,t){i.uniform3uiv(this.addr,t)}function u0(i,t){i.uniform4uiv(this.addr,t)}function d0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wo(Tu):a=bu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function f0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ru,r[a])}function p0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wo(wu):a=Iu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function m0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cu,r[a])}function g0(i){switch(i){case 5126:return Kg;case 35664:return jg;case 35665:return $g;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zg(e.type)}},sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g0(e.type)}},rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function cu(i,t){i.seq.push(t),i.map[t.id]=t}function A0(i,t,e){let n=i.name,s=n.length;for(tc.lastIndex=0;;){let r=tc.exec(n),a=tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cu(e,c===void 0?new ic(o,i,t):new sc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new rc(o),cu(e,d)),e=d}}}var ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);A0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x0=37297,v0=0;function y0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var uu=new Qt;function M0(i){oe._getMatrix(uu,oe.workingColorSpace,i);let t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function du(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y0(i.getShaderSource(t),o)}else return r}function S0(i,t){let e=M0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _0={[Cl]:"Linear",[Rl]:"Reinhard",[Il]:"Cineon",[ql]:"ACESFilmic",[Dl]:"AgX",[Ul]:"Neutral",[Pl]:"Custom"};function E0(i,t){let e=_0[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new L;function b0(){oe.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function w0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function hr(i){return i!==""}function fu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(R0,I0)}function I0(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ac(e)}var q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(q0,P0)}function P0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var D0={[yi]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function U0(i){return D0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L0={[si]:"ENVMAP_MODE_REFRACTION"};function F0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N0={[wl]:"ENVMAP_BLENDING_MULTIPLY",[Rh]:"ENVMAP_BLENDING_MIX",[Ih]:"ENVMAP_BLENDING_ADD"};function B0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N0[i.combine]||"ENVMAP_BLENDING_NONE"}function V0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F0(e),d=B0(e),u=T0(e),m=w0(r),A=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`)):(_=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),g=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?te.tonemapping_pars_fragment:"",e.toneMapping!==In?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,S0("linearToOutputTexel",e.outputColorSpace),b0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=ac(a),a=fu(a,e),a=pu(a,e),o=ac(o),o=fu(o,e),o=pu(o,e),a=mu(a),o=mu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+a,b=p+g+o,S=hu(s,s.VERTEX_SHADER,v),w=hu(s,s.FRAGMENT_SHADER,b);s.attachShader(A,S),s.attachShader(A,w),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function E(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(A)||"",V=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",F=U.trim(),G=V.trim(),Q=P.trim(),O=!0,tt=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,S,w);else{let W=du(s,S,"vertex"),j=du(s,w,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+j)}else F!==""?Yt("WebGLProgram: Program Info Log:",F):(G===""||Q==="")&&(tt=!1);tt&&(R.diagnostics={runnable:O,programLog:F,vertexShader:{log:G,prefix:_},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(S),s.deleteShader(w),f=new ls(s,A),M=C0(s,A)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(A,x0)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v0++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=S,this.fragmentShader=w,this}var O0=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lc(t),e.set(t,n)),n}},lc=class{constructor(t){this.id=O0++,this.code=t,this.usedTimes=0}};function k0(i){return i===ri||i===or||i===lr}function z0(i,t,e,n,s,r){let a=new Is,o=new oc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function A(f,M,q,R,U,V){let P=R.fog,F=U.geometry,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=t.get(f.envMap||G,Q),tt=u[f.type],W=n.precision;f.precision!==null&&(W=n.getMaxPrecision(f.precision),W!==f.precision&&Yt("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=j!==void 0?j.length:0,bt=0;F.morphAttributes.position!==void 0&&(bt=1),F.morphAttributes.normal!==void 0&&(bt=2),F.morphAttributes.color!==void 0&&(bt=3);let Gt,J,ft,It;if(tt){let _t=Dn[tt];Gt=_t.vertexShader,J=_t.fragmentShader}else{Gt=f.vertexShader,J=f.fragmentShader;let _t=o.getVertexShaderStage(f),$t=o.getFragmentShaderStage(f);o.update(f,_t,$t),ft=_t.id,It=$t.id}let Vt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),kt=U.isInstancedMesh===!0,de=U.isBatchedMesh===!0,Bt=!!f.map,Zt=!!f.matcap,ie=!!O,et=ie&&O.isPMREMTexture===!0,lt=!!f.aoMap,at=!!f.lightMap,Ct=!!f.bumpMap&&f.wireframe===!1,ot=!!f.normalMap,wt=!!f.displacementMap,Lt=!!f.emissiveMap,Kt=!!f.metalnessMap,ee=!!f.roughnessMap,H=f.anisotropy>0,C=f.clearcoat>0,vt=f.diffuseRoughness>0,Rt=f.dispersion>0,qt=f.retroreflectivity>0,nt=f.iridescence>0,re=f.sheen>0,Mt=f.transmission>0,Ot=H&&!!f.anisotropyMap,T=C&&!!f.clearcoatMap,x=C&&!!f.clearcoatNormalMap,N=C&&!!f.clearcoatRoughnessMap,it=vt&&!!f.diffuseRoughnessMap,$=nt&&!!f.iridescenceMap,ut=nt&&!!f.iridescenceThicknessMap,mt=re&&!!f.sheenColorMap,Z=re&&!!f.sheenRoughnessMap,K=!!f.specularMap,pt=!!f.specularColorMap,Pt=!!f.specularIntensityMap,I=Mt&&!!f.transmissionMap,X=Mt&&!!f.thicknessMap,st=!!f.gradientMap,ct=!!f.alphaMap,yt=f.alphaTest>0,St=!!f.alphaHash,Wt=!!f.extensions,rt=In;f.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let jt=et?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Nt={shaderID:tt,shaderType:f.type,shaderName:f.name,vertexShader:Gt,fragmentShader:J,defines:f.defines,customVertexShaderID:ft,customFragmentShaderID:It,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:de,batchingColor:de&&U._colorsTexture!==null,instancing:kt,instancingColor:kt&&U.instanceColor!==null,instancingMorph:kt&&U.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Bt,matcap:Zt,envMap:ie,envMapMode:ie&&O.mapping,envMapPMREM:et,envMapMaxLod:et?jt.length-1:null,envMapSize:et?jt[0].width:null,aoMap:lt,lightMap:at,bumpMap:Ct,normalMap:ot,displacementMap:wt,emissiveMap:Lt,normalMapObjectSpace:ot&&f.normalMapType===Dh,normalMapTangentSpace:ot&&f.normalMapType===vo,packedNormalMap:ot&&f.normalMapType===vo&&k0(f.normalMap.format),metalnessMap:Kt,roughnessMap:ee,anisotropy:H,anisotropyMap:Ot,clearcoat:C,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:N,diffuseRoughness:vt,diffuseRoughnessMap:it,dispersion:Rt,retroreflection:qt,iridescence:nt,iridescenceMap:$,iridescenceThicknessMap:ut,sheen:re,sheenColorMap:mt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:pt,specularIntensityMap:Pt,transmission:Mt,transmissionMap:I,thicknessMap:X,gradientMap:st,opaque:f.transparent===!1&&f.blending===as&&f.alphaToCoverage===!1,alphaMap:ct,alphaTest:yt,alphaHash:St,combine:f.combine,mapUv:Bt&&m(f.map.channel),aoMapUv:lt&&m(f.aoMap.channel),lightMapUv:at&&m(f.lightMap.channel),bumpMapUv:Ct&&m(f.bumpMap.channel),normalMapUv:ot&&m(f.normalMap.channel),displacementMapUv:wt&&m(f.displacementMap.channel),emissiveMapUv:Lt&&m(f.emissiveMap.channel),metalnessMapUv:Kt&&m(f.metalnessMap.channel),roughnessMapUv:ee&&m(f.roughnessMap.channel),anisotropyMapUv:Ot&&m(f.anisotropyMap.channel),clearcoatMapUv:T&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(f.sheenRoughnessMap.channel),specularMapUv:K&&m(f.specularMap.channel),specularColorMapUv:pt&&m(f.specularColorMap.channel),specularIntensityMapUv:Pt&&m(f.specularIntensityMap.channel),transmissionMapUv:I&&m(f.transmissionMap.channel),thicknessMapUv:X&&m(f.thicknessMap.channel),alphaMapUv:ct&&m(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ot||H),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Bt||ct),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&ot===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Bt&&f.map.isVideoTexture===!0&&oe.getTransfer(f.map.colorSpace)===he,decodeVideoTextureEmissive:Lt&&f.emissiveMap.isVideoTexture===!0&&oe.getTransfer(f.emissiveMap.colorSpace)===he,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ln,flipSided:f.side===De,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Wt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&f.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let q in f.defines)M.push(q),M.push(f.defines[q]);return f.isRawShaderMaterial===!1&&(g(M,f),p(M,f)),M.push(f.customProgramCacheKey),M.join()}function g(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function p(f,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){let M=u[f.type],q;if(M){let R=Dn[M];q=Kh.clone(R.uniforms)}else q=f.uniforms;return q}function b(f,M){let q=h.get(M);return q!==void 0?++q.usedTimes:(q=new V0(i,M,f,s),c.push(q),h.set(M,q)),q}function S(f){if(--f.usedTimes===0){let M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function E(){o.dispose()}return{getParameters:A,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function G0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,A,_,g,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:A,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=A,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function l(u,m,A,_,g,p,v){v.reversedDepth===!0&&(g=-g);let b=o(u,m,A,_,g,p);A.transmission>0?n.push(b):A.transparent===!0?s.push(b):e.push(b)}function c(u,m,A,_,g,p){let v=o(u,m,A,_,g,p);A.transmission>0?n.unshift(v):A.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||H0),n.length>1&&n.sort(m||Au),s.length>1&&s.sort(m||Au)}function d(){for(let u=t,m=i.length;u<m;u++){let A=i[u];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function W0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xu,i.set(n,[a])):s>=r.length?(a=new xu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Xt};break;case"SpotLight":e={position:new L,direction:new L,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function J0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Q0=0;function X0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z0(i){let t=new Y0,e=J0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new me,a=new me;function o(c){let h=0,d=0,u=0,m=0,A=0,_=0,g=0,p=0,v=0,b=0,S=0,w=0,E=0,f=0,M=0,q=0;c.sort(X0);for(let U=0,V=c.length;U<V;U++){let P=c[U],F=P.color,G=P.intensity,Q=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ri?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*G,d+=F.g*G,u+=F.b*G;else if(P.isSunLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[A]=j,n.sunShadowMap[A]=O;let dt=W.getViewportCount();for(let bt=0;bt<dt;bt++)n.sunShadowMatrix[_+bt]=W.getMatrix(bt),n.sunShadowCascade[_+bt]=W._cascadeData[bt];_+=dt,A++}n.sun[m]=tt,m++}else if(P.isDirectionalLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=P.shadow.matrix,w++}n.directional[g]=tt,g++}else if(P.isSpotLight){let tt=t.get(P);tt.position.setFromMatrixPosition(P.matrixWorld),tt.color.copy(F).multiplyScalar(G),tt.distance=Q,tt.coneCos=Math.cos(P.angle),tt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),tt.decay=P.decay,n.spot[v]=tt;let W=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&q++),n.spotLightMatrix[v]=W.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=O,f++}v++}else if(P.isRectAreaLight){let tt=t.get(P);tt.color.copy(F).multiplyScalar(G),tt.halfWidth.set(P.width*.5,0,0),tt.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=tt,b++}else if(P.isPointLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),tt.distance=P.distance,tt.decay=P.decay,P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=P.shadow.matrix,E++}n.point[p]=tt,p++}else if(P.isHemisphereLight){let tt=t.get(P);tt.skyColor.copy(P.color).multiplyScalar(G),tt.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[S]=tt,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==m||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==S||R.numSunShadows!==A||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==f||R.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=S,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+M-q,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=q,R.sunLength=m,R.directionalLength=g,R.pointLength=p,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=S,R.numSunShadows=A,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=f,R.numSpotMaps=M,n.version=Q0++)}function l(c,h){let d=0,u=0,m=0,A=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let S=c[v];if(S.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=n.spot[A];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),A++}else if(S.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function vu(i){let t=new Z0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vu(i),t.set(s,[o])):r>=a.length?(o=new vu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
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
}`,tA=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],eA=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],yu=new me,cr=new L,ec=new L;function nA(i,t,e){let n=new ti,s=new ht,r=new ht,a=new fe,o=new va,l=new ya,c={},h=e.maxTextureSize,d={[xn]:De,[De]:xn,[ln]:ln},u=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:j0,fragmentShader:$0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let A=new Le;A.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(A,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yi;let p=this.type;this.render=function(E,f,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===dh&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yi);let q=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Mi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let P=p!==this.type;P&&f.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=E.length;F<G;F++){let Q=E[F],O=Q.shadow;if(O===void 0){Yt("WebGLShadowMap:",Q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let tt=O.getFrameExtents();s.multiply(tt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===rs){if(Q.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new we(s.x,s.y,{format:ri,type:Ze,minFilter:We,magFilter:We,generateMipmaps:!1}),O.map.texture.name=Q.name+".shadowMap",O.map.depthTexture=new kn(s.x,s.y,cn),O.map.depthTexture.name=Q.name+".shadowMapDepth",O.map.depthTexture.format=wn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me}else Q.isPointLight?(O.map=new ur(s.x),O.map.depthTexture=new Ls(s.x,vn)):(O.map=new we(s.x,s.y),O.map.depthTexture=new kn(s.x,s.y,vn)),O.map.depthTexture.name=Q.name+".shadowMap",O.map.depthTexture.format=wn,this.type===yi?(O.map.depthTexture.compareFunction=W?Wl:Hl,O.map.depthTexture.minFilter=We,O.map.depthTexture.magFilter=We):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Q.isPointLight!==!0&&O.updateMatrices(Q,M);let dt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let bt=0;bt<j;bt++){let Gt=O.getCamera(bt);if(Q.isPointLight){let J=O.camera,ft=O.matrix,It=Q.distance||J.far;It!==J.far&&(J.far=It,J.updateProjectionMatrix()),cr.setFromMatrixPosition(Q.matrixWorld),J.position.copy(cr),ec.copy(J.position),ec.add(tA[bt]),J.up.copy(eA[bt]),J.lookAt(ec),J.updateMatrixWorld(),ft.makeTranslation(-cr.x,-cr.y,-cr.z),yu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(yu,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(O.map),i.clear());let J=O.getViewport(bt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),V.viewport(a)}n=O.getFrustum(bt),S(f,M,Gt,Q,dt,this.type)}O.isPointLightShadow!==!0&&this.type===rs&&v(O,M),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(q,R,U)};function v(E,f){let M=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new we(s.x,s.y,{format:ri,type:Ze}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(f,null,M,u,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(f,null,M,m,_,null)}function b(E,f,M,q){let R=null,U=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)R=U;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let V=R.uuid,P=f.uuid,F=c[V];F===void 0&&(F={},c[V]=F);let G=F[P];G===void 0&&(G=R.clone(),F[P]=G,f.addEventListener("dispose",w)),R=G}if(R.visible=f.visible,R.wireframe=f.wireframe,q===rs?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:d[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=M}return R}function S(E,f,M,q,R,U){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===rs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let F=t.update(E),G=E.material;if(Array.isArray(G)){let Q=F.groups;for(let O=0,tt=Q.length;O<tt;O++){let W=Q[O],j=G[W.materialIndex];if(j&&j.visible){let dt=b(E,j,q,U);E.onBeforeShadow(i,E,f,M,F,dt,W),i.renderBufferDirect(M,null,F,dt,E,W),E.onAfterShadow(i,E,f,M,F,dt,W)}}}else if(G.visible){let Q=b(E,G,q,U);E.onBeforeShadow(i,E,f,M,F,Q,null),i.renderBufferDirect(M,null,F,Q,E,null),E.onAfterShadow(i,E,f,M,F,Q,null)}}let P=E.children;for(let F=0,G=P.length;F<G;F++)S(P[F],f,M,q,R,U)}function w(E){E.target.removeEventListener("dispose",w);for(let M in c){let q=c[M],R=E.target.uuid;R in q&&(q[R].dispose(),delete q[R])}}}function iA(i,t){function e(){let I=!1,X=new fe,st=null,ct=new fe(0,0,0,0);return{setMask:function(yt){st!==yt&&!I&&(i.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){I=yt},setClear:function(yt,St,Wt,rt,jt){jt===!0&&(yt*=rt,St*=rt,Wt*=rt),X.set(yt,St,Wt,rt),ct.equals(X)===!1&&(i.clearColor(yt,St,Wt,rt),ct.copy(X))},reset:function(){I=!1,st=null,ct.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,st=null,ct=null,yt=null;return{setReversed:function(St){if(X!==St){let Wt=t.get("EXT_clip_control");St?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),X=St;let rt=yt;yt=null,this.setClear(rt)}},getReversed:function(){return X},setTest:function(St){St?xt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(St){st!==St&&!I&&(i.depthMask(St),st=St)},setFunc:function(St){if(X&&(St=Gh[St]),ct!==St){switch(St){case Xr:i.depthFunc(i.NEVER);break;case Zr:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case jr:i.depthFunc(i.EQUAL);break;case $r:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=St}},setLocked:function(St){I=St},setClear:function(St){yt!==St&&(yt=St,X&&(St=1-St),i.clearDepth(St))},reset:function(){I=!1,st=null,ct=null,yt=null,X=!1}}}function s(){let I=!1,X=null,st=null,ct=null,yt=null,St=null,Wt=null,rt=null,jt=null;return{setTest:function(Nt){I||(Nt?xt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Nt){X!==Nt&&!I&&(i.stencilMask(Nt),X=Nt)},setFunc:function(Nt,_t,$t){(st!==Nt||ct!==_t||yt!==$t)&&(i.stencilFunc(Nt,_t,$t),st=Nt,ct=_t,yt=$t)},setOp:function(Nt,_t,$t){(St!==Nt||Wt!==_t||rt!==$t)&&(i.stencilOp(Nt,_t,$t),St=Nt,Wt=_t,rt=$t)},setLocked:function(Nt){I=Nt},setClear:function(Nt){jt!==Nt&&(i.clearStencil(Nt),jt=Nt)},reset:function(){I=!1,X=null,st=null,ct=null,yt=null,St=null,Wt=null,rt=null,jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,A=[],_=null,g=!1,p=null,v=null,b=null,S=null,w=null,E=null,f=null,M=new Xt(0,0,0),q=0,R=!1,U=null,V=null,P=null,F=null,G=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=tt>=2);let j=null,dt={},bt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),J=new fe().fromArray(bt),ft=new fe().fromArray(Gt);function It(I,X,st,ct){let yt=new Uint8Array(4),St=i.createTexture();i.bindTexture(I,St),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<st;Wt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(X+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return St}let Vt={};Vt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Gi),ot(!1),wt(Sl),xt(i.CULL_FACE),at(Mi);function xt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function kt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function de(I,X){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[I]===X?!1:(i.bindFramebuffer(I,X),u[I]=X,!0)}function Bt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function Zt(I,X){let st=A,ct=!1;if(I){st=m.get(X),st===void 0&&(st=[],m.set(X,st));let yt=I.textures;if(st.length!==yt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Wt=yt.length;St<Wt;St++)st[St]=i.COLOR_ATTACHMENT0+St;st.length=yt.length,ct=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ct=!0);ct&&i.drawBuffers(st)}function ie(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let et={[Si]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};et[mh]=i.MIN,et[gh]=i.MAX;let lt={[Ah]:i.ZERO,[Ua]:i.ONE,[xh]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[yh]:i.DST_ALPHA,[vh]:i.ONE_MINUS_SRC_COLOR,[tr]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[Th]:i.ONE_MINUS_CONSTANT_COLOR,[wh]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function at(I,X,st,ct,yt,St,Wt,rt,jt,Nt){if(I===Mi){g===!0&&(kt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),I!==Da){if(I!==p||Nt!==R){if((v!==Si||w!==Si)&&(i.blendEquation(i.FUNC_ADD),v=Si,w=Si),Nt)switch(I){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}b=null,S=null,E=null,f=null,M.set(0,0,0),q=0,p=I,R=Nt}return}yt=yt||X,St=St||st,Wt=Wt||ct,(X!==v||yt!==w)&&(i.blendEquationSeparate(et[X],et[yt]),v=X,w=yt),(st!==b||ct!==S||St!==E||Wt!==f)&&(i.blendFuncSeparate(lt[st],lt[ct],lt[St],lt[Wt]),b=st,S=ct,E=St,f=Wt),(rt.equals(M)===!1||jt!==q)&&(i.blendColor(rt.r,rt.g,rt.b,jt),M.copy(rt),q=jt),p=I,R=!1}function Ct(I,X){I.side===ln?kt(i.CULL_FACE):xt(i.CULL_FACE);let st=I.side===De;X&&(st=!st),ot(st),I.blending===as&&I.transparent===!1?at(Mi):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function wt(I){I!==hh?(xt(i.CULL_FACE),I!==V&&(I===Sl?i.cullFace(i.BACK):I===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),V=I}function Lt(I){I!==P&&(O&&i.lineWidth(I),P=I)}function Kt(I,X,st){I?(xt(i.POLYGON_OFFSET_FILL),(F!==X||G!==st)&&(F=X,G=st,a.getReversed()&&(X=-X,st=-st),i.polygonOffset(X,st))):kt(i.POLYGON_OFFSET_FILL)}function ee(I){I?xt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function H(I){I===void 0&&(I=i.TEXTURE0+Q-1),j!==I&&(i.activeTexture(I),j=I)}function C(I,X,st){st===void 0&&(j===null?st=i.TEXTURE0+Q-1:st=j);let ct=dt[st];ct===void 0&&(ct={type:void 0,texture:void 0},dt[st]=ct),(ct.type!==I||ct.texture!==X)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(I,X||Vt[I]),ct.type=I,ct.texture=X)}function vt(){let I=dt[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function nt(){try{i.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function re(){try{i.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function N(){try{i.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function it(){try{i.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function $(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function ut(I,X){d[I]!==X&&(i.pixelStorei(I,X),d[I]=X)}function mt(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){ft.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ft.copy(I))}function K(I,X){let st=c.get(X);st===void 0&&(st=new WeakMap,c.set(X,st));let ct=st.get(I);ct===void 0&&(ct=i.getUniformBlockIndex(X,I.name),i.uniformBlockBinding(X,ct,ct),st.set(I,ct))}function pt(I,X,st){let yt=c.get(X).get(I);l[yt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,st),l[yt]=st)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,dt={},u={},l={},m=new WeakMap,A=[],_=null,g=!1,p=null,v=null,b=null,S=null,w=null,E=null,f=null,M=new Xt(0,0,0),q=0,R=!1,U=null,V=null,P=null,F=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:kt,bindFramebuffer:de,getBoundFramebuffer:Bt,drawBuffers:Zt,useProgram:ie,setBlending:at,setMaterial:Ct,setFlipSided:ot,setCullFace:wt,setLineWidth:Lt,setPolygonOffset:Kt,setScissorTest:ee,activeTexture:H,bindTexture:C,unbindTexture:vt,compressedTexImage2D:Rt,compressedTexImage3D:qt,texImage2D:N,texImage3D:it,pixelStorei:ut,getParameter:$,updateUBOMapping:K,uniformBlockBinding:pt,texStorage2D:T,texStorage3D:x,texSubImage2D:nt,texSubImage3D:re,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ot,scissor:mt,viewport:Z,reset:Pt}}function sA(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set,u,m=new WeakMap,A=new Set,_=new FinalizationRegistry(T=>A.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return g?new OffscreenCanvas(T,x):Wi("canvas")}function v(T,x,N){let it=1,$=Ot(T);if(($.width>N||$.height>N)&&(it=N/Math.max($.width,$.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ut=Math.floor(it*$.width),mt=Math.floor(it*$.height);u===void 0&&(u=p(ut,mt));let Z=x?p(ut,mt):u;return Z.width=ut,Z.height=mt,Z.getContext("2d").drawImage(T,0,0,ut,mt),Yt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ut+"x"+mt+")."),Z}else return"data"in T&&Yt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function b(T){return T.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,N,it,$,ut=!1){if(T!==null){if(i[T]!==void 0)return i[T];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8),N===i.UNSIGNED_SHORT&&mt&&(Z=mt.R16_EXT),N===i.SHORT&&mt&&(Z=mt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),x===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8),N===i.UNSIGNED_SHORT&&mt&&(Z=mt.RG16_EXT),N===i.SHORT&&mt&&(Z=mt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&mt&&(Z=mt.RGB16_EXT),N===i.SHORT&&mt&&(Z=mt.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let K=ut?ws:oe.getTransfer($);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=K===he?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&mt&&(Z=mt.RGBA16_EXT),N===i.SHORT&&mt&&(Z=mt.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function f(T,x){let N;return T?x===null||x===vn||x===_i?N=i.DEPTH24_STENCIL8:x===cn?N=i.DEPTH32F_STENCIL8:x===os&&(N=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===vn||x===_i?N=i.DEPTH_COMPONENT24:x===cn?N=i.DEPTH_COMPONENT32F:x===os&&(N=i.DEPTH_COMPONENT16),N}function M(T,x){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==Me&&T.minFilter!==We?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function q(T){let x=new WeakRef(T);n.get(T).__ref=x,A.add(x),_.register(T,x,x)}function R(T){let x=n.get(T).__ref;x!==void 0&&(A.delete(x),_.unregister(x))}function U(T){P(T.target)}function V(T){F(T.target)}function P(T){T.removeEventListener("dispose",U),R(T),Q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function F(T){T.removeEventListener("dispose",V),R(T),tt(T)}function G(){for(let T of A){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?F(x):P(x))}A.clear(),d.clear()}function Q(T){let x=n.get(T);if(x.__webglInit===void 0)return;let N=T.source,it=m.get(N);if(it){let $=it[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(T),Object.keys(it).length===0&&m.delete(N)}n.remove(T)}function O(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let N=T.source,it=m.get(N);delete it[x.__cacheKey],a.memory.textures--}function tt(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let N=T.depthTexture;if(N&&N.renderTarget===T&&P(N),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ut=0;ut<x.__webglFramebuffer[$].length;ut++)i.deleteFramebuffer(x.__webglFramebuffer[$][ut]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=T.textures;for(let $=0,ut=it.length;$<ut;$++){let mt=n.get(it[$]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(it[$])}n.remove(T)}let W=0;function j(){W=0}function dt(){return W}function bt(T){W=T}function Gt(){let T=W;return T>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ft(T,x){let N=n.get(T);if(T.isVideoTexture&&re(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let it=T.image;if(it===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(N,T,x);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function It(T,x){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){at(N,T,x);return}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function Vt(T,x){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){at(N,T,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function xt(T,x){let N=n.get(T);if(T.version>0&&N.__version!==T.version){Ct(N,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let kt={[na]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},de={[Me]:i.NEAREST,[La]:i.NEAREST_MIPMAP_NEAREST,[Fl]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[qh]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},Bt={[Lh]:i.NEVER,[Yl]:i.ALWAYS,[Fh]:i.LESS,[Hl]:i.LEQUAL,[Nh]:i.EQUAL,[Wl]:i.GEQUAL,[Bh]:i.GREATER,[Vh]:i.NOTEQUAL};function Zt(T,x){let N=x.magFilter,it=x.minFilter;if(x.type===cn&&x.format!==wn&&x.format!==qn&&t.has("OES_texture_float_linear")===!1&&((N!==Me||it!==Me&&it!==La)&&on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Me,it=it!==Me&&it!==We&&x.mipmaps.length>0?La:Me),i.texParameteri(T,i.TEXTURE_WRAP_S,kt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,kt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,kt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[N]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[it]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Me||x.minFilter!==Fl&&x.minFilter!==Hn||x.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ie(T,x){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",U),q(x));let it=x.source,$=m.get(it);$===void 0&&($={},m.set(it,$));let ut=J(x);if(ut!==T.__cacheKey){$[ut]===void 0&&($[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),$[ut].usedTimes++;let mt=$[T.__cacheKey];mt!==void 0&&($[T.__cacheKey].usedTimes--,mt.usedTimes===0&&O(x)),T.__cacheKey=ut,T.__webglTexture=$[ut].texture}return N}function et(T,x,N){return Math.floor(Math.floor(T/N)/x)}function lt(T,x,N,it){let ut=T.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,it,x.data);else{ut.sort((Pt,I)=>Pt.start-I.start);let mt=0;for(let Pt=1;Pt<ut.length;Pt++){let I=ut[mt],X=ut[Pt],st=I.start+I.count,ct=et(X.start,x.width,4),yt=et(I.start,x.width,4);X.start<=st+1&&ct===yt&&et(X.start+X.count-1,x.width,4)===ct?I.count=Math.max(I.count,X.start+X.count-I.start):(++mt,ut[mt]=X)}ut.length=mt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Pt=0,I=ut.length;Pt<I;Pt++){let X=ut[Pt],st=Math.floor(X.start/4),ct=Math.ceil(X.count/4),yt=st%x.width,St=Math.floor(st/x.width),Wt=ct,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,yt,St,Wt,rt,N,it,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function at(T,x,N){let it=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=i.TEXTURE_3D);let $=ie(T,x),ut=x.source;e.bindTexture(it,T.__webglTexture,i.TEXTURE0+N);let mt=n.get(ut);if(ut.version!==mt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let rt=oe.getPrimaries(oe.workingColorSpace),jt=x.colorSpace===Wn?null:oe.getPrimaries(x.colorSpace),Nt=x.colorSpace===Wn||rt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=v(x.image,!1,s.maxTextureSize);K=Mt(x,K);let pt=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type),I=E(x.internalFormat,pt,Pt,x.normalized,x.colorSpace,x.isVideoTexture);Zt(it,x);let X,st=x.mipmaps,ct=x.isVideoTexture!==!0,yt=mt.__version===void 0||$===!0,St=ut.dataReady,Wt=M(x,K);if(x.isDepthTexture)I=f(x.format===qn,x.type),yt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,pt,Pt,null));else if(x.isDataTexture)if(st.length>0){ct&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,I,st[0].width,st[0].height);for(let rt=0,jt=st.length;rt<jt;rt++)X=st[rt],ct?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,X.width,X.height,pt,Pt,X.data):e.texImage2D(i.TEXTURE_2D,rt,I,X.width,X.height,0,pt,Pt,X.data);x.generateMipmaps=!1}else ct?(yt&&e.texStorage2D(i.TEXTURE_2D,Wt,I,K.width,K.height),St&&lt(x,K,pt,Pt)):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,pt,Pt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ct&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,I,st[0].width,st[0].height,K.depth);for(let rt=0,jt=st.length;rt<jt;rt++)if(X=st[rt],x.format!==yn)if(pt!==null)if(ct){if(St)if(x.layerUpdates.size>0){let Nt=$l(X.width,X.height,x.format,x.type);for(let _t of x.layerUpdates){let $t=X.data.subarray(_t*Nt/X.data.BYTES_PER_ELEMENT,(_t+1)*Nt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,_t,X.width,X.height,1,pt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,X.width,X.height,K.depth,pt,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,I,X.width,X.height,K.depth,0,X.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,X.width,X.height,K.depth,pt,Pt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,I,X.width,X.height,K.depth,0,pt,Pt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ct&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,I,st[0].width,st[0].height);for(let rt=0,jt=st.length;rt<jt;rt++)X=st[rt],x.format!==yn?pt!==null?ct?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,X.width,X.height,pt,X.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,I,X.width,X.height,0,X.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,X.width,X.height,pt,Pt,X.data):e.texImage2D(i.TEXTURE_2D,rt,I,X.width,X.height,0,pt,Pt,X.data)}else if(x.isDataArrayTexture)if(ct){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,I,K.width,K.height,K.depth),St)if(x.layerUpdates.size>0){let rt=$l(K.width,K.height,x.format,x.type);for(let jt of x.layerUpdates){let Nt=K.data.subarray(jt*rt/K.data.BYTES_PER_ELEMENT,(jt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,K.width,K.height,1,pt,Pt,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,Pt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,pt,Pt,K.data);else if(x.isData3DTexture)ct?(yt&&e.texStorage3D(i.TEXTURE_3D,Wt,I,K.width,K.height,K.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,Pt,K.data)):e.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,pt,Pt,K.data);else if(x.isFramebufferTexture){if(yt)if(ct)e.texStorage2D(i.TEXTURE_2D,Wt,I,K.width,K.height);else{let rt=K.width,jt=K.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,I,rt,jt,0,pt,Pt,null),rt>>=1,jt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),d.add(x),rt.onpaint=$t=>{let _e=$t.changedElements;for(let hn of d)_e.includes(hn.image)&&(hn.needsUpdate=!0)},rt.requestPaint();return}let jt;try{jt=rt.getElementImageDefaultSize(K)}catch($t){if($t.name!=="InvalidStateError")throw $t;rt.requestPaint();return}let Nt=Math.ceil(jt.width),_t=Math.ceil(jt.height);if(Nt===0||_t===0)return;(yt||T.__width!==Nt||T.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Nt,T.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Nt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&yt){let rt=Ot(st[0]);e.texStorage2D(i.TEXTURE_2D,Wt,I,rt.width,rt.height)}for(let rt=0,jt=st.length;rt<jt;rt++)X=st[rt],ct?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt,Pt,X):e.texImage2D(i.TEXTURE_2D,rt,I,pt,Pt,X);x.generateMipmaps=!1}else if(ct){if(yt){let rt=Ot(K);e.texStorage2D(i.TEXTURE_2D,Wt,I,rt.width,rt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Pt,K)}else e.texImage2D(i.TEXTURE_2D,0,I,pt,Pt,K);b(x)&&x.mipmapsAutoUpdate===!0&&S(it),mt.__version=ut.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ct(T,x,N){if(x.image.length!==6)return;let it=ie(T,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+N);let ut=n.get($);if($.version!==ut.__version||it===!0){e.activeTexture(i.TEXTURE0+N);let mt=oe.getPrimaries(oe.workingColorSpace),Z=x.colorSpace===Wn?null:oe.getPrimaries(x.colorSpace),K=x.colorSpace===Wn||mt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pt=x.isCompressedTexture||x.image[0].isCompressedTexture,Pt=x.image[0]&&x.image[0].isDataTexture,I=[];for(let _t=0;_t<6;_t++)!pt&&!Pt?I[_t]=v(x.image[_t],!0,s.maxCubemapSize):I[_t]=Pt?x.image[_t].image:x.image[_t],I[_t]=Mt(x,I[_t]);let X=I[0],st=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),yt=E(x.internalFormat,st,ct,x.normalized,x.colorSpace),St=x.isVideoTexture!==!0,Wt=ut.__version===void 0||it===!0,rt=$.dataReady,jt=M(x,X);Zt(i.TEXTURE_CUBE_MAP,x);let Nt;if(x.isDepthTexture){if(yt=f(x.format===qn,x.type),Wt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,X.width,X.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,X.width,X.height,0,st,ct,null)}else if(pt){St&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,yt,X.width,X.height);for(let _t=0;_t<6;_t++){Nt=I[_t].mipmaps;for(let $t=0;$t<Nt.length;$t++){let _e=Nt[$t];x.format!==yn?st!==null?St?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t,0,0,_e.width,_e.height,st,_e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t,yt,_e.width,_e.height,0,_e.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t,0,0,_e.width,_e.height,st,ct,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t,yt,_e.width,_e.height,0,st,ct,_e.data)}}}else{if(Nt=x.mipmaps,St&&Wt){Nt.length>0&&jt++;let _t=Ot(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,yt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Pt){St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,I[_t].width,I[_t].height,st,ct,I[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,I[_t].width,I[_t].height,0,st,ct,I[_t].data);for(let $t=0;$t<Nt.length;$t++){let hn=Nt[$t].image[_t].image;St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t+1,0,0,hn.width,hn.height,st,ct,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t+1,yt,hn.width,hn.height,0,st,ct,hn.data)}}else{St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,st,ct,I[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,st,ct,I[_t]);for(let $t=0;$t<Nt.length;$t++){let _e=Nt[$t];St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t+1,0,0,st,ct,_e.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,$t+1,yt,st,ct,_e.image[_t])}}}b(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ut.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ot(T,x,N,it,$,ut){let mt=r.convert(N.format,N.colorSpace),Z=r.convert(N.type),K=E(N.internalFormat,mt,Z,N.normalized,N.colorSpace),pt=n.get(x),Pt=n.get(N);if(Pt.__renderTarget=x,!pt.__hasExternalTextures){let I=Math.max(1,x.width>>ut),X=Math.max(1,x.height>>ut);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ut,K,I,X,x.depth,0,mt,Z,null):e.texImage2D($,ut,K,I,X,0,mt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),nt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,$,Pt.__webglTexture,0,qt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,$,Pt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(T,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let it=x.depthTexture,$=it&&it.isDepthTexture?it.type:null,ut=f(x.stencilBuffer,$),mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;nt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(x),ut,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(x),ut,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ut,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,T)}else{let it=x.textures;for(let $=0;$<it.length;$++){let ut=it[$],mt=r.convert(ut.format,ut.colorSpace),Z=r.convert(ut.type),K=E(ut.internalFormat,mt,Z,ut.normalized,ut.colorSpace);nt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(x),K,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(T,x,N){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let ut=it?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||ut.width!==x.width||ut.height!==x.height)&&(ut.width=x.width,ut.height=x.height,x.depthTexture.needsUpdate=!0),it?xt(x.depthTexture,0):ft(x.depthTexture,0);let mt=$.__webglTexture,Z=qt(x),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,pt=x.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===wn)nt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,mt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,mt,0);else if(x.depthTexture.format===qn)nt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,mt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(T){let x=n.get(T),N=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",$)};it.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=it}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let it=0;it<6;it++)Lt(x.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?Lt(x.__webglFramebuffer[0],T,0):Lt(x.__webglFramebuffer,T,0);else if(N){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=i.createRenderbuffer(),wt(x.__webglDepthbuffer[it],T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),wt(x.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(T,x,N){let it=n.get(T);x!==void 0&&ot(it.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Kt(T)}function H(T){let x=T.texture,N=n.get(T),it=n.get(x);T.addEventListener("dispose",V),q(T);let $=T.textures,ut=T.isWebGLCubeRenderTarget===!0,mt=$.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=x.version,a.memory.textures++),ut){N.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){N.__webglFramebuffer[Z]=[];for(let K=0;K<x.mipmaps.length;K++)N.__webglFramebuffer[Z][K]=i.createFramebuffer()}else N.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){N.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)N.__webglFramebuffer[Z]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(mt)for(let Z=0,K=$.length;Z<K;Z++){let pt=n.get($[Z]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&nt(T)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let K=$[Z];N.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[Z]);let pt=r.convert(K.format,K.colorSpace),Pt=r.convert(K.type),I=E(K.internalFormat,pt,Pt,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),X=qt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,N.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(N.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ot(N.__webglFramebuffer[Z][K],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else ot(N.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Z=0,K=$.length;Z<K;Z++){let pt=$[Z],Pt=n.get(pt),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Pt.__webglTexture),Zt(I,pt),ot(N.__webglFramebuffer,T,pt,i.COLOR_ATTACHMENT0+Z,I,0),b(pt)&&S(I)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),Zt(Z,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ot(N.__webglFramebuffer[K],T,x,i.COLOR_ATTACHMENT0,Z,K);else ot(N.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Z,0);b(x)?S(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Kt(T)}function C(T){let x=T.textures;for(let N=0,it=x.length;N<it;N++){let $=x[N];if(b($)&&$.mipmapsAutoUpdate===!0){let ut=w(T),mt=n.get($).__webglTexture;e.bindTexture(ut,mt),S(ut),e.unbindTexture()}}}let vt=[];function Rt(T){if(T.samples>0){if(nt(T)===!1){let x=T.textures,N=T.width,it=T.height,$=i.COLOR_BUFFER_BIT,ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(T),Z=x.length>1;if(Z)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Pt=n.get(x[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,N,it,0,0,N,it,$,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+pt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&vt.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Pt=n.get(x[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function qt(T){return Math.min(s.maxSamples,T.samples)}function nt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function re(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Mt(T,x){let N=T.colorSpace,it=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Cn&&N!==Wn&&(oe.getTransfer(N)===he?(it!==yn||$!==Xe)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",N)),x}function Ot(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=j,this.getTextureUnits=dt,this.setTextureUnits=bt,this.setTexture2D=ft,this.setTexture2DArray=It,this.setTexture3D=Vt,this.setTextureCube=xt,this.rebindTextures=ee,this.setupRenderTarget=H,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=nt,this.dispose=G}function rA(i,t){function e(n,s=Wn){let r,a=oe.getTransfer(s);if(n===Xe)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nl)return i.BYTE;if(n===Bl)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Ze)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===zl)return i.RGB;if(n===yn)return i.RGBA;if(n===wn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ga||n===Ha||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Ja||n===Qa||n===Xa||n===Za||n===or||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Ja)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ja||n===$a||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===go||n===Ao||n===lr||n===xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var aA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oA=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:aA,fragmentShader:oA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,A=null,_=typeof XRWebGLBinding<"u",g=new cc,p={},v=e.getContextAttributes(),b=null,S=null,w=[],E=[],f=new ht,M=null,q=null,R=new Ue;R.viewport=new fe;let U=new Ue;U.viewport=new fe;let V=[R,U],P=new Pa,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=w[J];return ft===void 0&&(ft=new Qi,w[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=w[J];return ft===void 0&&(ft=new Qi,w[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=w[J];return ft===void 0&&(ft=new Qi,w[J]=ft),ft.getHandSpace()};function Q(J){let ft=E.indexOf(J.inputSource);if(ft===-1)return;let It=w[ft];It!==void 0&&(It.update(J.inputSource,J.frame,c||a),It.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",tt);for(let J=0;J<w.length;J++){let ft=E[J];ft!==null&&(E[J]=null,w[J].disconnect(ft))}F=null,G=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(b),m=null,u=null,d=null,s=null,S=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(f.width,f.height,!1),q!==null){let J=q.camera;J.fov=q.fov,J.zoom=q.zoom,J.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Vt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=v.stencil?qn:wn,Vt=v.stencil?_i:vn);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new we(u.textureWidth,u.textureHeight,{format:yn,type:Xe,depthTexture:new kn(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new we(m.framebufferWidth,m.framebufferHeight,{format:yn,type:Xe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(J){for(let ft=0;ft<J.removed.length;ft++){let It=J.removed[ft],Vt=E.indexOf(It);Vt>=0&&(E[Vt]=null,w[Vt].disconnect(It))}for(let ft=0;ft<J.added.length;ft++){let It=J.added[ft],Vt=E.indexOf(It);if(Vt===-1){for(let kt=0;kt<w.length;kt++)if(kt>=E.length){E.push(It),Vt=kt;break}else if(E[kt]===null){E[kt]=It,Vt=kt;break}if(Vt===-1)break}let xt=w[Vt];xt&&xt.connect(It)}}function W(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,It=J.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(It=g.depthFar)),P.near=U.near=R.near=ft,P.far=U.far=R.far=It,(F!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,G=P.far),P.layers.mask=J.layers.mask|6,R.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;let Vt=J.parent,xt=P.cameras;W(P,Vt);for(let kt=0;kt<xt.length;kt++)W(xt[kt],Vt);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),q===null&&J.isPerspectiveCamera&&(q={camera:J,fov:J.fov,zoom:J.zoom}),j(J,P,Vt)};function j(J,ft,It){It===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ra*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(J){return p[J]};let dt=null;function bt(J,ft){if(h=ft.getViewerPose(c||a),A=ft,h!==null){let It=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let Vt=!1;It.length!==P.cameras.length&&(P.cameras.length=0,Vt=!0);for(let Bt=0;Bt<It.length;Bt++){let Zt=It[Bt],ie=null;if(m!==null)ie=m.getViewport(Zt);else{let lt=d.getViewSubImage(u,Zt);ie=lt.viewport,Bt===0&&(t.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(S))}let et=V[Bt];et===void 0&&(et=new Ue,et.layers.enable(Bt),et.viewport=new fe,V[Bt]=et),et.matrix.fromArray(Zt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Zt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ie.x,ie.y,ie.width,ie.height),Bt===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Vt===!0&&P.cameras.push(et)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Bt=d.getDepthInformation(It[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<It.length;Bt++){let Zt=It[Bt].camera;if(Zt){let ie=p[Zt];ie||(ie=new Fs,p[Zt]=ie);let et=d.getCameraImage(Zt);ie.sourceTexture=et}}}}for(let It=0;It<w.length;It++){let Vt=E[It],xt=w[It];Vt!==null&&xt!==void 0&&xt.update(Vt,ft,c||a)}dt&&dt(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),A=null}let Gt=new Mu;Gt.setAnimationLoop(bt),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}},lA=new me,qu=new Qt;qu.set(-1,0,0,0,1,0,0,0,1);function cA(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),A(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===De&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===De&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,S=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(lA.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function A(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hA(i,t,e,n){let s={},r={};function a(v,b){let S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,b){let S=s[v.id];S===void 0&&(A(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(v,w);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let b=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],S=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,f=S.length;E<f;E++){let M=S[E];if(Array.isArray(M))for(let q=0,R=M.length;q<R;q++)h(M[q],E,q,w);else h(M,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,S,w){if(u(v,b,S,w)===!0){let E=v.__offset,f=v.value;if(Array.isArray(f)){let M=0;for(let q=0;q<f.length;q++){let R=f[q],U=_(R,!0);d(R,v.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function d(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function u(v,b,S,w){let E=v.value,f=b+"_"+S;if(Array.isArray(E)){w[f]===void 0&&(w[f]=[]);let M=w[f],q=!1;for(let R=0;R<E.length;R++)m(E[R],M,R)===!0&&(q=!0);return q}return m(E,w,f)}function m(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let w=b[S];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function A(v){let b=v.uniforms,S=0,w=16;for(let f=0,M=b.length;f<M;f++){let q=Array.isArray(b[f])?b[f]:[b[f]];for(let R=0,U=q.length;R<U;R++){let V=q[R],P=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(b[f])||Array.isArray(V.value),G=S;for(let O=0,tt=P.length;O<tt;O++){let W=P[O],j=_(W,F),dt=S%w,bt=dt%j.boundary,Gt=dt+bt;S+=bt,Gt!==0&&w-Gt<j.storage&&(S+=w-Gt),O===0&&(G=S),S+=j.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((S-G)/Float32Array.BYTES_PER_ELEMENT),V.__offset=G}}let E=S%w;return E>0&&(S+=w-E),v.__size=S,v.__cache={},this}function _(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var uA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function dA(){return Pn===null&&(Pn=new ha(uA,16,16,ri,Ze),Pn.name="DFG_LUT",Pn.minFilter=We,Pn.magFilter=We,Pn.wrapS=Tn,Pn.wrapT=Tn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var hs=class{constructor(t={}){let{canvas:e=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Xe}=t;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let _=m,g=new Set([ka,Oa,Va]),p=new Set([Xe,vn,os,_i,Na,Ba]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,f=[],M=[],q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,V=null,P=null,F=null,G=null;this._outputColorSpace=He;let Q=0,O=0,tt=null,W=-1,j=null,dt=new fe,bt=new fe,Gt=null,J=new Xt(0),ft=0,It=e.width,Vt=e.height,xt=1,kt=null,de=null,Bt=new fe(0,0,It,Vt),Zt=new fe(0,0,It,Vt),ie=!1,et=new ti,lt=new ua,at=!1,Ct=!1,ot=new me,wt=new L,Lt=new fe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function H(){return tt===null?xt:1}let C=n;function vt(y,D){return e.getContext(y,D)}let Rt,qt,nt,re,Mt,Ot,T,x,N,it,$,ut,mt,Z,K,pt,Pt,I,X,st,ct,yt,St;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),C===null){let D="webgl2";if(C=vt(D,y),C===null)throw vt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(y){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ht("WebGLRenderer: "+y.message),y}function Wt(){Rt=new _g(C),Rt.init(),ct=new rA(C,Rt),qt=new dg(C,Rt,t,ct),nt=new iA(C,Rt),qt.reversedDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),P=C.createFramebuffer(),F=C.createFramebuffer(),G=C.createFramebuffer(),re=new Tg(C),Mt=new G0,Ot=new sA(C,Rt,nt,Mt,qt,ct,re),T=new Sg(R),x=new bf(C),yt=new hg(C,x),N=new Eg(C,x,re,yt),it=new Cg(C,N,x,yt,re),I=new wg(C,qt,Ot),K=new fg(Mt),$=new z0(R,T,Rt,qt,yt,K),ut=new cA(R,Mt),mt=new W0,Z=new K0(Rt),Pt=new cg(R,T,nt,it,A,l),pt=new nA(R,it,qt),St=new hA(C,re,qt,nt),X=new ug(C,Rt,re),st=new bg(C,Rt,re),re.programs=$.programs,R.capabilities=qt,R.extensions=Rt,R.properties=Mt,R.renderLists=mt,R.shadowMap=pt,R.state=nt,R.info=re}_!==Xe&&(q=new Ig(_,e.width,e.height,o,s,r));let rt=new hc(R,C);this.xr=rt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=Rt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Rt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(y){y===void 0||y===xt||(xt=y,this.setSize(It,Vt,!1))},this.getSize=function(y){return y.set(It,Vt)},this.setSize=function(y,D,Y=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=y,Vt=D,e.width=Math.floor(y*xt),e.height=Math.floor(D*xt),Y===!0&&(e.style.width=y+"px",e.style.height=D+"px"),q!==null&&q.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(It*xt,Vt*xt).floor()},this.setDrawingBufferSize=function(y,D,Y){It=y,Vt=D,xt=Y,e.width=Math.floor(y*Y),e.height=Math.floor(D*Y),q!==null&&q.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(_===Xe){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(dt)},this.getViewport=function(y){return y.copy(Bt)},this.setViewport=function(y,D,Y,k){y.isVector4?Bt.set(y.x,y.y,y.z,y.w):Bt.set(y,D,Y,k),nt.viewport(dt.copy(Bt).multiplyScalar(H()).round())},this.getScissor=function(y){return y.copy(Zt)},this.setScissor=function(y,D,Y,k){y.isVector4?Zt.set(y.x,y.y,y.z,y.w):Zt.set(y,D,Y,k),nt.scissor(bt.copy(Zt).multiplyScalar(H()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(y){nt.setScissorTest(ie=y)},this.setOpaqueSort=function(y){kt=y},this.setTransparentSort=function(y){de=y},this.getClearColor=function(y){return y.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,Y=!0){let k=0;if(y){let z=!1;if(tt!==null){let gt=tt.texture.format;z=g.has(gt)}if(z){let gt=tt.texture.type,Dt=p.has(gt),At=Pt.getClearColor(),Tt=Pt.getClearAlpha(),zt=At.r,Jt=At.g,ae=At.b;Dt?(v[0]=zt,v[1]=Jt,v[2]=ae,v[3]=Tt,C.clearBufferuiv(C.COLOR,0,v)):(b[0]=zt,b[1]=Jt,b[2]=ae,b[3]=Tt,C.clearBufferiv(C.COLOR,0,b))}else k|=C.COLOR_BUFFER_BIT}D&&(k|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),q!==null&&q.dispose(),Pt.dispose(),mt.dispose(),Z.dispose(),Ot.dispose(),Mt.dispose(),T.dispose(),it.dispose(),N.dispose(),yt.dispose(),St.dispose(),$.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",yc),rt.removeEventListener("sessionend",Mc),oi.stop()};function jt(y){y.preventDefault(),Cs("WebGLRenderer: Context Lost."),U=!0}function Nt(){Cs("WebGLRenderer: Context Restored."),U=!1;let y=re.autoReset,D=pt.enabled,Y=pt.autoUpdate,k=pt.needsUpdate,z=pt.type;Wt(),re.autoReset=y,pt.enabled=D,pt.autoUpdate=Y,pt.needsUpdate=k,pt.type=z}function _t(y){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function $t(y){let D=y.target;D.removeEventListener("dispose",$t),_e(D)}function _e(y){hn(y),Mt.remove(y)}function hn(y){let D=Mt.get(y).programs;D!==void 0&&(D.forEach(function(Y){$.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,Y,k,z,gt){D===null&&(D=Kt);let Dt=z.isMesh&&z.matrixWorld.determinantAffine()<0,At=ud(y,D,Y,k,z);nt.setMaterial(k,Dt);let Tt=Y.index,zt=1;if(k.wireframe===!0){if(Tt=N.getWireframeAttribute(Y),Tt===void 0)return;zt=2}let Jt=Y.drawRange,ae=Y.attributes.position,Ft=Jt.start*zt,se=(Jt.start+Jt.count)*zt;gt!==null&&(Ft=Math.max(Ft,gt.start*zt),se=Math.min(se,(gt.start+gt.count)*zt)),Tt!==null?(Ft=Math.max(Ft,0),se=Math.min(se,Tt.count)):ae!=null&&(Ft=Math.max(Ft,0),se=Math.min(se,ae.count));let Se=se-Ft;if(Se<0||Se===1/0)return;yt.setup(z,k,At,Y,Tt);let ge,pe=X;if(Tt!==null&&(ge=x.get(Tt),pe=st,pe.setIndex(ge)),z.isMesh)k.wireframe===!0?(nt.setLineWidth(k.wireframeLinewidth*H()),pe.setMode(C.LINES)):pe.setMode(C.TRIANGLES);else if(z.isLine){let Fe=k.linewidth;Fe===void 0&&(Fe=1),nt.setLineWidth(Fe*H()),z.isLineSegments?pe.setMode(C.LINES):z.isLineLoop?pe.setMode(C.LINE_LOOP):pe.setMode(C.LINE_STRIP)}else z.isPoints?pe.setMode(C.POINTS):z.isSprite&&pe.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))pe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Fe=z._multiDrawStarts,Ut=z._multiDrawCounts,ze=z._multiDrawCount,ce=Tt?x.get(Tt).bytesPerElement:1,li=Mt.get(k).currentProgram.getUniforms();for(let Ne=0;Ne<ze;Ne++)li.setValue(C,"_gl_DrawID",Ne),pe.render(Fe[Ne]/ce,Ut[Ne])}else if(z.isInstancedMesh)pe.renderInstances(Ft,Se,z.count);else if(Y.isInstancedBufferGeometry){let Fe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,Fe);pe.renderInstances(Ft,Se,Ut)}else pe.render(Ft,Se)};function vc(y,D,Y,k){V!==null&&y.isNodeMaterial&&V.setObject(k,y),at===!0&&K.setState(y,Y,!1),y.transparent===!0&&y.side===ln&&y.forceSinglePass===!1?(y.side=De,y.needsUpdate=!0,xs(y,D,k),y.side=xn,y.needsUpdate=!0,xs(y,D,k),y.side=ln):xs(y,D,k)}this.compile=function(y,D,Y=null){Y===null&&(Y=y),V!==null&&V.renderStart(y,D,Y),E=Z.get(Y),E.init(D),M.push(E),Y.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),y!==Y&&y.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),Ct=this.localClippingEnabled,at=K.init(this.clippingPlanes,Ct),at===!0&&K.setGlobalState(this.clippingPlanes,D),V!==null&&pt.render(E.state.shadowsArray,Y,D);let k=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let gt=z.material;if(gt)if(Array.isArray(gt))for(let Dt=0;Dt<gt.length;Dt++){let At=gt[Dt];vc(At,Y,D,z),k.add(At)}else vc(gt,Y,D,z),k.add(gt)}),E=M.pop(),V!==null&&V.renderEnd(),k},this.compileAsync=function(y,D,Y=null){let k=this.compile(y,D,Y);return new Promise(z=>{function gt(){if(k.forEach(function(Dt){let Tt=Mt.get(Dt).currentProgram;(Tt===void 0||Tt.isReady())&&k.delete(Dt)}),k.size===0){z(y);return}setTimeout(gt,10)}Rt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Fo=null;function cd(y){Fo&&Fo(y)}function yc(){oi.stop()}function Mc(){oi.start()}let oi=new Mu;oi.setAnimationLoop(cd),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(y){Fo=y,rt.setAnimationLoop(y),y===null?oi.stop():oi.start()},rt.addEventListener("sessionstart",yc),rt.addEventListener("sessionend",Mc),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(y,D);let Y=rt.enabled===!0&&rt.isPresenting===!0,k=q!==null&&(tt===null||Y)&&q.begin(R,tt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(D),D=rt.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,D,tt),E=Z.get(y,M.length),E.init(D),E.state.textureUnits=Ot.getTextureUnits(),M.push(E),ot.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?lt.setFromArrayCamera(D):et.setFromProjectionMatrix(ot,an,D.reversedDepth),Ct=this.localClippingEnabled,at=K.init(this.clippingPlanes,Ct),w=mt.get(y,f.length),w.init(),f.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Dt=R.xr.getDepthSensingMesh();Dt!==null&&No(Dt,D,-1/0,R.sortObjects)}No(y,D,0,R.sortObjects),w.finish(),V!==null&&V.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(kt,de),ee=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ee&&Pt.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let z=E.state.shadowsArray;if(pt.render(z,y,D),at===!0&&K.endShadows(),(k&&q.hasRenderPass())===!1){let Dt=w.opaque,At=w.transmissive;if(E.setupLights(),D.isArrayCamera){let Tt=D.cameras;if(At.length>0)for(let zt=0,Jt=Tt.length;zt<Jt;zt++){let ae=Tt[zt];_c(Dt,At,y,ae)}ee&&Pt.render(y);for(let zt=0,Jt=Tt.length;zt<Jt;zt++){let ae=Tt[zt];Sc(w,y,ae,ae.viewport)}}else At.length>0&&_c(Dt,At,y,D),ee&&Pt.render(y),Sc(w,y,D)}tt!==null&&O===0&&(Ot.updateMultisampleRenderTarget(tt),Ot.updateRenderTargetMipmap(tt)),k&&q.end(R),y.isScene===!0&&y.onAfterRender(R,y,D),yt.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(E=M[M.length-1],Ot.setTextureUnits(E.state.textureUnits),at===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,V!==null&&V.renderEnd()};function No(y,D,Y,k){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Dt=D.isArrayCamera?lt:et;if(!y.frustumCulled||y.intersectsFrustum(Dt)){k&&Lt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ot);let At=it.update(y),Tt=y.material;Tt.visible&&w.push(y,At,Tt,Y,Lt.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Dt=D.isArrayCamera?lt:et;if(!y.frustumCulled||y.intersectsFrustum(Dt)){let At=it.update(y),Tt=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Lt.copy(y.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Lt.copy(At.boundingSphere.center)),Lt.applyMatrix4(y.matrixWorld).applyMatrix4(ot)),Array.isArray(Tt)){let zt=At.groups;for(let Jt=0,ae=zt.length;Jt<ae;Jt++){let Ft=zt[Jt],se=Tt[Ft.materialIndex];se&&se.visible&&w.push(y,At,se,Y,Lt.z,Ft,D)}}else Tt.visible&&w.push(y,At,Tt,Y,Lt.z,null,D)}}}let gt=y.children;for(let Dt=0,At=gt.length;Dt<At;Dt++)No(gt[Dt],D,Y,k)}function Sc(y,D,Y,k){let{opaque:z,transmissive:gt,transparent:Dt}=y;E.setupLightsView(Y),at===!0&&K.setGlobalState(R.clippingPlanes,Y),k&&nt.viewport(dt.copy(k)),z.length>0&&Ar(z,D,Y),gt.length>0&&Ar(gt,D,Y),Dt.length>0&&Ar(Dt,D,Y),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function _c(y,D,Y,k){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Ft=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new we(1,1,{generateMipmaps:!0,type:Ft?Ze:Xe,minFilter:Hn,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let gt=E.state.transmissionRenderTarget[k.id],Dt=k.viewport||dt;gt.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);let At=R.getRenderTarget(),Tt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(J),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),ee&&Pt.render(Y);let Jt=R.toneMapping;R.toneMapping=In;let ae=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),at===!0&&K.setGlobalState(R.clippingPlanes,k),Ar(y,Y,k),Ot.updateMultisampleRenderTarget(gt),Ot.updateRenderTargetMipmap(gt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let se=0,Se=D.length;se<Se;se++){let ge=D[se],{object:pe,geometry:Fe,material:Ut,group:ze}=ge;if(Ut.side===ln&&pe.layers.test(k.layers)){let ce=Ut.side;Ut.side=De,Ut.needsUpdate=!0,Ec(pe,Y,k,Fe,Ut,ze),Ut.side=ce,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Ot.updateMultisampleRenderTarget(gt),Ot.updateRenderTargetMipmap(gt))}R.setRenderTarget(At,Tt,zt),R.setClearColor(J,ft),ae!==void 0&&(k.viewport=ae),R.toneMapping=Jt}function Ar(y,D,Y){let k=D.isScene===!0?D.overrideMaterial:null;for(let z=0,gt=y.length;z<gt;z++){let Dt=y[z],{object:At,geometry:Tt,group:zt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&k!==null&&(Jt=k),At.layers.test(Y.layers)&&Ec(At,D,Y,Tt,Jt,zt)}}function Ec(y,D,Y,k,z,gt){V!==null&&z.isNodeMaterial&&V.setObject(y,z),y.onBeforeRender(R,D,Y,k,z,gt),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(R,D,Y,k,y,gt),z.transparent===!0&&z.side===ln&&z.forceSinglePass===!1?(z.side=De,z.needsUpdate=!0,R.renderBufferDirect(Y,D,k,z,y,gt),z.side=xn,z.needsUpdate=!0,R.renderBufferDirect(Y,D,k,z,y,gt),z.side=ln):R.renderBufferDirect(Y,D,k,z,y,gt),y.onAfterRender(R,D,Y,k,z,gt)}function bc(y){let D=0;for(let Y of y)Y.texture!==null&&D++;return D}function xs(y,D,Y){D.isScene!==!0&&(D=Kt);let k=Mt.get(y),z=E.state.lights,gt=E.state.shadowsArray,Dt=z.state.version,At=$.getParameters(y,z.state,gt,D,Y,E.state.lightProbeGridArray),Tt=$.getProgramCacheKey(At),zt=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Jt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=T.get(y.envMap||k.environment,Jt),k.envMapRotation=k.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,zt===void 0&&(y.addEventListener("dispose",$t),zt=new Map,k.programs=zt,k.programVariants=new Map);let ae=zt.get(Tt);if(ae!==void 0){if(k.currentProgram===ae&&k.lightsStateVersion===Dt)return wc(y,At),ae}else At.uniforms=$.getUniforms(y),V!==null&&y.isNodeMaterial&&V.build(y,Y,At),y.onBeforeCompile(At,R),ae=$.acquireProgram(At,Tt),zt.set(Tt,ae),k.uniforms=At.uniforms;let Ft=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ft.clippingPlanes=K.uniform),wc(y,At),k.needsLights=fd(y),k.lightsStateVersion=Dt,k.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.sunLights.value=z.state.sun,Ft.sunLightShadows.value=z.state.sunShadow,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.sunShadowMatrix.value=z.state.sunShadowMatrix,Ft.sunShadowCascade.value=z.state.sunShadowCascade,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=bc(E.state.lightProbeGridArray),k.currentProgram=ae,k.uniformsList=null,ae}function hd(y,D,Y,k,z){let gt=Mt.get(y),Dt=gt.currentProgram.id+","+k+","+z,At=gt.programVariants.get(Dt);return At===void 0?(At=xs(y,D,Y),gt.programVariants.set(Dt,At)):(gt.currentProgram=At,gt.uniformsList=null,gt.outputColorSpace=k,gt.toneMapping=z),At}function Tc(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=ls.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function wc(y,D){let Y=Mt.get(y);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function ud(y,D,Y,k,z){D.isScene!==!0&&(D=Kt),Ot.resetTextureUnits();let gt=D.fog,Dt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,At=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:oe.workingColorSpace,Tt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,zt=T.get(k.envMap||Dt,Tt),Jt=k.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ae=!!Y.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ft=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,Se=!!Y.morphAttributes.color,ge=In;k.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ge=R.toneMapping);let pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Fe=pe!==void 0?pe.length:0,Ut=Mt.get(k),ze=E.state.lights;if(at===!0&&(Ct===!0||y!==j)){let xe=y===j&&k.id===W;K.setState(k,y,xe)}let ce=!1,li=!1;k.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==ze.state.version||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==zt||k.fog===!0&&Ut.fog!==gt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==ae||Ut.morphTargets!==Ft||Ut.morphNormals!==se||Ut.morphColors!==Se||Ut.morphTargetsCount!==Fe||Ut.numLightProbeGrids!==bc(E.state.lightProbeGridArray)?ce=!0:(Ut.outputColorSpace!==At||Ut.toneMapping!==ge)&&(li=!0):(ce=!0,Ut.__version=k.version);let Ne=Ut.currentProgram;(ce===!0||li===!0)&&(Ne=li===!0?hd(k,D,z,At,ge):xs(k,D,z),V&&k.isNodeMaterial&&V.onUpdateProgram(k,Ne,Ut));let xr=!1,Yn=!1,ci=!1,le=Ne.getUniforms(),qe=Ut.uniforms;if(nt.useProgram(Ne.program)&&(xr=!0,Yn=!0,ci=!0),k.id!==W&&(W=k.id,Yn=!0),xr||j!==y){nt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),le.setValue(C,"projectionMatrix",y.projectionMatrix),le.setValue(C,"viewMatrix",y.matrixWorldInverse);let Te=le.map.cameraPosition;Te!==void 0&&Te.setValue(C,wt.setFromMatrixPosition(y.matrixWorld)),qt.logarithmicDepthBuffer&&le.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&le.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Yn=!0,ci=!0)}if(Ut.needsLights&&(ze.state.sunShadowMap.length>0&&le.setValue(C,"sunShadowMap",ze.state.sunShadowMap,Ot),ze.state.directionalShadowMap.length>0&&le.setValue(C,"directionalShadowMap",ze.state.directionalShadowMap,Ot),ze.state.spotShadowMap.length>0&&le.setValue(C,"spotShadowMap",ze.state.spotShadowMap,Ot),ze.state.pointShadowMap.length>0&&le.setValue(C,"pointShadowMap",ze.state.pointShadowMap,Ot)),z.isSkinnedMesh){le.setOptional(C,z,"bindMatrix"),le.setOptional(C,z,"bindMatrixInverse");let xe=z.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),le.setValue(C,"boneTexture",xe.boneTexture,Ot))}z.isBatchedMesh&&(le.setOptional(C,z,"batchingTexture"),le.setValue(C,"batchingTexture",z._matricesTexture,Ot),le.setOptional(C,z,"batchingIdTexture"),le.setValue(C,"batchingIdTexture",z._indirectTexture,Ot),le.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&le.setValue(C,"batchingColorTexture",z._colorsTexture,Ot));let un=Y.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&I.update(z,Y,Ne),(Yn||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,le.setValue(C,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(qe.envMapIntensity.value=D.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=dA()),Yn){if(le.setValue(C,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&dd(qe,ci),gt&&k.fog===!0&&ut.refreshFogUniforms(qe,gt),ut.refreshMaterialUniforms(qe,k,xt,Vt,E.state.transmissionRenderTarget[y.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let xe=S,Te=0;for(let _n of E.state.lightProbeGridArray)_n.texture!==null&&(xe.textures[Te]=_n.texture,xe.min[Te]=_n.boundingBox.min,xe.max[Te]=_n.boundingBox.max,xe.resolution[Te]=_n.resolution,xe.intensity[Te]=_n.intensity,Te++);for(let _n in xe)xe[_n].length=Te;qe.probesSH.value=xe.textures,qe.probesMin.value=xe.min,qe.probesMax.value=xe.max,qe.probesResolution.value=xe.resolution,qe.probesIntensity.value=xe.intensity}ls.upload(C,Tc(Ut),qe,Ot)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ls.upload(C,Tc(Ut),qe,Ot),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&le.setValue(C,"center",z.center),le.setValue(C,"modelViewMatrix",z.modelViewMatrix),le.setValue(C,"normalMatrix",z.normalMatrix),le.setValue(C,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let xe=k.uniformsGroups;for(let Te=0,_n=xe.length;Te<_n;Te++){let Rc=xe[Te];St.update(Rc,Ne),St.bind(Rc,Ne)}}return Ne}function dd(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function fd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(y,D,Y){let k=Mt.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Mt.get(y.texture).__webglTexture=D,Mt.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Y,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let Y=Mt.get(y);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,Y=0){tt=y,Q=D,O=Y;let k=null,z=!1,gt=!1;if(y){let At=Mt.get(y);if(At.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(C.FRAMEBUFFER,At.__webglFramebuffer),dt.copy(y.viewport),bt.copy(y.scissor),Gt=y.scissorTest,nt.viewport(dt),nt.scissor(bt),nt.setScissorTest(Gt),W=-1;return}else if(At.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(At.__hasExternalTextures)Ot.rebindTextures(y,Mt.get(y.texture).__webglTexture,Mt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Jt=y.depthTexture;if(At.__boundDepthTexture!==Jt){if(Jt!==null&&Mt.has(Jt)&&(y.width!==Jt.image.width||y.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}let Tt=y.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(gt=!0);let zt=Mt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[D])?k=zt[D][Y]:k=zt[D],z=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?k=Mt.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[Y]:k=zt,dt.copy(y.viewport),bt.copy(y.scissor),Gt=y.scissorTest}else dt.copy(Bt).multiplyScalar(xt).round(),bt.copy(Zt).multiplyScalar(xt).round(),Gt=ie;if(Y!==0&&(k=P),nt.bindFramebuffer(C.FRAMEBUFFER,k)&&nt.drawBuffers(y,k),nt.viewport(dt),nt.scissor(bt),nt.setScissorTest(Gt),z){let At=Mt.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,At.__webglTexture,Y)}else if(gt){let At=D;for(let Tt=0;Tt<y.textures.length;Tt++){let zt=Mt.get(y.textures[Tt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,Y,At)}}else if(y!==null&&Y!==0){let At=Mt.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,At.__webglTexture,Y)}W=-1};function Cc(y){let D=Mt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=qt.textureFormatReadable(y.format),D.__typeReadable=qt.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,Y,k,z,gt,Dt,At=0){if(!(y&&y.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Mt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let zt=nt.getBoundFramebuffer(C.READ_FRAMEBUFFER);nt.bindFramebuffer(C.READ_FRAMEBUFFER,Tt);try{let Jt=y.textures[At],ae=Jt.format,Ft=Jt.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+At);let se=Cc(Jt);if(se.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-k&&Y>=0&&Y<=y.height-z&&C.readPixels(D,Y,k,z,ct.convert(ae),ct.convert(Ft),gt)}finally{nt.bindFramebuffer(C.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(y,D,Y,k,z,gt,Dt,At=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Mt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(D>=0&&D<=y.width-k&&Y>=0&&Y<=y.height-z){let zt=nt.getBoundFramebuffer(C.READ_FRAMEBUFFER);nt.bindFramebuffer(C.READ_FRAMEBUFFER,Tt);let Jt=y.textures[At],ae=Jt.format,Ft=Jt.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+At);let se=Cc(Jt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Se),C.bufferData(C.PIXEL_PACK_BUFFER,gt.byteLength,C.STREAM_READ),C.readPixels(D,Y,k,z,ct.convert(ae),ct.convert(Ft),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),nt.bindFramebuffer(C.READ_FRAMEBUFFER,zt);let ge=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await zh(C,ge,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Se),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,gt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Se),C.deleteSync(ge),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,Y=0){let k=Math.pow(2,-Y),z=Math.floor(y.image.width*k),gt=Math.floor(y.image.height*k),Dt=D!==null?D.x:0,At=D!==null?D.y:0;Ot.setTexture2D(y,0),nt.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,Dt,At,z,gt),nt.unbindTexture()},this.copyTextureToTexture=function(y,D,Y=null,k=null,z=0,gt=0){let Dt,At,Tt,zt,Jt,ae,Ft,se,Se,ge=y.isCompressedTexture?y.mipmaps[gt]:y.image;if(Y!==null)Dt=Y.max.x-Y.min.x,At=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,zt=Y.min.x,Jt=Y.min.y,ae=Y.isBox3?Y.min.z:0;else{let le=Math.pow(2,-z);Dt=Math.floor(y.width*le),At=Math.floor(y.height*le),y.isDataArrayTexture?Tt=ge.depth:y.isData3DTexture?Tt=Math.floor(ge.depth*le):Tt=1,zt=0,Jt=0,ae=0}k!==null?(Ft=k.x,se=k.y,Se=k.z):(Ft=0,se=0,Se=0);let pe=ct.convert(D.format),Fe=ct.convert(D.type),Ut;D.isData3DTexture?(Ot.setTexture3D(D,0),Ut=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ot.setTexture2DArray(D,0),Ut=C.TEXTURE_2D_ARRAY):(Ot.setTexture2D(D,0),Ut=C.TEXTURE_2D),nt.activeTexture(C.TEXTURE0),nt.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),nt.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),nt.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let ze=nt.getParameter(C.UNPACK_ROW_LENGTH),ce=nt.getParameter(C.UNPACK_IMAGE_HEIGHT),li=nt.getParameter(C.UNPACK_SKIP_PIXELS),Ne=nt.getParameter(C.UNPACK_SKIP_ROWS),xr=nt.getParameter(C.UNPACK_SKIP_IMAGES);nt.pixelStorei(C.UNPACK_ROW_LENGTH,ge.width),nt.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ge.height),nt.pixelStorei(C.UNPACK_SKIP_PIXELS,zt),nt.pixelStorei(C.UNPACK_SKIP_ROWS,Jt),nt.pixelStorei(C.UNPACK_SKIP_IMAGES,ae);let Yn=y.isDataArrayTexture||y.isData3DTexture,ci=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let le=Mt.get(y),qe=Mt.get(D),un=Mt.get(le.__renderTarget),xe=Mt.get(qe.__renderTarget);nt.bindFramebuffer(C.READ_FRAMEBUFFER,un.__webglFramebuffer),nt.bindFramebuffer(C.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Te=0;Te<Tt;Te++)Yn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(y).__webglTexture,z,ae+Te),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(D).__webglTexture,gt,Se+Te)),C.blitFramebuffer(zt,Jt,zt+Dt,Jt+At,Ft,se,Ft+Dt,se+At,C.DEPTH_BUFFER_BIT,C.NEAREST);nt.bindFramebuffer(C.READ_FRAMEBUFFER,null),nt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Mt.has(y)){let le=Mt.get(y),qe=Mt.get(D);nt.bindFramebuffer(C.READ_FRAMEBUFFER,F),nt.bindFramebuffer(C.DRAW_FRAMEBUFFER,G);for(let un=0;un<Tt;un++)Yn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,le.__webglTexture,z,ae+un):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,le.__webglTexture,z),ci?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qe.__webglTexture,gt,Se+un):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qe.__webglTexture,gt),z!==0?C.blitFramebuffer(zt,Jt,zt+Dt,Jt+At,Ft,se,Ft+Dt,se+At,C.COLOR_BUFFER_BIT,C.NEAREST):ci?C.copyTexSubImage3D(Ut,gt,Ft,se,Se+un,zt,Jt,Dt,At):C.copyTexSubImage2D(Ut,gt,Ft,se,zt,Jt,Dt,At);nt.bindFramebuffer(C.READ_FRAMEBUFFER,null),nt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ci?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(Ut,gt,Ft,se,Se,Dt,At,Tt,pe,Fe,ge.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(Ut,gt,Ft,se,Se,ge.width,ge.height,Tt,pe,ge.data):C.texSubImage3D(Ut,gt,Ft,se,Se,Dt,At,Tt,pe,Fe,ge):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,gt,Ft,se,Dt,At,pe,Fe,ge.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,gt,Ft,se,ge.width,ge.height,pe,ge.data):C.texSubImage2D(C.TEXTURE_2D,gt,Ft,se,Dt,At,pe,Fe,ge);nt.pixelStorei(C.UNPACK_ROW_LENGTH,ze),nt.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ce),nt.pixelStorei(C.UNPACK_SKIP_PIXELS,li),nt.pixelStorei(C.UNPACK_SKIP_ROWS,Ne),nt.pixelStorei(C.UNPACK_SKIP_IMAGES,xr),gt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&C.generateMipmap(Ut),nt.unbindTexture()},this.initRenderTarget=function(y){Mt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),nt.unbindTexture()},this.resetState=function(){Q=0,O=0,tt=null,nt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var dr=matchMedia("(prefers-reduced-motion: reduce)"),dc=window.SCENE_BASE||"/static/Assets/Images/Services/scenes/",Co=window.SCENE_PACKS,fc="4",fA={"branding-design":"branding","web-development":"web","social-media":"social","paid-advertising":"ads","video-editing":"content",seo:"seo","lead-generation":"leads",analytics:"analytics","ai-automation":"ai"},pA={branding:[-.192,.214,-.093,.131],web:[-.157,.211,-.128,.119],social:[-.208,.204,-.105,.108],ads:[-.184,.256,-.117,.15],content:[-.156,.218,-.113,.135],seo:[-.255,.256,-.114,.137],leads:[-.217,.238,-.111,.129],analytics:[-.264,.163,-.094,.096],ai:[-.191,.198,-.095,.104]},mA=9,gA=.7,AA=.7,xA=`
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
  .cc-eco-card__visual.is-scene canvas{opacity:0;transition:opacity .35s}.cc-eco-card__visual.is-scene canvas.is-on{opacity:1}`,Ie=null,Du=null,Uu=2,fs=[];function vA(){if(Ie)return Ie;Ie=new hs({antialias:!0,powerPreference:"high-performance"}),Ie.domElement.addEventListener("webglcontextlost",()=>{fs.forEach(n=>n.cv.remove()),fs=[]}),Ie.shadowMap.enabled=!0,Ie.shadowMap.type=yi,Ie.autoClear=!1;let i=new On,t=(n,s,r,a,o,l)=>{let c=new be(new zn(a,o),new gi({color:new Xt(l,l,l),side:2}));c.position.set(n,s,r),c.lookAt(0,0,1.4),i.add(c)};i.background=new Xt(.62,.62,.62),t(-6.5,-5,8.5,3.4,3.4,13),t(8,-4,5,2,7,4.5),t(0,3,10,9,2.4,4);let e=new cs(Ie);return Du=e.fromScene(i,.012).texture,e.dispose(),Ie}async function yA(i){if(Co)return Uint8Array.from(atob(Co[i]),e=>e.charCodeAt(0)).buffer;let t=await fetch(`${dc}${i}.bin?v=${fc}`);if(!t.ok)throw new Error(t.status);return t.arrayBuffer()}var MA=i=>new Promise((t,e)=>new xi().load(Co?window.SCENE_TEX[i]:`${dc}${i}.tex.webp?v=${fc}`,n=>{n.colorSpace=He,n.anisotropy=4,t(n)},0,e));async function SA(i){let t=await yA(i),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e;vA();let r=new On,a=new Map,o=new Map,l=[];r.environment=Du,r.environmentIntensity=.6;let c=new Xt().setRGB(...n.c,Cn);for(let p of n.o){let v=p.g,b=v.p,S=a.get(b);if(!S){S=new Le;let U=new Xi(new Int16Array(t,s+v.p,v.nv*4),4),V=new Xi(new Int8Array(t,s+v.n,v.nv*4),4);S.setAttribute("position",new Zi(U,3,0,!0)),S.setAttribute("normal",new Zi(V,3,0,!0)),v.u>=0&&S.setAttribute("uv",new Pe(new Float32Array(t,s+v.u,v.nv*2),2)),S.setIndex(new Pe(v.big?new Uint32Array(t,s+v.i,v.ni):new Uint16Array(t,s+v.i,v.ni),1)),S.boundingSphere=new jn(new L,1.8),a.set(b,S)}let w=p.mat,E=JSON.stringify(w)+(p.o===void 0?"":"f"+p.k),f=o.get(E);if(!f){let U=new Xt().setRGB(...w.c,Cn);f=w.t?new gi({map:await MA(w.t)}):new Qs({color:U,roughness:Math.max(w.r,.12),metalness:w.m,clearcoat:w.k,clearcoatRoughness:.06,emissive:w.e?U:0,emissiveIntensity:Math.min(w.e,1)}),f.side=ln,p.o!==void 0&&(f.transparent=!0),o.set(E,f)}let M=new be(S,f);M.castShadow=!w.t&&p.o===void 0,M.receiveShadow=!w.t,M.frustumCulled=!1;let q=new Float32Array(t,s+p.k,p.nk*10),R={mesh:M,k:q,n:p.nk,s:v.s,o:p.o===void 0?null:new Float32Array(t,s+p.o,n.n)};uc(R,0),(p.nk>1||R.o)&&l.push(R),r.add(M)}let h=[[-14,0],[5,0]];for(let p=1;p<=16;p++){let v=Math.PI/2*p/16;h.push([5+3*Math.sin(v),3-3*Math.cos(v)])}h.push([8,24]);let d=[],u=[];h.forEach(([p,v],b)=>{if(d.push(-40,p,v,40,p,v),b){let S=b*2;u.push(S-2,S-1,S+1,S-2,S+1,S)}});let m=new Le;m.setAttribute("position",new Ae(d,3)),m.setIndex(u),m.computeVertexNormals();let A=new be(m,new ns({color:c,roughness:.85,emissive:c,emissiveIntensity:0}));A.receiveShadow=!0,r.add(A);let _=new js(16777215,1.75);_.position.set(-6.5,-5,8.5).multiplyScalar(1.4),_.target.position.set(0,0,1),_.castShadow=!0,_.shadow.mapSize.set(1024,1024),_.shadow.radius=9,_.shadow.intensity=.5,_.shadow.bias=-6e-4,_.shadow.normalBias=.03,Object.assign(_.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:1,far:34}),r.add(_,_.target,new $s(c,1.05));let g=new Ue(20,1,5,60);return g.up.set(0,0,1),g.position.set(0,-19,5.6),g.lookAt(0,0,n.z),{scene:r,moving:l,cam:g,H:n,place:uc,dist:Math.hypot(19,5.6-n.z)}}var _A=new $e,EA=new $e;function uc(i,t){let{k:e,n,mesh:s}=i,r=t*(n-1),a=Math.min(Math.floor(r),Math.max(n-2,0)),o=n>1?r-a:0,l=a*10,c=n>1?l+10:l,h=d=>e[l+d]+(e[c+d]-e[l+d])*o;if(s.position.set(h(0),h(1),h(2)),s.quaternion.copy(_A.fromArray(e,l+3)).slerp(EA.fromArray(e,c+3),o),s.scale.set(h(7),h(8),h(9)).multiplyScalar(i.s),i.o){let d=t*(i.o.length-1),u=Math.min(Math.floor(d),i.o.length-2);s.material.opacity=i.o[u]+(i.o[u+1]-i.o[u])*(d-u),s.visible=s.material.opacity>.01}}function bA(i,t){let e=i.dataset.scene||fA[(i.getAttribute("href")||"").split(/[#/]/).pop().replace(/^service-|\.html$/g,"")],n=i.dataset.scene?i:i.querySelector(".cc-eco-card__visual");if(!e||!n||n.classList.contains("is-scene"))return;let s=n.querySelector("img");if(s||(s=new Image,s.alt="",n.replaceChildren(s)),s.src=Co?window.SCENE_POSTERS[e]:`${dc}${e}.webp?v=${fc}`,n.classList.add("is-scene"),dr.matches)return;let r=document.createElement("canvas");n.append(r);let a={box:n,name:e,cv:r,cx:r.getContext("2d"),t:0,wait:0,fade:0,seen:!1,near:!1,s:null,old:null,idx:t};fs.push(a),TA.observe(n)}var TA=new IntersectionObserver(i=>i.forEach(t=>{let e=fs.find(s=>s.box===t.target);e.near=t.isIntersecting;let n=t.boundingClientRect;e.near&&!e.s&&!e.load&&(e.load=SA(e.name).then(s=>{e.s=s}).catch(s=>{console.warn("scene",e.name,s)}))}),{rootMargin:"60% 0px"});function Lu(i,t,e){let{s:n}=i,s=t/e,r=pA[i.name],a=(r[1]-r[0])/2*1.13,o=(r[3]-r[2])/2*1.2,l=Math.max(o,a/s);n.cam.fov=2*Math.atan(l)*180/Math.PI,n.cam.aspect=s,n.cam.updateProjectionMatrix(),n.cam.projectionMatrix.elements[8]=(r[0]+r[1])/2/(l*s),n.cam.projectionMatrix.elements[9]=(r[2]+r[3])/2/l;for(let c of n.moving)uc(c,i.t);Ie.setViewport(0,0,t,e),Ie.setScissor(0,0,t,e),Ie.setScissorTest(!0),Ie.clear(),Ie.render(n.scene,n.cam)}function Fu(i,t){let e=0;for(let n of fs){if(!n.near||!n.s)continue;let s=n.box.getBoundingClientRect();if(s.bottom<0||s.top>innerHeight)continue;e++;let r=t>=0?1:0;n.t!==r?(n.t=Math.max(0,Math.min(1,n.t+i*t/mA)),n.wait=0):(n.wait+=i*Math.max(Math.abs(t),.5))>gA&&(n.old=n.old||document.createElement("canvas"),n.old.width=n.cv.width,n.old.height=n.cv.height,n.old.getContext("2d").drawImage(n.cv,0,0),n.t=1-r,n.wait=0,n.fade=1);let a=Math.min(devicePixelRatio||1,Uu),o=Math.round(n.box.clientWidth*a),l=Math.round(n.box.clientHeight*a);if(!o||!l)continue;(n.cv.width!==o||n.cv.height!==l)&&(n.cv.width=o,n.cv.height=l);let c=Ie.domElement;(c.width<o||c.height<l)&&(Ie.setPixelRatio(1),Ie.setSize(Math.max(c.width,o),Math.max(c.height,l),!1)),Lu(n,o,l),n.cx.globalAlpha=1,n.cx.drawImage(c,0,c.height-l,o,l,0,0,o,l),n.fade>0&&(n.fade=Math.max(0,n.fade-i/AA),n.cx.globalAlpha=n.fade*n.fade*(3-2*n.fade),n.cx.drawImage(n.old,0,0,o,l)),n.cv.classList.add("is-on")}return e}function Nu(i){Uu=i}function Bu(){document.querySelectorAll(".cc-eco-card, [data-scene]").forEach(bA)}window.__drawCard=(i,t,e)=>(Ie.setSize(t,e,!1),Lu(i,t,e),Ie.domElement.toDataURL("image/webp",.9));function Vu(){let i=document.createElement("style");i.textContent=xA,document.head.append(i)}window.__cards=fs;var ku=i=>Math.max(0,Math.min(1,i)),bi=(i,t,e)=>{let n=ku((i-t)/(e-t));return n*n*n*(n*(6*n-15)+10)},zu=[],wA="http://www.w3.org/2000/svg",sn=[230,172],CA=[["M504 213H1238L1157 305H421Z"],["M604 362H790L708 454H519Z","M799 378L857 474.500 723 633.500H342L431 536.500H684L742 472Z"],["M838.500 362H1158L1079 454H893.500Z","M905.500 474H1029L873 655.500 824.500 570Z"]],Ro=[[829.5,259],[605,498],[998,509]],Io=[790,434],Ou=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),RA=(i,t,e)=>`rgb(${Ou(i).map((n,s)=>Math.round(n+(Ou(t)[s]-n)*e)).join()})`;function IA(i){let t=i.querySelector(".ai-diagram-svg"),e=[...i.querySelectorAll(".ai-diagram-node")],n=i.querySelector(".ai-diagram-core");if(!t||e.length!==3||!n||i.classList.contains("is-formula"))return;i.classList.add("is-formula");let s=(u,m)=>{let A=document.createElementNS(wA,u);for(let _ in m)A.setAttribute(_,m[_]);return A},r=s("circle",{cx:sn[0],cy:sn[1],r:40,fill:"none",stroke:"#1670FF","stroke-width":2,opacity:0});t.insertBefore(r,n),n.setAttribute("r",42);let a=["#854DFF","#FFA51F","#1FC9AE"],o=["#FFFFFF","#FFFFFF","#2E80FF"],l=CA.map(u=>{let m=s("g",{});return u.forEach(A=>m.append(s("path",{d:A}))),t.append(m),m}),c=e.map(u=>{let m=u.querySelector("circle");return[+m.getAttribute("cx"),+m.getAttribute("cy")]}),h=e.map(u=>u.querySelector("text"));[-9,9,0].forEach((u,m)=>h[m].setAttribute("dx",u));let d=u=>{let m=bi(u,0,.72),A=(1-m)*-1.15,_=1+(1-m)*.7,g=bi(u,.42,.84),p=bi(u,.36,.7),v=bi(u,.8,1);e.forEach((S,w)=>{let E=c[w][0]-sn[0],f=c[w][1]-sn[1],M=sn[0]+_*(E*Math.cos(A)-f*Math.sin(A)),q=sn[1]+_*(E*Math.sin(A)+f*Math.cos(A));S.setAttribute("transform",`translate(${M-c[w][0]} ${q-c[w][1]})`),h[w].style.opacity=v,S.style.opacity=l[w].style.opacity=bi(u,0,.22);let R=.165+(.074-.165)*g,U=Ro[w][0]+(Io[0]-Ro[w][0])*g,V=Ro[w][1]+(Io[1]-Ro[w][1])*g,P=M+(sn[0]-M)*g,F=q+(sn[1]-q)*g;l[w].setAttribute("transform",`translate(${P} ${F}) rotate(${(1-g)*(w-1)*14}) scale(${R}) translate(${-U} ${-V})`),l[w].setAttribute("fill",RA(a[w],o[w],bi(u,.6,.84)))});let b=p+.16*Math.sin(Math.PI*bi(u,.72,.92));n.setAttribute("transform",`translate(${sn}) scale(${b}) translate(${-sn[0]} ${-sn[1]})`),r.setAttribute("r",42+78*v),r.setAttribute("opacity",v>0?(1-v)*.7:0)};if(dr.matches){d(1),l.forEach((u,m)=>{let A=s("svg",{x:sn[0]-(Io[0]-342)*.074,y:sn[1]-(Io[1]-213)*.074,width:66.304,height:32.782,viewBox:"342 213 896 443"});u.removeAttribute("transform"),A.append(u),t.append(A)});return}d(0),zu.push({el:t,cur:-1,paint:d})}function Gu(){let i=document.createElement("style");i.textContent=`.ai-section{overflow-x:clip}
    .ai-diagram.is-formula{border:0;border-radius:0;background:none;box-shadow:none;padding-inline:0;overflow:visible}
    .is-formula .ai-diagram-svg{max-width:540px;margin-block:28px}.is-formula .ai-core-label{display:none}`,document.head.append(i)}function Hu(){document.querySelectorAll(".ai-diagram").forEach(IA)}function Wu(i){for(let t of zu){let e=t.el.getBoundingClientRect();if(e.bottom<-innerHeight||e.top>innerHeight*1.5)continue;let n=ku((.95-(e.top+e.height/2)/innerHeight)/.45);t.cur!==n&&(t.cur=t.cur<0||Math.abs(n-t.cur)<3e-4?n:t.cur+(n-t.cur)*(1-Math.exp(-i*8)),t.paint(t.cur))}}var Yu="SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA//twAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAACKAACqNAAFBwsMDhIUFxkbHyEiJigsLi8zNTc6PEBCREdJTU9RVFZYXF1hY2VoamxwcnV3eX1/goSGiouNkZOXmJqeoKKlp6utrrK0trq7v8HDxsjMztDT1dfb3eDi5Ojp6+/x9Pb4/P4AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAV8AAAAAAAAqjQa8gXCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cGQACAI3DLyIzDBQJiGHwCTCVAcUGxMsYSDA1QNimYe8gAQWCKBzH8JECxfBgAsnDoS3kIgoIyweiBko4u8uBAHJn/rAjqlhZ1yzSRpSSPpYw50nI5w3Ll9Tqeq12X/AZATlChMIvnwxi+kAkC5uCA2FEIWYq3270wRD5zKJk/+w/tp////zjv///730ShcgEpEATIBhr4ZSBSgp8eLyBhIAB0TITbgMdnmk22WdJOTAaDTD7C6/WP/tXrpeUd7+nVet/p/X/IBhqVgQeB32qlvy+iIiLELCvWVcjIAFNLvWeuKFAyUtasTqczbct6/09/vU1HZ2fZ/9u//oLnQ0Y3G3Y0AAf3qJtjfH/kAY2Txg4YmaSWaPHZhhCHUMHXynTdg4sZwEpZIUwQ/LfTwe0P7/e4x3v5f/+3JkHQETHyxIa5oxqEqA+Yx7ugGI1GElleEAKRkE53a8EAZR2AY8xR5SO1tRfbL+4Y9IVpltt5uZj6h+64hoDkTL9LocXgd5oRsQfCMqacbY/6ADededNik8c9nqE3rF0UMGgGC1QwA4RETsTD2NhQiZUAmxJyAAJoRyhI+o+gcDznE9TSB8XJiE0mRc0gF0Rhr//b/LocsASk2K8MLpDww7C+TR9EdMngRoaBkMFIAIaBOMCcGswLgijA9A3MIAHAOAOEgJXdgeL/2QO4sco/1l+6QSKGYcj+rMGyvYkRckkkbiOD7uI0JHNDMaJAMSYRYlAJMAUBlp4VAWMCgNMWA7MFIG8CgCIxRGrc+lCEioNzoFLHR2Xaw7WpCRAFg+Eb/dxaoAQDs7ra7u6AAAAAAAAKCy4OjZMP/7cGQKAAI0HNRuZeAESEObL800kIktGz89loAJA6Opd7QgA6uXjANMSOCFKHiZiAQntVptyb4irAyk8ajopnctbGpXfrjcB+dgOP/Bd2T/86IuPoDhUABgF2lnhnlnj7AAAAAAAA1Rtlh9S7XwwFXMEfNi5f9bzuvKZsUr1uUYLTrCJrGICuEgPJ6jRy4LyRszUTRc2M6zA0T1jo/MXAAANEAwPxVRcUvMAVNGSLwSkW6GAAwRSx3qCdhufwnBqC8EYOA9Y0Wm6BmfNFt9aw+l8kA3DQuN/////////////6mYkzdZu4AAAAWFWDvxaDhZz7kCKImLKG69Wg2zJEiGWQqk9yJzfKcbXpIT/0u//v/qtaWVUfWVpCLkuWf//////yhzhAB1pAEgDQbQAALQkQjzmI9C4XH/+3JkCAACCEpY6aCOtD9I+l1QBdZMMTFLTFH3mJ4j7vSwCu6KinUgiJyC1Dlq2fNUzVy8DcAiQV4epc//r//+5pD9AP8Q8P0FajDCxABSD+fND5FGAAAGAbIAA1AGN4Ae2AAwhBECGyTYyg4QxwBckIXDjRQRgRQBcGOMdbVWfQTUxmRcvFRaX+r1f//51klFwEFVgBACQCACoEEGXJCMvkEJkcaTeaAu6spU/kum5DlF36f2jq47vRmmuu85wckDCL1Rmzf/1FoeycK//6n///////////TLp0oC+DyBdMR6WBBcCIAD7IwJAyKFLDCfYrvIOsQXLZ6LgAAGAGA/DocqTi9oHCaDouk7SpJTXdVf/+0oKTv///WmrCXqBJjbDKr3zEAmUgDSq6qCCkyiFhOslSRAAxCTBf/7cGQOAALYSlbp6ZLmOik6ummFGoqtIWGksPoYuYTpGbwwCHaSNDo0TT68Fx6D8z9/jvjAsyR086PpqQJsjiAiWBc4LUAmQ7aJsi////9lJf1vf///+kbmi50vDSpkIeIBDwGKIFDA6wMboImgcFa+IkUYFgOrx//0fJ6NrRRAxW///b//9Cf/////6WOj////+mzq4OHBRkmhKwIAm042VZPoCHpiSIMCUKCw+PjCwrC7RlGpUJOgyyr89TBFrbhMCiqjF0gh/X//qqcvYWJSEKycAMdxlyz///q/mD4oFn7MYGz////dqnLxONUJJzwBkDIAGAb76miAyjzqBC2/Th4PxWXi8cx/ZUUigGJc4eNFop/+TNf//y5//+vkiNkJOJxNqVSsEISUTTFciKw1FtPU7JQk2Cb/+3JkDAASnDXZaYk69DuDClpownKLbUdbphTVwL8Grnz8MDaZHL9h6605wyKkpwuCQG00TuvKYnAACgEj6EYY929yd0ZP//+igvCc88gWae91OJKRn//61iRp0Sh8WqAQdUhHQAA6GdBCCBYwFZY6yeTqO7KqiPK/s37VPCIfFrco6d1jaK6OhXV/uEnDn3ORr0fE+r0f//K9KwAoFISTDEAKD5YWOJn3SUPj+1djfuwtYxrKz/v0n6myUjiOykccAQIFFFgOX/FyBMWK7f//8hBwgdFfn93V36f/ld2RE0YiOIsImOWOuSYPzm13fIgmwPn7v/JihoqtDs1lgCEMJM9hrbVLr7zTB3AZhFVtqoKWPEw8xXNBU27jwq0HxVwms2PFftcqX6r5JGJAMUh8fsiYH1BPd6IZYf/7cGQJgBLJS1jRhhJ0LuGbHT2GKYuBW1/mHFbAtIWrfZYkWApMWTseMTlFc47wTRen0k2wufBUUdSiCem8DvhiN/wgj9QQ5Aoox2XYh86CSuzlO7f/+v+bQrXBCjZhFjCZqtJz5ATg4o4DG1I40kIAAA9E4FuMloA0xaFIdi5ofk4GWAoNoAumNuTRGaWgWJT9GK/4W5AuBARDhVM1OxCpIIhKzooLG6QkkCZdLBobD0V8ghVoaswZjetk1rd347/G48eWVrpaxmv7Dyeb/sYUC6/aoU6iUR9HkqZxSt/////r0UowCAij/QElTEudIt3erTMpARNHSEFa8ICK36UzcMbFsDxUE8xGxcDTiAAQ8FmG15vglGWstYgqlDf/rWb0VQY3qqlaf77/9bKRHvf+nnj0clQPy+P/+3JkCwACzFfbeYYT0C/lK00sB6SKpVth5hjvgLsQLnDwFlaRyY5yxsnG1KB7t2ndf4fOnPtPDWPlLH90M4sn/9ARzt1YlSuSd065bgw5A6EL/r////7H850Ix2JTIgGKEE/MB8TgcFNtQJgCRIABgBseisYm47cml926GOe3/n+f/U9KAQDRprO6foo2Kl3Ridc/7UkDQGUs7MinXNUqEdryL+RJmMxibGZLDm9VoEOR75PZ8xcoNWZsXU3ivNKZDv/TbkgYWhs/+g+o8v/7v/9Fot/te/////Q/qxREUxGOONLjxMIDA7/woRBcklsAeoATBSHlK2wIS5hLUaBGjzRYUC1b0p/pjoYapF7dDBKn6QlftFCQh+JaVQfJZml3Xb77ZJWwaTA4IF5bxunaXjya1NLojKnQrv/7cGQPAAIoVtv5YRQyNOQbrSQid4mNWWnkjFEAwwUvPPYMnuwmAMid1hnKf+7q3/+RdPs12fv/+jqdFf5P/////OxWLdWYyoMA5wpJppLA2CAAFhwDNkAIik8LhYNkDB8KkpIVJETGZJCJM2Jv/kU8Ua/6oBDkCf8NKyg5Z//QAIrTLMyWWe2hFMd1D1wYQqiIIgsC5ls5lKNDoj+Vfj/H0cP9W3MMMd/pq5/7dGt+hlrTXVORW6MplAEkIphHP/////RZ1yrccoke+gTVGh1VFgiSAAGWf6CdI8pUNME4noCoSA6J7PqOAlDBRQ8Z+ZLBgBP7XfqrabKMCxQC21SJ8qfEnViYA9xMRwGPQ+pkipJJF3nLQQJxj21VXKRKLeom/+rOq/////v///lSVxh0on/////3Qyj/+3JkHgACPVbX2YYp4jBBC289aSEJDVtr5YRXwMWE7DWHsAyAqGComHTlN5lvoRiszMxMOgFlgAA6SfE3YBiDfFR+YSMDbYR4aBIVCJE3f/lYE8VBoNDvualREkHgK9YAsqzNCtqz6GGrzsGoCI+dVag1A0fZivrO6exOH1xJ9tXEAisT8aX/j7pkWYt8vHxojX///tIyr/////5URDCygnR0ljBVIYrDlu32tcCIAZYcmaX4tRUEuORaB0YPDMJB8SnZIioCIZHEznAqKpzV9F3/0f/////8sgFYmoiFayEWwOez6bkIBwJAYKjgySFhN4iSg7dyGmqX8Gwq10ZJWkqDnb/Yc7f/9nM8z6dm+5//+laOq//////+Ipq3/5UeWdwQhGA0azCBSMcAMqihmBUuAPQx4BQCJP/7cGQwAAJbYdr5JhNCKkEqaGmGGAllh2fkjLEAtoZraYeYmtHVrokFEJQEhwxsU7vmfLo7v+n//OiqRTuqIjbIkgCAkgwwhaIQbAM0yNlkKUlyT+b77qU6UPqKdOn3+0EUP+wiDt//zOpWvO7SSIk+a//65c0xmJ/////0m3///9GZBqyq+5KIlEANdy0ZfJLdjC3B8J4zzfOI1EaoCdCFa87Mo8fs1Gler7uz286z//LVJlIVSFQrSvAHkzpBuf3++twrYcMXqKDpD27OU4En8hGG8/rIrnt51CJP/9tV21vQt6qRW/6/pSr3Hfd/0MNf/yAkBkLASsoCFQAAaaqY8DK1rMebEoC/Myxxp1mGH/qQNOZ1sNYydIEhr5NQ/6X+zjgGg/WOUZnh3Y5Ca5AGZKi8Leq+1Mj/+3JkQwASI0FZcYMrwC/kKopoJ4jJmINp56RjgKsQqyWEiK60dWECRIabaQnmCWC328FvO9tSqv/37LC83AhQoDoCsus2EjU/mVYFArdstpeZSNgAPVu/8uef/+4+IxU+pcQYoNiYjDqnoUBC4ieeAOKFwskxzj12CGIqquFiFQ36n/8z+IDnCgkT//+RNkRQhC4Ex1cFZcIThIUKlh42YQL1ppFXcpqjkRm6kqQ//pDT0/6UUOPjuD1N/kwvSK3kUMRHF7urT/+PaTQe/8sYLIcDWk40S2LgAAuJMlNPNWADNDQZyoQSvN+qEmSMdxsQAgWXS0XcZplHYYHhxH1tT/5wgCxMO7ssSI2SDQTmhFQiJwuIx3CEVCksMgzrI6FOWxckk9aTvfKbkp/bq+x0/Ue1RbHt9MTjRf/7cGRYAAJBIlnozBhgMYGK7WHpKImUhW3kmG6At4XrNZwkIMHXlRm9S27RRvqgt/9FgDB7R/lXEnPD3UUScYBQABi1iMxAczgFbEAZQxV0I7EHEE7jC+J2hglGgk8LIUdsFdXz+xf1qgtm7I22lI2b87xaAF8Cvz/r2Go18by/2SHMkB2Z1HEPEJqjAGQmd2dSBAxkQ4qh5/rvQjip1Yt///9LCT/+n////2ukr/mX//6uhOJFA2hJhwcAAIQACJLuXNVEuXJlGc+Rx0KZDozC8tA//pBtUVFeUM/pjqldKbXaySNKJb7UTDRlXGW1jkh4cRBxcmnYVeHVrFdD6/VEVcGn37ueW//V7u84dDf///2OU///////9r7/VP/tBZuugJXhoh2ZpAnAAD2hEmiksgK0V87nyFr/+3JkaAECaGPdaYEsRCokSz88AplIVXd5phhJGMuWMLzwof/pwgt2X8duQg1Y1OeZ5KR///F/UwfThXYOggMvjUh2QoZTOgqCFgToNiYeYKJNekKRGZXZjdsDZkrCQCcgENh+uFL3y///OhgCx////vcE////XMgIgr+LvHqDokiUlRCAIhQX1QuRlkST5AcXLmyyaburzhHFOif/8Ej8n/KjJks3c2aZ5q37tNTl4mLTwH+XOowgOCE1aSIBZRCks6+uUMDI5oYOvIb/AymZUleWtyf/7Kn//uJFgq//9d1z7//+KSJ44Q/oJ1jhp1r63AJCVLlrsseR4lzOBDUfgrcs1TQZNWIjTUPAW0EZXhF5/l5w0hK2/1Tp1nrqdhd/8vNNGsqLKToEWFVWZVaRAdBnj41iMBFmWP/7cGR8gBHzOlpxIRRwMyWK+zAmiAdgq2WGDE0A7JXsMYGmMZqNJGJlySFu7XppgQSUfPNn0VF/8l//66///5+0XuhycYX//9TjH9RYEQRWd6ZVWqAAJQJc75UGqWw9tHMry3Ls+EJfv71cc+d3mBGBgAi2WtxDhRDCPCxDaArB+XzK7QKgcO0EqsqpoaW4OHYID+ZYiYLvYWH13xI4tCulYEtNvnH+qnE9J861o1BnL//VEghgh//XteNQT///DP+9Di7ZZa20mRgAIIujGUBFIaBlYTAV5KlxhqerbfOn5lWsOTRg6LsqEcfetde7ZpWNRzOZf/5qoIFif/xOHyEJyEp4ZUnaAaAy5jwQZpAt4S6iXFubFyxn8zJpkYHqXjySMPQvbWJOw8OwKWAjiJxILTva2+Z+xpT/+3JkkwAB2EBbeSEU8Doliz48KZoHXK1txIxNQPOV7fTxihKY2Zbb/V3NPPYahOFD//+ucrJQgNPf96kCaf////00Y5///qPCBTV+a1OQAAADHhEHUZoELOY22jJLiS2kLhNEZKuDBYUHHa6ITXTe7//qA3RFiDNJWiVAGOjpVB+73N6y+OoByuHpwsty/btNu8v5LV9tmr/vwVt0ItuQkVqkjjVnM/zekeX0tyJSMjATEIa1v9vrvtoc2+1VMPZ9v////vMYw7//sliIuJc7dQgwCAJaiUoCRAGTYGQJlooMVl60+u///X////r6VymKzf/////2g3VFZZhmMi6QoBYy8nM1OLJId6nQotxyF3DIoNDsVFiZLKZnieqCFJVN6r5ZPK6aflfelGcWarDhttqf9GPQTkgcgP/7cGSngAL0Xtr55lRAKYGLvT0mUotVe2vmDViAq6BtsPMIOMLkD57fmrvXzmu6uv9lMPpU/////7MKSjETH7/+dUuDTFdv9rYBGQSAHAuUggOJeApE8W0gRtnZJqd8EkY6BeX/+dnoxg8X/zp30tIOX///+dWdvs84kG5hg0mWzAAxhWgb6twjbHQW6aC3OaJiJmKkQgGDIXZcm7ezmjL3v8r+cPHNO+qZsL14jjkG3PNu3/7u0mFhJkoJ+CQlElLOza6kGf/XcxZXWmm6LaB1Cp3////+cRJ5Jkgkv1f2W6lpCbkI1aIBdPr2mcAIBUGDhKFhFKZg0YxMPNriUuvbLOVs/zIIsSMX37nl//8rsCRlPd//FPzbkCWYhoZUJpoisKB1SyPAEyIAMQla5CJhCRWqYvsK3Yn/+3BkqwADEF9Z8ek68Dhn/B0wJX/NZX9hZ5mvwMWWLXDAmfi1yd6daqsOfx2UPaxrhRkcrZVOSAMztNeW1/ZWegQgu3/Si0EuYj70fnbaymN6f///9NT3//8l0EQxkHSZWaHZGZSABwAtqRUgm7MdSIMNLK9OJFiajwZHkHH1SrY6q7mHEz9NCdLMtX1xCxN///6K7jo6IwmBePNf/7aVM7VR+fR0Y8853JtIFwhuqmRLIOHmE+HSagNK8ZqiLhFrSRRLip9Wb5lQJhCXZTOBiOK8TmtAB2RDzoQhIDsLE3B0jz0/90oCJogjQvBXATJ3M6cwzQy6qRZj6+p5GTyMuTioaQKTjyb////qpxEVNr//z6zjDMjXXKiKmYdsAABgCYJ8yh5CNn+F4onh9CtIB7tSyciARhK5//tyZJoAAtZe23mCLdBMKEtvPGeWTYWFZ8eNUYi6ha+89JiQVn///oQd//6FKHixEJ0DZ6lmQj6QYeqzRWfOwhhQRh0JzpNK5VKCQ79G1C/DFIdAlQUaPHazKiTFJoYIkM3Rk+FEtu+lo6Njx8WlQdC7Zv70NdZz53/qljkHCRhrGM3///86pp09f//bU9HsOkmdu9tjbjaCABRDuSIsBL1cLIjyYm/VcIhUocAw9MVQCWBghJaxosL0dLRjXh7SNiMc8gF/qenWGZTQk2gEhG8B0WRmvoUWCzKB4iJnW3jnBd4bG+LFhtW0rRHsKuFwmCSurgjOVKdxhZG2x9l/oeNB8qIQDwdmf/VboUMHTDFbeiPVVV0zzhuPkBsYb////1IEiZn/7nUmRyp7KQHS5RVW0WrPf4DYASP/+3BkhAADAmJa8YM8wDSBW9095gqNFYVt54zzCPuVrzzxJfhQmgfohgaQ3y4E2g4tCYkNVasS+rhBN5duv96ocpCDmJTsVL83/sy19SKjaVe6a0+5R2lK1VSbrLl4W7YiU5JT7Lia8D7Z4VyavEgNTNlRZyA6XOr1KAjQTaERsIGAxoRsnDYBkElFGZf/xuh58N//+56pLaNz8+jaqYPPmFzGp////nO//+hljj1Y1nNJNUQWJqqtqmddmNQEgR4zB2vr+Zw1x8nxZpGobwn4X/7l1Luw7CkUOPOsf/+3PSoTrtOld1+Zev19UhiHP9//lQbu602pgALq7cdhHIBFDIWD5o5F3UyGkiVqcfXs2T9B9L5Xuml6bAzzc7fdt2ZSNau2nvUy8s/XQXRY4TBBFFcWaCeEICBm//tyZHAAAtph3vmBPNI9xWvPYGqKDdGFZ4ZEvEidFfK8wYkWCS2+6vacgqqlMPRupRQtfKJFyBIBTU1///1Wi/q//GKph+LKQGSNw4iKeHaAtEBAAE5BFoAxgOQfgQJYi4lu9u8WAu36Z/3//f/t///KJRtftI5TgA1eFzKM3fKVB4BMhDwSWSYkZRHSR0G453CIKNBJS2ZNWkfM9qwIEIMOo2WHz3tZtbMs0NllEIKC0f6//9V7+tGz9SJjTdAvk+9TO///+u/bQo30l1r1TdTnRwVSQ4iYh6lowsAAAHxYnChATiQVhAJl7jrgjqtAJKKjgoQ/30dP/kAV1h4UyOSAFxSgOsjhE2PBNEsJisJASjkXkys9cPTgtxwJiuDBoJMAaC3487OEm0AHM0/M8k27/04OmU1koBD/+3BkY4ATFF3bYYOMUiVBW+8lJgQNYRFrxg4xgIoHb/zBDcxgrSxoMqy9boW/0t6nar1zE+kfOjrJk+iUMf+AQ0UQWCh2UEwHOgyD2ATYWN5q8vpawMADojg3ViISDIii6M75gkJ0h2MwFz9mcZAv/spVAHZ3hEIQIABMfo4QVPRWHJOAmrBsegzEsjPvMooDn9gQiVEBYoWuOdVtmMRl5E1BVYtLLrLt7dLy1I4Tx6kqAZQ8kdaPqY8gcNigh76ql6m139JFKsxF0YZNBaVa+/9lX9f/Wl6qumiXzybUZPLh6aKEAtyxNgAAAcAOBuUrjquJ+F91eicPVkzv2rWmTb1n/////8zdBlpoE+OYQELMEyDdADTBNwtBgHyEaSQhQeC+B+97W64EQWTuRgBLFLgIsiLLCieI//tyZGMAA5Fi2nGDbNI+yOu9MBKais2Fb4MM8UEUIi44wJYouSFld7WUngaWI633eEDuUBpb735IZVm/dLMaayARYp/Q5jkVi3RMkWH3/Pf1ahx5IiO23f///9f/r9TnIKWMsYSAzV3aWU65QAQgYBWWTE9eHkK159e7R28VW23IZGwAN5Tn8jqU5sjECZG84D/+tCIIMHhADC7orasVllf///+lYxwEFGpVCGiMq5d5bUUvQfOR2J2D0IyYQQqLo8OFRCLa/2X3GHfUKSl3bypH9lNM1e5m0bc/if//ajqCMt/v/b8q/9/v5nK7T17/6/0ZP//3lWCbVoHDa3f+RtIgDIPxTRzhcUSNPJDUxgIQFjSJRiLkI3MrZjdjxluUm1pFXQhZVRtDv9Nz2ZdyShWRurJm3/2///T/+3BER4ACg15e+YMUUlFL2508wi5KHXt7p4xPGVQvLrzxiimrAhynJSv/yN+Yqf//6sYGZ8spcstrlbSJQkDUGUtJI512uiep5CzIN9dpakBgbyhCw0MGYKuaVSzKwz3b2TVdko+n/2pZa7vfXe6qGVW/Mb///6N0bdF/KCVP///6gIKzClcSd3a4Z2WWMFjwAbE1Sp6n4bjal1S0NS0oFpSL1dMN4coU3AQeW7NE73Dsjv5EUmaZwqScM/0t0LQhktRW7q1nEMif0N///9X4cfh7/MHRf///82gadQ05nY22iSlBtRkw1b7dAMh8PniGVCwJ6+iZxcQGHhkyKbxVVTRI+m8LKl7eiU0p6gxbnVNkbW3KjxSkbnf/0T5XrdHnCoJITCiw+Ok+QRyf2WBlAIcAkzijYMpA//tyZC4AAmxKXumDFEZKaeuNYSUOCkE7d+YU14D2JO+88AqR1Y/ihGKhCeIkmIXJdkxrIec39WSlOv8v5ERel2rEDPbUxRRNVUmy0Xb////npEzXDwo0QANymHXV3KKsDzVxCsiVFFIYN6BMSDgIVQdBAifXrCOOMJhdW4xfZ5jKT0tdtNa2yJujbeW+ySKyLf6EURMlyFVUmEBRGVqVPZfdv///aYfuwM70EGRNM2c+lAz1fS7KoAaYXAy9FO/XL4ylC1nH1U3uoMC1tf2/19/WM//X/53KymJIrKjKTr/////tREVC4MALMIbN0v0qB2t5lpVZIimIINBDo12cabayzxE+yq4/W+WA1VZ5xIYkIjYyVtPVLFCyZM2Z2P8+dkQzJ7VIcWhcs7MFcGyyoQiorTzfyu///sX/+3BkJQASpU/eeeMUQC/BC88xiQQKzUV75gy0wKaFb3z0iNiy7AoohDCM7YaEICRLwzNAD4AAIBSWiMShWQyeBImE5xFqPGWFQi9P6gK7KXu/9S8K93//+sTST/elQLVzkVKxpYCwh+ViEcBAtCVQVFgoHujA8mi510xPtrdlRfawgtHDxOHd3GwRxwZrnluaKQpG3/3M4wejXVfNR5yuYqKa/XRJP//xrjTEXLy/lQwkAAEYFjpt4cA4wYbSQQaeUB3p4WgEy4jMUg6TloOc8N/54qz+Dj9rLf///6lVm+7Nq7yP/nKDjMemTM4n6J0ZZBXq5N5I1nwudK1WRYcFDnNWkXI9LwTRTI3dM3HI3zaPPLoVJ/6MpkIJQEz0t/VLibqVtn7mL//+91///Bn///Lqbaz7XKAA//tyZC0AAptQYXnjFMArwawsPClRik1Hg+eEU8Crh/A08JnCCFq1EIs/zAS6PUKRldKAcIxISwfUk4EBQSbH/30e39JImMSINTZM9FXWrvqnBO9gDffv9QpTxUNdN7pNMrfKu23TVGmZbXNSpMIjHEipprgTFJoRK//IiYygouD9ostGeFl4P//Ztn7d0s9SLOgsgg//6HKEY8GlrttprA2CAAQgm4K1IqImZgKRKo0x1lRIbRO06mxggZmbMFFHo/0/X/yVagJ5amVVaUoEgNfWlzBnZloIipiAftch+8viFGjPmDkY3YEhAu7r/0tZSs+Yj/+CwQuUQy6jcrdat8nsb//+6IwcGu1Gb7WKg4sAX//wqdeXb9ZJLgAAFAqUG1EhLgSc+0GS4sJd2pMo4SI1VyCIXWSLpQn/+3BkOYACeVDd+YMUMCbhe+w9I2GKWSV55gxRSKwG7vz0jQzi1OsJyJp3h3ljJQVrcIToKQ3+7J6TCgaVJRnVMx8L4h1J3MEF4mkYqUVVcvpSZlUKMWXTO3f+CU9DEnGYutO7svt3s+3//0MjeHZ3ZL1FnBCwL9/8ABWmLd2hZcAGAAj7gXs6V5xKtEoYiwiBYI4RjHyavCEqzZb7P//+7+moAE4rq6q7eGksSgUyqCATiMC5gKOJiMJAoAUSsmxdVzEYpNLK04ebuzbpM1rURmZHq02R63v1QltN0YQn95xv5jzOivT//96fK6dVFkSQnfqFXf//rq5ASAALizE8UYcImpGFs1Fp+RTMsqGZ6JFAhQBvHukuEX//9u+HAKvuZmFa5tFBKz2tIYeDhHE1i+2n26Aeh/Tt//tyZEoAAnpN33sJEPAqAZw9PYI1iqVheeeYTwC0hK7897BQ5aI0lMrn5XnF4q/qKOFzpOuhqSsUm1yp3WR+qFVuqBzHK//9Ko5NndtP//pdHaipS1UMcW6sWq//CqE1mVluzgAIQAB+JMHwnRgksFrPNmEp55grAEOi2rGCcZJf//972kxr+35i8XoHiYd2VC9UQabNFcnoLTQs1mEhzY+RqzHkZ9ueKvWLPQ2ezUymFPzL43nTz/1tqfYVP1hU/OBk01P9tbo0hU9bzWv9Pq3z0O6KhzroyFWfPfOh00C4kgAMCAAACtNK69iG3Jjb+WbOFv8edIP//5f/L9krIox21yB5ttic67///rD5ABZ3h3Yk/gEVe125PSD24jqpaUhMWWz1pxpvM2gm0lGt0qjEQzGbtpuStkv/+3BkVwACm03cceNUYC8lm31gAmaJ9LNvxgzxQLkl77jwCpnvd3Hr+c/RW9jgJlEc/3Bhwke/xzQCKgzgI8etHiwwHm/8iYQCu81VOzgElg3WdRQGzbtxfwFZNl+w0Yvv/Px/X///7J+j////////7t+ZYcks1TZvvfZc2QgGQm14NbkxWz0J5wgSnjnLNmgdfhmMunYdYY3X+QuGZ59zrQMj/+zehgYn9SQOJGES1n/66Urd/4lJGdndoCLQCCAAWAoAMDooHwsMkRsekjaaqhR17YUhTsqYFnf/9TH5j7b2I0dv9XrKOSAw5qaIIqIAADmp2BFFzE9JzC0yhcmZcSDWNvp/lCuUtKU4dve+szTj1DlfXf7lhgMh/r7DP+1//UDgeLEkOrqyowrYAAC0W0pnMJWCAO1d//tyZGEAAgIsXOkjFFAyIcxfJAOBh4ixa8SMT4D2JjB88JX3x2geBPYL7xvlFvi/8AJMITLKeWq1///XPNk//fVteiV5aWb//9t4WUWLqiaHR3VBOqAAMBnJs0MxeJDUJrEojoKkvVNxxm5mHNZu6XWpiXO7ItuXRVdrzft7LOhgTiA6O/eSCH8oj/yxKgDh2ZmYACAGCWbjPpJyBEZfmclsujdZ2pfSyi1jlewz7f////PRNzR83p//6mt6fo1m///vcUAaTSSpMEwiu5sadIIG45MEaXJFwanBRgMBp5h1sQPebkZrqdSqu6IOmlF2WhW7Hax7f9HO5nQEc3P/+SdHE92hCf/YHzdb9LIIwE4gFo4tLmdBKlhVKpCzTUDQlkPkhBi3l/9+/9P////0chn0/+vv7GVmshD/+3BkdYAB+itbcekRUDtpi25gB4ZH7Nttx5hFgOclr7TwiauoX//9OQ4aR+oHrJindmjbJID+2GIqiLMtEq6BCXlIpaKYGCBpqzyjFVa3Zr3coYITPSmrq2MJ3K60P1/mFBJBDgUXMiq/1TshDCo1CP6+rMvf/p/yjy6Ub//9SuDi40sqmmpnIAAEAQLmlAHokpwXV4vTPsjZkMgkf3ELXUVaJhCKkf///9TVr////+GgazSYVGSNIAkFWOBtwibDszK/hixptHQ024qmaDCjLi0OnKBKMDb9O05sVT0758xldLJ2GZbfcW+T+wkIqckPDBIrqX+/RimFmFDeWurmWWv/e7+Wg0gDilf//+9hNgWHeLyZYTwAAAEKdIYxjfVZOmFJI8d2yAAYAEdT909XU4yXCrv7r/9P//tyZIYAArJZ3XnmK0ouQZvPPYkSC9FnaeeYsUCvBi29B7AY6KumRZl2dWRf+VQQJDSbsDaNVPnColW6tHZE8+ra1YSuckRUSmO/OUSs7opQNw+g5IytZlLw2U58GDB5SngViuDcz/6nrZPuzt7uiI6f+vWeQoiAw1ixN3///ZBJUEd3eGeVtAAAANmIcCwKQyOQzJQ7jirFyI5I7DHsJ+OSI82Z7IP+z///0AjNNQ6onWlClXk0jQGTwnPAFOQ4lGZINlrjFIaylj+1rvC7bVHN9OO0ZArrHqtWqSGR/OhDXV3f7FDQAUhmmTulH0Kir3v6MjNIXcGa44oEf+WEISckbSUgADaUoT5UFc9naOS81JtcD4LhEUDry76VwiJB5ikfGI//9X/qsgR6U4ZnS1tFICChx9hBH4L/+3BkiYAS1Fla8eMsciphu09hjAAKcTNrxgRUwKmFrLWWIRLHJ3mRAKjris9YmjnWaxSGw9sEBLVRUUlThHIjGnYf7rV9kahfpZijo8tOjtKdHL13NRe2iKrfvs5VZvWVhLlQepiorHbWgAAALA5R+qEEEFQM5DnMrDeP1UyHqFdE6UyPSboUFelW8hW+Jdy9OyWNopBl/C/AfGtuSDIWHSSlLN8E/mJNKJOP3zY3blW5dKlsfM6T9IM9zjX7lmV/I8Pb6lkZpU/bN4LvNZ8vsxmZfyrX4a/v/65fSWcyAziP+eQHDWWaIp2W2gB6EOGwOJ4JnR88XBNWl8VpxUeHNn4AKFpq1KwlSWrql31ujeyAAUgxlW3l3JgiRJUBHsfSJ2iUfCXcj3VBAoSwanko1L3nzOWM9lfr//twZJKAEnxM2/mDFLIpoXuPPewnCwUxb+eMU8CYBW289LAEZoaVWChEPk/Lwm5J6E0AgAGgm5Uzr2M/vYo/n6eb/xztu1FQDigkdV///5ygpwkShAA6/AywxKgTJiY7irjCBkxDXOnDhQ6CkQu0iux2xaNO1FiWqYZWlkRLAIpkjQ1MgTrMGLYeBO1adJqkLVb8xBM8Gs26rG95OM1nG3yrx3w33vIXcpb7xRby/mFFZSORisRmJGF7/O536nKz+cjUXfVKI7vfJ7AY7DX/oBqlHqJRrWwFHuuLZQD4Ex1P4BmH5CDkECOPpR9e68hjIZaQfdNARFf9dQOHFVVVTpAQBXDyMDxPPCvbSstZHXiYVGS6taYYay0K+WuGWaWTYfiOdSr4sO/OtolH8tvy7B2vMILBswoQgv/7cmShABLYWllh4yxwI4FKqGWGCgtJLW3nmK9ApoWtfYewBJz/MvMusF4vglf/Xo3+xhpy9n0PAoaDKCX+XQE5EzUxcbagAABAFkm5JROQzkPXSNJMLNwH5pT/I9JJjhzXH+IvZZ3gX/6SOYAA07m2rymV5qpdWMphtxwkts2NUdhVatZEX3pIqfSDTKP2Y+75iMtKZqyE7gyrh5sWda/vemhxYR6+CBaWCouQQKXeNS+Y0fNJqIkUbuI3zpzf3Y+3uhg0CEAwaFCRRH//6R8JGwB4aYhlZwABD1+tOlQMlRoCE9F6djtApKh+mjwpSmrfy29fbioEl3NkVU+gIAWaQNSCUIg0YTLPLh1LpXJsCLErDb71Wr01x5qJocdo2JvLvlAz04xzfCgxX0/5aDY8ul6u4GHMRfrk//twZKqAEtNL2XGDPWAoAaufQeYHDVVfX4eg88iQhOy9h7Alcud/vEHHpZF/pqeVOU7KhnMkdxJBEc8tP//QRBVQeId5V0W5AAAACJbdY7hPJJ1jvpPM3IisYKjWMaBY0v/b74JTjGyZpM1DybNW2wkGd7YqOW8tiVXyaoY5H3hkVKdQh6qoEIMIMG5ByBQYzQmz/Ol5k6UcpE97gxS3X5hAMAwUnvRXKg8z9kd7KrqzWHqyVT2dWf3Rv9OiACQ0d/4VSbtf9bwcD8wLWXh8HCOcZJgS48h9OpOpSDdXQQTb93////0jwngJOTg5hsX5agJleJd1SpsBEgprElSRnGgJHAfFATETR0KmzL0NDIbB01QpwT/3Y7YwxykxJnW+Mw/9tH7+WMcVFV9lrdbzsjF9UfXJf0T1/f/7cmSsACMEV9lxgy1yJyFLT2GDQ0thL2vnjK+AsqawsNA27y4gBiDmxhdt1ttAEYAAAPCyDUaF2WEOFwFQiGgmjMmKDwopOhrmre+3////Vn7madfU8zkeEjXXBCh4VnZLGiCAFlS0JzBYJAWBYFIoNWzkWWqJovVINrLWnCrlcZXNKrv/d+ILdjPfj6ePmv7hGEgpeuORqZNSbRr91/1/6iXU2oGiXmLd5GAiCICkgBmSWRQHogCYRB6JIlHsZg9FdbdPO5i1Z+6dDf////9/+vqn///9G7f///YgW1xHugNpc2VzNuIggQrh2IfTDRYDSJPlwLIhQusIHtUec9bZudmtXGZDMylCQq5yvvRbNbva1Wv+tBNxqJ57oXo0tvr////+g8ayDK/9R/1uv1goAAALK5EnSPSD//twZK8AAnFMWnkjLFAx6Xv9KAX1ySkvaeSEWwDtJe38wxWZ4akEzM7RQgaTSZhiJIt8at91T/8hymsSn//////////Snf///mMaEQkd3Mg1sYtYd0ZlkTQJHtHEBQo7S4ZRCELJkMLGfCKq1BJRwSIRYnE2VqFkmyWjZVON0xw6ZWHPozHivV5p3JdU/UpyiN0rM+Qe5irMTKVMyXsp/+rrRuqKisULOOQQBASzn7ieNladYYDgABAIebQjCUSAlNQ5WC7ExKWE8hT++5qFp/1Dj6Gf//////9KYgeRBW7HeHZdHGkUMVtAkcT8C8NmLAOVWoJXIS4paSFVlvWJj3r9OR2CM1S0fojqM62PWVmZWndLcz7L7LcROQy6t6fdGdUP+1//T2qn/ypyIQoys0gZeC7UvktgsP/7cmS3AAJTTFn5IywwPCnr7TzFV8vJOWfnmK0AuQat/PYMKAAAAAEA3h7TEAbAmmW1uTHJbVpmf/j7j+9vYrkYT3HXN2Mind7HGmQD/UAzxGwKwlFYXBvqrFAn2ZXJVmWotI8N7d/EtrEG2jcxNgvo7Pq87ZmzI1mAnJ+zqgcTYtal9Gcqv1kP9ff/7Vo/7tZwSBMbVky9REcAYMACSEoPMxR4pMDSFsUgwUiU0TvEuYF4LYZzXqFgOd//6948FP+c////wYQmIFiXQyQoFAAAI8/UZGDwPAsAw8KhChkFkFXD5NiNu4aoHrkGVCYMWboSpq6to7kZOjkVQkLM/tJ//7/7f/6P/qQgqIiw9WTAjameIVWADwAApWoUwoS+O0nsdQo1oWormfjTPX/199/7//Op2eh02fld//twZLiAArJP23niTXIkCav9LAK9yh03b+eEVQjOhi489gzYjPbef////9dTHDqylDsi85kQ7Mn3MAW54Mc+EYUxfRJhARZEuuWVwNFRn0zRtteoUe0WP5/hM1opyTl2iC6MVQ7qzhzoTzdFd106JY4tA6Vof7vo53UKKKZ///1TyL/96mUCCVJOQ19PUnBVeXdokKACSgElQWCiITmBGEAIceUduVtxpYD/////uDhr9GIyP//rDYSnqgWkmZVlaxtFkA94rkhgtiApDZNLCiakOUCsd99WzuqygkHRcAeqiOudP1LaAnXYEZ2KxCP0vIdp2r6WOZyOXdnfVOcOlUjIW/63//u3mnSJigEQcJFMcD3CBLbtJGHQAgACMOAaxO0GLsiUhYWFcSzZgQLDgIDotR6eGCYoWf/7cmTDgCI+TdlxISyyOKnbbjwCqEuFRWfHiNXIrwYt+QSYGB///+e6gWqyHdzWWRooBsiKNkU4EudYbKthUUVlGrHCRGvXFUdnZL809L9/yjaFFkzO+7ytYnm46fzZljPjWu6FZzPs3YTVAIzIRGq9PSxn3/ox7N//r+yWOHjGWQazqRdpioeFTgOSgAFepxglGTdwJO+PiSNxFAk4Ii5iA4Lmtmz/9X1Od6LtPkP///D7200FiLu3hG0trgItxjcOUhsmaMxIJy8SC+U4bIIQWWblDh15nfJjn22liuE8jcI8EXPlPk6UlrOu7ks5bP+7k3an////9e8rEQT5JpRCCtFXc04WgQlAAVRj4WjIQkEwLZqSyoRzknkdFRRsctf++XB////xTMi//zfLb6Vv7/Rabf9PTM+i//twZMoAAspO2nnjLFIqARudPYY0i1kzaeeYsUjChO389iTIkQoDCTBx+MXZEaqqiIabm4gAGGC+5Mwa6OM4WoRPIhkpVEhUev1VU+PXX1+qWjdt+LQjOVL708jK0+i32+eXZDpuEI0iwiErf////jSwvfQFdZdXJAEkAFcPMtGAry8jqLj4pJiuMiCbJ8FFlDoUoaRYhZQSs//pW877yYuUATTJyhJNKwC///1GiAmFIqoAicZ4dVtTZgAZnO/PlAJcv6fEkcEkrnkBcLLDLDKONYz6ltY0GoH1uzeFv9UYjghysXsrPJOzBHqkiLtdkYrPq9zPrTmZ9uv//+3/vRL1OpVBnBY2Mqqh+HGm0BgopAszAbAr5JG8ly2j2BIqFdao+ez3e+lJy5ov//3/L+tr/yzKV+H60//7cmTNAAJfTtx5gxPyQinbnzAlj0jkoW3nsGeA+QVuNPYkkpZk/87f/9OQ733EuSHjdM6666yxxtghtha9SaQFKa8Qy0wX4npKCTqlxWIi28NFPezuQnta7ZHi0tzdSOdWYOCn1ulPqRv60opBBza9Szdnr//0cctCjN9dfaAJHGgeS+iFsjBDzQUZyoTJEVNH4XJCTjZ1X//6tJUAfrcBJEfhU8I2Pwra7/1C0qdaCQAHVQKIdUM1SRJEAe8t6RhToUC9KwQ0h6nHVuIslBQ+TUVv7endXUkhOQnuz2ptJJbxFXdn6bPXM/enS5yA5TajHbutv/+v329uubJM0k7kRogIh6HUAHIFAWJhXRUYUOJgAEAV6CdGE2nGqk8pg0LSZ9c/Uv/7P//0/9H3u3/61pa7fI6bMerJ//twZM4AApZSWnnmE8BCKbt/PCKeSOy3d6eYUNDjhW+08RmC/X///+lLuOzYQOIg7Lly0w2t0lBVNxbbcsvk+fyeHanlgxWqDlYjPIBQ9JLf6nGwyM2yz2/L3Mf9yB5xoEWtGIhA/38na296QQNGDbG9VdLv609f///+iVQS7oVhSAzAR1ukFiam6u6HFGwAAcJRORk8hDMdFQ9okxhivXoBPcQRWFXM/Z9///La+DbsC0f//UoEeGV1ZW7u0Fx8OTCUaBIHZ91WvWYJBdOOOkas8xetZefU2Xsim01zPJfN6oUjeRlzbSGerSRMUrn32qiHZzMr/Lke1WreenU+3/p30noBgmIh0yj3dzioB40InAZ1hqlocAAUAAIaZKBHmKjJSTzgNy4oHcexpKfHYLrNDBM////+o//7cmTNgAKyUdl5hivQOym7bzzCQkrtRW/nmFFAuoYuvMYYmNI3mkrFTdXd1WdZYmAlaX3cMkrTjI0MBegJEUkTLRrz6+ImUJqV4Nz3UHDs9SWQwUSjHBW7wii5EYgKt37f7N6ALWKVydMw5d0q6X79f/7e9OtSBMXAouwmJFEA8HfKrMhyWWW7OgQABJLJVngE8pThXSkIMBbAuRp1fGAUNqGmExee7Pxb//yUrQCHmGNVaRJJoCI4Rclw6ahDwOdDzfkdoauscBETSY8umQZZsJp+X6Nd3Nyemkcc/eKCH6XEFPQ3allPArMUOmV2TPOJ2V2oyas6s/Vleb6IaiOfqhBAOCgDAQVZwkJjIg+CwnOnqge5JwAAAAOFk0zWlNaWOreNcgzeZg5HipZFGAxD5k4aFAY+Rqq///twZMyAAuBR2XGDLTArQStfPYwVC41DaeSMtwCkBu309JkOyYJEWzqzpI2ykC5cgisoaxilvB4FQyuSyu0izsiny/boMaNRnmKNQYljZTEJwyzQr08ABBArHIa8/ypgjSF0m/nEhqOqJr7ldFmn+V6en/p5/o0cGgWcTFI0wfI4d1vQ8J6yKJ5EAma/UOrBrAUiaoTRDMpUSBWdD0WqUktrD36vTwkZS0fVJgGau6d1Sd2JINeZ2ug9IsQyiNl2EALGi2CYv6tWG9IYQS/gH7r8xaPfXHopZpUPW/v3Y0kWSmzjN39tKCQ9G6fuQTccgrtl3y/pXsjojJ/6fV6+s4YcWVgcXKOMIjXI4y3iU6oV19tjMEAAkyyLCpVeM0IcJmhp1iKMgVok0jIyAKOOqb5QRv//tJlDLP/7cmTQgBMwUll55ivAJyGKumXmJovtQ2fnjLNInYhs9YYdHjssofijSAMJjEzO9dvYS4XSWSb48ITU8ZIsJhfMKVyWPWUBRhj5CWFf/1tDCKnup78fdhUeR1/0LHgpWLdfq5qfzt////+Vujh4Osws0JqgfCyzmCMtu+2o0EJBAXAERMRFF7ysMBmo1sOtzNxWD8huYuVSHNMIzRH9b8QM7/1//8FqNIi3aXVdr5IQZVI5aSRYW9uHAdSXWarSnUsVFmHEHlxt221UNGqNrRoeSv7i3gaAmKONSDFUwhM2ih9P+0YDmJSX0uUi/Q7N+///9v37kcgQspBJxd7sFlZLprNZI2AYny6iMq0TCsERSGwSCI+6NJhoiAIxN7b0Db9yTpfPT/hGgzDRDUIbBzp/EwnWt6v///+S//twZNGAAx9T2nnmK+ImwUuMPSZRiulHaeeMsUC2hW+1h5g2Wn9U4SR0TDy8e3d0iK+LaMeyjCNA3WV6m21C4xnnSqF2IIpcjaIORfrZ+pfb3P7uW921K9mDpJp9m2NeXzTXRsg+Lv//yiKK1dk0I8pH9f////d076jXdlH6Dw4E6u4kjO7u7NACihgIEEIpT3VKmsmCM3AQGHtXRmx0BH66G/Snt//DbpD////WdWIiQpUBp3K2xuRsjALKXxqcVXkgfAIBK4qvdIzyJCooccgTn0OKyoO0mWetHUSAGDGZ5CnHXmOowhv/a6gkRaOjtSiIZ09dv6//7VKpfnbKq3d0Ai8FhQURO979/OuqU65HAJG4kgAJCQBppuchWIfQvNGa0lrHgCLfsLKCUaSpUsHSYqkNTgwkbf/7cGTUAALAUdr56BPgPqPrzT0jGouJSW3nmK/AugYxvPSI1qd8qd26X/1O+f2R6SNsMcR4toEcvgOgUFqIs4iXrpXDPYkpvD6d/bZGARhCBULqC3qZFLRItzM1II+33+3//7kV9f///kYlUtrr/6f1q20IQgcv9gIOUCUnkYFaSHaok1GsfiDJkdEiQUjhIMigElEfWLChepbTuKlmISvtFP2mAXrr/6B48IoAVkeEU2sdzRHIJ09qJIWilDpXcBqFQJAubwFQ4lVtbws+vYYpBtPQo+h7a/+9M535ywfIqd1KUs5lqkeroT/0hznMhzoi/1///kv/9Epzv/WqvXHeVekGFnWxMEkcTyE81/9z7q1TAkvGOzywAoCAA0GdSgDa6NkfAwTtxMBs5BkfZ//HDyP//+En/WP/+3JkzYAS11ZY6SI1cjKBG60xbACJ7Vt1p4xRGMOELnT3pCKJlZ5ZURbXLIw5RL4+5z8P9Ba24TGY6VBQ7LYJ2/tIGCYmLUHio9zjFFyFsUScypGsnXRxcSD44Y7nZNhwsrFiCKovU/8ocBDDREjI6vyCZXP3O5UVUV99//61/07CqOgdORhB387IKEiusMzAEATIAACwoAcsBCAHwKvnSwaVXNHWsCBId8j//lutSgxCf1URPeZ4mat5iJrfOX/uwAAFy8afBBDbOOGEgbJzMp0+zqPGyuXuKmExGIDoJQyAq3FXqUyLnI/aFMllqk6OULbMfTStn75G9hiWng2WcsMCK4ZvFtZyvb+D4VZ/nT2kaVTOEa+mJ6vuomIr3dI8f/VbY8Ov1nO4ni7t/j77Fr///+EwuH/+ff/7cGTRgAM5WFn5gn8wJiDrzyUpEwz1X3n1goAQnwTv/phgBjMeLH/+Pb/WOf0RstjX////hNjb73////6JFefWgybSe0u9221ukjccjbRLBHvWWlCsuO1pZwyWEGiMxh4cPPw3K3SeAeXcskTIZRaRiwepkXiYPMfB5k1neS80N0jUkj41zZIYphsYlBa0yTcwLqk0k61IKSHks6mVFJKi5ndJ01FE4cUtImqMHUan3TVU60dbvUlOJz92/zhgc/pz6vr2NDowgrmZ1a1f6Zmb//osQl4wHuS2673aW3a2RNgAAGvA29fsSwEY4kFbks3ffFzWLu47DFU+X0Pk6DpYDyPJnJKVCvRr1SvVlhPwtVwnldR5GYY76Q/W+DAVQ3W5P5P1Rn7ET6Ao3pNOIYqWZqPIdKlu+hv/+3JkzYAFKmJafmHgAJMsG43MtADUxX9xuZeAGg4obvcysALZ5JlObbmw2xM2xJr6k3LZwk//+L73uv1qaXF6az87hV1//v/4qz///X/+/////jLAjlj21////4CGrPz////+p2d0OE/7/3W7727W62xwkgAAdt+gtZaz0ySkvlOTCGFQIwkFae9rDjLZNNQwNzA50gwiF4hD/tOn2k8PIo3UnKijdo/vHgdggjxIYXLklVA9BomkdawnkEPY+OfCyqiJCUhdy1VjeJiXQyWb7mH93/xF1XMxz//6b2f/8tlT//+VGFG/lv4iAMkKIMQFyRodL0uqiXBDzdMoxMvKLpwX2syJwsMfTNC4kjPHUkUC4ePqZqmWpFaW6SpoRcY8onz5fPpMmt3/XTS/e2ktakfey6lru361pf/7cGQngAPrWlXfPmAAKMDbzeYIAI7la2Hnpk+Azo6uPMAaUOqn22XvZZfWRdSVm6czUShVLg5JsFroWJARMAc8A8wWyHaYni0503dBRgOk2UbkzW2UAACRgARVxtw7jMSx9JigzquELCA9////q72abT6XDX9Kv///9ZKbzDIqHI00QILAcRbYy5Q1KGijWEsS6bUJV5lOUwbkTCpgNRV2eeNKom71EStz0vFchAMirZILKjIZJnA3DY/w3v63qYn0EfXRbd01V0P9K7fWnX9//9JZjX/rSpn0kHH8QuI/An4e8ZpJLUkUSwOWoujNIpFhwNWqZaUADzAAQM3BCddOz99QZJrGD937S5fJzZl/77PVBWAlhjo6x4t//////qhYP8uoBnnttrbI3XEIXpOmggLTpfJEvDr/+3JkCYAC3lpdaeZTtC8k+/0kArKIzVt7pIxSmQ4sL7TElKrYH5LoSpW1CHM6bG2pNInmRb7TOYWWu1qdJCKpY0xju8t3RrqIAbkRN/eq+e/OPVt7P3JCM9f///0//12ULot+CILIXghx9KSMOS7a60CUAAOIikDA9aZ+LDXIRkgH2PtYlUZXt/x35Vo60drf6PmKBAn//////9ym2+tssSsgCSzXACPOAoGQyECZlYHByeMY/baZ076mKV1eVi2//uqCGT+xjXch2A50J/0CP3L9f+qGk///////RmEhfwTDFLLftINLRAWC8YHSwCkFjQJhYf4JUGzCvRJrJv9v8qHRpaG/oYoshUL//o6Ib///9ej7MTf//////7so85/iBQGDtaJ2Zpy3hp3T34CH0J0+02aiSRh6WP/7cGQKAAKeV9z5gj1QNOOrvzADpAw1YWnmFbXArYPyfJSkThKQhCQepH0M9l3ubbqw5EZpamJv/0FAgIBOT/1Lysr9VVXo863OdU7t7u7OPCs9X///+///Qw5R8SAUB4/1EVUiXi5mbsAfjgEzDwD60yD1G4rKDSGZNnTjGbO++l+fpW2ygLSf02K/5fSrgQ1///0CZ7qg6jFDxDQzW120AMjQFRvPqAqLNCWucF5aEfDMR2B1bs5j99pVpmKUzEOY1bKyp6nKMDgUJO9fnKqe9etH2e93vps/2VBI4QOdv///VmX/SpVooprGQGME/EmCxSroLMxkG7oV3iId2CABbQACcbLng2JR4GA25AgVxoEXO0mnf/lG282gyoiMchYoMLAMbWk2mIZ0KxOJgABaCBm4aFHbmdr/+3JkCYADJlhZeeNsYicBLJ89JhWLAWF955jvEMSFcvzEsMqIQl8dquUq0jHrXAw4qYFQzy2GQVSFuLr6uY5fBBdgIxYAFIRPd/yuU4WgP/p6+pDqa7f+7f///Uiff/reixmSCImoRUT8bySPspluLMWokT8Jnh4mIgHAojYACtH8hKZECFEgEoqAA4meTR6gfRhP/+3/X/9tTt2pGiIeHZW1ctjDXi5K87BvjWSB0EwcENDkkXJNS3mRDBqcxKYo4AEO5SzXiWZP7Bj3ob5pp48GiKfzlW9DXo01Nd0NpNo+hn7t+3///6t//6aB5v48KygOlV5mIqKgBwP8FCWIJktBATzMrnTfE54dhMjjw5eMww3/V/+U7L2rooIgf6f///+znygBWHiWdEssFoA88+IElW3lT4VExP/7cGQKAAIHWFv5ITxARGrbrTAleMidR4vnmEzYzIZwtPYYEqh3qTyPHsiQKqX5wsiyspOyr///vf/q9v0m//////b//z0QVhw0fVBYhccG7lyWWyiQNtgBaAIPgkHheD5wS0I/iLh88fMNgdgNv/wJdn/+rKLu7amVrvU+Z/tlb7t9zfv///////5LsdBABSn6HQUAzWKeIZ2f/XcBHH1TBcR1rikY7DsP9mYyErDKW7VuXKvhjstDiGfCr17otVRGT/r+n35KNdRH/////////+pFEA4y/9rKPfXbfgcS2gEOM/QpMx4SEo6J8DNubwqbltoxjv0VhH5cyZUPyx+r6O3BnZTSR///89yKKgWHqIZmf/3bAr+BoyG2qkN4cyF5KFXqMeZbNyPLSvEhBDJylqUvuCkzHVv/+3JkFYAChFdheekrVifhfB0wAmGKTWF5p5jtEKQFsDz3jC59c3XqjBM1lS+nplayX6neqNRaJ0Rz/9l//////9D1HBP6lD4+ZTbfDYABwIAAVTm7wXEogobaEkJJ1FudQ7m//8rAedNPcWNn/+ssswtb/pJba7IgswCJRkJ/RWJFKmeqlAcKdGJF6kTMqs2HotOYa8geRqnvuru33nGECVz+cfOWjoz/+7VRqok9eZ//v//////QzQdCzHPzjQASA3SglZmeWdQAojQAKh8W6DEQlEMWJmXRzjiKkFWWiBbv/6//oQM/nDqWyyYvX62uWtRtCXceOgYwR2URni1uLExSGiivnvczFyOqzFEjmWYvvv3QWRv/17//bub5ev/9yK////T//qm5WSYahM38kRxi+MQli+nFCv/7cGQmgBJvWV5pIm12J+E8Lz2IQYoVYYfmILFYl4Rs9MYwAhqPEREM4AABQwAZQDEBKMZjE1Q1Al5XyYLQgVlmSxH///+FH//1PR+pWd5h1dl312oFIBOLzSQMHk5uNRYLMkUkH28u91JcTDd3iyfckjLmuG/7tr2+2B4xuKn/9VJILsnVDu9CGaTX/////////toZ/hMSI4cyLsMgtyOMAcAA+BUYmJNBq4LyeyygomkhZOFq/yv/////////4qARE+o7f/7SWySQAuOc4VEhrg4F4J0N03W9TqI3fBiXQ6FbiDp7OrRQ4cZ5uWb/l/ujwbKZhkJyWkDFy6lSkKsFQsFt0Elgv///WLLFT1LxO0GAkGgAAAG9KiURxGwkcfQxQs9KCzwqIgZdP4ycf/////////+LBwD/+3JkOoAydCHe6C8YdCgg+pdl6QKKIWV7pgxREJ8FqmGXpFCg0Zf7pZZa5IAt22oYRDmEwHScbH5OKEB45VqjsbJFAMIgpEteKpdhVR/IEZR9VHbpcnCNzhzPtk3hm6roxQrI2ur+i//////7aglGEB+txdnGKA9lJr1AhZDV2ROUEZCDUR7HGARVeu310Wql1Sc//+K/////////85WW/fa221yQAuLDajLRgVz1KWQzEThKJw+HJoscocnNd2yIEkNmDLN1S9b2XUggKp8v+OMv70spDKX/Y62/fMb//////7UUFD34WHx7jAAAoAAQME2vlBD6UeEtuVvzv6/vf+3/6BkBYlDRo5///////1FybdrZHLpYwBfqSXRs8ORBOBEZMojNBf5FR+vUZZeikOFiEX4UQmday//7cGRNgBJhWF9phiwkJmUa92AHeomJY3emBPLQlpAwNPYINgPgJi5rnHLPa6OpzTftWcz//To3///////+tlOVyPxWEQIlHd33/wFAzHEP8aCSBM+YCQqHp1G4wcO/0t/+3X///1cCCjkATPJKSt+tst/llACVBbpx6aJgMEspuk6Bg8RrHNSWvYmzXm6Na52jiuoqruuPn+YFgTHpS0dEJlfS//b9u0jspP0qlf//////9XFH2qUhQAI2zpygcABMEIoeg2LmhkPZ6TH+FqCkU1u223////1QBAmRaFYou7d3+t1tAA9Gl1jozfSl8/Ph3SGjyPoUlRjxZ9lxM6f2ektUVo44WCB2Mo2+8aw8zLfUXDBt/9c9sfojNZM59P7/7///////2mEBHD/pCgwvWa3bgWBnNNb/+3JkZYISYlheaYgUVCbkexxhhQsJ3VF9piBP2JoR7vDwCpZOcGCScsKHuLUvqDeJrXtnVt41v43B/9NfcZRz+Movb7W67ZyuAPf9RrEY5DUQRJSLDF9MB+V7LrLh/+1tr/GPeP/92yRQSm+TX7xTgxp/Q8iM/Y6m9m1QhkOdykf///OIv6vTT////vQDuITw6YEV3iGd3ozAAABW5Ah3BpqsgtR1k7ZGEnTsyByWnmFPjfnrzX2/kFeXmzbtd9dtXJIDeiIujBhkHyM2H0QjBt5hECI9kC2azqOT8Ix+4Nnnl0DUV09pZDVpLfT6qy+Y1KMi/+rX+zOv0b7/////zMDXgYcg2j8A9rbdJJACwH8OnJbxiAawuK6QJlI8uDO5hkhgJZQ4bPakXexNG1/1121cjAM8JQgkIP/7cGR8ABKCVt/phhN2KcHr3zHpC4mRXX+kmE6YkIWuNPWZhmNEIljIUII/mbI8D79IEqjry2c/+zCU5uPvbOoYdtj+u4MJQpc7y9WI7Xbur/vT//+n//////+oQoQCNoUOVBOtFQ5bZNbKwAAAGEqwnGAbBwi3MqHsiPJ8EcmfR2VgTaSLKWbfKWEfU6keTQsttZLADaqENQwhX8LheG+yKVqhLsFlM8icgnDkNPaLY1d/cHqr5rUKQ/rapQYgzrTn9/76UN13/19/7///////2cgN27AztJqQcuXW2AABQVjgfMrE5I5XJhGLjgNIis2Aq5///96KSjzIu///////+UpVVu012tlctoLqwAqZ03uJREtklXW7C7sxWuvy2K1V2+c8zv9DBwRl/6kdzNr/VvZWdf9Kfy3/+3JkkQQSeFhfaYMVJijia409I1WJdW1/55hNUKMEbvT0pQK/27Suzf6////+U5hhD4b/5I/i9+mA4AqcCAZ06JGpHgS/Cs2q9LxtmfyFIf//+tBcI9ZMPPhsIiw1EpIf//y6evetstjdoCfMa2JIGEoPiDX5Lqtgcka9lpdQ8EZcsHCgnJTjlqYhM1P//6rqMCqb+3/SluivZrpOTp/6f//////+caIwdNecBAgjucczEIoeFJXRLRqWWBxI8ODCJVIu7XHceIQbGCqeHfUaZ7TEWFf///////21uUN4mHZma6u7gN9LbJzFIW0kJczKYke4uRwnLJAe4yxQacDro8U/EzJwmpeXvxyV///JwekqfNXEvCV5CTHDQlZBlDjLSKJdnUbUEd0bn////////yFKVuQJj1Sxxf/7cGSlgBI9U99phhNGLQMsHWGCGYopb3mmDPFYn4NvNJMkCgWIKHMJTmu63SgACAHAdAUwmqQIwjcxo6NscSaz//8p///IqW3v9/pbY5LAVatW6GCZqMyTHjxVI/MpPHO3q8IdQnr1UsgmbpjoynWdd/fT6/9GQssQR8I80/ZF3vfUzOkuSXJQyoM//ad7q6/////+l3YS983Wz0qLELgsvFZQM9ACUQ1DGRYxMIgOIRcw3UEoyISQ+1jR4cNIFn//6M8tJZUlajiIh31gd0Ak+o6PIBjIJpoXVRNEEuCqy9Cp1EjPv1677tP9zNc6brRSBi3/VRgIsYot0/6Pc21EmoXsQ1bRaUOHz9czOdHPRbf////6Hj8QoNQXYKR/dDbQwvJZUVTMk2FB4OpRmdnd5d9gBGwDOib/+3BkuQATF11g+egsdh6BG+wlKAWK6XV7p6BPmJqErfz2MERQOgzSChEbURm1UbvBwUPjSiHYEmOFmCyf//8nvbb9v1IKJQb9t99bY5dAbdd2HpHevoccKi2okKNE+RdX0RUqdZbhQacRV4o4xb5SmqpRKp7zX//+UhCQ+CB3/kITf3UtnVSWoysZEdHW2wry+t7f////9Vsjt9EPSp5Dw4EYJqSaMeCgApd1nJqRSNxyrQURImCZY7GKdpK+fV83fv//9zBeDoga8S2dQGUP7/WyRsKQgNxJIw5AMdjSA08DonoSUOTsyPi5y56/Nr6vWs13SyzhqumxRVRCU3/NQ8sPwBImOWON7nHHoc7NspAUTdV7bf31K+r9Pb/2f///UXx5CuSznjVHmQsjxKEsyZmCSCdmpecm//tyZMOAAzJeWnmKTfAvIbxvMSgni215e6egUVCvEGwxgxzosXD6dluslcAKBAGApQg0bAMYJRGvjA6jaejZJDQOFluOVtPpd/1EDLuKhpcWPH/+r+hYFUqqKiJuVgPTL4hgqdXjgCo868vlM1XhuAJVPzUml9Sxar55ZX8a+uav383zEQ+apIULnbL3qVFomAojUw4z5iK5qcw5jTE3//9WY1X////KH///5AMSgHhaRzKPAeHc0ObDAhsYEZv9aQ0JmubtNrbRAQiADuWTwQ5OMZQpijDIJDAdeEHx7yC4XJVj+JA8T/1Djf/GHv6qlW1qAorZJEgEALuEbFffiFhNQGUuzYo3bMo0JO1z+JXjjWJ31MXny5SUgWzm3+YOM7vGxu2d//H119dJhYBbE0MwX2pcmXFx5pP/+3BkwAADZV7YaYpt4DABK809KQGNuXtfzCn3wLgGrzT0mNba6kDHPd/zfrlXmhkbGE9zP/Rv48crf//lFAUAc9ZxIUdlrK4xHH9fmDU3AHKkgej7jcxuIw5vLtOIEIUhVHvctheHr5Q97FtExe+K73/9Vz9b/uCIOgAgelRjYAKQJgORSOMG6ERLaVr1mJyrECfjadEBFs+49ZtY1jqp7FhXpjGtVzql2S2bXxrPxf/eZ1KMJqSDQ4ufRrjHd1bqPQv//6nlZCITvX2rayf///7PpK8cCvGtOoe9GqGcONrDcaFQxvlwqFHgsAobzDuDgEF7qPkuAJx3LBSBERS2LFZcTgyZCaMdtJf/+HiVmmoGJbbWWwAxAKgnRXJpp0GWLZJgH2wiHBkksVEbj6l6uxS8uY7Ias3y//tyZK4AE+Be1OHnx0IhJDtLPAKlDjF7WaeV/QiShWy5hhgol/ylxciWe/5qlQoTMGU+9n789VN//svKHOceODUw1//vQdJf//t/oxjfQyOF5AQ2lwFgZGxGeYQzMcUjT1AEkJmghJQAAMp07ALqyhDLAGiuSDAPh+PjIQa0EgSg1WFz0zMACFCqjIdbAZACAm8SUltcKASXEwafgmVkueNKYnHcRxufN9SaiOpWXdhA5z5nv6MjCwBh86fv3fE2HTKnkHG/6plIX+3Qg1i3J//53ZvVziMv6CRywCgU0SNiU6FSZgRCsHcACS0uQJSAm9Zq4AAFVpVgcdVEUwHUrD6cC18uHs5ypPBkyA415ZsY/kQvO7RySM1skW4g6HsBhU4OkbxQHSNggz4aFiD3HJXTg+3OxDdjk53/+3BknwATLl/YaYdmYCShKs5ljBUNGYFf5JU3wI+Ia3WGGC2KLHHsqZ4vvr//mFSgyAMOccihfQ4c8FhVbE5wHi51YhWQmqm/aj2Xb1/1s3////Rc7q/VDOd7AZDs+UUAlCo0FrS0pQADImmYxzDOcxiTOhoA0JBkWzoUB2B9hwsTDiZaj//tJje67WyWGyMj6H6M8yB9wXKIb2VMrj1Qs4heocTYDhYAB1YyzyivHqdJIz4ZLX59tPfP9lFIa4bcOsyHOHcUjQuGbTBzV2TY4m88swQKJfsE1olECBIkcFw87//Kkxj4IB6CqGhoPAYIGXW23SRgGAEqBnqInTmEqH4UL1ZaGl08W94Jg5gQ8BUg61q/VbYrttbLQ3GAnB1m9HxJ87ucqFIZUzwk5JCRlBKuTI9VZe1H//tyZJ4AEzZdW+lvFwYlISq7YewEDQi3c6eaD1CSBe408wWOa+wStm5PbgmxmCF7KNulP/jwBYUIOYzzT6U7I+1F60Zj+8wXJ+i6PeqL6N3MRaN////n6/mFybMDa9IQSdrhwAAAJoFILAh0UzlCgjpOBNpBEmFHaMiKbPRo0nb9yawaf/6zBrEMzLDLLSZWDd4iahTBep8vLBqzhTT3eG48kcbh8UVjO5sz1ss4aDJmSmyPXizb/6GOIJ//dKXd7tyKoUhztHYp1uhbP19/r39P//+v2Jv+rWHQaHACc5JTE3AEDC45EJUuxlqIzFOPwaGoXA+JYkrlMQTeSGhAXYb87tUGuYuZqGn1NjA1XWALHuICUsE5tBKJdqlGiA/NST9o0ZOhdvYbACijeynhw5qvN2/c6wGGSWH/+3BknIAS71xc6ek7ZCiCSpw9I2QKpX1554xS0JwFKrmHsBiEdXq/7pXQZ0XSZVfqPf2rq1IUGf6tc69C1d3///UmYsy0j49TSgl/epOaJHDRPPNmERwc8MAsEUH1nMSFBAFC0dAdXENww4kXKYFSKG7ULtJ8n4Xoik9ZTw7st9otAFXh9sJdB/H0egsKFtK4nOo/ETViTPBEqOKU/fYfeWZWDTMaH7vje09/ftOOXmFlk3U0IT/+i7HOkw95k16IYWqi+y7Ke3//b+n/9v/PngKDRxkQn7vf5RzGJS18od21QwB0AhrLK6um3BEPR2NHSmFZB9dvOYg97/EZogiwNHL4xRi3modob/J2IHDtGuR4CitKUsYvsz1CE4nYbUlZOCRKCeZSUFrdaCz3138aLpvh9fv/pPVy//tyZKWAEzNh2nmDbMIlgfoQcYYmTLGFaeeZT4iQiKsphhiecYAER6h37M5805ERlbqlC1P1Pf0b/qZ5/+f/+399B4MRaFonI9vWedPaUJo9HoMJYBaeJhohtAAAADnCZJSrRGCcJlGG+ijwEDZc5W3I3UywvmXTP5sJZ1Zqhm3pEwA9BPkJY9PZq3hTMDLZkP1fjMykb3UGWCZhLCklDOOwIHnNBOsgc6f+hxjJGDv2+lXq05zTerPay/Yo6tZG/9f///5i//HwFg+Hg2d6fqdRDCIpMJUAbOBEm9WKwAeAqxoieaFCEoHmScTzHhhMGojZdMOb9bP/8p///Z/lVQJo3LuYj/M7QKnPzWb3uIAXh0JC4fgjJpEeXp7QQ+2QcfNZCQFRJ2JMeRs7V/8qiyIJDxakzf31ZEf/+3BkpYATLmDaeeZT0iVBey89hkNL7YNn54lTCJeF63T0mCg6pQtbp6PMx92r/mIv+urv/9P/oQPBgMjN/ta5ixyh4ouHWSG9JbbBBAAACVljGZc0IrURxDihEJiINhVZTUFMaMSv+6N////QKARLMzqp20GQAK5opaAwoWO+Dmza6rQ6YOJn0adoVIqd2u4BSoXY9X9jG1v/5fi/FMEE+cvS/Z+/UWPLN018oehzHVk1P9W///psUVj925yWC7CSAkIchUz17N6rHg8l0AB4bm6QHA4LOh8kYgmTxMAFLyg0YfbTFYqN2oUAGBvUf//qPak3i4t2hTlgDYBO8RlTHOqDHEwDgUajLYe8JTR2R2u2NVzT5kxeNS18OY24qHHOQjGGPV0DFr+zrFj3K2roIEHvR02RClMK//tyZKeAEutjW3mDLKAmRDt9PSI5jAmHZeeNUcCThqw9hhQwPlr1duYgvzov/nZv//+kZ01fqZbLIiArCJJGCB5+jqQN3QRTQcsiyjwXkSxUw+PDgAAAYj8WkwA74AA5EocjYgI0IZOhROerSaLx6ASoq3VVR6ouAGDSFMT0S7mUR8og6S5J9QQFu0eNNaNSNfEbU2Mf/+WNCfwGOPEoCsWYW73kSl1BmpkZigkUd833exARj7JvVopzHRj1Khv8jMn/2/6KC1f611gEIATQdiBdPKP1oqqonSSJcf0gvZgbmIMrtdrrfAE2UIV5OgyjkTkVYfuI/idYCBKTkmVaHvFJ6nxVq6qpqXdt61YABgQlNL2XwXATnzzqRKFxp3XcgmC4tVnsZmsPRCzRsRA6SKk0lcYijuJ71ub/+3BkrgAThWDYeeWNciFhe049iQkOZYFj54m5SIaG7jD0mUauPqOJ/bvJWKCMSiB1818wXwkLwkRfV0WTZauj/6l////0f/0BaA34G7BoGpvtTf1ugTpNk2V3SIzMzQjK8oAAAAhoZBxDjFi7kpSRaQDwaTJvIIKWG2Ahxn2p0pV5mZq3ht7VMQIKGFk42hGsfEAITtcyHQtJxcE+rOWpVyPtNj5IFjTViixokv5bTst4KSergquNR+jHHABT//1Og7/7bqRMUjWk6qlP/6T////2/9aA1kuFWFIvvSJjevnD6SRgFO6TGpIgxQCZDmULgVKw6dl7EqA8vBzJ/wf+3tl////9CKBqu//2tlsikYAGXDlhiETg7CUQRGBU6JRPLRcMtWo3Pq7FelJ5mLMIG+3FWE8U1NwA//tyZKUAE2df2fsIhHIkoduvPYMZjNV9aeYhr8iFE2x0wInmE8Io3IVtD1JRRYYr+2rhYueKOVWO3PvGqjoc7XLTr0T/zoy////osCirqcYLsa4NiAkR4eLY1+AACQDcFqgKmBcUj04E64MSeIpMQiZdJwZl2uv6W+qd3S6WyRptgCtWAKDs/ZlbBtyfGckwS38xq9li0w8yPWEsIYwSKy04EdNvUxUTfvLojqpHGuKi3+grRqcvlVmG9frT2NVqkIRqS6sWv///5RoaPOcIkDx7lgcaIScdVc1AhIAkxCDlKM6nrKoEmrIqmWJ4jbDzL91tveKJ3EDFdu318VqYzne7mZv9mrAQgxP3yeNQ8Ez/l10Tx5PEEyYjcznlzy1ertXh+gzeSsEls5YX7flnS6LIVet+X1EWNCP/+3BkowATCljc6YEuFCTBWu49iQsLvWFvpgy0kJaK62jwDko7zKfWvy3///t/6f///mcDgALmf/xE0RF1MYeaYZVBrxIMGO00JicQcD0kULy0lrVZJPq/rkATAomE6OxbJ2Z0exVTMMP7e/ebWNyMBmoBAy3thiLEiA+GBsyflMPDBtXO1hWWSPrxhIsuJqqGdh5dSr2Z+W96sUBQ89EVxMXMMFEUKR3w7p/oueqe9iP/01/6t///+JQGx//1QI1YBqDkZuyVoAQheCyYHEgQRlg3ohE4WIjbT1kIyxScPp7l1ez3+m9NV31tskricQG6Ic9RCjIMHAxFzbz+Zn86naVcom6FS4CdixlNPhsLg0m9M4O6PobMg0h2QrCQi9W1qxlQWFamLi31a2SrFZUESFFys+hm/+lv//tyZKiAEsZhW3mDLVAn4VqUZWwACz15daYUVRiUhasxBiRA+n///8YDqY7//SUYGAGYYLgQMddZK23GgAAE8nQH2T8tWZCVeiWWgGicTCRNzdyutbVlEwppdSsFNnhlVFsscjAvc/Nr+DclCQA4KAwE46JyyO6DlKWSbEIxaWOKYNYyTxB3fY0Qy4mLYPVbZ0q+oCQ2/7n/QgbJzGMjzzPEvRtIj1ExzWQ5bnJ6J/9L/////6CAAMJCn/++Ew6UfFoJNDu7O4ABgmkBdNG2UdkLBGyr8QvACC+CX//45rf/WTX//R/qJgInmZlROWJqEB3fv+KRrEIvngqMUY+FYuF/7w8secFMzdKjHOPedwMVqCJaf5Dh0hm7Ez7jwjEEUMPf/ur7EzXV6oc00df//7////T+xg0HgiD/+3Bks4ADHWDbaeYsNiVhG308yUGM1YVv5iC3GJUFMHz0jJYKZIF+F+c1++9WIycXgaAFi8EgXBSTuNB2sukAwAIABVKkGbngVmIhH5ykyn7C23ZU8n//5F/////4xlUVUzWVSv/obgACaLcXA3GEhGlaeSVa186XiFnqhLgLBwIkicHNRI2rcybtEtLNfweStYjU3Rj/qVJXL+/RDRqSy7qyo7M5AzFzTu1UQ9HICIlG5r9//b/////qaYcUB4Ty4gF//ZZAXEUMxFkYuEgtuXIsKAJA3DjSBDowtqkJCoSCEYBUG4ciGpc9C7/4ir+uJ4fKl6ZdLQmAHrGmWN8rdpIX6Rc0iqzyTKoeJgtxdk4nmILNa0ZTJy7lmHXV5lC82eTn/xYR+/bZqW/ddR9ZtT2Wrzyepfq5//tyZLOAE0xiWHmFVFIkZPsNYYIMTdmFZ+eZTwiIhOuw9gDeotbGDH1dX/3r/////2UstDaDbGSOdkv/QWpIxGtxhSYRSwwUCj1kcoAgAACCFBZLwMD8hGTQO4IaFwsNs6fb5tH0D4m//BcPqSzUS7M2spdIDgu7WoCGCQ6n5eIQN2dKiIqPQOpWBoot2TdRput//aHlbmMZpmtRRoUBCfMb/IcPiZGqqI4i/uvqREUZEEUSD4wTpRX/1KNZf/t///OQ4hFULsMAAwFQaNVLeRDRBqLIiRaFQWRwiNH7QIju0s7KBgIgiSBckJARZF3YOjSC7lyRYJgvLv/0Nb/6x5prWy62RuFtAGbAk0LcaLMnFlSLCPHrVDkeNDsS/aJcs5qKpXLhgvbOvyZW92uodvK/3I0C173+u37/+3BkrwATYGHYeeZsUiQhux0xJlGOSYlh5hVXSIqEbHyTJMiFDDD1zz3VjDt5Ni3XW7u+XnLZX/5sst2/t////QfIAGg9HTVf+7HIXQ0+aWHzKmFNLtrIHGAAAKjFWeiknHNWDMlAYDZNymW5JYLUN6+ZUROZz+Lh4ExNsqXiHbbZOQDbztqBgKQoJiAJxfH1E1cwvqu1MS40UHjnbPdSNAoalVCiCB+cBZU/Np9FJhFhsCgfJo6zGZ6KqN01/5jf/OZUNnr/////1KDNBDEiP+hqjIwekwNRMPh0hMPHRJIqbS2yWAEMADZIE2hGSgpEKBfo6AYVachcOcHFx9Sv//1f/7lNXXd/9q5pKXICr0syRUfKfhQnuzGAWJWo10FwCmlW3odqCCJduYbBoWIEU7ls69+F7aSN//twZKcAA0Zh2mnmPMYnAZutMSJTjMmHZeYNUUiWh240kwyaKmUklZOMTY/2Xl/KLjiFLQz7pZtHb+XoOLUXOQP93Tqa9kaz/////0nZhC/0yhZyBYuIEFigosOMlJtdG8AAAdpqDlYXkrBBCQPUgwsmPuG0mwUckLPcJP/////7ajG3bKnY4G2BM3CwtULVcUvk/C/ToWq3bI0pyyw3OSL3QVGEhvqZhJrI971tQ3K1lMwep//M4iHUaHCGHnOUSAUVS//dGZRfjWFyJu+mvu9Etf////xgsTv/uo0gedWLQJFHgJyT1BBi1muMh6rKqJ4VbHANwMjkIIoJ3C4pfN7IKzsivV//9CoESJRVVEjbAIAPhSN1RNKIWASBiIia5CP5Ek0gUvKFFGe55t+dJEPoCEIuS1xQM//7cmSjgBNXYtvp6St0JSE7bD2JB4xFiWmnmLEYlAVqLZYkyOhNSN//ClBCgxSl0bijv//s72qIYz///lKHG//////+/8lB8cUhqrNccjFD0Iix5/RRVWCwDgBWU6gE1EkVOgAGYCHfJgY04jjCCOkSe2TpT9Gdh1AlGicLOXM7f4uAQqRDKi23FsAId4+GoGC+z8SYnB4VgbKHRLQrRH8kyx4qBNb1T4lxO6a/Ta3F8Fo5AOF3//9TSo1Qn3Zeo5//O2PNeYilDP//7FTf///nG+rVWn1uNRwfEh1OKDYgVBwBQVC4qwCKdQJggojsYALhsMT8cEMP1YshUgwVrrTErgEfkZiChdFPd9Czv6FKADJJhyZc7C2QPsWnFB639tgOx/LwgjEjk5nlbhPtzP8KrPQRSddxXVAz//twZKKAE0Zk1nmCRXAkYUqcaeMJjKGRX+Yg8UCjhmo1nAieBTBaX7oPjcqe///ICpHzkoho4N//60Klm5ppBP//6H1///6/Vns9+tXYeF5pjnqjB4uAgWn0AWm43MoAAADGEHVJpRsdDCaCNSTg6WRevQwsZsW2b9oi9/fZ6gBoqYgpTSORoAezMj9Msp8EmojzKKQ1kMP4tl4WPBcmVlrC9G4u06gSnfoPLmu40mJkMDaJN2Qd/63Y2MV91H0VGRIHzZf/9aNXZA4j//V+tFFv////XV/+tFFFbJlEzEMCEAuG6ZMQBklrbmdAAWQHQYSrHySRDBJmZMD1jhNRpuJw/DLNr/mhShrdLlr6UzAQb5VFtGHEPtCzvQC/NFUh19Tsy41tXTzR9TZ8KfPmvXEWC8dUvWTavf/7cmSfgBL/Ytd5gz0iJSHa7WHmF40Bk13nobMAhgPsdQe8BjO2pgGulGMO58k2U4q6fsICxn/pvb0oKD3Vv/86//////K1v/9tSReKIN0Aeoh4YkEJDc6A23tNdoAAADEsDXCskrhlYdmsTaMligXIBS8q2BFB9rpQ16FVhSS+OKRAsgA7QaIuSoRA21GZzKciPWyIVStZ2NdOVVY+jYemV6u3H+3wTBi6nRDW+62mnEW7t7jR5EIV3M3KtR795o26ZNwLCDY+/9v/f6DIN/1qQQayH7/////Xrr/+/RmQK0MGEhEGG0vAEm1mLMDtrDXxQUpg4rh4G0ZiuX1tBC/MNLiANTtq8Ih0h9FCm/TVCghiLVwKBOZJP22YWp9GRB2KCHAo/gLUxjFxUTcTDKLw3A0wRijb/5r4//twZKMAEyFk1enlnmAlASqtZwwFDWmRUaetscCbBqmxp4hgCQOVjpfiGDwRu6H7eyhamYGGDhBYlP/q9fmTGRnVC7ggxDlmRkyN/v///c5J32Kq/+kpRRAapAACgAPq2zwzk2PEAFQF9kcVAl0M7kjuRN3JxgMV6cd2M7HLKd1ZueFdP+CN/zFDGwtwv8EQ/+wXgrmJd0stbjEYnh8NxvONeQwoBcLEojQjR3DLxVLZ45DXiQtlZzlVybk3gYe7SEV0RBodN//dg0UBwOiUL/3eSPMD7w0kiKnDCrP/yjQ8cIKA7neKAvWyyCYHKme7aFa8y8rI01oyUGJDtOrONEMZyrkZnGp+Q/8WSyUx7lhAkZ9cij7////0Kho3pJpxAANDJkPFDMeXWtAwjIgdIyNcQsviqen0qf/7cmSfgAMGY1Rh6BPgN0UJ828CDIqkp2HnpKkAzArp5ZCZ3nR7c5tQhHFRw9ORykdzCnOUFIp6JMn/uoCCxTua1hjK5f/7fpNMKMMe41zdFnV0Za1ff/b/nCAiPBWCFGbv7/SN0NgNXeg34HIJB/4MBr1RSoGTTI7mZNOxQy2kaQyJ2QctXOiJaGQvoxtH/5P/9v6wNHmFZ2X/BROQfo9CqVJXIghZdkLfo1+r4SkhMjxub47A26O8mDVNaXOcNBhZB/N9iwwuiC8OcYINQxH+ukFZjkzmVT2X+30/s9SuKS3zsvEWEVMqM6J2///VAWZA8RL6HTtV1zsxBrzgE9O403KQ8MQUtcFYgjqXRlk7DYhBYuOAWCq6xhYj3Pzt7aVAniL99RdZmHVzP+HAOITcG0s1QlPj9Jen//twZJoAMwVh1GMJKXIt4gppaYM3jR2NVceMtMigB+lRp6QYxwG6rF/C4kcoSsjuMRgYVimp7am1FD3IAM/CICivWyEcELav/AAgSy3EHyjGcn+6GCj8/syQFKzZWmzsa+j////le1QZJjk1f91d0oMcZABZZY7iAAHoqfgDmsPbvJGHISi8rA2DAdnDOx4KmgWSi+jqm5VOJMnfSBCrvCqxfSQEUwCzjuUVxKJRUinWZpOC8oeywBxIchrEZjCdMeh2fZ+m4fa2K8rFDtZnWDQxWr9L0FBQ7vzHRzBBP+5MMR0/0PF/yP+jt///+tqu1RgZVyzzP0oo97iRYNcEJu2xg7A3Ygk0qbIIxRI4Vh+nMlmxIAAClVWwZKMIYL2o09tDX1bE8kSVAEWoaHdNJEmwn18WZofUxP/7cmSUgBMYY9Vx4xRAKaIKXGWGNAwtjVPHmE8IqQco9aekUNDhS6GLM20rtKyQWpjo88OWrhGhjrxHapRW1YhU9nKU8nR4Jdy/rQggjNahpUF3N/vjHMT31jWCb9GvqzJr////TsmpooHhh2kLlvVRBz0O7CygBP2qCcTANAYO7MAKoDgQRWEwMiIBM+uI5VJCx8gTKwsxelvFdH//b/+oBJ7mndk9brTZZ75yzp2HAHTgZikMjE4dhUr5jbQOHIIiF13UgxyZjrv+RyEfD0IBCrpdquhEAIaJmd8s8cv/rVWb/0OMZfWt7igKFv/zyhxNwDFhzdEaeUEQE9/9lmgCQACqCJIhHhCbF4jCQtMwpDEveU9bfuuhYdAi2y0Oo+LGf/+p6f3pBXa3unVdZJI0mqk/0R1bgHmO//twZJMAAxNj1nnjLTAqYYpcaYMMCzkNW+YMsUC2Bip1F7AEpSqOVCkZvnljti9rfnH55iCREcKdLRITfmTMTi/Wo6Ri2XX1MFCwEFHcWdnVRzZzrXjnqf/oZxEz1c7c541WRr3///39SXHqMWqt53u4m0PIQAy9LkNQEAzVQRB2ZDoP4bMjmak8qIz9YTvfLcDKQoFgrRf47//yRvzfvfZ//SHF7vorkIDjw1BI90kApN6KhLBVYUs4TEINV9A5q5K1ZQ40LBazgMjJEkclGW9/+qOc+452Y73v53VEnIzf/Vadvepa/9b///7FWpVLrPWd8zkYMxARj0sYTYJAgL3A9JDHrEeilRiQTD9OnarG0ESTIzA+IP8QZ3Iiw9maf/9u7////9YqMQekmcqHX1spNtF0FgUpBv/7cmSTgAMdX1b5gy0wLcGqXGGDDgqRhVOEjFEAx4apdYeYKC/SVsmlcrnhuuS4Va41G3GYXzVWdnIQDqOUXKFjXsofIcG6MzKryzHmXlBAv/Zg0e0pCqwdTdnvY6X71/yne5lt61ONr8zum///+RUUGplVyMZwerjMY5LJWV5eJVQLgAAA/FAGxiEKgKLj2QCUUYVNSa9VHiE03wIKb///0cBYKxdj/6U3lbaSrsWc8EUGj4JP3t8nK9hKRLQ6RIDsGoOZsdUxZedJcyVrTmTtUCBMsyppP/MEA0cs+k5akG2W1pzvdLXb1QoeXULRZQeO0eSZ/i6wqp9s8JyallgUCZGgqAEQAA4xogaqzXC2SCRr8ZWQyeGHIL8VGsCrB9bLQ30cFYcR39a//pK8x+0BZFVogxIQBEwo//twZJKAAzpiVnniHfAng5t/PYIPi4DzY+eM8WDBCCg1oxWKDguDcVbIWxBmTHXks2u0F28oKEBnvO5E5w4vvvcpyMt4sWNGAgoxylcU/9HQRAUyvvHjBgoJnVabIaZO//MYzsma29lvIv/+qf/1LVRh1Xt7XE2M40cJHbAWM0V2gjiQAAAVUM+51UWqaRlRBUyFFaXobot7Mc5/KLlSJaDG09U65uXPoUAKFTHMhYwVT9xm5YTG01AqjdOUkV030NcDp/cVCSo+M5Z8nkif/+ZaufMS84o6itpgWzDuYSWf/5Ajnva9HcIL72cxCK8y9jyMiKc7kQl09gSs043////zndWAYoy/5kKdzQkEGBbkv+SpIEgANoncKXEGZCJ+Yg74CmM8/kO5/BosFa9oKGSHXDYzR///o//7cmSPgAMUYtLx5isyLOFqn2HmKYyth0/HrE+ItwQqtYe8Bvt+zuUAAlVMtgEAQRgDbNIXLEwICI1KdQJBxHDEyAFgCqEd4wxjSSQ9f4h/YbqUcSTs4CgTFUIx/DCVf+JiJm5GctBJTGpZiMUaMK31SmmpQZ1l/3Sc53//9Zrfq6Epf76PaVxFwyOAAEpP5AQCEAAAxThCFfQWlhAAbiaEikfmA/Et4Q0ue5Cquyj1mKTT/T/6EgACspNoAAAAaCKiS0euB6tqcNcpnEm+jjY8q2bq1jNQ0SqjRYjG83/F81DkaRh0ymAGNJ6aqqrpwJyLf5oFYPNDZJJBI6eODgM6rLql9SiGj/fW9IxJU8jRehSrZRs8yPooK2/6tnzv9SZS1Jf/1JLRPE0c5ImyYATRtAABokUu7Hon//twZIkAEyFh0vEoLLIqwSpNaY8mjvGRR8etsUCHESn1gAoaCK9Z+KCB8qlWt83l//+X/Rzf9RfiBKoAc3c7wQIAAD0kaLCwHOn0ilcnIjdkVzxMpvOWOi1v/pNm8beoRzduW6ObuViq1fYzQCIbdm3KAUCW33yAERKvzz0YiGY2VN+aapKQf9Z1EGRydfup7Ijmkv//ncp09f//5+eRBdmMTgufbdoYsoEAhYkhwXJo9RbR1NqEAkac4sBtut/JKVEkTm3o1/u9ZP0f///1gKg9F1qAqQIACwGGKZ0IQ5QRDtNEmJNNGtUyicJu7kysmJKwINM5rAqk9z1lf03aLDk28FgmxremqatWgznQ/AeqH/jUJa5+kk0nmZxx/KBfZnt9RFl67UXZA9oWzeCHT0Mv//9Jd+an///7cmR/ABM/ZFJx6VRALEFqzT8IJY4pj0fntLqAu43p9YecMvxrCoUGEFzgIqP1J6AIsmOIpDtK7KJ0hzOsOMBVvluGlOvQ502ACEZ5dy3OHCJo+TLeKQm/+ioAdXdqqEdjJKKzm/ChD+C/PIfpDV8r0wD32csGlfInWFhVC/On7zez9B/69de2L4wGABDCBm3v5+v6szvUXDw//sNxKfVVSUJCIYm//orvt/1N0ONREqMAJ0Y11c45P//87vzTUb//eKh5ALiZS4BEa+6OpAAAASMjjjQKWQtuS8ZczpOKu38rnvCh46J1NKOB6CO75XjMb+aWVkC0rgUSGbf7xq+n9TABQiUyyIoACogwl8YFFUS8YU47hKlGT9SF6yeld88kTKQfcVRssvESf+iktR8cJJi3Hqln6lNb//twZG+AA3Fi2Pn5Vg45o3pdaRhqjxWNR+eGDkkIIan1lJ2KpkXPU/upYtIIQVoeUzLcfgxQKTHCkr9ems3FcEvJhNklqZaLrdD/vQMI5Bktjzt////9S6q37If8wOnS+UCKKOrBIWP+M2IDYAGWgsYIRcVqLDi01pR1lUZcRn8XzOj8Ibq/PQUhIPbe0w/NqOgWAJAqL3M/+rt/87/b/6//+3//EwJVADR5fvY5QQCmlTt9H52X3FeSOUTL7x8QKaDbhmQZ17lmAsMO3dx9R2TagtBG1jkMc6kfEYUg5INKbnRvbNjJyf0EURQchITc8RxsYGnX/+MCAaKnb/0JQicpziwBiBd7//T//8+QeUjPX6mYSMYWYOAM4ADq/agAAAY6AZlYOeezjUOQW5bhNYVTqeCD35tV9v/7cGRIgBOTYdN7By1SK4IqbGmHYo5dkU3nwRfAu4dqfYewVKWAGFu5V/0CNn/9fDAoiV6Z0NGQAQkSwQ4mpvHmrC9F7FpJsVYJkgwe9oTv03hAkaCdjvYJgnM30thtWf60y+/mJydPGJopq61s26R9bf5maHSKGTzQlwfJIoX/1upJIsrL2t0fq6ugUU+1H/////62u9VadeL4uWX5hnDsIhBsANbpu+mqTBvSoarqZQkzgA6OsVACaVQiFpa56nzMIJkAcWLdjpmYyne8U/O/r2oAAJp6twgACEIgFhjVmfizX83QfhvFCIqJCjNJnhrdp2VFIvPQAXC+ytSzyXJUnXdpmio1aOW59NFN6NVZRvvWpTTrF8piDh3miJQDI4OhEXNUGdf6nuWUiLB9n02+ecck0qEZJp7/+3JkMwAT22RRcxQ84CaB2u1kBmCOjY1L56ZUyIEEa7mGJCakmf/P+n//dvNRR8fe//NXRBsQGSqAo30fYAQAABOkJDZvAl56oGtWXuiGENQLz90ND3CZyH/9Au//qyQAYVjZcJYyAGySkFikZ08zLGAYRYDdHCvn31Nqn+V0X9WO3gV5PK1x7oxnvUpIoMZFOn1wyaKkzWxf/ntRT/taipZMESSqHCFWNmspC1PrRoXt0/7oKUyJuVBmCfaouEMJ1JBlV6br////8zM0kP//diuXw8CImVYBDPBxyEQAbC0lAIUCUaEcxCkumx5AL/PZpsBCCgBgU012ToAAFBXRQ+QRZCJE3LJ4Jhpe4na996Sp/9hhwX8wlbXUioxzeLoKGMji93eaool0ruxIEkyLmmE8xCuJInPWZP/7cGQigBQ6ZFH7CJWgJgNKv2WCC04djU/ntFlIkYXqPZYVBBW6BAyFNjQwIYM4CPlsbzBdOneuYGg90uxnV7LeszSRWLmMOcMTIzYmz1ajMzPUK2Uqh///LJYQRSV//apRECKl5ABMFiNmV1sAAARYAZIEXy2Bch6eKV50ZPydvUGSeVepz9/f+KICwMQo61kSsIABM9RSCFsj1wbLCgU56aE5damtj/DFLF8B7R1v7jn+W7eNNsj7VtxEvUHcppy2ZKWy502UplmlavUmdPHklpCeAVkmWpnTdT/cG+Nzq//7PsmS7dSLsj9XX6///woCEFFLV/+pQRAEWNSAmco+wq5EAy1AXezOOt4wNwGprmTUGzoALb0ErnAYe8RPi36qADeEnmNNbA9SMrLFetJd0QeCIDpeqMz/+3JkC4ADPGRT8etrcCahah5p6BQMLY9Lx6CxwKUHabmApVRbP/86Y13TFnPtsHeOZqodbPdNkIJtzy1te3lFZZJRBRMS8SDZwyMQ7Fia0CoKY6tVmqX+RQ7Gzf/+9NZ81b71X9a26/d////6v/zpJm5TOrAAAwepFIEAAynU46ZriyzFRaFFcX9sVgQKlZ/k0lB0Klvt+x//9YEYId7BkggEiLB1k3fpBiw8cD0Op4bqpjR1fP/iEINUqDJitQ4P/jX4HunEMH1wknMv8zVoogCL69/3AqLHZJhmzBIl+9fiIFDPq//VpHy6EMRrDHdXNXk5///////KVhNwBDdHy7Z+EABCgHhTz8KfhLrP836i0gxQrN5SoEEaPVdF1E9q7vR//koGd4bP9VLLQQsjbrERk/X1V7yB4v/7cGQKADMSZFR7CCxgKAHaT2XpBwytj1vsMOlQlIWpOZekKK8Dcbz8wl337zvyiYxpBKBxhNFCeT+EOvRoXaDuu+p4yB81fxbPKg8InEPX25wtxFi6ixP+d4r/X+it/ozK3zpjEVyrmz//////piQONYABnV94mEAAAANf8+FyJVxc5EMJETgfIbVJ5zeuYpAgC/r00m9vOurBCR0aGMykkkXK9gak1ruFuYIqsTAc6TAYODkRKTFimEpYz9vbgRh4Wd9bNmi8LGT0netlV1QDyNzzUzCz9FHW2CNXMatXMZB0q/6Kdd+36NuqMW1P9DtqGdXU9/////s6HGlDirgArKztAh0DKGi8M0cDkaZogZhxn4qjqSDY4EBGIAwvKoqQaz+uDUk3sRISRCh2vCWQGqKTImhdFGX/+3JkCgAS3E9Vaeg79C7Bmk9p4wwL4S9Nx5lRCKkPKbTwsibGxPsnaoXTISqh8WWYbvwiFSb8X//8HR9/FFgB+Kp8bKAYdWyquIBNV9XMYDzBeW/ocUY7+69Vt+n6tq/+eVL6OeXOv//9AhAhZVm5Yw1QAADAzESxhItXCegO6Gk2VpuIknRaF7VTMlk0CgwqkhG1DfSqIkWECM1ecuELQZEQkqy5Lc7JNGLA4qcsaVMqFFOJy1HerFi1o06DFog8pV3p91o3JLj197ujDB/SphZ+7Kcg6k7MNcoSCoC+BAXV1pTOh5NTauizHO6c9F/yz9PJB9X6EQJABTuiIRgDmBRLtVHKiUPOs/0LQSkNhqlaHz+BDgXUWf//n+ZxGKIrhiN6JCB3mXIWwSCFTfJgZarzNWpir1J11P/7cGQLABMXWFR54yvCLUIKjz3mDQr1i1HGCLMIowXn8YekENHY2dCRCvaKFzxrQjTydueyWESGo+UwwRYd9DG760P/IgsjB119lWqB0Vpy0+siV1lqYr1p/RhcPhAVHnV2MWX/zoICjSe4AAPr10sqBmi1d0jUGgAAC6AozeLU3WExHiymRXFy2DOUqPVCTRvBLT33TTjgkG/9dYRHChJEpDMTAAG4OpIbpEdNjaJxC96jovObazepY+CgySo79L1MIPVm36mHdn5FdL2oXe/U7IuYqWp4pDX6L/u6O329Pp6ZoprSrrtJXxrsaf7HtxpznVo8AAAqjgBABVoDcMkPB9opCDHGgAAjIaEc0BG9Bj1dNmzZkOogzoFzbEaqFlOnhnVcSCAAQ7AeLgRgO7tlp1piMf2m1R//+3JkDQAS2lzU+YMUMiUhahhnDAWMaYlX54zygJSE56msPCI+ZuYCCK5hqAsMQI+W9kiBGGI/vSQAGf6IRiuRNJm+7o8CGP69lMWybXXlKeVfmO6r/f1ltf9Vor0+vrTg2dj+KQxfeKAMTo+JldiMkVacpKHwariOmFhW+nVJjB3GSbi+3tJHVu0JMTdXUwuaICIZ+h8BzCMHOfx0HClTxYIZxXVKmT8VRP3JxbkSasaEOLdBhXQhLGneaNSB3v3Am30oQM/pVuruiGlJJ/9SAsOY32dHup7f1Quv//m//zn/c31nI5UtNRD30Uu4T3OiQAMtGlshCm+cBczjMWUMXqsd1HRJzzf1e4CTzJ+DL/ZYZgMieXpzKkAAHeDFJSpZnV4piNciHR4N1bHXDsEDWg2GguHWZvdy6v/7cGQTgBMhYdNx5jvAKWFJ7WsMBQwhhVPmDU9InwUodaYwkDfD3QfkaTrIoRkCf7CMJCnO+rKqL1LHKIgKiw4l/nUCRN9qdRUUMf6lFEr/76mqUN/////Y1SDlTT2qVJoAApLQBXAAADQbD0sAh6pGTqYKlwD84DgeDIhWPnjRchHx70ra71OY/qB0VrmpY+jAGUy+fhcZ+oPYYnhxMS+WykJWobAR8jApCF7AYkw7rfPTI0hDfNSGGgrlLvVZpU96/Qx/zzDB4Pv9NANjQgRHs3nuaz/xa/+0xj7G9N///tp8haaVF1VcqBJgAXpshAAwLABUxyYHbR7gpFYSxDmFBPDYvD4rhX8I5hFIe2+c6Xf6qgR5dpnoTyJhOeJtIwiHCOpoV6I6xmXaWke9RjV9ZUfKsSl7Ian/+3JkEoAS7mHV+ScV0i9iKf9pgjoMWQtH5iGzQKCHqHmGCDhx5i4EwRfVFVTUIM30MIEkMc7NEw6Izf1Hkf/6AYR/+YX/2H/+dQAcqtr///o+XmMrSghblGcK3JwIAIRaFDAAcAAVHA9aCgsrcJoy744WRmHiGSmoTTlq7si7WcfqEYbGyqw16//NdwATWj1LgiAACuaCg103JwAw6HkQsiHkisDsvVuXaJiZuyXGlm4/VfxCr5+DQNDy7+KQkphOH9f7MUEoXLMT/LoSrVmBKMqVkHV/rSDbLO/9FH/pkoR2+C4OZQTM/7vW6p4iIAIlCpFGhIqnENwDDMJSCJhBCUsDiZFZyhrWauplm8sgpvBrzH/jCGgAUyJYUggAAFDjUOUSppbwOtGrLB1AA6GYIzbSvta0zB4yHf/7cGQRgBOJT8/zCWnwJEIanWHiC4x9O0PnxPVAi4QouYewAL+bVzVkkpc6p0ScE8HCWG2jMi+aCfEETtuuYOFECBPGKKNVlFwvIvHcMKWOwFOSV0lfYzMiVAFJn0f0HQ/2cIAX6X+pIwTUk2yKpTLhowSkt+DgIAAAWyG6D03rhJm0jDDYVSdSuX7EELkFfRqjKHgJ80AICpGSYkAAgCKopiXyN6AzKwtCSof+5j+rHtHVtcUtK9bykQy7063dDqXnRFzzfqU4phJal1rUCUGCbrV1rM2UggtJB02D5SFUpmWroLTh4NN/53/QUBwDiX/ptU33hUPMGvoABYUi5YDAHDnpAeVVGDwAYTLXhlZY9VaIlEplXl/V9Xq/9tUiAWSLtgQAAAOVnNkGySiU0f3eysD7ARAhJ8H/+3JkDYIjVFDQewiKcCKEej1MAqYMWUNBzA4NQGAnbDDQCr7v0d3Y+EDoPdlm9kbXm9MpA2SS5o/orQJNSD7zEnyLgE80NqktjAxPJWd1mkuh/jlkVqd+ggW3Qb911stlq86RM9//SWpfsbIKI0rrJyc+gAFzAAAAAAYAOoAcsWAaY+CDl8nyqx48h//1eD///////hMBACWJuAABEMXSxyzKMrms6zkWnAcyqLuRsaPh6FTV4v0l+IxIlIA2Jhf+pN/TI8hxqHuDCI03J9dcgZqi/mSjhwZcePSM/U5Ay2Uys/WrpLXv5mXFN/+h605m65NDNkKgaHAUrOBwBgggQ5SNis2M3N0GnjV//X//4Z0EApfP2jjAASAiKgbFqu734uXjBswKXGgGxYwQ4g5dEcTxmJRLD8MN1f/7cGQUgBLlUFL7JlOiK2E6T2H4JAu9RU3sJO0AmYTpeZYwAOvONMnhNGv//yhUwRRxssdkAUzf0WaS6NO0MVRwjYtXlb1OMzHWpKPx6ef/6L9PVnOiAEgQJSbuyM6IAAAFKaPMxcZxH3KFMI04Iso9IPAwhtOUlsIvP1OTs+7+pBjpAaW9juU8wkyR3TRWn8TEIShUuM1jSD1hhVNbGsYNvPGf/UIqM0Je0zG2zqzaj4y39p7dVMRRqa5phPGwDwwZSmq6noN0O845Bwkpb79V0+7mDqH//f/+YFhgl/6H0ARtUR2yuGlxD8RAx4FCcAUSR0iF3JicdB2VXarHNHCp8j//4iv6VQA4mHyzB0BAXyN1dOloJLJm2XQyQa2gsLfgdTc9fq87PchH53nrdmdIvAqAqEM+7uz/+3JkGIATI1FRcwxSMCah6q1hIkOPSXM9zDIBwIUD6fWEvIZ7SxnHhbKCIJURHuPQsiWIT+b1FWy+bIygcJUXZKTk/5p0lf/8w8q/3YkHwlA1iIQp/qLhTbb/xYoAABKomswKcXaw0vQhksRm4REJEPvDD+r1AZjDmun0/50BRFA6ogMAACoIXmsHcSDgZAJAwZKpHgb+Yu3rXV3RZM3RKwnYll6lNTpL0TYl3/RQWOknydpmYg8qJrKQlppTrWmomhCcKhg+tNBbou5HItqUpaCxuDRNWUkpW3/zrFY2/9lFpAxNWPOrooE0ZopiBC07//9CWy6cesKXb79DMAZavVMxjRfZmTADPTqJpCVZcoyaweXUVdrT4CUARHh7w0doBABd4FKeeegVzpPjQTkCQ2pDigpQ4W5dz//7cGQQABObUlD7D1LwJGIKfWCpWYwhR0mnrLSQlIYqePCZhlffN2rGVbFlPVG3/pVjef/w6TCCl2WzsMhkzCmGuxOc7Egi7IIAIiNea9AqgWnNSc1nY8NDG6UnCsLLmI///nnt/9Sx6Ixn5qHj4Qg3H5IWf/KSwl2sG0dYAAATwI8idC6R7kcEipg4qupJFKJW/k4C7wiGT2/4nBc8/+raAAIqkLwWFLFmJggxPCQn4VMcfxD1aZsCM+zGek0FiX3j1itqqJrDop4Yf1suCBHw4XEVbdRUTxIXFjEGgGLf6r/ggK+v/oGqz//+ERJ//7//4fBRINf+5SioJGAI2VoeHAwAmwY5rn6dRyNo8zmMMcSsHS5KBJt3EKMEf4v////aAWdXqndawgSABPh1k8Rwg4ZBK2x7Kfz/+3JkC4ADKlJQ+eNswCYhmpw9iSeNCUlHp6WzEJgap+TQCtHOTkX7c9ePb56YFmEoz7NuVpb+BT+BKaGbii+B16v7bmpiNALFJA7/SvUqgsl0Hj4f1qrSW5NE3ILJ1v//nETT///qd1Jlw2JQLMjEkkfCrk3+BgoABOqw41kkhOz6Mhk15GFZ05FPV0nJHAMCT+///Ez/8sE2TdJGjASBI0ZTMNA6UrBrXWievkKQ0vXpNDskDOd1YnNVQKC1/1Sp5r+l05/zRb/9UIEZCGUKUyiKFZUAwicN/o+uXw5Y3c2NFedZJyeJuerdSGv/9Is///6tTGxfJEZK0C4ed/5c0BHZmAGAAZAKIFKPclB6Byi6kRDc+zo3X6RInv02/Yr///t//ghtVoSkioqM1AURS0E8PqG5pPcNEP/7cGQJgCMqUdH56VJgJyGaHTxmYgxpQUfnmVJAlodmkYYImEOlYOzQCwiBO8ZB4gbPhRlOHUWCM59hEdWyqusZlH6kKFUPSkjWxOBEzK3t9HQZkgWnxeWN3xDShgqEdkICv/20j9v///RncmMG6OTkv/B8VduGMc33sAADAA4yRoaTtnXKhXCuOnsjKtxYA+1pw1wm9d3//yP//ZHO5zFzDu2ihBZYcQBCOgxNwkmeKvMsJhSnacMkJKwZaYUrxYtSPsRYWM1FJi97qYtTVR26SAfO2a6VCeTf0Of2WQocbqZo2TIeRD++hE//XQ0ZjZf/p/3IjXUxB6KBsZ/1wxDAAYcYNNATmhi75sBeQWGCkoF0NrKlzs3mowoAIN/19H//U3dsiVU4hYemVT+9EyjZmMmpPR0dXEH/+3BkCQADGGFQ8egU0CcBWbxhjAELQX89x5xTSMQG5n2cGJiyXuiJOKHPlyfNb9ibI+ntrqMEpze0Slc9F5ZQuev8KNHC1fUq8FgQu4dXQoEAaXtQPccSuv9bQKtkT/q77gxv///oKeUEZ6KS3//rcpmVFQYEOXWkIxQBDpEkBojBp4Sj6JA7C/204PHr+OMQseHe7f8ps///PZ0mUkWWOFUEASeIMWIvh+F5g0boy4fP2xnZcQ7bYYrY5YfPocprLZaPqzTh851b2Lf56Dc7fQeEoEW6IGPMUdGR0s9Nq5WJ/yuX////2mfAjodQSFT//+2OenECEjhlOGSAwAwMuUeYQMj7rw6zxf7/pliAjL3Qgx5QJLu1aaMsytVif6mfs//////oErtm20jjSQMjIP1mJwkWxSFx//tyZAkAgncuUmnjU9QxQTjYbykKC82LQ6YgT9DJhCS1p7DAJgeaEXcds7yDx+H+WsqlV1KExwpSECjpe7DICUhL58+qjw/VnqRCwZ9N2JnTIHPnNgOP8Rf//XU7/6GvKAAEkCB4QefTQgKspYLqFBSf4EnZGLMII16uLNwsaZR9OoxigUDvtJC9P1O/479/9XSHHJLttI2Uyi0SySagoFRyFwakoHWSuaxa71PdNTRESPh9r4/uaLqlEQAOr9TPMFCS+fiSxCoee1XoQAwBor+0qN5nmK5qJQzFIn+zN////9ckZQ7sNMn///MrOYeHRRgWUACAHPfHaqF1F1l72UI6M6hkDBYjA6hYehGz7R5EZesRLCoS/3f81y//p7KkscgyKZask1RJAQAOUH0cSGn6R2mIvkI453z/+3BkC4ESy2JOafg8hDAA6QpvDwALnYU5p6BVGKSLpLWmCNCbXnsn19099UzpAbsM81Y5jz3TfZcaFxcd99Fd+ipdT2psBIChn7UVrOb1TmGvoYp/9FMU//////VlJNv///9H3ePAAdhIAAEAbc1nETKm4VEwiGBDxzFOaKUZkc7U5wZ8qbqyMo71P7fkuVCvS3//27EllJy2StErsMgG47syUSaVel01I0XQtitGe1r75g4wBqsrIK0+W+1ItLNixgxe+OvzrT/EReILXv3Ach1Oa7K91I+qXLd9Dqb/K53ShCN///+ijuDOdjX///++oMBAAIiYFoAM2OOaLAQNRhwF8zynYVhu9qxmy+n/nZ/9oS8P/fnq/b6bc1UmZnWYmE9iABLUwc4SiYzCZuBPWSYtshzJNxLY//tyZA4AAw9izfnrE2ArAPlNZYYiCxlJM6eMrwCqBCQlp7AQNDjEH9PuID8T9BlWpb3NSOdXRq8WE+/7iRag6twL2X1BgZFl9pTmUqL0iy/UQyt9HqyeCb///rmUAYKAGYYJP///6cdwTgqJSUTJgBQAcjNihONKeJMCAYeC8dgsQlSZlRJnQy6vjT3/p1Ufvp/+u9IVkW/6jIAAEjvidxi/C1yHY8uzWXCj7LPUdec54ICo73MwsQKsLvAY35nYiG6F2Djs/GDhYMN46UhStRx77hIxjNrGCqtyJTrS6sLv///9B5RpIwXDB7/8qADKEQAAZqgYVOBAX1CTIXiHCGQQo8/P1/i7fh7ud2/TnxQr7nKT//q/CyoV3bbCxgAAAGCPkupYkwHV0kKnRoSMaibmbF3rX/v6kVT/+3BkEIEC5lNLaegr8CoBCX1h7BQI2U0tp4StwN4EJDWsMBD5kgQbW145xQ2/4tWZiu+pnkpjqu66A5Q9EnyjZwHQrxAeMNM4uQXVSvo+koq/9tBZgf/3//rHOUgqPDAFbdhqAgAMAF9HmiDsIKJHmkcqCSR+H5GVHS8I7+d/2f/6P//128YPd60ybMKB22C2FjJw5K8mio4dKyjHNERcfP/2yEchH5iEIQvJi65CF0/h4NQrVR41hSbOPHk9GGihu3lEjf/YPC3///6lvMUXYAAOJtyNABhmNdmigm4KXIodWFIOHC4LxzCYmQNfudVFEXaJwFXdyqX/K3bfr/iYf+Y//79Ps40B+AHEgAAJuHgais4AYV/F2Pqtlx4Fzn+o9ltnLU7Ywka7oq60M0mEIWxsNCN2Y0Xg//tyZBiAQutSx1MAUzAvYyjqZANmDgl9H0eFTUCeg6MJrDwIvhqTKfeccVAkKDSjkBGLQWHQhIAQxZJTDr7f/+ef////nz5ggADhbnf5sD1gNQA5EAAAAJz1eVtDo01kTXfbWUug+rwxS790/acRsaHjVZv2Wp8W+/d7P///9aDKlDciADABqCVCvBsl+MtXk6bm9i+Y2F/5C+ZtmxzJmpxoPCyQRm4sn1s1c9nH4NotmMN3c4SRBiAKJkZGTSQTgCJ5M8fCsQkbnkxCQmG2//ftVBXLCe60Yy+l/IzvornkI6J4VQUkH///cL8Q5LSUuhADQywsbmBbB0yjiMQ9Itl6zIzBj+mGRKIG2v3+9Laentjvos+/TQuZCjQAAACzwdURmThDRkhtikSIJDwzl5b//6sjQo7E9qH/+3BkEQEDY2HH0glVUCbg2Xw95geMEYcjp4lLgKMDIyWWJEg5yvOk80tsIpe6y9z/3OJCFtm8m3+wA6h+2hDT8aOh89K7xbpY8SzjUv//15wqi5///KDo3+5IZKguiuXEPFQ3///BGE4UFpQLwuEo2wBD9AAR0NoWQEGD+L+GiUiXVYk+Q5+LK79Q+6gsKIcdWpk1hoOJpJBNwBPBdC5KdQkupGjwGe9wW2n/QcdSpMcjlBuhpcVgCQ+MQmVOjfQwfKTGpbnuTI1TTTc0mFipVTjWoYIg1Tv0MX018gQlM///f6HD9DXJziQuTJ///g+IkhSUFtwJQAiRQFMT2fL4w2CgUtDiDJMQOJPan62mP1U+pg1ns/ou0NVu///+lQV+yiYABAWnuWhGK2cseP19m9Jrf1nLNZ6U//tyZA0AUt9fSFGKO3ItwPiQYeIWDHVPGyeBbICLguLVnCwIOqijMQYQHyI9T+g/b0kBGIvRK1PRtTVOqw2B6VYiXtyh5BSpj+ePoa636qx1H///+9UIOeLxwlCQdM///whCU7AaIxBggxxgADMFnLEiFOYMtYwz0W1eu5NuKdutxlwcpf2sMU9ZXGlH///+V+v/QAKAWoAAFIGiPNiZlD7vtw933q/tI26+Lu5iWpKptRrbMTPMD7X112QYYIOj9uRDtN4uYNLhIaDcrKFo6bqB6ONP3e+spjpzJtnDmvm4qv///////5JpnAhgSMTGQDwExZ3/UhRAV3Dpi1LIA5CeQYIU9T6n/5Vit3d4xrGfz4h6//7//9UPqgI1AAA4gy2SNIL+T61E5gf/9yZMgmMQEFm6N1UattX/+3BkD4ADF1PGMeFa4CmAyKJnDAINqU8ZJqFeQJQNIxmACZjfoksjrd/1RwPwgF2OfuHhJbayqpZiqBBjvOn6W+H2mNtKpW2H9vZuTLDSp/WUMjihyv//////+mItICyo8gLRsFof2LIAACZD2XJEYRbr7k0Ywn2wPev+lC341kV7Ect/229CeqB//+359ZZFIIIB6gAIqioSROH0FKM0ncvuughr3tss4XCmUFrZnRTostrmizAc5Lu6T5UgX1d6sHUNrrWncYcRs0alm7GrQgzYKBLRybl0yO1jfSdCbgPAbggeT0Zyg2JzkFv///7nkoqGiYTI4LgII+k/TInQjRABkyGbjpKokvrGMKXv545avX/0uHDCLMb/pcnOft////9NGBmjVAAKRtHacBcHDvelKZz+qn2W//tyZAqBkv1Tx0lmL5AiAyiyYCZOC11NHyeFBECNgiKU95gIyf7N4X911X3Vv6akOtS74oxSiZ+v4kRSybh1OJhOJ7Lyo43IYWCrdmzt3x2ZIxX+737HCpQmsahg4hQpf+mv/U4BDTSB8KEQf/AlSgAz4Lqo2AtBZLLKtSoAha/7rUZCsHQIX18ARok72/orSOst+iQGZsgpoWm1Nd667Xq3XmKxUqB46zWRkukq69CavXsRWa7vj/5quZmAOAXKHcTiy3tYja7vf9cKIVV7z/BFHKvfY1BowbNr//+9vH//FPR0pbqPFxP/PNEEGeAIXEvYznahhp4stNoYev138UfT9VSmMXX///+r//0f0ASYA1tBDlkY9/+mbFJ8/ZHWcVAdVikbtIzC91hOUlFqyvfz2k6q2vfELLv/+3BkFYHy6FNGqGlGUCoA+JE9IiILlUkdJIUHgJiDYkDzBJBZrEUpEDDZ2fida+XNC/yJVnf7/7kKkQTSyqnaFhJUoygV3f/TH8Ej1h///1lWHU4EjCAJqSpDBhgpzvBAuQCsl4y0EaH0MaacmdDJAdCZ9rPL////p+b0f/9v6QkEZkSL6sRgXJMEB0foqgK2YmXptq0dDIm4cX+ahx5xPXrVpyAyFv/GDD9dZPXS+CA/BQ11+qSLMfXDfx4hHLFcW1ayJxer/+PEIkcusTf/8Rh4ewmBRX/WbD6w+J8S2VcI1CiMhzNRZE7e0jVEkraxZVIhk+7gl/6BG7r////q//5WAQBJJmiAAUcqgYhfVyfZnYzU2mqWMKHxj2mHb113Fjk+I7s5o4jxlYwJJaXjk4aLXUVlJctQ//tyZBsB0xliR2FIPOAjgPiQPeYCC3WJGSUYvgCMAyIEFiQAmGBVjm0ak8rNurdmj5irbXciKf/qcc7GWP+mVNIjh4+IqV///QIAnHjkHRGLlmdE85QMwWSJ1J+MQUhCutTl/ON1q9TX/9tv/N/0eU+r+n9AAANGhtKihmRzEftR0MU5kOZ1oYmhjZxd2yEekadHW55frkZOE1kpPxNLW9ZBaUkaGFkYuvyoJsGBwm+jWMR+ZVuJi4w2n/1KiPt9hUgGFGEnM3//1QPLcWCAeQiG4LRG84FUEm3rUDT6dm+7lYY7bf5D8d7P/9PbqAW5/3/76oE0AAGaVQFwya7T8zP6eSnW0kM8ZQKa1B1e8/aNX/4bS0nN//JNWVFWzzLqNNMrtwZmkUR3uCJFH780ECMEhc83iBLuPp3/+3BkIwGC+VLFMGktUClgyIElZgAMLU0QIwVpQIgCYqQhpABCynBQ8OFff9NH9mzrQ4uOCKij/+CoVBURoAXHHBmBgJIinR0KCbUauzEyXUen3+XJ+tY0d3bLFbem/3/7ttCrLPloblNgeGVRF1kN7bI3sN0WZ6nS58TdRRXbvu7agbGiHc02rkYDrXhjY1QQxIP0oRdjezYdKVCVNvc1JZQ7qy9vHVXygOolVDZ2ElM8bPLrv//5v//7/5lOz560ibDhfMO/1gwMCoA3cAHT60GTTED7qdddPUxa//qX5Xt6/+z+pif//9EANIADRzdIjtRZ53Nwgdil219lUti5Vajhzf1fDiWt/2eBZlS70gHSbnjcHSZSlO7vrK491HM57WxFAwt1c1BU40Poiu9U66oX9iOQqoUF//tyZCeAArVTRTAoLVAlgKipDCMACkFRFSCYtQCjgCO0MIwEUVUOi+jf0VAATVMoigDhTrMUp0XI366EDE7HoHizursUj/t/9if9///uT/f0SEEBKoJSkakcuHR8T70e+c3W75XNatccfP/Z6gkKfH3fVU5pjZT5Rq2dJ45OHHYmVqM5BzFpTqy3MxKK1ThQ8/t+dTJfZZjlRqGY6mFupAr2xgQClllaiSICCimPShjUIdSU5tHQxjUffRNM6mUO9X+v/u/dT+BO7rRqDQgBTMgyJHucjnKovDz1+dDbzAb+R0oLAV/vVVBhpaeCfOrLcGwVznY35VuKtQz+GXR8Y5DGOCN+z/U+vRDOhQaiN5Ppu/qDiRdGUeZSL19Fa98Wo7049sV+3Pe2nyFz2dur7Vf9aHokcxs1IiH/+3BkNwECOlDDqCMVsCTgWGAIYgAIxQkMARh6QJeAY3QQiATR276UXp7Ki9tCVrsa5Dhdvzp+RnqYZ+LEL7O0nTr55OvNiHKzP5SOKAl5KWWTq3ls7FhAt12xwaEyFTTRKTKC/01O+sgKZttxlAkEnJIma2XPctt61Rb2fDXb+j+Ee7T/uou6bOzV1bf0qpNLkWlAivZzraPtGGXkWu85GIBDGn8BMOFKeGQsmEr0oeJUTJQ6Gg2p2LqGfwy1kr/76qyTS2xu1YDQiPMhIrSikrMWhLmIRdFCV1Xtp/qJb9aK09n06C/7//3qM707enIX40BAAvMtAKVcz0YZyiGWL35UHvobESO1W4CjnVNzB5W/+Rq7RSy84zOhsc/1h/3vhB4xTy21p2KZjwda9Cm+QkrVJGOoECg2//tyZFUAAesnxEghGvAl4Ah5CAAACDD7BqCUekCXAKFYIQwAWGmJprYKH7dqzdd/ulv9bZdfQr/a3/pvaKf7bd/W+S66AFAAAG4FQkDQaXLLrXvvt1BMFTut3qDvK5UFTqzssoqnEJLO0Is1PO3c7EUOs6P+W8iJ+WcdlXLGVvwaeMKkSx0rEtbpXUDT+DQKnRLWdypKWHP4NLOiWIdHDpY2SlgptkGOK9nh1Q1H/WzrFv4sz/8Ub+oXZ+sU8WxZuWCQqc+VFRI/U2oWZlhdn4qQAkv/////////8VFG/iwuz8VFG/qF6kxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+3BEeo7hkQC/sCEQADUAF8AEAAAEvALKQIRAAFUAXcwACAaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//twZHUP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cmR0j/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//twZHUP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cmR0j/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//twZHUP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cmR0j/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",Ju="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rb/7v8Jfxc9///8qLqsRCsy61OSA/K+lKJqjeUo3C+GGXdVN7BTUKVhiyKVsq5S6pbHq45XDMVtcrjAwuiuf/1hAdpthmTuuDHmZU/jKyPcq2r2tIV4zfy93q9P9f///O6PHezlpfoelHCiDIOKDclsilABAYBVyAw+AUHwqgI7GrCiQvUtL/IulDLO//t/o///8UihpL2+901lTkYG/bLktsJdx1m21I0mxfCFIvx25UnNJJFTB0CajDPvPNvGd9+61CX18d///ky4Onu9qW9M7qURpio6uZ0UWrVbXlfQk4xFf/7Sf////95pwb//b52BFkjI7xEvEO4oYAAAtiGtphikmiPEiCYIQwnu6hM41bFL/+3BkyAADFmDb+YI88iYhW48xhgkMTYN754xXEJ4IbnT0jCpN25J/9////kBCntqvqi4fft2sASEawlF6Zoubxjxx1i6ODUrlDHTqgUzKuGLY+zaJlu5okehtWrHHZiyNr54++eQIiP1d18NNkqd13FI7O6LP3++c2x7Ke//6dv////mS7KcWEoeDBdD2Z50fMn5ehcebwJniJdYdzukXzNMk4HEchPmEliroJO5IJYHhght//6QTEaoXp4u5mH/6lqAYxxceLaNNxjiThEHgUBQbHI8ORVIEU48h1OY364MrYh8hqjQ0a9/bojDBK/qo+YYa7JRJg7NeyI/+va60Rmf/3///7f/RSWo+Jio+cxWcx9Qcr1ICgsO9YJVEeXZgAAAAz1gTAkBZEdTVHJBgFHqgGr+7ODwD//tyZMkAMvVfXmnmFGYopAxfPGJnzTF/b+eg8ciFhXD48ZlO//+MJP5C4kiYh3dW2slsC1zPu2GPOOChlgi9l+RGD4PAsF5ZBYdD7KerJehop7uw00kY5taXFrV9X9Ry1yC8fDt6h3DC7WSdXglIxVL37bIh6FuVkt/lrT8pf////ZEKVbXUGere64fSRVM29+9gEAQABBPx2XoJXDZIJJZZJwYjclhS4QKxAFm3fz7Wf/hAVuWuOMm5uXhf8ndALq8eKED1FwTSwmkYrlpUnJGiojTAiYesA8zohYCfucVnSByRS2jfqUFDkS778gNAWipzKq1T1OU2eanRNWW7qyXMz2X+5v///f//5o8TFrucZICk8dFzoatxsEsLrbdl221oAQAPgFiWDg4AsiE8RygSh+bQ0CxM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/JRSLSA1ISRWlf7Z/gRn/h/bd1iLn07v//LrE5GDql9LhkUiwOpGHWWBBtDWZ8KIFwXCUzOxAPD3k42Ih+1bExtDCEzVphjf6R+/9ek5TWOKkY4chcrmJWY1X/c/b//6p////913tp/3TYnk4w0XoN2SywWBAoAaBsSwrUIS8qMY8cyb2enVU5zKZ/sc7MVcyu6f//Dhxjv/b9XQAZJbvt7rJJW4224AQB+fu6P/+3Jk0oADEV3eaeZURidha9w8yUGLNXl7piBR2KuE8XzEmI7AkDiOUUQ5jsWQKiKkJeSwt4spQbG8GEO1UqNIExgFofnon1c1PGCR7NHVlZnznPhWItwUyILpK1wRNN3xmOdbqPCakSHWt9jisLthisVsx6MTA91EjRfiF4md4zD/+Pj53/G8tryX8mpf////////////jP/+deBl1Lnz28SfX+Lr8S+JHDElKa/7uW9/eD4V4oASozMzu7NCq2lzlbjgJAKe0jdFgio0xpmkUSriPx9Lo10fEL6yMSHngzVkU8SAEoBaD16xjGKfbuPaVrisaXr/96kiYj5QsNk22JUpHT62t5XDk63W16nI7fus72+pvOYmjo+eWEhZNMRA4HK/y3TR2f/61QAEEIEAMAAAAAukG3eOsf/7cGTWgALMXt5tPUAGLGQbnaYIAJRpk2+4x4AR0JevPx7wAmd40iK+URcviyTg534oUR0PYuX/GNFKhkIXKNbV/Djw/UZAS8ZYbv/4rUhw5xPEOIkM7//iziJFEhxBjNIojm///lEgpKF1IY0mh0jtLgC4T///wMiaAwQ8CAIAYkOaKHAyz0DFoAWPAYQqWxmRatJT7mJi1bAAjDggEAgDAIGAgAAAAWBDlUnw3AlFSsUkON0cAcF34DIqhe/hOHoXQt/4rE4iSEk/8F4QIskJy//iwRD4Xzl//zSUQQqkAipEd///0OnHLN///8hDuVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3JkkgAEJ1vPzkKAAlaqCr3IKAAAAAGkHAAAIAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==";var pc=.25,qA=5,ue=null,ms=null,pr=null,Mn=null,Sn=null,Ti=null,fr=null,gs=null,Qu=0,wi=0,mc=!1,qo=6.5,ps=null,Je={on:!0,count:0},PA=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},Xu=i=>new Promise((t,e)=>ue.decodeAudioData(PA(i),t,e));function As(){try{if(!ue){ue=new(window.AudioContext||window.webkitAudioContext),ms=ue.createGain(),ms.gain.value=.9;let i=ue.createDynamicsCompressor();ms.connect(i),i.connect(ue.destination),Promise.all([Xu(Yu),Xu(Ju)]).then(([t,e])=>{pr=t,Sn=ue.createGain(),Sn.gain.value=0,Ti=ue.createBiquadFilter(),Ti.type="lowpass",Ti.frequency.value=900,Mn=ue.createBufferSource(),Mn.buffer=e,Mn.loop=!0,Mn.loopStart=pc,Mn.loopEnd=pc+qA,Mn.connect(Ti),Ti.connect(Sn),Sn.connect(ms),Mn.start(0,pc),fr&&performance.now()-fr.at<700&&Po(fr.pos),fr=null}).catch(()=>{})}ue.state==="suspended"&&ue.resume()}catch{ue=null}}function Po(i=.5,t=1){if(!Je.on||!ue)return;if(!pr){fr={pos:i,at:performance.now()};return}let e=ue.currentTime,n=ue.createBufferSource(),s=ue.createGain(),r=ue.createStereoPanner?ue.createStereoPanner():ue.createGain();Je.count++,qo=0,gs&&(gs.gain.cancelScheduledValues(e),gs.gain.setTargetAtTime(0,e,.18)),n.buffer=pr,n.playbackRate.value=.94+.14*Math.max(0,Math.min(1,i)),s.gain.value=t,r.pan&&(r.pan.value=Math.max(-.5,Math.min(.5,i-.5))),n.connect(s),s.connect(r),r.connect(ms),n.start(e),gs=s}function Zu(i,t=.5){Po(i,t)}function Ku(i,t){if(!Je.on||!Mn)return;let e=ue.currentTime,n=Math.min(1,t/7);Je.count++,Sn.gain.cancelScheduledValues(e),Sn.gain.setTargetAtTime(.25+.75*n,e,.09),Ti.frequency.setTargetAtTime(700+12e3*n*n+1800*n,e,.12),Mn.playbackRate.setTargetAtTime(.86+.34*n,e,.15),mc=!0,clearTimeout(Qu),Qu=setTimeout(ju,140)}function ju(){if(mc=!1,Sn){let i=ue.currentTime;Sn.gain.cancelScheduledValues(i),Sn.gain.setTargetAtTime(wi*DA,i,.35),Ti.frequency.setTargetAtTime(700,i,.4),Mn.playbackRate.setTargetAtTime(.86,i,.5)}}var DA=.2,UA=7.93;function $u(i,t){if(!Mn)return;let e=Je.on?Math.round(i*20)/20:0,n=ue.currentTime;if(e!==wi&&(wi=e,mc||ju(),ps&&ps.gain.setTargetAtTime(wi*.5,n,.3),!Je.on&&gs&&gs.gain.setTargetAtTime(0,n,.1)),!wi||(qo+=t)<UA)return;qo=0;let s=ue.createBufferSource();ps=ue.createGain(),ps.gain.value=wi*.5,s.buffer=pr,s.connect(ps),ps.connect(ms),s.start(n)}var LA=()=>({state:ue&&ue.state,ready:!!pr,hum:Sn&&+Sn.gain.value.toFixed(3),base:wi,clock:+qo.toFixed(1)});document.addEventListener("visibilitychange",()=>{ue&&(document.hidden?ue.suspend():Je.on&&ue.resume())});Je.meter=LA;var Uo=`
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
`,FA=`
vec3 tint(vec3 p){float a=atan(p.y,p.x);vec3 c=vec3(.95,.25,.95);
 c=mix(c,vec3(1.,.45,.13),smoothstep(1.05,.15,abs(a-1.9)));
 c=mix(c,vec3(.42,.16,1.),smoothstep(1.3,.1,min(abs(a-3.3),abs(a+2.98))));
 c=mix(c,vec3(.12,.9,.82),smoothstep(.85,.1,abs(a+.42)));
 c=mix(c,vec3(.45,.35,1.),smoothstep(.6,0.,abs(a-.75)));return c*c;}
`,gc=`varying vec3 vN,vP;varying vec2 vU;attribute vec2 q;attribute vec3 aC;attribute vec4 aR;uniform float born;
vec3 spinV(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec3 n=mat3(modelMatrix)*normal;vU=q;
 if(born<1.){float k=clamp((born*1.5-aR.w*.5),0.,1.),e=1.-k;e=e*e*e;vec3 c=(modelMatrix*vec4(aC,1.)).xyz,ax=normalize(aR.xyz+vec3(.001,.002,.003));
  vec3 o=spinV((w.xyz-c)*(1.-.35*e),ax,e*7.);n=spinV(n,ax,e*7.);
  vec3 far=normalize(vec3(c.xy,0.)+aR.xyz*1.3)*(4.5+3.5*abs(aR.y))+vec3(0.,0.,aR.z*3.);
  c=spinV(c+far*e,vec3(0.,0.,1.),e*1.5);w=vec4(c+o,1.);}
 vN=normalize(n);gl_Position=projectionMatrix*viewMatrix*w;}`;function Do(i,t,e,n,s){let r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=i.index.array,l=i.attributes.position.array,c=t+1,h=l.length/3/c-1,d=[];for(let E=0;E<e*n;E++)d.push([a()*.9+.05,a()*.9+.05]);let u=Object.keys(i.attributes),m={},A=new Map,_=new Uint32Array(o.length),g=new Float32Array(e*n*4),p=[];for(let E of u)m[E]=[];for(let E=0;E<o.length;E+=3){let f=0,M=0;for(let P=0;P<3;P++)f+=Math.floor(o[E+P]/c),M+=o[E+P]%c;f=f/3/h*e,M=M/3/t*n;let q=Math.floor(f),R=Math.floor(M),U=1e9,V=0;for(let P=-1;P<2;P++)for(let F=-1;F<2;F++){let G=q+P,Q=R+F,O=s?(G+e)%e:Math.max(0,Math.min(e-1,G)),tt=(Q+n)%n;if(!s&&O!==G)continue;let W=d[O*n+tt],j=(G+W[0]-f)**2+(Q+W[1]-M)**2;j<U&&(U=j,V=O*n+tt)}for(let P=0;P<3;P++){let F=o[E+P],G=V*1e6+F,Q=A.get(G);if(Q===void 0){Q=p.length,A.set(G,Q),p.push(V);for(let O of u){let tt=i.attributes[O],W=tt.itemSize;for(let j=0;j<W;j++)m[O].push(tt.array[F*W+j])}for(let O=0;O<3;O++)g[V*4+O]+=l[F*3+O];g[V*4+3]++}_[E+P]=Q}}let v=new Le,b=new Float32Array(p.length*3),S=new Float32Array(p.length*4),w=d.map(()=>[a()*2-1,a()*2-1,a()*2-1,a()]);p.forEach((E,f)=>{for(let M=0;M<3;M++)b[f*3+M]=g[E*4+M]/g[E*4+3];for(let M=0;M<4;M++)S[f*4+M]=w[E][M]});for(let E of u)v.setAttribute(E,new Ae(m[E],i.attributes[E].itemSize));return v.setAttribute("aC",new Pe(b,3)),v.setAttribute("aR",new Pe(S,4)),v.setIndex(new Pe(_,1)),i.dispose(),v}var NA=`precision highp float;varying vec3 vN,vP;varying vec2 vU;uniform float side,back,flare,time;uniform vec3 eye;uniform sampler2D film;vec3 shot(vec2 p){return pow(texture2D(film,vec2(.4964+p.x*.16345,.511+p.y*.1628)).rgb,vec3(2.2));}${Uo}${FA}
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
 gl_FragColor=vec4(c,a);}`,BA=`precision highp float;varying vec3 vN,vP;uniform float flare,time;uniform vec3 eye;uniform mat3 spin;uniform sampler2D film;${Uo}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);float k=abs(dot(n,v)),f=1.-k;
 vec3 t=refract(v,n,.72),r=reflect(v,n),q=spin*n;
 float w=n3(q*3.+time*.1); vec2 d=q.xy/max(length(q),1.)+vec2(w-.5,n3(q*3.+20.-time*.1)-.5)*.12; d*=min(1.,.93/max(length(d),.001));
 vec3 c=pow(texture2D(film,d*.5+.5).rgb,vec3(2.4))*1.6;
 c+=vec3(1.,.85,1.)*box(r,vec3(-.35,.8,.55),.88,.98)*.35+vec3(1.,.22,.04)*pow(f,3.)*smoothstep(.3,-.6,n.y)+vec3(.35,.15,1.)*pow(f,3.)*smoothstep(-.4,.5,n.y);
 // flare: white core with a bright bar, blue-white edge
 float bar=exp(-pow(dot(n.xy,normalize(vec2(.45,.9)))*3.2,2.));
 c+=flare*(vec3(.85,.7,1.)*(.18*k+1.3*bar*k)+vec3(.55,.85,1.)*2.6*pow(f,3.));
 c*=1.-.8*smoothstep(.42,.9,k);   // the middle is clear, so the 3F inside can be seen
 gl_FragColor=vec4(c,mix(.82,.96,f));}`,VA="varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",OA=`precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float flare,back;${Uo}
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
 c*=1.28+flare*.9;gl_FragColor=vec4(c*mix(1.,.5,back),mix(.86,.6,back));}`,kA=[[[504,213],[1238,213],[1157,305],[421,305]],[[604,362],[790,362],[708,454],[519,454]],[[799,378],[857,474.5],[723,633.5],[342,633.5],[431,536.5],[684,536.5],[742,472]],[[838.5,362],[1158,362],[1079,454],[893.5,454]],[[905.5,474],[1029,474],[873,655.5],[824.5,570]]],zA=`precision highp float;varying vec3 vN,vP;uniform vec3 eye;${Uo}
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));vec3 v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;float f=1.-abs(dot(n,v));vec3 r=reflect(v,n);
 vec3 c=vec3(.75,.5,.85)*(.1+.5*pow(f,2.))+room(r)*.3+vec3(1.,.8,.95)*smoothstep(.5,.95,n3(n*3.+vP*.4))*.8;gl_FragColor=vec4(c,.8);}`,GA="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";function Ac(i,t,e,n,s=900,r=32){let a=[],o=[],l=[],c=[],h=new L(0,0,1);for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,g=i(_),p=i(_+.004).sub(i(_-.004)).normalize(),v=new L().crossVectors(h,p).normalize(),b=new L().crossVectors(p,v).normalize(),S=n(_),w=Math.cos(S),E=Math.sin(S),f=b.clone().multiplyScalar(w).addScaledVector(v,E),M=v.clone().multiplyScalar(w).addScaledVector(b,-E);for(let q=0;q<=r;q++){let R=q/r*Math.PI*2,U=F=>Math.sign(F)*Math.pow(Math.abs(F),.55),V=U(Math.cos(R))*t,P=U(Math.sin(R))*e*(1-.35*(1-Math.pow(Math.abs(Math.cos(R)),2)));if(a.push(g.x+f.x*V+M.x*P,g.y+f.y*V+M.y*P,g.z+f.z*V+M.z*P),o.push(A/s,V/t),A&&q){let F=A*(r+1)+q;l.push(F,F-1,F-r-2,F,F-r-2,F-r-1)}}}let d=new Le;d.setAttribute("position",new Ae(a,3)),d.setAttribute("q",new Ae(o,2)),d.setIndex(l),d.computeVertexNormals();let u=d.attributes.normal,m=(A,_)=>{let g=u.getX(A)+u.getX(_),p=u.getY(A)+u.getY(_),v=u.getZ(A)+u.getZ(_),b=Math.hypot(g,p,v)||1;u.setXYZ(A,g/b,p/b,v/b),u.setXYZ(_,g/b,p/b,v/b)};for(let A=0;A<=s;A++)m(A*(r+1),A*(r+1)+r);for(let A=0;A<=r;A++)m(A,s*(r+1)+A);return d}var B=null,HA=i=>setTimeout(i,30);function td(){let i=document.querySelector(".cc-hero"),t=i&&i.querySelector(".cc-hero__media");if(!t||B)return;if(dr.matches)return i.classList.add("no-3d");let e=document.createElement("canvas");e.className="cc-hero__3d";let n;try{n=new hs({canvas:e,antialias:!1,powerPreference:"high-performance"})}catch{i.classList.add("no-3d");return}n.autoClear=!1,n.outputColorSpace=Cn;let s=document.createElement("style");s.textContent=`.cc-hero__3d{position:absolute;inset:0;z-index:-3;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .25s}.cc-hero.is-3d{background:#000!important}.cc-hero.is-3d .cc-hero__media{display:none}.cc-hero.is-3d .cc-hero__bottom{border-top-color:transparent}.cc-hero.is-3d .cc-hero__overlay{background:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.35) 40%,transparent 60%)}@media(min-width:1025px),(max-width:640px){.cc-hero.is-3d .cc-hero__overlay{background:none}}@media(max-width:640px){.cc-hero__3d{height:556px;bottom:auto}}.cc-hero__3d.is-on{opacity:1}.cc-hero.is-3d{touch-action:pan-y}.cc-hero.is-3d .cc-hero__video{display:none}.cc-hero.is-near{cursor:none}.cc-hero.is-3d .cc-hero__inner{pointer-events:none}.cc-hero.is-3d .cc-hero__inner :is(a,button,h1,p,.cc-hero__stats){pointer-events:auto}
    .cc-hero__tip,.cc-hero__badge,.cc-hero__label{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:2}
    .cc-hero__tip{width:46px;height:46px;margin:-23px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0 22%,rgba(214,196,255,.55) 42%,rgba(150,110,255,.12) 68%,transparent 72%);box-shadow:0 0 26px 6px rgba(190,160,255,.55)}
    .cc-hero__label{transform:translate(-50%,-50%);white-space:nowrap;padding:7px 15px;border-radius:99px;background:rgba(20,18,34,.62);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#f5f3ef;font:500 13px/1.3 Inter,sans-serif;transition:opacity .7s}.cc-hero__label.is-on{opacity:1}
    .cc-hero__badge{display:grid;place-items:center;width:78px;height:78px;margin:-39px;border-radius:50%;background:rgba(14,12,26,.55);border:1px solid rgba(255,255,255,.5);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);color:#fff;font:600 13px Inter,sans-serif;transition:opacity .25s}.cc-hero__badge.is-on{opacity:1}
    @media(max-width:640px){.cc-hero.is-3d .cc-hero__inner{padding-top:420px}}.cc-hero.is-drag,.cc-hero.is-drag *{cursor:none!important;user-select:none;-webkit-user-select:none}.cc-hero.no-badge.is-near{cursor:grab}.cc-hero.no-badge.is-drag,.cc-hero.no-badge.is-drag *{cursor:grabbing!important}`,document.head.append(s);let r=t.querySelector("video");r&&(r.pause(),r.removeAttribute("data-src"),r.removeAttribute("autoplay")),t.after(e),i.classList.add("is-3d");let a=i.querySelector(".cc-hero__controls"),o=a&&a.querySelector("button");if(o){let H=a.cloneNode(!1),C=o.cloneNode(!1);a.style.display="none",H.hidden=!1,H.classList.add("is-3d-controls"),C.removeAttribute("id"),C.textContent="Pause",C.addEventListener("click",()=>{B.paused=!B.paused,C.textContent=B.paused?"Play":"Pause"}),H.append(C);let vt=C.cloneNode(!1);vt.textContent="Sound on",vt.setAttribute("aria-pressed","true"),vt.addEventListener("click",()=>{Je.on=!Je.on,vt.textContent=Je.on?"Sound on":"Sound off",vt.setAttribute("aria-pressed",String(Je.on)),Je.on&&(As(),Zu(.5,.6))}),H.append(vt),a.after(H)}let l=new Ue(26,16/9,1,60);l.position.set(0,.1,13);let c={value:l.position},h=2,d=(H,C)=>{let vt=new xi().load((window.HERO_TEX||{})[C]||H,()=>h--,void 0,()=>h--);return vt.minFilter=Hn,vt.anisotropy=8,{value:vt}},u=d("/static/Assets/Images/Chromatic/chromatic-knot.webp?v=1","film"),m=d("/static/Assets/Images/Chromatic/chromatic-orb.webp?v=2","orb"),A={value:0},_={born:A,flare:{value:0},time:{value:0},eye:c},g=new On,p=new Qe,v=new Qe,b=new Qe,S=new Qe,w=new Qe;g.add(p),p.add(v,b,S,w);let E={transparent:!0,blending:Da,blendSrc:Ua,blendDst:tr},f=H=>{let C=new $i(H.map(vt=>new L(...vt)),!0,"centripetal");return C.arcLengthDivisions=900,vt=>C.getPointAt((vt/(Math.PI*2)%1+1)%1)},M=Ac(f([[.1,2.42,0],[.85,1.75,.15],[1.7,.4,.3],[2.4,-.85,.35],[2.5,-1.75,.35],[1.75,-2.02,.5],[.6,-1.5,.6],[-.5,-1.12,.25],[-1.2,-.35,-.4],[-1.12,.75,-.55],[-.72,1.85,-.3]]),.4,.085,H=>1+.42*Math.sin(2*H+2.4)),q=Ac(f([[-.25,1.22,.75],[-1.35,.72,.65],[-2.35,-.05,.45],[-2.82,-.95,.15],[-2.25,-1.62,-.05],[-.9,-1.75,-.2],[.5,-1.72,-.4],[1.5,-1.3,-.7],[1.6,-.2,-1.05],[1.15,.8,-.85],[.5,1.32,-.1]]),.37,.08,H=>.85+.5*Math.sin(2*H+.6)),R=Ac(H=>{let C=2.3+.14*Math.cos(3*H+.4);return new L(C*Math.cos(H),C*Math.sin(H),.2*Math.sin(3*H))},.2,.05,H=>.35+.5*Math.sin(2*H),640,24);b.rotation.order="ZXY";for(let[H,C]of[[Do(M,32,22,3,!0),v],[Do(q,32,20,3,!0),w],[Do(R,24,18,2,!0),b]])for(let vt of[-1,1])for(let Rt of[1,0]){let qt=new be(H,new Oe({vertexShader:gc,fragmentShader:NA,side:Rt?De:xn,depthWrite:!Rt,uniforms:{..._,film:u,side:{value:vt},back:{value:Rt}},...E}));qt.renderOrder=(vt<0?0:10)+(Rt?0:1),qt.frustumCulled=!1,C.add(qt)}let U={value:new Qt},V=new be(Do(new Js(.98,128,96),128,6,9,!1),new Oe({vertexShader:gc,fragmentShader:BA,uniforms:{..._,spin:U,film:m},...E}));V.renderOrder=5,g.add(V);let P=new Ws(kA.map(H=>new ts(H.map(([C,vt])=>new ht((C-790)/900,(434-vt)/900)))),{depth:.1,bevelEnabled:!0,bevelThickness:.045,bevelSize:.026,bevelOffset:-.026,bevelSegments:1,steps:1});P.translate(0,0,-.05),P.computeVertexNormals();let F=new Qe;g.add(F);for(let H of[1,0]){let C=new be(P,new Oe({vertexShader:VA,fragmentShader:OA,side:H?De:xn,depthWrite:!H,uniforms:{..._,back:{value:H}},...E}));C.renderOrder=7-H,C.frustumCulled=!1,H&&(C.onBeforeRender=()=>n.clearDepth()),F.add(C)}let G=new Ys(1,0),Q=new Oe({vertexShader:gc,fragmentShader:zA,uniforms:{..._,born:{value:1}},side:2,...E}),O=[],tt=7,W=()=>(tt=tt*16807%2147483647)/2147483647;for(let[H,C,vt,Rt]of[[2.75,1.65,.8,.4],[-2.45,1.4,.4,.3],[-3,.35,-.3,.2],[3.55,-1.35,.2,.19],[.55,-2.45,1.2,.34],[-1.6,-2.2,-2,.2],[1.8,2.3,-2.2,.22],[-1.2,2.2,-2.4,.2],[2.6,-.2,-2.8,.24],[-2.6,-.9,2.2,.18]]){let qt=new be(G,Q);qt.scale.set(Rt*.42,Rt,Rt*.36),qt.rotation.set(W()*6,W()*6,-.7+W()),qt.renderOrder=vt<0?2:12,qt.userData={h:new L(H,C,vt),w:.2+W()*.5,o:W()*6},O.push(qt),S.add(qt)}let j={type:Ze,depthBuffer:!1},dt=new we(4,4,{type:Ze,samples:4}),bt=new we(4,4,j),Gt=new we(4,4,j),J=new we(4,4,j),ft=new we(4,4,j),It=new On,Vt=new be(new zn(2,2)),xt=new vi;Vt.frustumCulled=!1,It.add(Vt);let kt=(H,C)=>new Oe({vertexShader:GA,fragmentShader:"precision highp float;varying vec2 u;"+H,uniforms:C,depthTest:!1,depthWrite:!1}),de=kt("uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u)*.204;c+=(texture2D(t,u+d*1.407)+texture2D(t,u-d*1.407))*.304;c+=(texture2D(t,u+d*3.294)+texture2D(t,u-d*3.294))*.094;gl_FragColor=vec4(min(c.rgb,vec3(6.)),1.);}",{t:{value:null},d:{value:new ht}}),Bt=kt(`uniform sampler2D a,b,c;uniform vec4 m;uniform vec2 ctr;uniform float flare,ring,asp;uniform vec2 px;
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
   gl_FragColor=vec4(s+(h(u*917.)-.5)/255.,1.);}`,{a:{value:dt.texture},b:{value:Gt.texture},c:{value:ft.texture},m:{value:new fe},ctr:{value:new ht},flare:_.flare,ring:{value:0},asp:{value:1},px:{value:new ht}}),Zt=(H,C)=>{Vt.material=H,n.setRenderTarget(C),n.render(It,xt)},ie=(H,C)=>{let vt=document.createElement("div");return vt.className=H,vt.textContent=C,vt.setAttribute("aria-hidden","true"),i.append(vt),vt},et=ie("cc-hero__tip",""),lt=ie("cc-hero__label","Drag to turn \xB7 Tap to light up"),at=ie("cc-hero__badge","Drag"),Ct=(H,C,vt,Rt)=>{H.style.transform=`translate3d(${C}px,${vt}px,0) scale(${Rt})`},ot=(H,C,vt)=>(vt=Math.max(0,Math.min(1,(vt-H)/(C-H))),vt*vt*(3-2*vt)),wt={shows:[.7],from:0,t:-1,prev:0,tapped:!1,done:!1,stop(){wt.done||(wt.done=!0,wt.t=-1,et.style.transition="opacity .25s",et.style.opacity=0,lt.classList.remove("is-on"))},step(H){if(wt.done||!B.px)return;if(wt.from&&B.time-wt.from>5)return wt.stop();let[C,vt,Rt]=B.px;if(wt.t<0)if(wt.shows.length&&B.time>wt.shows[0]&&B.open<.1)wt.shows.shift(),wt.from=B.time,wt.t=0,wt.prev=0,wt.tapped=!1,lt.classList.add("is-on");else return;wt.t+=H;let qt=wt.t,nt=ot(.5,1.75,qt),re=ot(1.95,2.5,qt),Mt=C+Rt*(-.42+.95*nt-.5*re),Ot=vt+Rt*(.12-.14*Math.sin(nt*3.14)-.1*re),T=ot(2.6,2.75,qt)*(1-ot(2.8,3,qt));B.yaw+=(nt-wt.prev)*1.5,wt.prev=nt,et.style.opacity=ot(0,.4,qt)*(1-ot(3.1,3.7,qt)),Ct(et,Mt,Ot,1-.3*T-.12*ot(.35,.5,qt)*(1-ot(1.75,1.95,qt))),qt>2.78&&!wt.tapped&&(wt.tapped=!0,B.target=1.5,B.ring=.02,B.next=B.time+9),qt>3.8&&(wt.t=-1)}};addEventListener("pointerup",As,{passive:!0}),addEventListener("keydown",As,{once:!0}),B={hero:i,media:t,cv:e,hint:wt,chime:Je,bx:0,by:0,bk:1,R:n,w:0,h:0,q:2,yaw:0,pitch:0,vy:0,vx:0,mx:0,my:0,tx:0,ty:0,open:0,flare:0,target:0,ring:0,next:9,time:0,born:0,wait:0,gy:0,drag:null,on:!0,paused:!1,ctr:Bt.uniforms.ctr.value,size(){let H=e.clientWidth,C=e.clientHeight,vt=Math.min(devicePixelRatio||1,B.q,Math.sqrt(37e5/Math.max(1,e.clientWidth*e.clientHeight))),Rt=innerWidth;if(!H||!C||B.w===H*vt&&B.h===C*vt&&B.at===B.q)return;B.w=H*vt,B.h=C*vt,B.at=B.q;let qt=Math.round(H*vt),nt=Math.round(C*vt);n.setPixelRatio(1),n.setSize(qt,nt,!1);let re=B.q>=2?Math.min(2,Math.max(1,Math.sqrt(62e5/(qt*nt)))):B.q>1.4?Math.min(1.35,Math.max(1,Math.sqrt(4e6/(qt*nt)))):1;dt.setSize(Math.round(qt*re),Math.round(nt*re)),Bt.uniforms.px.value.set(1/qt,1/nt);let Mt=Math.ceil(qt/4),Ot=Math.ceil(nt/4);bt.setSize(Mt,Ot),Gt.setSize(Mt,Ot),J.setSize(Mt>>2,Ot>>2),ft.setSize(Mt>>2,Ot>>2);let[T,x,N]=Rt<=640?[H*.5,240,Math.min(H*.41,160)]:Rt<=1024?[H*.7,C*.46,Math.min(H*.33,C*.36)]:[H*.715,C*.48,Math.min(C*.4,H*.245)],it=N/335,$=1280*it,ut=720*it;l.aspect=16/9,l.setViewOffset($,ut,$/2-T,ut/2-x,H,C),B.ctr.set(T/H,1-x/C),Bt.uniforms.asp.value=H/C,Bt.uniforms.m.value.set(1-(x+N*.84)/C,N/C,0,0),B.px=[T,x,N],lt.style.left=T+"px",lt.style.top=Math.min(x+N*(Rt<=640?1:1.02),C-24)+"px",lt.style.transform=""},frame(H){let C=i.getBoundingClientRect();if($u(B.paused||document.hidden?0:Math.max(0,Math.min(1,C.bottom/(C.height*.6)-.25)),H),C.bottom<0||C.top>innerHeight||document.hidden||(B.size(),!B.w)||B.born===0&&h>0&&(B.wait+=H)<2.5)return 0;let vt=B.paused?0:1;B.born<1&&vt&&(B.born=Math.min(1,B.born+H/2.6),B.born===1&&(B.time=0,B.next=9,B.target=1.7,B.ring=.02)),A.value=B.born;let Rt=1-B.born,qt=1-ot(.55,.95,B.born);B.born===1?B.time+=H*vt:B.time=-Rt*2.6;let nt=x=>1-Math.exp(-H*x);vt&&B.born===1&&wt.step(H),B.bk+=((B.drag?.72:1)-B.bk)*nt(12),B.cur&&(B.bx+=(B.cur[0]-B.bx)*nt(22),B.by+=(B.cur[1]-B.by)*nt(22),Ct(at,B.bx,B.by,B.bk)),B.drag||(B.yaw+=(B.vy+.32*vt)*H,B.pitch+=B.vx*H,B.vy*=Math.exp(-H*1.6),B.vx*=Math.exp(-H*1.6),B.pitch+=(0-B.pitch)*nt(1.1)),B.mx+=(B.tx-B.mx)*nt(5),B.my+=(B.ty-B.my)*nt(5);let re=Math.max(0,Math.min(1,-C.top/(i.clientHeight*.7)));B.open+=(re*re*(3-2*re)-B.open)*nt(7);let Mt=B.open;if(vt&&B.born===1&&B.time>B.next&&(B.next=B.time+9,B.target=Math.max(B.target,.6)),B.target*=Math.exp(-H*1.5),B.flare+=(B.target-B.flare)*nt(9),_.flare.value=B.flare,_.time.value=B.time,B.ring>0&&(B.ring=B.ring>1?0:B.ring+H*.85),Bt.uniforms.ring.value=B.ring,p.rotation.set(B.pitch+B.my*.3+Math.sin(B.time*.5)*.04,B.yaw+B.mx*.45-Rt*Rt*1.4,0),p.position.y=.07+Math.sin(B.time*.8)*.05,p.scale.setScalar(.95-Mt*.2),V.position.y=p.position.y,v.rotation.set(Mt*.9,0,-Mt*.5),v.scale.setScalar(1+Mt*.42),w.rotation.set(-Mt*.7,Mt*.8,Mt*.6),w.scale.setScalar(1+Mt*.3),b.rotation.set(-1.17-Mt*.7,Mt*.6,.42+Math.sin(B.time*.35)*.06-Mt*1.3),b.scale.setScalar(1+Mt*.12),S.scale.setScalar(1+Mt*.5),!B.drag){B.gy+=B.vy*H;let x=Math.round(B.gy/(Math.PI*2))*Math.PI*2;Math.abs(B.vy)<1.5&&(B.gy+=(x-B.gy)*nt(1.6))}F.position.copy(V.position),F.rotation.set(B.pitch*.8+B.my*.2+Math.sin(B.time*.7)*.1,B.gy+Math.sin(B.time*.55)*.5+B.mx*.3,0),F.scale.setScalar(Math.max(.001,1.6*(1-qt)*(1+B.flare*.05+Mt*.12))),F.visible=qt<.999,F.rotation.y+=qt*5,V.scale.setScalar(1+B.flare*.035+Mt*.12),U.value.setFromMatrix4(new me().makeRotationFromEuler(new An(-B.pitch*.6,-B.yaw*.6,0)));for(let x of O){let N=x.userData;x.rotation.y+=H*N.w*vt,x.rotation.x+=H*N.w*.4*vt,x.position.copy(N.h),x.position.y+=Math.sin(B.time*N.w+N.o)*.12,x.position.multiplyScalar(1+Rt*Rt*Rt*3)}n.setRenderTarget(dt),n.setClearColor(0,1),n.clear(),n.render(g,l);let Ot=de.uniforms,T=(x,N,it,$)=>{Ot.t.value=x.texture,Ot.d.value.set(it/N.width,$/N.height),Zt(de,N)};return T(dt,bt,.6,0),T(bt,Gt,0,1),T(Gt,J,.8,0),T(J,ft,0,1),T(ft,J,1.6,0),T(J,ft,0,1.6),Zt(Bt,null),e.classList.add("is-on"),1}},window.__hero=B,e.addEventListener("webglcontextlost",()=>{B.frame=()=>0,e.remove(),i.classList.remove("is-3d"),i.classList.add("no-3d")});let Lt=H=>H.target.closest("a,button,input,textarea,select"),Kt=H=>{if(!B.px)return!1;let C=e.getBoundingClientRect();return Math.hypot(H.clientX-C.left-B.px[0],H.clientY-C.top-B.px[1])<B.px[2]*1.1};i.addEventListener("pointerdown",H=>{H.button||Lt(H)||!Kt(H)||(B.drag={x:H.clientX,y:H.clientY,X:H.clientX,Y:H.clientY,t:H.timeStamp,id:H.pointerId},B.vy=B.vx=0,B.turn=0,H.pointerType==="mouse"&&As(),H.pointerType==="mouse"&&(H.preventDefault(),i.classList.add("is-drag")))}),addEventListener("pointermove",H=>{if(H.pointerType==="mouse"){B.tx=H.clientX/innerWidth*2-1,B.ty=H.clientY/innerHeight*2-1;let re=!!B.drag||i.contains(H.target)&&!Lt(H)&&Kt(H),Mt=i.getBoundingClientRect();B.cur=[H.clientX-Mt.left,H.clientY-Mt.top],re&&!i.classList.contains("is-near")&&(B.bx=B.cur[0],B.by=B.cur[1]),i.classList.toggle("is-near",re),re&&!B.badge&&(B.badge=setTimeout(()=>{B.badge=-1,at.classList.remove("is-on"),i.classList.add("no-badge")},5e3)),at.classList.toggle("is-on",re&&B.badge!==-1)}let C=B.drag;if(!C||C.id!==H.pointerId)return;let vt=3.2/B.px[2]/1.6,Rt=(H.clientX-C.x)*vt,qt=(H.clientY-C.y)*vt,nt=Math.max((H.timeStamp-C.t)/1e3,.004);wt.stop(),B.turn+=Math.abs(Rt)+Math.abs(qt),B.turn>.05&&(B.turn=0,Ku(.5+(H.clientX-e.getBoundingClientRect().left-B.px[0])/B.px[2]*.5,Math.hypot(Rt,qt)/nt)),B.yaw+=Rt,B.gy+=Rt,B.pitch=Math.max(-1.1,Math.min(1.1,B.pitch+qt*.7)),B.vy+=(Math.max(-9,Math.min(9,Rt/nt))-B.vy)*.4,B.vx+=(qt*.7/nt-B.vx)*.3,C.x=H.clientX,C.y=H.clientY,C.t=H.timeStamp},{passive:!0});let ee=H=>{let C=B.drag;if(!(!C||C.id!==H.pointerId)&&(B.drag=null,i.classList.remove("is-drag"),H.timeStamp-C.t>90&&(B.vy=B.vx=0),H.type==="pointerup"&&Math.hypot(H.clientX-C.X,H.clientY-C.Y)<7)){B.target=1.7,B.ring=.02,B.next=B.time+9,wt.stop(),As();let vt=.5+(H.clientX-e.getBoundingClientRect().left-B.px[0])/B.px[2]*.5;HA(()=>Po(vt))}};addEventListener("pointerup",ee),addEventListener("pointercancel",ee)}var ed=i=>B?B.frame(i):0,nd=i=>{B&&(B.q=Math.max(.7,Math.min(2,i)))};var id=null,sd=0,rd=scrollY,mr=0,xc=1,Lo=0,gr=2;function ld(i){let t=(i-sd)/1e3,e=Math.max(.001,Math.min(t||.016,.05));sd=i;let n=scrollY;mr+=((n-rd)/innerHeight/e-mr)*(1-Math.exp(-e*9)),rd=n;let s=mr>0?1+Math.min(mr*2.4,5):1+Math.max(mr*3.4,-6);xc+=(s-xc)*(1-Math.exp(-e*6)),requestAnimationFrame(ld);let r=0;for(let a of[()=>{r+=ed(e)},()=>{r+=Fu(e,xc)},()=>Wu(e)])try{a()}catch(o){id||console.warn("3d",id=o)}r&&t<.2&&(Lo+=((t>.024?1:0)-Lo)*.03,Lo>.6&&gr>.75&&(gr-=gr>1?.5:.25,Nu(Math.max(gr,1)),nd(gr),Lo=0))}function ad(){Bu(),Hu()}function od(){for(let t of[Vu,Gu,ad,td])try{t()}catch(e){console.warn("3d",e)}let i=0;new MutationObserver(()=>{i=i||requestAnimationFrame(()=>{i=0,ad()})}).observe(document.body,{childList:!0,subtree:!0}),requestAnimationFrame(ld)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",od):od();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
