var gd=0,_u=1,xd=2;var Ns=1,vd=2,wr=3,os=0,xn=1,$e=2,Fs=0,Tr=1,Ar=2,yu=3,Mu=4,xl=5;var Us=100,_d=101,yd=102,Md=103,Sd=104,bd=200,vl=201,Ed=202,wd=203,Su=204,Co=205,Td=206,Ad=207,Rd=208,Cd=209,Pd=210,Id=211,Ld=212,Dd=213,Nd=214,Ua=0,Oa=1,Ba=2,hr=3,za=4,Ha=5,ka=6,Ga=7,bu=0,Fd=1,Ud=2,Ti=0,Eu=1,wu=2,Tu=3,Au=4,Ru=5,Cu=6,Pu=7;var Iu=300,Wi=301,as=302,Po=303,Io=304,jn=1e3,yi=1001,Va=1002,Xe=1003,_l=1004;var Lu=1005;var cn=1006,Od=1007;var hi=1008;var Tn=1009,Du=1010,Nu=1011,Rr=1012,yl=1013,di=1014,An=1015,Yn=1016,Ml=1017,Sl=1018,Os=1020,Fu=35902,Uu=35899,Ou=1021,Bu=1022,fi=1023,Si=1026,Ai=1027,Cr=1028,bl=1029,ls=1030,El=1031;var wl=1033,Lo=33776,Do=33777,No=33778,Fo=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Nl=37489,Uo=37490,Fl=37491,Ul=37808,Ol=37809,Bl=37810,zl=37811,Hl=37812,kl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,$l=36492,Kl=36494,jl=36495,Ql=36283,tc=36284,Oo=36285,ec=36286;var no=2300,Wa=2301,Da=2302,ru=2303,ou=2400,au=2401,lu=2402;var Bd=3200;var nc=0,zd=1,Xi="",Ke="srgb",Es="srgb-linear",io="linear",Ne="srgb";var Na=7680;var Hd=519,kd=512,Gd=513,Vd=514,zu=515,Wd=516,Xd=517,Hu=518,ku=519,qd=35044;var Rn="300 es",$n=2e3,dr=2001;function Pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ip.Float16Array=Float16Array);function Lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=fr("canvas");return i.style.display="block",i}var Ih={},pr=null;function Gu(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function Zd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Zd(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Zd(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in Ih||(Ih[t]=!0,he(...i))}function Jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $d={[Ua]:Ua,[Ba]:ka,[za]:za,[hr]:Ha,[Oa]:Oa,[ka]:Ba,[Ga]:Ga,[Ha]:hr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,Xa=180/Math.PI;function Pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Dp(i,t){return(i%t+t)%t}function Dc(i,t,e){return(1-e)*i+e*t}function ic(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],S=r[o+3];if(f!==S||l!==p||c!==d||u!==g){let m=l*p+c*d+u*g+f*S;m<0&&(p=-p,d=-d,g=-g,S=-S,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);x=Math.sin(x*_)/w,a=Math.sin(a*_)/w,l=l*x+p*a,c=c*x+d*a,u=u*x+g*a,f=f*x+S*a}else{l=l*x+p*a,c=c*x+d*a,u=u*x+g*a,f=f*x+S*a;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*d-c*p,t[e+1]=l*g+u*p+c*f-a*d,t[e+2]=c*g+u*d+a*p-l*f,t[e+3]=u*g-a*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f-p*d*g;break;case"YXZ":this._x=p*u*f+c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f+p*d*g;break;case"ZXY":this._x=p*u*f-c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f-p*d*g;break;case"ZYX":this._x=p*u*f-c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f+p*d*g;break;case"YZX":this._x=p*u*f+c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f-p*d*g;break;case"XZY":this._x=p*u*f-c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f+p*d*g;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new U,Lh=new an,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],g=n[8],S=s[0],m=s[3],x=s[6],_=s[1],w=s[4],y=s[7],A=s[2],M=s[5],h=s[8];return r[0]=o*S+a*_+l*A,r[3]=o*m+a*w+l*M,r[6]=o*x+a*y+l*h,r[1]=c*S+u*_+f*A,r[4]=c*m+u*w+f*M,r[7]=c*x+u*y+f*h,r[2]=p*S+d*_+g*A,r[5]=p*m+d*w+g*M,r[8]=p*x+d*y+g*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*r,d=c*r-o*l,g=e*f+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=f*S,t[1]=(s*c-u*n)*S,t[2]=(a*n-s*o)*S,t[3]=p*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=d*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new fe,Dh=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var be=Up();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=fr("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var Bp=0,Oc=new U,Mn=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=cn,o=hi,a=fi,l=Tn,c=i.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Pr(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Iu;Mn.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],g=l[9],S=l[2],m=l[6],x=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(d+1)/2,A=(x+1)/2,M=(u+p)/4,h=(f+S)/4,v=(g+m)/4;return w>y&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=h/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=h/r,s=v/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-S)/_,this.z=(p-u)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,f,p,d,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,p,d,g,S,m)}set(t,e,n,s,r,o,a,l,c,u,f,p,d,g,S,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=p,x[3]=d,x[7]=g,x[11]=S,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*u,d=o*f,g=a*u,S=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=p-S*c,e[9]=-a*l,e[2]=S-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,d=l*f,g=c*u,S=c*f;e[0]=p+S*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=S+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,d=l*f,g=c*u,S=c*f;e[0]=p-S*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=S-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,d=o*f,g=a*u,S=a*f;e[0]=l*u,e[4]=g*c-d,e[8]=p*c+S,e[1]=l*f,e[5]=S*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,g=a*l,S=a*c;e[0]=l*u,e[4]=S-p*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+g,e[10]=p-S*f}else if(t.order==="XZY"){let p=o*l,d=o*c,g=a*l,S=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+S,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=S*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Hp)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Ji.crossVectors(n,Gn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Ji.crossVectors(n,Gn)),Ji.normalize(),ia.crossVectors(Gn,Ji),s[0]=Ji.x,s[4]=ia.x,s[8]=Gn.x,s[1]=Ji.y,s[5]=ia.y,s[9]=Gn.y,s[2]=Ji.z,s[6]=ia.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],g=n[2],S=n[6],m=n[10],x=n[14],_=n[3],w=n[7],y=n[11],A=n[15],M=s[0],h=s[4],v=s[8],R=s[12],T=s[1],P=s[5],O=s[9],I=s[13],L=s[2],B=s[6],k=s[10],z=s[14],Y=s[3],W=s[7],J=s[11],ut=s[15];return r[0]=o*M+a*T+l*L+c*Y,r[4]=o*h+a*P+l*B+c*W,r[8]=o*v+a*O+l*k+c*J,r[12]=o*R+a*I+l*z+c*ut,r[1]=u*M+f*T+p*L+d*Y,r[5]=u*h+f*P+p*B+d*W,r[9]=u*v+f*O+p*k+d*J,r[13]=u*R+f*I+p*z+d*ut,r[2]=g*M+S*T+m*L+x*Y,r[6]=g*h+S*P+m*B+x*W,r[10]=g*v+S*O+m*k+x*J,r[14]=g*R+S*I+m*z+x*ut,r[3]=_*M+w*T+y*L+A*Y,r[7]=_*h+w*P+y*B+A*W,r[11]=_*v+w*O+y*k+A*J,r[15]=_*R+w*I+y*z+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],d=t[14],g=t[3],S=t[7],m=t[11],x=t[15],_=l*d-c*p,w=a*d-c*f,y=a*p-l*f,A=o*d-c*u,M=o*p-l*u,h=o*f-a*u;return e*(S*_-m*w+x*y)-n*(g*_-m*A+x*M)+s*(g*w-S*A+x*h)-r*(g*y-S*M+m*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],d=t[11],g=t[12],S=t[13],m=t[14],x=t[15],_=e*a-n*o,w=e*l-s*o,y=e*c-r*o,A=n*l-s*a,M=n*c-r*a,h=s*c-r*l,v=u*S-f*g,R=u*m-p*g,T=u*x-d*g,P=f*m-p*S,O=f*x-d*S,I=p*x-d*m,L=_*I-w*O+y*P+A*T-M*R+h*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*I-l*O+c*P)*B,t[1]=(s*O-n*I-r*P)*B,t[2]=(S*h-m*M+x*A)*B,t[3]=(p*M-f*h-d*A)*B,t[4]=(l*T-o*I-c*R)*B,t[5]=(e*I-s*T+r*R)*B,t[6]=(m*y-g*h-x*w)*B,t[7]=(u*h-p*y+d*w)*B,t[8]=(o*O-a*T+c*v)*B,t[9]=(n*T-e*O-r*v)*B,t[10]=(g*M-S*y+x*_)*B,t[11]=(f*y-u*M-d*_)*B,t[12]=(a*R-o*P-l*v)*B,t[13]=(e*P-n*R+s*v)*B,t[14]=(S*w-g*A-m*_)*B,t[15]=(u*A-f*w+p*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,p=r*c,d=r*u,g=r*f,S=o*u,m=o*f,x=a*f,_=l*c,w=l*u,y=l*f,A=n.x,M=n.y,h=n.z;return s[0]=(1-(S+x))*A,s[1]=(d+y)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(p+x))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(g+w)*h,s[9]=(m-_)*h,s[10]=(1-(p+S))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,u=1/a,f=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=$n,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===$n)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===dr)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$n,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===$n)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===dr)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new U,ii=new Ee,zp=new U(0,0,0),Hp=new U(1,1,1),Ji=new U,ia=new U,Gn=new U,Fh=new Ee,Uh=new an,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kp=0,Oh=new U,Ks=new an,Ni=new Ee,sa=new U,Yr=new U,Gp=new U,Vp=new an,Bh=new U(1,0,0),zh=new U(0,1,0),Hh=new U(0,0,1),kh={type:"added"},Wp={type:"removed"},js={type:"childadded",child:null},Bc={type:"childremoved",child:null},zc=!0,Hc=!0,Bn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new On,n=new an,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new fe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Yr,sa,this.up):Ni.lookAt(sa,Yr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kh),js.child=t,this.dispatchEvent(js),js.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kh),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=t}};Bn.DEFAULT_UP=new U(0,1,0);var Re=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),x=this._getHandJoint(c,S);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},_s={h:0,s:0,l:0};function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Dp(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kc(o,r,t+1/3),this.g=kc(o,r,t),this.b=kc(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return be.workingToColorSpace(En.copy(this),t),Math.round(ve(En.r*255,0,255))*65536+Math.round(ve(En.g*255,0,255))*256+Math.round(ve(En.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Ke){be.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(_s),si.s===0&&(si.h=_s.h),_s.s===0&&(_s.h=si.h);let n=Dc(si.h,_s.h,e),s=Dc(si.s,_s.s,e),r=Dc(si.l,_s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ae;ae.NAMES=Kd;var Qi=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new U,Fi=new U,Gc=new U,Ui=new U,Qs=new U,tr=new U,Gh=new U,Vc=new U,Wc=new U,Xc=new U,qc=new Fe,Yc=new Fe,Zc=new Fe,ro=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Fi.subVectors(n,e),Gc.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Fi),l=ri.dot(Gc),c=Fi.dot(Fi),u=Fi.dot(Gc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Fi.subVectors(t,e),ri.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),tr.subVectors(r,n),Vc.subVectors(t,n);let l=Qs.dot(Vc),c=tr.dot(Vc);if(l<=0&&c<=0)return e.copy(n);Wc.subVectors(t,s);let u=Qs.dot(Wc),f=tr.dot(Wc);if(u>=0&&f<=u)return e.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Qs,o);Xc.subVectors(t,r);let d=Qs.dot(Xc),g=tr.dot(Xc);if(g>=0&&d<=g)return e.copy(r);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(tr,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Gh.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(Gh,a);let x=1/(m+S+p);return o=S*x,a=p*x,e.copy(n).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zr),oa.subVectors(this.max,Zr),er.subVectors(t.a,Zr),nr.subVectors(t.b,Zr),ir.subVectors(t.c,Zr),!Jc(qp,er,nr,ir,oa)))return!1;$i.subVectors(nr,er),Ki.subVectors(ir,nr),ys.subVectors(er,ir);let e=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-ys.z,ys.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,ys.z,0,-ys.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-ys.y,ys.x,0];return Jc(e,er,nr,ir,oa)?(aa.crossVectors($i,Ki),e=[aa.x,aa.y,aa.z],Jc(e,er,nr,ir,oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new U,new U,new U,new U,new U,new U,new U,new U],oi=new U,ra=new Ei,er=new U,nr=new U,ir=new U,$i=new U,Ki=new U,ys=new U,Zr=new U,oa=new U,aa=new U,Ms=new U,qp=[1,0,0,0,1,0,0,0,1];function Jc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),u=n.dot(Ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ln=new U,la=new dt,Yp=0,li=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qd,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Vu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.array)}};var oo=class extends li{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ao=class extends li{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends li{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zp=new Ei,Jr=new U,$c=new U,Hi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add($c)),this.expandByPoint(Jr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,Jn=new Ee,Kc=new Bn,sr=new U,Vn=new Ei,$r=new Ei,vi=new U,ca=new U,ua=new U,Oe=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?ao:oo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ca.addVectors(this.boundingBox.min,Vn.min),ua.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ca),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(ca.addVectors(Vn.min,$r.min),ua.addVectors(Vn.max,$r.max),Vn.expandByPoint(ca),Vn.expandByPoint(ua)):(Vn.expandByPoint($r.min),Vn.expandByPoint($r.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)vi.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),vi.add(sr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new li(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let u=new U,f=new U,p=new U,d=new dt,g=new dt,S=new dt,m=new U,x=new U;function _(R,T,P){c[R]=c[T]=c[P]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,T),p.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,T),S.fromBufferAttribute(r,P),f.sub(u),p.sub(u),g.sub(d),S.sub(d);let O=1/(g.x*S.y-S.x*g.y);isFinite(O)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(p,-g.y).multiplyScalar(O),x.copy(p).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(O),a[R].add(m),a[T].add(m),a[P].add(m),l[R].add(x),l[T].add(x),l[P].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,T=w.length;R<T;++R){let P=w[R],O=P.start,I=P.count;for(let L=O,B=Math.min(t.count,O+I);L<B;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new U,A=new U,M=new U,h=new U;function v(R){M.fromBufferAttribute(s,R),h.copy(M);let T=a[R];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(h.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(h,y).normalize()),A.crossVectors(h,T);let O=A.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,O)}for(let R=0,T=n.count;R<T;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new li(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),S=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),d=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*u;for(let x=0;x<u;x++)p[g++]=c[d++]}return new li(p,u,f)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new U,$p=new U,Kp=new fe,ai=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jp=0,ki=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Tr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=Co,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new U,Qc=new U,ha=new U,da=new U,_r=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qc.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),da.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=da.dot(this.direction),l=-da.dot(ha),c=da.lengthSq(),u=Math.abs(1-o*o),f,p,d,g;if(u>0)if(f=o*l-a,p=o*a-l,g=r*u,f>=0)if(p>=-g)if(p<=g){let S=1/u;f*=S,p*=S,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qc).addScaledVector(ha,p),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,p=t.y-o.y,d=t.z-o.z,g=e.x-o.x,S=e.y-o.y,m=e.z-o.z,x=n.x-o.x,_=n.y-o.y,w=n.z-o.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(u),h,v,R,T,P,O,I,L,B,k,z,Y;if(y>=A&&y>=M?(R=l,O=f,B=g,Y=x,l>=0?(h=c,v=u,T=p,P=d,I=S,L=m,k=_,z=w):(h=u,v=c,T=d,P=p,I=m,L=S,k=w,z=_)):A>=M?(R=c,O=p,B=S,Y=_,c>=0?(h=u,v=l,T=d,P=f,I=m,L=g,k=w,z=x):(h=l,v=u,T=f,P=d,I=g,L=m,k=x,z=w)):(R=u,O=d,B=m,Y=w,u>=0?(h=l,v=c,T=f,P=p,I=g,L=S,k=x,z=_):(h=c,v=l,T=p,P=f,I=S,L=g,k=_,z=x)),R===0)return null;let W=h/R,J=v/R,ut=1/R,ot=T-W*O,Lt=P-J*O,q=I-W*B,ht=L-J*B,lt=k-W*Y,Bt=z-J*Y,xt=lt*ht-Bt*q,ct=ot*Bt-Lt*lt,ne=q*Lt-ht*ot;if(s){if(xt<0||ct<0||ne<0)return null}else if((xt<0||ct<0||ne<0)&&(xt>0||ct>0||ne>0))return null;let wt=xt+ct+ne;if(wt===0)return null;let Ht=ut*(xt*O+ct*B+ne*Y);return(wt>0?Ht<0:Ht>0)?null:this.at(Ht/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vh=new Ee,Ss=new _r,fa=new Hi,Wh=new U,pa=new U,ma=new U,ga=new U,Xh=new U,qh=new U,Yh=new U,xa=new dt,va=new dt,_a=new dt,tu=new Fe,ya=new Fe,Zh=new U,Ma=new U,Gt=class extends Bn{constructor(t=new Oe,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ya.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(tu.fromBufferAttribute(o[c],e),a?ya.addScaledVector(tu,f):ya.addScaledVector(tu.sub(n),f))}n.add(ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(fa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(fa,Wh)===null||Ss.origin.distanceToSquared(Wh)>(t.far-t.near)**2))&&(Vh.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=p.length;g<S;g++){let m=p[g],x=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=w;y<A;y+=3){let M=a.getX(y),h=a.getX(y+1),v=a.getX(y+2);s=Sa(this,x,t,n,c,u,f,M,h,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let m=g,x=S;m<x;m+=3){let _=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=Sa(this,o,t,n,c,u,f,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=p.length;g<S;g++){let m=p[g],x=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=w;y<A;y+=3){let M=y,h=y+1,v=y+2;s=Sa(this,x,t,n,c,u,f,M,h,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=g,x=S;m<x;m+=3){let _=m,w=m+1,y=m+2;s=Sa(this,o,t,n,c,u,f,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qp(i,t,e,n,s,r,o,a){let l;if(t.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===os,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:i}}function Sa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,pa),i.getVertexAttribute("position",l,ma),i.getVertexAttribute("position",c,ga);let u=Qp(i,t,e,n,pa,ma,ga,Zh);if(u){let f=new U;ro.getBarycoord(Zh,pa,ma,ga,f),s&&(i.getVertexAttribute("uv",a,xa),i.getVertexAttribute("uv",l,va),i.getVertexAttribute("uv",c,_a),u.uv=new dt().addScaledVector(xa,f.x).addScaledVector(va,f.y).addScaledVector(_a,f.z)),r&&(i.getVertexAttribute("uv1",a,xa),i.getVertexAttribute("uv1",l,va),i.getVertexAttribute("uv1",c,_a),u.uv1=new dt().addScaledVector(xa,f.x).addScaledVector(va,f.y).addScaledVector(_a,f.z)),o&&(i.getVertexAttribute("normal",a,Xh),i.getVertexAttribute("normal",l,qh),i.getVertexAttribute("normal",c,Yh),u.normal=new U().addScaledVector(Xh,f.x).addScaledVector(qh,f.y).addScaledVector(Yh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new U,materialIndex:0};ro.getNormal(pa,ma,ga,p.normal),u.face=p,u.barycoord=f}return u}var ws=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Xe,u=Xe,f,p){super(null,o,a,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lo=class extends li{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Ee,Jh=new Ee,ba=[],$h=new Ei,tm=new Ee,Kr=new Gt,jr=new Hi,Ts=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),$h.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union($h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),jr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Jh.multiplyMatrices(n,rr),Kr.matrixWorld=Jh,Kr.raycast(t,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,Cr,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new Hi,em=new dt(.5,.5),Ea=new U,ts=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],d=r[7],g=r[8],S=r[9],m=r[10],x=r[11],_=r[12],w=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,x-g,A-_).normalize(),s[1].setComponents(c+o,d+u,x+g,A+_).normalize(),s[2].setComponents(c+a,d+f,x+S,A+w).normalize(),s[3].setComponents(c-a,d-f,x-S,A-w).normalize(),n)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,d-p,x-m,A-y).normalize();else if(s[4].setComponents(c-l,d-p,x-m,A-y).normalize(),e===$n)s[5].setComponents(c+l,d+p,x+m,A+y).normalize();else if(e===dr)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=em.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kh=new Ee,Za=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Kh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ja=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jh=new Ee,cu=new _r,wa=new Hi,Ta=new U,es=class extends Bn{constructor(t=new Oe,e=new Ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;jh.copy(s).invert(),cu.copy(t.ray).applyMatrix4(jh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,S=d;g<S;g++){let m=c.getX(g);Ta.fromBufferAttribute(f,m),Qh(Ta,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,S=d;g<S;g++)Ta.fromBufferAttribute(f,g),Qh(Ta,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qh(i,t,e,n,s,r,o){let a=cu.distanceSqToPoint(i);if(a<e){let l=new U;cu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var co=class extends Mn{constructor(t,e,n,s,r=cn,o=cn,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var uo=class extends Mn{constructor(t=[],e=Wi,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zn=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Mn{constructor(t,e,n=di,s,r,o,a=Xe,l=Xe,c,u=Si,f=1){if(u!==Si&&u!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends Qn{constructor(t,e=di,n=Wi,s,r,o=Xe,a=Xe,l,c=Si){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wn=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function g(S,m,x,_,w,y,A,M,h,v,R){let T=y/h,P=A/v,O=y/2,I=A/2,L=M/2,B=h+1,k=v+1,z=0,Y=0,W=new U;for(let J=0;J<k;J++){let ut=J*P-I;for(let ot=0;ot<B;ot++){let Lt=ot*T-O;W[S]=Lt*_,W[m]=ut*w,W[x]=L,c.push(W.x,W.y,W.z),W[S]=0,W[m]=0,W[x]=M>0?1:-1,u.push(W.x,W.y,W.z),f.push(ot/h),f.push(1-J/v),z+=1}}for(let J=0;J<v;J++)for(let ut=0;ut<h;ut++){let ot=p+ut+B*J,Lt=p+ut+B*(J+1),q=p+(ut+1)+B*(J+1),ht=p+(ut+1)+B*J;l.push(ot,Lt,ht),l.push(Lt,q,ht),Y+=6}a.addGroup(d,Y,R),d+=Y,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},As=class i extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,f=Math.PI/2*t,p=e,d=2*f+p,g=n*2+r,S=s+1,m=new U,x=new U;for(let _=0;_<=g;_++){let w=0,y=0,A=0,M=0;if(_<=n){let R=_/n,T=R*Math.PI/2;y=-u-t*Math.cos(T),A=t*Math.sin(T),M=-t*Math.cos(T),w=R*f}else if(_<=n+r){let R=(_-n)/r;y=-u+R*e,A=t,M=0,w=f+R*p}else{let R=(_-n-r)/n,T=R*Math.PI/2;y=u+t*Math.sin(T),A=t*Math.cos(T),M=t*Math.sin(T),w=f+p+R*f}let h=Math.max(0,Math.min(1,w/d)),v=0;_===0?v=-.5/s:_===g&&(v=.5/s);for(let R=0;R<=s;R++){let T=R/s,P=T*Math.PI*2,O=Math.sin(P),I=Math.cos(P);x.x=-A*I,x.y=y,x.z=A*O,a.push(x.x,x.y,x.z),m.set(-A*I,M,A*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+v,h)}if(_>0){let R=(_-1)*S;for(let T=0;T<s;T++){let P=R+T,O=R+T+1,I=_*S+T,L=_*S+T+1;o.push(P,O,I),o.push(O,L,I)}}}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ns=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,u=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],d=[],g=0,S=[],m=n/2,x=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(p,3)),this.setAttribute("uv",new te(d,2));function _(){let y=new U,A=new U,M=0,h=(e-t)/n;for(let v=0;v<=r;v++){let R=[],T=v/r,P=T*(e-t)+t;for(let O=0;O<=s;O++){let I=O/s,L=I*l+a,B=Math.sin(L),k=Math.cos(L);A.x=P*B,A.y=-T*n+m,A.z=P*k,f.push(A.x,A.y,A.z),y.set(B,h,k).normalize(),p.push(y.x,y.y,y.z),d.push(I,1-T),R.push(g++)}S.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let T=S[R][v],P=S[R+1][v],O=S[R+1][v+1],I=S[R][v+1];(t>0||R!==0)&&(u.push(T,P,I),M+=3),(e>0||R!==r-1)&&(u.push(P,O,I),M+=3)}c.addGroup(x,M,0),x+=M}function w(y){let A=g,M=new dt,h=new U,v=0,R=y===!0?t:e,T=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*T,0),p.push(0,T,0),d.push(.5,.5),g++;let P=g;for(let O=0;O<=s;O++){let L=O/s*l+a,B=Math.cos(L),k=Math.sin(L);h.x=R*k,h.y=m*T,h.z=R*B,f.push(h.x,h.y,h.z),p.push(0,T,0),M.x=B*.5+.5,M.y=k*.5*T+.5,d.push(M.x,M.y),g++}for(let O=0;O<s;O++){let I=A+O,L=P+O;y===!0?u.push(L,L+1,I):u.push(L+1,L,I),v+=3}c.addGroup(x,v,y===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},po=class i extends Be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new U,y=new U,A=new U;for(let M=0;M<e.length;M+=3)d(e[M+0],w),d(e[M+1],y),d(e[M+2],A),l(w,y,A,_)}function l(_,w,y,A){let M=A+1,h=[];for(let v=0;v<=M;v++){h[v]=[];let R=_.clone().lerp(y,v/M),T=w.clone().lerp(y,v/M),P=M-v;for(let O=0;O<=P;O++)O===0&&v===M?h[v][O]=R:h[v][O]=R.clone().lerp(T,O/P)}for(let v=0;v<M;v++)for(let R=0;R<2*(M-v)-1;R++){let T=Math.floor(R/2);R%2===0?(p(h[v][T+1]),p(h[v+1][T]),p(h[v][T])):(p(h[v][T+1]),p(h[v+1][T+1]),p(h[v+1][T]))}}function c(_){let w=new U;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function u(){let _=new U;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=m(_)/2/Math.PI+.5,A=x(_)/Math.PI+.5;o.push(y,1-A)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let w=o[_+0],y=o[_+2],A=o[_+4],M=Math.max(w,y,A),h=Math.min(w,y,A);M>.9&&h<.1&&(w<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,w){let y=_*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){let _=new U,w=new U,y=new U,A=new U,M=new dt,h=new dt,v=new dt;for(let R=0,T=0;R<r.length;R+=9,T+=6){_.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(o[T+0],o[T+1]),h.set(o[T+2],o[T+3]),v.set(o[T+4],o[T+5]),A.copy(_).add(w).add(y).divideScalar(3);let P=m(A);S(M,T+0,_,P),S(h,T+2,w,P),S(v,T+4,y,P)}}function S(_,w,y,A){A<0&&_.x===1&&(o[w]=_.x-1),y.x===0&&y.z===0&&(o[w]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Ee;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends yr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,d*=u,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var td=new U,ed=new U,eu=new Wu,nu=new Wu,iu=new Wu,ja=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),c=ed);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=td),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),S=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),eu.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,S,m),nu.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,S,m),iu.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,S,m)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),nu.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),iu.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(eu.calc(l),nu.calc(l),iu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function nm(i,t){let e=1-i;return e*e*t}function im(i,t){return 2*(1-i)*i*t}function sm(i,t){return i*i*t}function to(i,t,e,n){return nm(i,t)+im(i,e)+sm(i,n)}function rm(i,t){let e=1-i;return e*e*e*t}function om(i,t){let e=1-i;return 3*e*e*i*t}function am(i,t){return 3*(1-i)*i*i*t}function lm(i,t){return i*i*i*t}function eo(i,t,e,n,s){return rm(i,t)+om(i,e)+am(i,n)+lm(i,s)}var mo=class extends Xn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends Xn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y),eo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends Xn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Xn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Xn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Xn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y),to(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(nd(a,l.x,c.x,u.x,f.x),nd(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:ja,CubicBezierCurve:mo,CubicBezierCurve3:Qa,EllipseCurve:yr,LineCurve:go,LineCurve3:tl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:el,SplineCurve:vo}),nl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wi=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new go(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new xo(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new mo(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new yr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ci=class extends wi{constructor(t){super(t),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wi().fromJSON(s))}return this}};function cm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=pm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,f=l;for(let p=e;p<s;p+=e){let d=i[p],g=i[p+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return _o(r,o,e,a,l,c,0),o}function jd(i,t,e,n,s){let r;if(s===wm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=id(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=id(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(Mo(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||en(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_m(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hm(i,n,s,r):um(i)){t.push(l.i,i.i,c.i),Mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=dm(Rs(i),t),_o(i,t,e,n,s,r,2)):o===2&&fm(i,t,e,n,s,r):_o(Rs(i),t,e,n,s,r,1);break}}}function um(i){let t=i.prev,e=i,n=i.next;if(en(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=d&&Qr(s,a,r,l,o,c,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,p=o.y,d=Math.min(a,l,c),g=Math.min(u,f,p),S=Math.max(a,l,c),m=Math.max(u,f,p),x=hu(d,g,t,e,n),_=hu(S,m,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=x&&y&&y.z<=_;){if(w.x>=d&&w.x<=S&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Qr(a,u,l,f,c,p,w.x,w.y)&&en(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Qr(a,u,l,f,c,p,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=x;){if(w.x>=d&&w.x<=S&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Qr(a,u,l,f,c,p,w.x,w.y)&&en(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Qr(a,u,l,f,c,p,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mr(n,s)&&tf(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),Mo(e),Mo(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function fm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sm(o,a)){let l=ef(o,a);o=Rs(o,o.next),l=Rs(l,l.next),_o(o,t,e,n,s,r,0),_o(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mm(c))}s.sort(mm);for(let r=0;r<s.length;r++)e=gm(s[r],e);return e}function mm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gm(i,t){let e=xm(i,t);if(!e)return t;let n=ef(e,i);return Rs(n,n.next),Rs(e,e.next)}function xm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&vm(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function vm(i,t){return en(i.prev,i,t.prev)<0&&en(t.next,i,i.next)<0}function _m(i,t,e,n){let s=i;do s.z===0&&(s.z=hu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ym(s)}function ym(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function hu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Qd(i,t,e,n,s,r,o,a)}function Sm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bm(i,t)&&(yo(i,t)&&yo(t,i)&&Em(i,t)&&(en(i.prev,i,t.prev)||en(i,t.prev,t))||Mr(i,t)&&en(i.prev,i,i.next)>0&&en(t.prev,t,t.next)>0)}function en(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function tf(i,t,e,n){let s=Ra(en(i,t,e)),r=Ra(en(i,t,n)),o=Ra(en(e,n,i)),a=Ra(en(e,n,t));return!!(s!==r&&o!==a||s===0&&Aa(i,e,t)||r===0&&Aa(i,n,t)||o===0&&Aa(e,i,n)||a===0&&Aa(e,t,n))}function Aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ra(i){return i>0?1:i<0?-1:0}function bm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return en(i.prev,i,i.next)<0?en(i,t,i.next)>=0&&en(i,i.prev,t)>=0:en(i,t,i.prev)<0||en(i,i.next,t)<0}function Em(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ef(i,t){let e=du(i.i,i.x,i.y),n=du(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function id(i,t,e,n){let s=du(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function du(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fu=class{static triangulate(t,e,n=2){return cm(t,e,n)}},Mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sd(t),rd(n,t);let o=t.length;e.forEach(sd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rd(n,e[l]);let a=fu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gi=class i extends Oe{constructor(t=new ci([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Tm,w,y=!1,A,M,h,v;if(x){w=x.getSpacedPoints(u),y=!0,p=!1;let nt=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,nt),M=new U,h=new U,v=new U}p||(m=0,d=0,g=0,S=0);let R=a.extractPoints(c),T=R.shape,P=R.holes;!Mi.isClockWise(T)&&(T=T.reverse());for(let nt=0,rt=P.length;nt<rt;nt++){let at=P[nt];Mi.isClockWise(at)&&(P[nt]=at.reverse())}function I(nt){let at=10000000000000001e-36,_t=nt[0];for(let vt=1;vt<=nt.length;vt++){let Xt=vt%nt.length,zt=nt[Xt],ie=zt.x-_t.x,Kt=zt.y-_t.y,se=ie*ie+Kt*Kt,F=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(_t.x),Math.abs(_t.y)),ge=at*F*F;if(se<=ge){nt.splice(Xt,1),vt--;continue}_t=zt}}I(T),P.forEach(I);let L=P.length,B=T;for(let nt=0;nt<L;nt++){let rt=P[nt];T=T.concat(rt)}function k(nt,rt,at){return rt||oe("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(rt,at)}let z=T.length;function Y(nt,rt,at){let _t,vt,Xt,zt=nt.x-rt.x,ie=nt.y-rt.y,Kt=at.x-nt.x,se=at.y-nt.y,F=zt*zt+ie*ie,ge=zt*se-ie*Kt;if(Math.abs(ge)>Number.EPSILON){let ue=Math.sqrt(F),Me=Math.sqrt(Kt*Kt+se*se),yt=rt.x-ie/ue,Te=rt.y+zt/ue,Zt=at.x-se/Me,ee=at.y+Kt/Me,C=((Zt-yt)*se-(ee-Te)*Kt)/(zt*se-ie*Kt);_t=yt+zt*C-nt.x,vt=Te+ie*C-nt.y;let E=_t*_t+vt*vt;if(E<=2)return new dt(_t,vt);Xt=Math.sqrt(E/2)}else{let ue=!1;zt>Number.EPSILON?Kt>Number.EPSILON&&(ue=!0):zt<-Number.EPSILON?Kt<-Number.EPSILON&&(ue=!0):Math.sign(ie)===Math.sign(se)&&(ue=!0),ue?(_t=-ie,vt=zt,Xt=Math.sqrt(F)):(_t=zt,vt=ie,Xt=Math.sqrt(F/2))}return new dt(_t/Xt,vt/Xt)}let W=[];for(let nt=0,rt=B.length,at=rt-1,_t=nt+1;nt<rt;nt++,at++,_t++)at===rt&&(at=0),_t===rt&&(_t=0),W[nt]=Y(B[nt],B[at],B[_t]);let J=[],ut,ot=W.concat();for(let nt=0,rt=L;nt<rt;nt++){let at=P[nt];ut=[];for(let _t=0,vt=at.length,Xt=vt-1,zt=_t+1;_t<vt;_t++,Xt++,zt++)Xt===vt&&(Xt=0),zt===vt&&(zt=0),ut[_t]=Y(at[_t],at[Xt],at[zt]);J.push(ut),ot=ot.concat(ut)}let Lt;if(m===0)Lt=Mi.triangulateShape(B,P);else{let nt=[],rt=[];for(let at=0;at<m;at++){let _t=at/m,vt=d*Math.cos(_t*Math.PI/2),Xt=g*Math.sin(_t*Math.PI/2)+S;for(let zt=0,ie=B.length;zt<ie;zt++){let Kt=k(B[zt],W[zt],Xt);ct(Kt.x,Kt.y,-vt),_t===0&&nt.push(Kt)}for(let zt=0,ie=L;zt<ie;zt++){let Kt=P[zt];ut=J[zt];let se=[];for(let F=0,ge=Kt.length;F<ge;F++){let ue=k(Kt[F],ut[F],Xt);ct(ue.x,ue.y,-vt),_t===0&&se.push(ue)}_t===0&&rt.push(se)}}Lt=Mi.triangulateShape(nt,rt)}let q=Lt.length,ht=g+S;for(let nt=0;nt<z;nt++){let rt=p?k(T[nt],ot[nt],ht):T[nt];y?(h.copy(A.normals[0]).multiplyScalar(rt.x),M.copy(A.binormals[0]).multiplyScalar(rt.y),v.copy(w[0]).add(h).add(M),ct(v.x,v.y,v.z)):ct(rt.x,rt.y,0)}for(let nt=1;nt<=u;nt++)for(let rt=0;rt<z;rt++){let at=p?k(T[rt],ot[rt],ht):T[rt];y?(h.copy(A.normals[nt]).multiplyScalar(at.x),M.copy(A.binormals[nt]).multiplyScalar(at.y),v.copy(w[nt]).add(h).add(M),ct(v.x,v.y,v.z)):ct(at.x,at.y,f/u*nt)}for(let nt=m-1;nt>=0;nt--){let rt=nt/m,at=d*Math.cos(rt*Math.PI/2),_t=g*Math.sin(rt*Math.PI/2)+S;for(let vt=0,Xt=B.length;vt<Xt;vt++){let zt=k(B[vt],W[vt],_t);ct(zt.x,zt.y,f+at)}for(let vt=0,Xt=P.length;vt<Xt;vt++){let zt=P[vt];ut=J[vt];for(let ie=0,Kt=zt.length;ie<Kt;ie++){let se=k(zt[ie],ut[ie],_t);y?ct(se.x,se.y+w[u-1].y,w[u-1].x+at):ct(se.x,se.y,f+at)}}}lt(),Bt();function lt(){let nt=s.length/3;if(p){let rt=0,at=z*rt;for(let _t=0;_t<q;_t++){let vt=Lt[_t];ne(vt[2]+at,vt[1]+at,vt[0]+at)}rt=u+m*2,at=z*rt;for(let _t=0;_t<q;_t++){let vt=Lt[_t];ne(vt[0]+at,vt[1]+at,vt[2]+at)}}else{for(let rt=0;rt<q;rt++){let at=Lt[rt];ne(at[2],at[1],at[0])}for(let rt=0;rt<q;rt++){let at=Lt[rt];ne(at[0]+z*u,at[1]+z*u,at[2]+z*u)}}n.addGroup(nt,s.length/3-nt,0)}function Bt(){let nt=s.length/3,rt=0;xt(B,rt),rt+=B.length;for(let at=0,_t=P.length;at<_t;at++){let vt=P[at];xt(vt,rt),rt+=vt.length}n.addGroup(nt,s.length/3-nt,1)}function xt(nt,rt){let at=nt.length;for(;--at>=0;){let _t=at,vt=at-1;vt<0&&(vt=nt.length-1);for(let Xt=0,zt=u+m*2;Xt<zt;Xt++){let ie=z*Xt,Kt=z*(Xt+1),se=rt+_t+ie,F=rt+vt+ie,ge=rt+vt+Kt,ue=rt+_t+Kt;wt(se,F,ge,ue)}}}function ct(nt,rt,at){l.push(nt),l.push(rt),l.push(at)}function ne(nt,rt,at){Ht(nt),Ht(rt),Ht(at);let _t=s.length/3,vt=_.generateTopUV(n,s,_t-3,_t-2,_t-1);ce(vt[0]),ce(vt[1]),ce(vt[2])}function wt(nt,rt,at,_t){Ht(nt),Ht(rt),Ht(_t),Ht(rt),Ht(at),Ht(_t);let vt=s.length/3,Xt=_.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ce(Xt[0]),ce(Xt[1]),ce(Xt[3]),ce(Xt[1]),ce(Xt[2]),ce(Xt[3])}function Ht(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function ce(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Am(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uu[s.type]().fromJSON(s)),new i(n,t.options)}},Tm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(p,1-g),new dt(S,1-x)]:[new dt(a,1-l),new dt(u,1-f),new dt(d,1-g),new dt(m,1-x)]}};function Am(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var So=class i extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Cs=class i extends Oe{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new U,p=new dt,d=new U,g=new U,S=new U,m=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-m,d.z=x*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(g)}for(let _=0;_<=e;_++){let w=n+_*u*s,y=Math.sin(w),A=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*A,o.push(f.x,f.y,f.z),p.x=_/e,p.y=M/(t.length-1),a.push(p.x,p.y);let h=l[3*M+0]*y,v=l[3*M+1],R=l[3*M+0]*A;c.push(h,v,R)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let y=w+_*t.length,A=y,M=y+t.length,h=y+t.length+1,v=y+1;r.push(A,M,v),r.push(h,v,M)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var je=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,p=e/l,d=[],g=[],S=[],m=[];for(let x=0;x<u;x++){let _=x*p-o;for(let w=0;w<c;w++){let y=w*f-r;g.push(y,-_,0),S.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let w=_+c*x,y=_+c*(x+1),A=_+1+c*(x+1),M=_+1+c*x;d.push(w,y,M),d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(S,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ps=class i extends Oe{constructor(t=new ci([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function c(u){let f=s.length/3,p=u.extractPoints(e),d=p.shape,g=p.holes;Mi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=g.length;m<x;m++){let _=g[m];Mi.isClockWise(_)===!0&&(g[m]=_.reverse())}let S=Mi.triangulateShape(d,g);for(let m=0,x=g.length;m<x;m++){let _=g[m];d=d.concat(_)}for(let m=0,x=d.length;m<x;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,x=S.length;m<x;m++){let _=S[m],w=_[0]+f,y=_[1]+f,A=_[2]+f;n.push(w,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Rm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Is=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new U,p=new U,d=[],g=[],S=[],m=[];for(let x=0;x<=n;x++){let _=[],w=x/n,y=o+w*a,A=t*Math.cos(y),M=Math.sqrt(t*t-A*A),h=0;x===0&&o===0?h=.5/e:x===n&&l===Math.PI&&(h=-.5/e);for(let v=0;v<=e;v++){let R=v/e,T=s+R*r;f.x=-M*Math.cos(T),f.y=A,f.z=M*Math.sin(T),g.push(f.x,f.y,f.z),p.copy(f).normalize(),S.push(p.x,p.y,p.z),m.push(R+h,1-w),_.push(c++)}u.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let w=u[x][_+1],y=u[x][_],A=u[x+1][_],M=u[x+1][_+1];(x!==0||o>0)&&d.push(w,y,M),(x!==n-1||l<Math.PI)&&d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(S,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],p=new U,d=new U,g=new U;for(let S=0;S<=n;S++){let m=o+S/n*a;for(let x=0;x<=s;x++){let _=x/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(d,p).normalize(),u.push(g.x,g.y,g.z),f.push(x/s),f.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let x=(s+1)*S+m-1,_=(s+1)*(S-1)+m-1,w=(s+1)*(S-1)+m,y=(s+1)*S+m;l.push(x,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(od(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var nf={clone:Bs,merge:Cn},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ui=class extends sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sl=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:r=t,a=2*e-n;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case au:o=t,l=2*n-e;break;case lu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),S=g*g,m=S*g,x=-p*m+2*p*S-p*g,_=(1+p)*m+(-1.5-2*p)*S+(-.5+p)*g+1,w=(-1-d)*m+(1.5+d)*S+.5*g,y=d*m-d*S;for(let A=0;A!==a;++A)r[A]=x*o[u+A]+_*o[c+A]+w*o[l+A]+y*o[f+A];return r}},al=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*u;return r}},ll=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-e)/(s-e),S=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*g;return r}let p=a*2,d=t-1;for(let g=0;g!==a;++g){let S=o[c+g],m=o[l+g],x=d*p+g*2,_=f[x],w=f[x+1],y=t*p+g*2,A=u[y],M=u[y+1],h=Dm(n,e,_,A,s);r[g]=sf(h,S,w,M,m)}return r}};function sf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=sf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Lm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ca(t.settings)&&(n.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break;case ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ca(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ca(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Lp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let g=0;g!==n;++g){let S=e[f+g];if(S!==e[p+g]||S!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Wa;var ss=class extends qn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=no;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="color";var hl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="number";var dl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},bo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends qn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=no;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="vector";var Fa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(cd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!cd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new pl,Sr=class{constructor(t){this.manager=t!==void 0?t:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=new WeakMap,ml=class extends Sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=ar.get(o);f===void 0&&(f=[],ar.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=fr("img");function l(){u(),e&&e(this);let f=ar.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}ar.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Fa.remove(`image:${t}`);let p=ar.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(f)}ar.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fa.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Eo=class extends Sr{constructor(t){super(t)}load(t,e,n,s){let r=new Mn,o=new ml(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},wo=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var su=new Ee,ud=new U,hd=new U,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(su,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pa=new U,Ia=new an,_i=new U,Ao=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Ia,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pa,Ia,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new U,dd=new dt,fd=new dt,yn=class extends Ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,dd,fd),e.subVectors(fd,dd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pu=class extends To{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Vi=class extends wo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ds=class extends Ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mu=class extends To{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lr=-90,cr=1,Er=class extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new yn(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new yn(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new yn(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new yn(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new yn(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qu="\\[\\]\\.:\\/",Nm=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",Fm="[^"+qu.replace("\\.","")+"]",Um=/((?:WC+[\/:])*)/.source.replace("WC",Yu),Om=/(WCOD+)?/.source.replace("WCOD",Fm),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),Hm=new RegExp("^"+Um+Om+Bm+zm+"$"),km=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],gu=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(t){let e=Hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(n)||La.includes(e.objectIndex)||La.includes(s)||La.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=gu;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var pd=new Ee,Ro=class{constructor(t,e,n=0,s=1/0){this.ray=new _r(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(t,e=!0,n=[]){return xu(t,this,n,e),n.sort(md),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)xu(t[s],this,n,e);return n.sort(md),n}};function md(i,t){return i.distance-t.distance}function xu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xu(r[o],t,e,!0)}}var vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Zu(i,t,e,n){let s=Gm(n);switch(e){case Ou:return i*t;case Cr:return i*t/s.components*s.byteLength;case bl:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case El:return i*t*2/s.components*s.byteLength;case Bu:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case wl:return i*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Il:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Uo:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $l:case Kl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oo:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(i){switch(i){case Tn:case Du:return{byteLength:1,components:1};case Rr:case Nu:case Yn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case di:case yl:case An:return{byteLength:4,components:1};case Fu:case Uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Af(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wm(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){let f=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(s);let d=0;for(let g=1;g<p.length;g++){let S=p[d],m=p[g];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++d,p[d]=m)}p.length=d+1;for(let g=0,S=p.length;g<S;g++){let m=p[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,U0=`#ifdef USE_ANISOTROPY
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,G0=`uniform sampler2D dfgLUT;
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
}`,V0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,fx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:$m,aomap_fragment:Km,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:u0,color_pars_fragment:h0,color_pars_vertex:d0,color_vertex:f0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:v0,emissivemap_pars_fragment:_0,colorspace_fragment:y0,colorspace_pars_fragment:M0,envmap_fragment:S0,envmap_common_pars_fragment:b0,envmap_pars_fragment:E0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:U0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:L0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:N0,lights_pars_begin:F0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:H0,lights_physical_fragment:k0,lights_physical_pars_fragment:G0,lights_fragment_begin:V0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:$0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:ug,normal_pars_vertex:hg,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:vg,packing:_g,premultiplied_alpha_fragment:yg,project_vertex:Mg,dithering_fragment:Sg,dithering_pars_fragment:bg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Fg,tonemapping_fragment:Ug,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:Hg,uv_pars_vertex:kg,uv_vertex:Gg,worldpos_vertex:Vg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:$g,depth_frag:Kg,distance_vert:jg,distance_frag:Qg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:ux,meshnormal_frag:hx,meshphong_vert:dx,meshphong_frag:fx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:vx,points_frag:_x,shadow_vert:yx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:bx},Ho=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Fs});r.uniforms.tEquirect.value=e;let o=new Gt(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=cn),new Er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Gt(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=af(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(i,t,e){return new Ho(i,{minFilter:hi,generateMipmaps:t,type:Yn,colorSpace:Es,depthBuffer:e})}function Dr(i,t,e){return new Je({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:xn,blending:Fs,depthTest:!1,depthWrite:!1})}function of(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function af(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ex=256,lf=256,wx=512,Ku=class{constructor(t){this._cubeMapGenerator=new oc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ic(6/r),16),Ex),a=Math.min(2*o,lf),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ac(o,!1,!1),n.texture.minFilter=cn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Tx());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ic(s),lf),wx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Tx(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ci={basic:{uniforms:Cn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Cn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Cn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Cn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Cn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ae(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Cn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Cn([Ot.points,Ot.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Cn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Cn([Ot.common,Ot.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Cn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Cn([Ot.sprite,Ot.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Cn([Ot.common,Ot.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Cn([Ot.lights,Ot.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Ci.physical={uniforms:Cn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var sc={r:0,b:0,g:0},Ax=new Ee,Rf=new fe;Rf.set(-1,0,0,0,1,0,0,0,1);function Rx(i,t,e,n,s,r){let o=new ae(0),a=s===!0?0:1,l,c,u=null,f=0,p=null,d=new WeakMap,g=null;function S(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let h=M.mapping;(h===Wi||h===as||h===Po||h===Io)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(A):M=t.get(M)}return M}function m(A){let M=A.background,h=d.get(A);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},d.set(A,h));let v=A.backgroundBlurriness;if(h.texture!==M||h.version!==M.pmremVersion||h.blurriness!==v){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Ku(i)),h.renderTarget=g.fromTexture(M,v,h.renderTarget),h.texture!==M&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),M.addEventListener("dispose",h.onTextureDispose),h.texture=M),h.version=M.pmremVersion,h.blurriness=v}return h.renderTarget.texture}function x(A){let M=!1,h=S(A);h===null?w(o,a):h&&h.isColor&&(w(h,1),M=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,M){let h=S(M);h&&h.isCubeTexture?(c===void 0&&(c=new Gt(new Wn(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Bs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(M.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rf),c.material.toneMapped=be.getTransfer(h.colorSpace)!==Ne,(u!==h||f!==h.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,f=h.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new Gt(new je(2,2),new Je({name:"BackgroundMaterial",uniforms:Bs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=be.getTransfer(h.colorSpace)!==Ne,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||f!==h.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,f=h.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,M){A.getRGB(sc,Xu(i)),e.buffers.color.setClear(sc.r,sc.g,sc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:x,addToRenderList:_,dispose:y}}function Cx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(P,O,I,L,B){let k=!1,z=f(P,L,I,O);r!==z&&(r=z,c(r.object)),k=d(P,L,I,B),k&&g(P,L,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(P,O,I,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,O,I,L){let B=L.wireframe===!0,k=n[O.id];k===void 0&&(k={},n[O.id]=k);let z=P.isInstancedMesh===!0?P.id:0,Y=k[z];Y===void 0&&(Y={},k[z]=Y);let W=Y[I.id];W===void 0&&(W={},Y[I.id]=W);let J=W[B];return J===void 0&&(J=p(l()),W[B]=J),J}function p(P){let O=[],I=[],L=[];for(let B=0;B<e;B++)O[B]=0,I[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,O,I,L){let B=r.attributes,k=O.attributes,z=0,Y=I.getAttributes();for(let W in Y)if(Y[W].location>=0){let ut=B[W],ot=k[W];if(ot===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),ut===void 0||ut.attribute!==ot||ot&&ut.data!==ot.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function g(P,O,I,L){let B={},k=O.attributes,z=0,Y=I.getAttributes();for(let W in Y)if(Y[W].location>=0){let ut=k[W];ut===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor));let ot={};ot.attribute=ut,ut&&ut.data&&(ot.data=ut.data),B[W]=ot,z++}r.attributes=B,r.attributesNum=z,r.index=L}function S(){let P=r.newAttributes;for(let O=0,I=P.length;O<I;O++)P[O]=0}function m(P){x(P,0)}function x(P,O){let I=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;I[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),B[P]!==O&&(i.vertexAttribDivisor(P,O),B[P]=O)}function _(){let P=r.newAttributes,O=r.enabledAttributes;for(let I=0,L=O.length;I<L;I++)O[I]!==P[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function w(P,O,I,L,B,k,z){z===!0?i.vertexAttribIPointer(P,O,I,B,k):i.vertexAttribPointer(P,O,I,L,B,k)}function y(P,O,I,L){S();let B=L.attributes,k=I.getAttributes(),z=O.defaultAttributeValues;for(let Y in k){let W=k[Y];if(W.location>=0){let J=B[Y];if(J===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ut=J.normalized,ot=J.itemSize,Lt=t.get(J);if(Lt===void 0)continue;let q=Lt.buffer,ht=Lt.type,lt=Lt.bytesPerElement,Bt=ht===i.INT||ht===i.UNSIGNED_INT||J.gpuType===yl;if(J.isInterleavedBufferAttribute){let xt=J.data,ct=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ne=J.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)x(W.location+wt,xt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let wt=0;wt<W.locationSize;wt++)w(W.location+wt,ot/W.locationSize,ht,ut,ct*lt,(ne+ot/W.locationSize*wt)*lt,Bt)}else{if(J.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)x(W.location+xt,J.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xt=0;xt<W.locationSize;xt++)w(W.location+xt,ot/W.locationSize,ht,ut,ot*lt,ot/W.locationSize*xt*lt,Bt)}}else if(z!==void 0){let ut=z[Y];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(W.location,ut);break;case 3:i.vertexAttrib3fv(W.location,ut);break;case 4:i.vertexAttrib4fv(W.location,ut);break;default:i.vertexAttrib1fv(W.location,ut)}}}}_()}function A(){R();for(let P in n){let O=n[P];for(let I in O){let L=O[I];for(let B in L){let k=L[B];for(let z in k)u(k[z].object),delete k[z];delete L[B]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let I in O){let L=O[I];for(let B in L){let k=L[B];for(let z in k)u(k[z].object),delete k[z];delete L[B]}}delete n[P.id]}function h(P){for(let O in n){let I=n[O];for(let L in I){let B=I[L];if(B[P.id]===void 0)continue;let k=B[P.id];for(let z in k)u(k[z].object),delete k[z];delete B[P.id]}}}function v(P){for(let O in n){let I=n[O],L=P.isInstancedMesh===!0?P.id:0,B=I[L];if(B!==void 0){for(let k in B){let z=B[k];for(let Y in z)u(z[Y].object),delete z[Y];delete B[k]}delete I[L],Object.keys(I).length===0&&delete n[O]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:h,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function Px(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let d=0;d<u;d++)p+=c[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(h){return!(h!==fi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(h){let v=h===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Tn&&h!==An&&!v&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(he("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:M}}function Lx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ai,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){let g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,w=_*4,y=x.clippingState||null;l.value=y,y=u(g,p,w,d);for(let A=0;A!==w;++A)y[A]=e[A];x.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,d,g){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let x=d+S*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,y=d;w!==S;++w,y+=4)o.copy(f[w]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var cf=256,Dx=3,Nx=20,Cf=256,Pf=16,Fx=3,Ux=new U,Ox=new ae,Lr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Ox));let m=new Er(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=g,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cf,ic(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===as?this._setSize(t.image.length===0?cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ac(t,!1,!1),n=Math.log2(t)-Dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=zx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Cf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Bx(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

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
	`)}function zx(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function Hx(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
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
	`)}function kx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===Po||d===Io)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let S=new Ho(g.height);return S.fromEquirectangularTexture(i,p),t.set(p,S),p.addEventListener("dispose",c),a(S.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,g=d===Po||d===Io,S=d===Wi||d===as;if(g||S){let m=e.get(p),x=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new Lr(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let _=p.image;return g&&_&&_.height>0||S&&_&&l(_)?(n===null&&(n=new Lr(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,d){return d===Po?p.mapping=Wi:d===Io&&(p.mapping=as),p}function l(p){let d=0,g=6;for(let S=0;S<g;S++)p[S]!==void 0&&d++;return d===g}function c(p){let d=p.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(p){let d=p.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Gx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function u(g){let S=g.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function f(g){let S=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let _=S!==null?S.count:m.count-1,w=m.count>=65535?ao:oo,y=new w(Math.ceil(_/3)*6,1),A=y.array;if(S!==null){let h=S.array;x=S.version;for(let v=0,R=0;v<_;v+=3){let T=h[v+0],P=h[v+1],O=h[v+2];A[R++]=T,A[R++]=P,A[R++]=P,A[R++]=O,A[R++]=O,A[R++]=T}}else{x=m.version;for(let h=0,v=0;h<_;h+=3){let R=h+0,T=h+1,P=h+2;A[v++]=R,A[v++]=T,A[v++]=T,A[v++]=P,A[v++]=P,A[v++]=R}}y.version=x;let M=r.get(g);M&&t.remove(M),r.set(g,y)}function p(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:p,dispose:d}}function Wx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*o,d),e.update(p,n,d))}function u(f,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let S=0;for(let m=0;m<d;m++)S+=p[m];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let R=function(){h.dispose(),n.delete(a),a.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),S===!0&&(w=3);let y=a.attributes.position.count*w,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*A*4*f),h=new so(M,y,A,f);h.type=An,h.needsUpdate=!0;let v=w*4;for(let T=0;T<f;T++){let P=m[T],O=x[T],I=_[T],L=y*A*4*T;for(let B=0;B<P.count;B++){let k=B*v;d===!0&&(s.fromBufferAttribute(P,B),M[L+k+0]=s.x,M[L+k+1]=s.y,M[L+k+2]=s.z,M[L+k+3]=0),g===!0&&(s.fromBufferAttribute(O,B),M[L+k+4]=s.x,M[L+k+5]=s.y,M[L+k+6]=s.z,M[L+k+7]=0),S===!0&&(s.fromBufferAttribute(I,B),M[L+k+8]=s.x,M[L+k+9]=s.y,M[L+k+10]=s.z,M[L+k+11]=I.itemSize===4?s.w:1)}}p={count:f,texture:h,size:new dt(y,A)},n.set(a,p),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Yx(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return p}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Zx={[Eu]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Au]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function Jx(i,t,e,n,s,r){let o=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Oe;u.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new te([0,2,0,0,2,0],2));let f=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Gt(u,f),d=new Ds(-1,1,1,-1,0,1),g=null,S=null,m=!1,x,_=null,w=[],y=!1,A=performance.now();this.setSize=function(M,h){o.setSize(M,h),a!==null&&a.setSize(M,h),l!==null&&l.setSize(M,h);for(let v=0;v<w.length;v++){let R=w[v];R.setSize&&R.setSize(M,h)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let h=o.width,v=o.height;w.length>0&&a===null&&(a=new Dn(h,v,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(h,v,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Qn(h,v),r===!0&&(c.format=Ai,c.type=Os)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<w.length;T++){let P=w[T];P.setSize&&P.setSize(h,v),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,h){if(m||M.toneMapping===Ti&&w.length===0)return!1;if(_=h,h!==null){let v=h.width,R=h.height;(o.width!==v||o.height!==R)&&this.setSize(v,R)}return y===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Ti,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=x,m=!0;let h=performance.now(),v=(h-A)/1e3;A=h;let R=o,T=a;for(let P=0;P<w.length;P++){let O=w[P];O.enabled!==!1&&(O.render(M,T,R,v),O.needsSwap!==!1&&(R=T,T=T===a?l:a))}if(g!==M.outputColorSpace||S!==M.toneMapping){g=M.outputColorSpace,S=M.toneMapping,f.defines={},be.getTransfer(g)===Ne&&(f.defines.SRGB_TRANSFER="");let P=Zx[S];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(p,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var If=new Mn,Lf=new Qn(1,1),Df=new ho(1),Nf=new so,Ff=new gr,Uf=new uo,uf=[],hf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cc(i,t){let e=hf[t];e===void 0&&(e=new Int32Array(t),hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;pf.set(n),i.uniformMatrix2fv(this.addr,!1,pf),dn(e,n)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;ff.set(n),i.uniformMatrix3fv(this.addr,!1,ff),dn(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),dn(e,n)}}function iv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function uc(i){return i.version===0&&(i.compareFunction=ku,i.needsUpdate=!0),i}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(Lf):r=If,e.setTexture2D(t||r,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ff,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(Df):r=Uf,e.setTextureCube(t||r,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nf,s)}function mv(i){switch(i){case 5126:return $x;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(i,t){i.uniform1fv(this.addr,t)}function xv(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function vv(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function _v(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function yv(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mv(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sv(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bv(i,t){i.uniform1iv(this.addr,t)}function Ev(i,t){i.uniform2iv(this.addr,t)}function wv(i,t){i.uniform3iv(this.addr,t)}function Tv(i,t){i.uniform4iv(this.addr,t)}function Av(i,t){i.uniform1uiv(this.addr,t)}function Rv(i,t){i.uniform2uiv(this.addr,t)}function Cv(i,t){i.uniform3uiv(this.addr,t)}function Pv(i,t){i.uniform4uiv(this.addr,t)}function Iv(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uc(Lf):o=If;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Lv(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ff,r[o])}function Dv(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uc(Df):o=Uf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Nv(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nf,r[o])}function Fv(i){switch(i){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return Ev;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Nv}}var ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mv(e.type)}},Qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function mf(i,t){i.seq.push(t),i.map[t.id]=t}function Uv(i,t,e){let n=i.name,s=n.length;for(Ju.lastIndex=0;;){let r=Ju.exec(n),o=Ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mf(e,c===void 0?new ju(a,i,t):new Qu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new th(a),mf(e,f)),e=f}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Uv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ov=37297,Bv=0;function zv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xf=new fe;function Hv(i){be._getMatrix(xf,be.workingColorSpace,i);let t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(t),a)}else return r}function kv(i,t){let e=Hv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gv={[Eu]:"Linear",[wu]:"Reinhard",[Tu]:"Cineon",[Au]:"ACESFilmic",[Cu]:"AgX",[Pu]:"Neutral",[Ru]:"Custom"};function Vv(i,t){let e=Gv[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new U;function Wv(){be.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function qv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zo(i){return i!==""}function _f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(Zv,Jv)}function Jv(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eh(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(i){return i.replace($v,Kv)}function Kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jv={[Ns]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function Qv(i){return jv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t_={[as]:"ENVMAP_MODE_REFRACTION"};function e_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n_={[bu]:"ENVMAP_BLENDING_MULTIPLY",[Fd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function i_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n_[i.combine]||"ENVMAP_BLENDING_NONE"}function s_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=e_(e),f=i_(e),p=Xv(e),d=qv(r),g=s.createProgram(),S,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(zo).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(S=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?_e.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),Wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=eh(o),o=_f(o,e),o=yf(o,e),a=eh(a),a=_f(a,e),a=yf(a,e),o=Mf(o),a=Mf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===Rn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+S+o,w=x+m+a,y=gf(s,s.VERTEX_SHADER,_),A=gf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(A)||"",L=P.trim(),B=O.trim(),k=I.trim(),z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let W=vf(s,y,"vertex"),J=vf(s,A,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+W+`
`+J)}else L!==""?he("WebGLProgram: Program Info Log:",L):(B===""||k==="")&&(Y=!1);Y&&(T.diagnostics={runnable:z,programLog:L,vertexShader:{log:B,prefix:S},fragmentShader:{log:k,prefix:m}})}s.deleteShader(y),s.deleteShader(A),h=new Ir(s,g),v=Yv(s,g)}let h;this.getUniforms=function(){return h===void 0&&M(this),h};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Ov)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var r_=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ih(t),e.set(t,n)),n}},ih=class{constructor(t){this.id=r_++,this.code=t,this.usedTimes=0}};function o_(i){return i===ls||i===Uo||i===Oo}function a_(i,t,e,n,s,r){let o=new xr,a=new nh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(h){return l.add(h),h===0?"uv":`uv${h}`}function g(h,v,R,T,P,O){let I=T.fog,L=P.geometry,B=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?T.environment:null,k=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,z=t.get(h.envMap||B,k),Y=p[h.type],W=n.precision;h.precision!==null&&(W=n.getMaxPrecision(h.precision),W!==h.precision&&he("WebGLProgram.getParameters:",h.precision,"not supported, using",W,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ut=J!==void 0?J.length:0,ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let Lt,q,ht,lt;if(Y){let Ct=Ci[Y];Lt=Ct.vertexShader,q=Ct.fragmentShader}else{Lt=h.vertexShader,q=h.fragmentShader;let Ct=a.getVertexShaderStage(h),me=a.getFragmentShaderStage(h);a.update(h,Ct,me),ht=Ct.id,lt=me.id}let Bt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),ct=P.isInstancedMesh===!0,ne=P.isBatchedMesh===!0,wt=!!h.map,Ht=!!h.matcap,ce=!!z,nt=ce&&z.isPMREMTexture===!0,rt=!!h.aoMap,at=!!h.lightMap,_t=!!h.bumpMap&&h.wireframe===!1,vt=!!h.normalMap,Xt=!!h.displacementMap,zt=!!h.emissiveMap,ie=!!h.metalnessMap,Kt=!!h.roughnessMap,se=h.anisotropy>0,F=h.clearcoat>0,ge=h.diffuseRoughness>0,ue=h.dispersion>0,Me=h.retroreflectivity>0,yt=h.iridescence>0,Te=h.sheen>0,Zt=h.transmission>0,ee=se&&!!h.anisotropyMap,C=F&&!!h.clearcoatMap,E=F&&!!h.clearcoatNormalMap,X=F&&!!h.clearcoatRoughnessMap,mt=ge&&!!h.diffuseRoughnessMap,it=yt&&!!h.iridescenceMap,Tt=yt&&!!h.iridescenceThicknessMap,Rt=Te&&!!h.sheenColorMap,tt=Te&&!!h.sheenRoughnessMap,et=!!h.specularMap,bt=!!h.specularColorMap,$=!!h.specularIntensityMap,D=Zt&&!!h.transmissionMap,j=Zt&&!!h.thicknessMap,ft=!!h.gradientMap,Mt=!!h.alphaMap,It=h.alphaTest>0,Dt=!!h.alphaHash,re=!!h.extensions,pt=Ti;h.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let pe=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ft={shaderID:Y,shaderType:h.type,shaderName:h.name,vertexShader:Lt,fragmentShader:q,defines:h.defines,customVertexShaderID:ht,customFragmentShaderID:lt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:W,batching:ne,batchingColor:ne&&P._colorsTexture!==null,instancing:ct,instancingColor:ct&&P.instanceColor!==null,instancingMorph:ct&&P.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:wt,matcap:Ht,envMap:ce,envMapMode:ce&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?pe.length-1:null,envMapSize:nt?pe[0].width:null,aoMap:rt,lightMap:at,bumpMap:_t,normalMap:vt,displacementMap:Xt,emissiveMap:zt,normalMapObjectSpace:vt&&h.normalMapType===zd,normalMapTangentSpace:vt&&h.normalMapType===nc,packedNormalMap:vt&&h.normalMapType===nc&&o_(h.normalMap.format),metalnessMap:ie,roughnessMap:Kt,anisotropy:se,anisotropyMap:ee,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:ge,diffuseRoughnessMap:mt,dispersion:ue,retroreflection:Me,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:Tt,sheen:Te,sheenColorMap:Rt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:bt,specularIntensityMap:$,transmission:Zt,transmissionMap:D,thicknessMap:j,gradientMap:ft,opaque:h.transparent===!1&&h.blending===Tr&&h.alphaToCoverage===!1,alphaMap:Mt,alphaTest:It,alphaHash:Dt,combine:h.combine,mapUv:wt&&d(h.map.channel),aoMapUv:rt&&d(h.aoMap.channel),lightMapUv:at&&d(h.lightMap.channel),bumpMapUv:_t&&d(h.bumpMap.channel),normalMapUv:vt&&d(h.normalMap.channel),displacementMapUv:Xt&&d(h.displacementMap.channel),emissiveMapUv:zt&&d(h.emissiveMap.channel),metalnessMapUv:ie&&d(h.metalnessMap.channel),roughnessMapUv:Kt&&d(h.roughnessMap.channel),anisotropyMapUv:ee&&d(h.anisotropyMap.channel),clearcoatMapUv:C&&d(h.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(h.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(h.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(h.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(h.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(h.sheenRoughnessMap.channel),specularMapUv:et&&d(h.specularMap.channel),specularColorMapUv:bt&&d(h.specularColorMap.channel),specularIntensityMapUv:$&&d(h.specularIntensityMap.channel),transmissionMapUv:D&&d(h.transmissionMap.channel),thicknessMapUv:j&&d(h.thicknessMap.channel),alphaMapUv:Mt&&d(h.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||se),vertexNormals:!!L.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(wt||Mt),fog:!!I,useFog:h.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ot,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:wt&&h.map.isVideoTexture===!0&&be.getTransfer(h.map.colorSpace)===Ne,decodeVideoTextureEmissive:zt&&h.emissiveMap.isVideoTexture===!0&&be.getTransfer(h.emissiveMap.colorSpace)===Ne,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===$e,flipSided:h.side===xn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:re&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&h.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function S(h){let v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(let R in h.defines)v.push(R),v.push(h.defines[R]);return h.isRawShaderMaterial===!1&&(m(v,h),x(v,h)),v.push(h.customProgramCacheKey),v.join()}function m(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapPMREM),h.push(v.envMapMaxLod),h.push(v.envMapSize),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.diffuseRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.numSunLights),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numSunLightShadows),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbeGrids),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function x(h,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function _(h){let v=p[h.type],R;if(v){let T=Ci[v];R=nf.clone(T.uniforms)}else R=h.uniforms;return R}function w(h,v){let R=u.get(v);return R!==void 0?++R.usedTimes:(R=new s_(i,v,h,s),c.push(R),u.set(v,R)),R}function y(h){if(--h.usedTimes===0){let v=c.indexOf(h);c[v]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function A(h){a.remove(h)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function l_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ef(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,g,S,m,x){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:d,material:g,materialVariant:o(p),groupOrder:S,renderOrder:p.renderOrder,z:m,group:x},i[t]=_):(_.id=p.id,_.object=p,_.geometry=d,_.material=g,_.materialVariant=o(p),_.groupOrder=S,_.renderOrder=p.renderOrder,_.z=m,_.group=x),t++,_}function l(p,d,g,S,m,x,_){_.reversedDepth===!0&&(m=-m);let w=a(p,d,g,S,m,x);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(p,d,g,S,m,x){let _=a(p,d,g,S,m,x);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function u(p,d){e.length>1&&e.sort(p||c_),n.length>1&&n.sort(d||bf),s.length>1&&s.sort(d||bf)}function f(){for(let p=t,d=i.length;p<d;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function u_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ef,i.set(n,[o])):s>=r.length?(o=new Ef,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function h_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new ae};break;case"SpotLight":e={position:new U,direction:new U,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var f_=0;function p_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m_(i){let t=new h_,e=d_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ee,o=new Ee;function a(c){let u=0,f=0,p=0,d=0,g=0,S=0,m=0,x=0,_=0,w=0,y=0,A=0,M=0,h=0,v=0,R=0;c.sort(p_);for(let P=0,O=c.length;P<O;P++){let I=c[P],L=I.color,B=I.intensity,k=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ls?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=L.r*B,f+=L.g*B,p+=L.b*B;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=z;let ut=W.getViewportCount();for(let ot=0;ot<ut;ot++)n.sunShadowMatrix[S+ot]=W.getMatrix(ot),n.sunShadowCascade[S+ot]=W._cascadeData[ot];S+=ut,g++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=Y,m++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(L).multiplyScalar(B),Y.distance=k,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[_]=Y;let W=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,W.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=z,h++}_++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(L).multiplyScalar(B),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=Y,w++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let W=I.shadow,J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=I.shadow.matrix,M++}n.point[x]=Y,x++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(B),Y.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[y]=Y,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==x||T.spotLength!==_||T.rectAreaLength!==w||T.hemiLength!==y||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==M||T.numSpotShadows!==h||T.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=x,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,T.sunLength=d,T.directionalLength=m,T.pointLength=x,T.spotLength=_,T.rectAreaLength=w,T.hemiLength=y,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=M,T.numSpotShadows=h,T.numSpotMaps=v,n.version=f_++)}function l(c,u){let f=0,p=0,d=0,g=0,S=0,m=0,x=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let A=n.directional[p];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),p++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),g++}else if(y.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function wf(i){let t=new m_(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wf(i),t.set(s,[a])):r>=o.length?(a=new wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`,__=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],y_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Tf=new Ee,Bo=new U,$u=new U;function M_(i,t,e){let n=new ts,s=new dt,r=new dt,o=new Fe,a=new sl,l=new rl,c={},u=e.maxTextureSize,f={[os]:xn,[xn]:os,[$e]:$e},p=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:x_,fragmentShader:v_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Gt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let x=this.type;this.render=function(M,h,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===vd&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Fs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=x!==this.type;I&&h.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=M.length;L<B;L++){let k=M[L],z=k.shadow;if(z===void 0){he("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===wr){if(k.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Dn(s.x,s.y,{format:ls,type:Yn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new Qn(s.x,s.y,An),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Si,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xe,z.map.depthTexture.magFilter=Xe}else k.isPointLight?(z.map=new Ho(s.x),z.map.depthTexture=new ho(s.x,di)):(z.map=new Dn(s.x,s.y),z.map.depthTexture=new Qn(s.x,s.y,di)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Si,this.type===Ns?(z.map.depthTexture.compareFunction=W?Hu:zu,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xe,z.map.depthTexture.magFilter=Xe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,v);let ut=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let ot=0;ot<J;ot++){let Lt=z.getCamera(ot);if(k.isPointLight){let q=z.camera,ht=z.matrix,lt=k.distance||q.far;lt!==q.far&&(q.far=lt,q.updateProjectionMatrix()),Bo.setFromMatrixPosition(k.matrixWorld),q.position.copy(Bo),$u.copy(q.position),$u.add(__[ot]),q.up.copy(y_[ot]),q.lookAt($u),q.updateMatrixWorld(),ht.makeTranslation(-Bo.x,-Bo.y,-Bo.z),Tf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Tf,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(ot);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(o)}n=z.getFrustum(ot),y(h,v,Lt,k,ut,this.type)}z.isPointLightShadow!==!0&&this.type===wr&&_(z,v),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,P)};function _(M,h){let v=t.update(S);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Dn(s.x,s.y,{format:ls,type:Yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(h,null,v,p,S,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(h,null,v,d,S,null)}function w(M,h,v,R){let T=null,P=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)T=P;else if(T=v.isPointLight===!0?l:a,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let O=T.uuid,I=h.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let B=L[I];B===void 0&&(B=T.clone(),L[I]=B,h.addEventListener("dispose",A)),T=B}if(T.visible=h.visible,T.wireframe=h.wireframe,R===wr?T.side=h.shadowSide!==null?h.shadowSide:h.side:T.side=h.shadowSide!==null?h.shadowSide:f[h.side],T.alphaMap=h.alphaMap,T.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,T.map=h.map,T.clipShadows=h.clipShadows,T.clippingPlanes=h.clippingPlanes,T.clipIntersection=h.clipIntersection,T.displacementMap=h.displacementMap,T.displacementScale=h.displacementScale,T.displacementBias=h.displacementBias,T.wireframeLinewidth=h.wireframeLinewidth,T.linewidth=h.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=v}return T}function y(M,h,v,R,T,P){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===wr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let L=t.update(M),B=M.material;if(Array.isArray(B)){let k=L.groups;for(let z=0,Y=k.length;z<Y;z++){let W=k[z],J=B[W.materialIndex];if(J&&J.visible){let ut=w(M,J,R,P);M.onBeforeShadow(i,M,h,v,L,ut,W),i.renderBufferDirect(v,null,L,ut,M,W),M.onAfterShadow(i,M,h,v,L,ut,W)}}}else if(B.visible){let k=w(M,B,R,P);M.onBeforeShadow(i,M,h,v,L,k,null),i.renderBufferDirect(v,null,L,k,M,null),M.onAfterShadow(i,M,h,v,L,k,null)}}let I=M.children;for(let L=0,B=I.length;L<B;L++)y(I[L],h,v,R,T,P)}function A(M){M.target.removeEventListener("dispose",A);for(let v in c){let R=c[v],T=M.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function S_(i,t){function e(){let D=!1,j=new Fe,ft=null,Mt=new Fe(0,0,0,0);return{setMask:function(It){ft!==It&&!D&&(i.colorMask(It,It,It,It),ft=It)},setLocked:function(It){D=It},setClear:function(It,Dt,re,pt,pe){pe===!0&&(It*=pt,Dt*=pt,re*=pt),j.set(It,Dt,re,pt),Mt.equals(j)===!1&&(i.clearColor(It,Dt,re,pt),Mt.copy(j))},reset:function(){D=!1,ft=null,Mt.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,ft=null,Mt=null,It=null;return{setReversed:function(Dt){if(j!==Dt){let re=t.get("EXT_clip_control");Dt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),j=Dt;let pt=It;It=null,this.setClear(pt)}},getReversed:function(){return j},setTest:function(Dt){Dt?xt(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Dt){ft!==Dt&&!D&&(i.depthMask(Dt),ft=Dt)},setFunc:function(Dt){if(j&&(Dt=$d[Dt]),Mt!==Dt){switch(Dt){case Ua:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Dt}},setLocked:function(Dt){D=Dt},setClear:function(Dt){It!==Dt&&(It=Dt,j&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){D=!1,ft=null,Mt=null,It=null,j=!1}}}function s(){let D=!1,j=null,ft=null,Mt=null,It=null,Dt=null,re=null,pt=null,pe=null;return{setTest:function(Ft){D||(Ft?xt(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Ft){j!==Ft&&!D&&(i.stencilMask(Ft),j=Ft)},setFunc:function(Ft,Ct,me){(ft!==Ft||Mt!==Ct||It!==me)&&(i.stencilFunc(Ft,Ct,me),ft=Ft,Mt=Ct,It=me)},setOp:function(Ft,Ct,me){(Dt!==Ft||re!==Ct||pt!==me)&&(i.stencilOp(Ft,Ct,me),Dt=Ft,re=Ct,pt=me)},setLocked:function(Ft){D=Ft},setClear:function(Ft){pe!==Ft&&(i.clearStencil(Ft),pe=Ft)},reset:function(){D=!1,j=null,ft=null,Mt=null,It=null,Dt=null,re=null,pt=null,pe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},f={},p={},d=new WeakMap,g=[],S=null,m=!1,x=null,_=null,w=null,y=null,A=null,M=null,h=null,v=new ae(0,0,0),R=0,T=!1,P=null,O=null,I=null,L=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Y>=2);let J=null,ut={},ot=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),q=new Fe().fromArray(ot),ht=new Fe().fromArray(Lt);function lt(D,j,ft,Mt){let It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(D,Dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<ft;re++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(j+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}let Bt={};Bt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(hr),vt(!1),Xt(_u),xt(i.CULL_FACE),at(Fs);function xt(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ct(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ne(D,j){return D===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===j&&p[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),p[i.DRAW_FRAMEBUFFER]=j,p[i.READ_FRAMEBUFFER]=j,!0):p[D]===j?!1:(i.bindFramebuffer(D,j),p[D]=j,!0)}function wt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),p[D]||null}function Ht(D,j){let ft=g,Mt=!1;if(D){ft=d.get(j),ft===void 0&&(ft=[],d.set(j,ft));let It=D.textures;if(ft.length!==It.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,re=It.length;Dt<re;Dt++)ft[Dt]=i.COLOR_ATTACHMENT0+Dt;ft.length=It.length,Mt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ft)}function ce(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let nt={[Us]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};nt[Md]=i.MIN,nt[Sd]=i.MAX;let rt={[bd]:i.ZERO,[vl]:i.ONE,[Ed]:i.SRC_COLOR,[Su]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Td]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function at(D,j,ft,Mt,It,Dt,re,pt,pe,Ft){if(D===Fs){m===!0&&(ct(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),D!==xl){if(D!==x||Ft!==T){if((_!==Us||A!==Us)&&(i.blendEquation(i.FUNC_ADD),_=Us,A=Us),Ft)switch(D){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yu:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",D);break}w=null,y=null,M=null,h=null,v.set(0,0,0),R=0,x=D,T=Ft}return}It=It||j,Dt=Dt||ft,re=re||Mt,(j!==_||It!==A)&&(i.blendEquationSeparate(nt[j],nt[It]),_=j,A=It),(ft!==w||Mt!==y||Dt!==M||re!==h)&&(i.blendFuncSeparate(rt[ft],rt[Mt],rt[Dt],rt[re]),w=ft,y=Mt,M=Dt,h=re),(pt.equals(v)===!1||pe!==R)&&(i.blendColor(pt.r,pt.g,pt.b,pe),v.copy(pt),R=pe),x=D,T=!1}function _t(D,j){D.side===$e?ct(i.CULL_FACE):xt(i.CULL_FACE);let ft=D.side===xn;j&&(ft=!ft),vt(ft),D.blending===Tr&&D.transparent===!1?at(Fs):at(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Mt=D.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function Xt(D){D!==gd?(xt(i.CULL_FACE),D!==O&&(D===_u?i.cullFace(i.BACK):D===xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),O=D}function zt(D){D!==I&&(z&&i.lineWidth(D),I=D)}function ie(D,j,ft){D?(xt(i.POLYGON_OFFSET_FILL),(L!==j||B!==ft)&&(L=j,B=ft,o.getReversed()&&(j=-j,ft=-ft),i.polygonOffset(j,ft))):ct(i.POLYGON_OFFSET_FILL)}function Kt(D){D?xt(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function se(D){D===void 0&&(D=i.TEXTURE0+k-1),J!==D&&(i.activeTexture(D),J=D)}function F(D,j,ft){ft===void 0&&(J===null?ft=i.TEXTURE0+k-1:ft=J);let Mt=ut[ft];Mt===void 0&&(Mt={type:void 0,texture:void 0},ut[ft]=Mt),(Mt.type!==D||Mt.texture!==j)&&(J!==ft&&(i.activeTexture(ft),J=ft),i.bindTexture(D,j||Bt[D]),Mt.type=D,Mt.texture=j)}function ge(){let D=ut[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function yt(){try{i.texSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function Te(){try{i.texSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function X(){try{i.texImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function mt(){try{i.texImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function it(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function Tt(D,j){f[D]!==j&&(i.pixelStorei(D,j),f[D]=j)}function Rt(D){q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function tt(D){ht.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ht.copy(D))}function et(D,j){let ft=c.get(j);ft===void 0&&(ft=new WeakMap,c.set(j,ft));let Mt=ft.get(D);Mt===void 0&&(Mt=i.getUniformBlockIndex(j,D.name),i.uniformBlockBinding(j,Mt,Mt),ft.set(D,Mt))}function bt(D,j,ft){let It=c.get(j).get(D);l[It]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,ft),l[It]=ft)}function $(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,ut={},p={},l={},d=new WeakMap,g=[],S=null,m=!1,x=null,_=null,w=null,y=null,A=null,M=null,h=null,v=new ae(0,0,0),R=0,T=!1,P=null,O=null,I=null,L=null,B=null,q.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:ct,bindFramebuffer:ne,getBoundFramebuffer:wt,drawBuffers:Ht,useProgram:ce,setBlending:at,setMaterial:_t,setFlipSided:vt,setCullFace:Xt,setLineWidth:zt,setPolygonOffset:ie,setScissorTest:Kt,activeTexture:se,bindTexture:F,unbindTexture:ge,compressedTexImage2D:ue,compressedTexImage3D:Me,texImage2D:X,texImage3D:mt,pixelStorei:Tt,getParameter:it,updateUBOMapping:et,uniformBlockBinding:bt,texStorage2D:C,texStorage3D:E,texSubImage2D:yt,texSubImage3D:Te,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ee,scissor:Rt,viewport:tt,reset:$}}function b_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,f=new Set,p,d=new WeakMap,g=new Set,S=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,E){return m?new OffscreenCanvas(C,E):fr("canvas")}function _(C,E,X){let mt=1,it=ee(C);if((it.width>X||it.height>X)&&(mt=X/Math.max(it.width,it.height)),mt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Tt=Math.floor(mt*it.width),Rt=Math.floor(mt*it.height);p===void 0&&(p=x(Tt,Rt));let tt=E?x(Tt,Rt):p;return tt.width=Tt,tt.height=Rt,tt.getContext("2d").drawImage(C,0,0,Tt,Rt),he("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Tt+"x"+Rt+")."),tt}else return"data"in C&&he("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function w(C){return C.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,X,mt,it,Tt=!1){if(C!==null){if(i[C]!==void 0)return i[C];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Rt;mt&&(Rt=t.get("EXT_texture_norm16"),Rt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&(X===i.FLOAT&&(tt=i.R32F),X===i.HALF_FLOAT&&(tt=i.R16F),X===i.UNSIGNED_BYTE&&(tt=i.R8),X===i.UNSIGNED_SHORT&&Rt&&(tt=Rt.R16_EXT),X===i.SHORT&&Rt&&(tt=Rt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.R8UI),X===i.UNSIGNED_SHORT&&(tt=i.R16UI),X===i.UNSIGNED_INT&&(tt=i.R32UI),X===i.BYTE&&(tt=i.R8I),X===i.SHORT&&(tt=i.R16I),X===i.INT&&(tt=i.R32I)),E===i.RG&&(X===i.FLOAT&&(tt=i.RG32F),X===i.HALF_FLOAT&&(tt=i.RG16F),X===i.UNSIGNED_BYTE&&(tt=i.RG8),X===i.UNSIGNED_SHORT&&Rt&&(tt=Rt.RG16_EXT),X===i.SHORT&&Rt&&(tt=Rt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RG8UI),X===i.UNSIGNED_SHORT&&(tt=i.RG16UI),X===i.UNSIGNED_INT&&(tt=i.RG32UI),X===i.BYTE&&(tt=i.RG8I),X===i.SHORT&&(tt=i.RG16I),X===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),X===i.UNSIGNED_INT&&(tt=i.RGB32UI),X===i.BYTE&&(tt=i.RGB8I),X===i.SHORT&&(tt=i.RGB16I),X===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),X===i.UNSIGNED_INT&&(tt=i.RGBA32UI),X===i.BYTE&&(tt=i.RGBA8I),X===i.SHORT&&(tt=i.RGBA16I),X===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&Rt&&(tt=Rt.RGB16_EXT),X===i.SHORT&&Rt&&(tt=Rt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let et=Tt?io:be.getTransfer(it);X===i.FLOAT&&(tt=i.RGBA32F),X===i.HALF_FLOAT&&(tt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(tt=et===Ne?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Rt&&(tt=Rt.RGBA16_EXT),X===i.SHORT&&Rt&&(tt=Rt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function h(C,E){let X;return C?E===null||E===di||E===Os?X=i.DEPTH24_STENCIL8:E===An?X=i.DEPTH32F_STENCIL8:E===Rr&&(X=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===di||E===Os?X=i.DEPTH_COMPONENT24:E===An?X=i.DEPTH_COMPONENT32F:E===Rr&&(X=i.DEPTH_COMPONENT16),X}function v(C,E){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xe&&C.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,g.add(E),S.register(C,E,E)}function T(C){let E=n.get(C).__ref;E!==void 0&&(g.delete(E),S.unregister(E))}function P(C){I(C.target)}function O(C){L(C.target)}function I(C){C.removeEventListener("dispose",P),T(C),k(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",O),T(C),Y(C)}function B(){for(let C of g){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):I(E))}g.clear(),f.clear()}function k(C){let E=n.get(C);if(E.__webglInit===void 0)return;let X=C.source,mt=d.get(X);if(mt){let it=mt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(C),Object.keys(mt).length===0&&d.delete(X)}n.remove(C)}function z(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let X=C.source,mt=d.get(X);delete mt[E.__cacheKey],o.memory.textures--}function Y(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&I(X),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let Tt=0;Tt<E.__webglFramebuffer[it].length;Tt++)i.deleteFramebuffer(E.__webglFramebuffer[it][Tt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let mt=C.textures;for(let it=0,Tt=mt.length;it<Tt;it++){let Rt=n.get(mt[it]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(mt[it])}n.remove(C)}let W=0;function J(){W=0}function ut(){return W}function ot(C){W=C}function Lt(){let C=W;return C>=s.maxTextures&&he("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function q(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ht(C,E){let X=n.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let mt=C.image;if(mt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{at(X,C,E);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function lt(C,E){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){at(X,C,E);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function Bt(C,E){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){at(X,C,E);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function xt(C,E){let X=n.get(C);if(C.version>0&&X.__version!==C.version){_t(X,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let ct={[jn]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},ne={[Xe]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[Lu]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Od]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},wt={[kd]:i.NEVER,[ku]:i.ALWAYS,[Gd]:i.LESS,[zu]:i.LEQUAL,[Vd]:i.EQUAL,[Hu]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function Ht(C,E){let X=E.magFilter,mt=E.minFilter;if(E.type===An&&E.format!==Si&&E.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((X!==Xe||mt!==Xe&&mt!==_l)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Xe,mt=mt!==Xe&&mt!==cn&&E.mipmaps.length>0?_l:Xe),i.texParameteri(C,i.TEXTURE_WRAP_S,ct[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ct[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ct[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ne[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ne[mt]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xe||E.minFilter!==Lu&&E.minFilter!==hi||E.type===An&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(C,E){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let mt=E.source,it=d.get(mt);it===void 0&&(it={},d.set(mt,it));let Tt=q(E);if(Tt!==C.__cacheKey){it[Tt]===void 0&&(it[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[Tt].usedTimes++;let Rt=it[C.__cacheKey];Rt!==void 0&&(it[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&z(E)),C.__cacheKey=Tt,C.__webglTexture=it[Tt].texture}return X}function nt(C,E,X){return Math.floor(Math.floor(C/X)/E)}function rt(C,E,X,mt){let Tt=C.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,mt,E.data);else{Tt.sort(($,D)=>$.start-D.start);let Rt=0;for(let $=1;$<Tt.length;$++){let D=Tt[Rt],j=Tt[$],ft=D.start+D.count,Mt=nt(j.start,E.width,4),It=nt(D.start,E.width,4);j.start<=ft+1&&Mt===It&&nt(j.start+j.count-1,E.width,4)===Mt?D.count=Math.max(D.count,j.start+j.count-D.start):(++Rt,Tt[Rt]=j)}Tt.length=Rt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let $=0,D=Tt.length;$<D;$++){let j=Tt[$],ft=Math.floor(j.start/4),Mt=Math.ceil(j.count/4),It=ft%E.width,Dt=Math.floor(ft/E.width),re=Mt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,It,Dt,re,pt,X,mt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function at(C,E,X){let mt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=i.TEXTURE_3D);let it=ce(C,E),Tt=E.source;e.bindTexture(mt,C.__webglTexture,i.TEXTURE0+X);let Rt=n.get(Tt);if(Tt.version!==Rt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let pt=be.getPrimaries(be.workingColorSpace),pe=E.colorSpace===Xi?null:be.getPrimaries(E.colorSpace),Ft=E.colorSpace===Xi||pt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=_(E.image,!1,s.maxTextureSize);et=Zt(E,et);let bt=r.convert(E.format,E.colorSpace),$=r.convert(E.type),D=M(E.internalFormat,bt,$,E.normalized,E.colorSpace,E.isVideoTexture);Ht(mt,E);let j,ft=E.mipmaps,Mt=E.isVideoTexture!==!0,It=Rt.__version===void 0||it===!0,Dt=Tt.dataReady,re=v(E,et);if(E.isDepthTexture)D=h(E.format===Ai,E.type),It&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,D,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,bt,$,null));else if(E.isDataTexture)if(ft.length>0){Mt&&It&&e.texStorage2D(i.TEXTURE_2D,re,D,ft[0].width,ft[0].height);for(let pt=0,pe=ft.length;pt<pe;pt++)j=ft[pt],Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,j.width,j.height,bt,$,j.data):e.texImage2D(i.TEXTURE_2D,pt,D,j.width,j.height,0,bt,$,j.data);E.generateMipmaps=!1}else Mt?(It&&e.texStorage2D(i.TEXTURE_2D,re,D,et.width,et.height),Dt&&rt(E,et,bt,$)):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,bt,$,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Mt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,D,ft[0].width,ft[0].height,et.depth);for(let pt=0,pe=ft.length;pt<pe;pt++)if(j=ft[pt],E.format!==fi)if(bt!==null)if(Mt){if(Dt)if(E.layerUpdates.size>0){let Ft=Zu(j.width,j.height,E.format,E.type);for(let Ct of E.layerUpdates){let me=j.data.subarray(Ct*Ft/j.data.BYTES_PER_ELEMENT,(Ct+1)*Ft/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ct,j.width,j.height,1,bt,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,j.width,j.height,et.depth,bt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,D,j.width,j.height,et.depth,0,j.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,j.width,j.height,et.depth,bt,$,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,D,j.width,j.height,et.depth,0,bt,$,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Mt&&It&&e.texStorage2D(i.TEXTURE_2D,re,D,ft[0].width,ft[0].height);for(let pt=0,pe=ft.length;pt<pe;pt++)j=ft[pt],E.format!==fi?bt!==null?Mt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,j.width,j.height,bt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,D,j.width,j.height,0,j.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,j.width,j.height,bt,$,j.data):e.texImage2D(i.TEXTURE_2D,pt,D,j.width,j.height,0,bt,$,j.data)}else if(E.isDataArrayTexture)if(Mt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,D,et.width,et.height,et.depth),Dt)if(E.layerUpdates.size>0){let pt=Zu(et.width,et.height,E.format,E.type);for(let pe of E.layerUpdates){let Ft=et.data.subarray(pe*pt/et.data.BYTES_PER_ELEMENT,(pe+1)*pt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,et.width,et.height,1,bt,$,Ft)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,bt,$,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,et.width,et.height,et.depth,0,bt,$,et.data);else if(E.isData3DTexture)Mt?(It&&e.texStorage3D(i.TEXTURE_3D,re,D,et.width,et.height,et.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,bt,$,et.data)):e.texImage3D(i.TEXTURE_3D,0,D,et.width,et.height,et.depth,0,bt,$,et.data);else if(E.isFramebufferTexture){if(It)if(Mt)e.texStorage2D(i.TEXTURE_2D,re,D,et.width,et.height);else{let pt=et.width,pe=et.height;for(let Ft=0;Ft<re;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,D,pt,pe,0,bt,$,null),pt>>=1,pe>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==pt){pt.appendChild(et),f.add(E),pt.onpaint=me=>{let nn=me.changedElements;for(let Pn of f)nn.includes(Pn.image)&&(Pn.needsUpdate=!0)},pt.requestPaint();return}let pe;try{pe=pt.getElementImageDefaultSize(et)}catch(me){if(me.name!=="InvalidStateError")throw me;pt.requestPaint();return}let Ft=Math.ceil(pe.width),Ct=Math.ceil(pe.height);if(Ft===0||Ct===0)return;(It||C.__width!==Ft||C.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ft,C.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Ft,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(Mt&&It){let pt=ee(ft[0]);e.texStorage2D(i.TEXTURE_2D,re,D,pt.width,pt.height)}for(let pt=0,pe=ft.length;pt<pe;pt++)j=ft[pt],Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,bt,$,j):e.texImage2D(i.TEXTURE_2D,pt,D,bt,$,j);E.generateMipmaps=!1}else if(Mt){if(It){let pt=ee(et);e.texStorage2D(i.TEXTURE_2D,re,D,pt.width,pt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,$,et)}else e.texImage2D(i.TEXTURE_2D,0,D,bt,$,et);w(E)&&E.mipmapsAutoUpdate===!0&&y(mt),Rt.__version=Tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function _t(C,E,X){if(E.image.length!==6)return;let mt=ce(C,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let Tt=n.get(it);if(it.version!==Tt.__version||mt===!0){e.activeTexture(i.TEXTURE0+X);let Rt=be.getPrimaries(be.workingColorSpace),tt=E.colorSpace===Xi?null:be.getPrimaries(E.colorSpace),et=E.colorSpace===Xi||Rt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let bt=E.isCompressedTexture||E.image[0].isCompressedTexture,$=E.image[0]&&E.image[0].isDataTexture,D=[];for(let Ct=0;Ct<6;Ct++)!bt&&!$?D[Ct]=_(E.image[Ct],!0,s.maxCubemapSize):D[Ct]=$?E.image[Ct].image:E.image[Ct],D[Ct]=Zt(E,D[Ct]);let j=D[0],ft=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),It=M(E.internalFormat,ft,Mt,E.normalized,E.colorSpace),Dt=E.isVideoTexture!==!0,re=Tt.__version===void 0||mt===!0,pt=it.dataReady,pe=v(E,j);Ht(i.TEXTURE_CUBE_MAP,E);let Ft;if(E.isDepthTexture){if(It=h(E.format===Ai,E.type),re)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,It,j.width,j.height,0,ft,Mt,null)}else if(bt){Dt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,It,j.width,j.height);for(let Ct=0;Ct<6;Ct++){Ft=D[Ct].mipmaps;for(let me=0;me<Ft.length;me++){let nn=Ft[me];E.format!==fi?ft!==null?Dt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me,0,0,nn.width,nn.height,ft,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me,It,nn.width,nn.height,0,nn.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me,0,0,nn.width,nn.height,ft,Mt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me,It,nn.width,nn.height,0,ft,Mt,nn.data)}}}else{if(Ft=E.mipmaps,Dt&&re){Ft.length>0&&pe++;let Ct=ee(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,It,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if($){Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,D[Ct].width,D[Ct].height,ft,Mt,D[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,It,D[Ct].width,D[Ct].height,0,ft,Mt,D[Ct].data);for(let me=0;me<Ft.length;me++){let Pn=Ft[me].image[Ct].image;Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me+1,0,0,Pn.width,Pn.height,ft,Mt,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me+1,It,Pn.width,Pn.height,0,ft,Mt,Pn.data)}}else{Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ft,Mt,D[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,It,ft,Mt,D[Ct]);for(let me=0;me<Ft.length;me++){let nn=Ft[me];Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me+1,0,0,ft,Mt,nn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,me+1,It,ft,Mt,nn.image[Ct])}}}w(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Tt.__version=it.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function vt(C,E,X,mt,it,Tt){let Rt=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),et=M(X.internalFormat,Rt,tt,X.normalized,X.colorSpace),bt=n.get(E),$=n.get(X);if($.__renderTarget=E,!bt.__hasExternalTextures){let D=Math.max(1,E.width>>Tt),j=Math.max(1,E.height>>Tt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Tt,et,D,j,E.depth,0,Rt,tt,null):e.texImage2D(it,Tt,et,D,j,0,Rt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,it,$.__webglTexture,0,Me(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,it,$.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(C,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let mt=E.depthTexture,it=mt&&mt.isDepthTexture?mt.type:null,Tt=h(E.stencilBuffer,it),Rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(E),Tt,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(E),Tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,C)}else{let mt=E.textures;for(let it=0;it<mt.length;it++){let Tt=mt[it],Rt=r.convert(Tt.format,Tt.colorSpace),tt=r.convert(Tt.type),et=M(Tt.internalFormat,Rt,tt,Tt.normalized,Tt.colorSpace);yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(E),et,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(C,E,X){let mt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let Tt=mt?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||Tt.width!==E.width||Tt.height!==E.height)&&(Tt.width=E.width,Tt.height=E.height,E.depthTexture.needsUpdate=!0),mt?xt(E.depthTexture,0):ht(E.depthTexture,0);let Rt=it.__webglTexture,tt=Me(E),et=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,bt=E.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Si)yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,Rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,Rt,0);else if(E.depthTexture.format===Ai)yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,Rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(C){let E=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let mt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",it)};mt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=mt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let mt=0;mt<6;mt++)zt(E.__webglFramebuffer[mt],C,mt);else C.texture.mipmaps.length>0?zt(E.__webglFramebuffer[0],C,0):zt(E.__webglFramebuffer,C,0);else if(X){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=i.createRenderbuffer(),Xt(E.__webglDepthbuffer[mt],C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Tt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Xt(E.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(C,E,X){let mt=n.get(C);E!==void 0&&vt(mt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ie(C)}function se(C){let E=C.texture,X=n.get(C),mt=n.get(E);C.addEventListener("dispose",O),R(C);let it=C.textures,Tt=C.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=E.version,o.memory.textures++),Tt){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)X.__webglFramebuffer[tt][et]=i.createFramebuffer()}else X.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)X.__webglFramebuffer[tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let tt=0,et=it.length;tt<et;tt++){let bt=n.get(it[tt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];X.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let bt=r.convert(et.format,et.colorSpace),$=r.convert(et.type),D=M(et.internalFormat,bt,$,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),j=Me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)vt(X.__webglFramebuffer[tt][et],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else vt(X.__webglFramebuffer[tt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let tt=0,et=it.length;tt<et;tt++){let bt=it[tt],$=n.get(bt),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,$.__webglTexture),Ht(D,bt),vt(X.__webglFramebuffer,C,bt,i.COLOR_ATTACHMENT0+tt,D,0),w(bt)&&y(D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,mt.__webglTexture),Ht(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)vt(X.__webglFramebuffer[et],C,E,i.COLOR_ATTACHMENT0,tt,et);else vt(X.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,tt,0);w(E)?y(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ie(C)}function F(C){let E=C.textures;for(let X=0,mt=E.length;X<mt;X++){let it=E[X];if(w(it)&&it.mipmapsAutoUpdate===!0){let Tt=A(C),Rt=n.get(it).__webglTexture;e.bindTexture(Tt,Rt),y(Tt),e.unbindTexture()}}}let ge=[];function ue(C){if(C.samples>0){if(yt(C)===!1){let E=C.textures,X=C.width,mt=C.height,it=i.COLOR_BUFFER_BIT,Tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(C),tt=E.length>1;if(tt)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let $=n.get(E[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,X,mt,0,0,X,mt,it,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ge.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let $=n.get(E[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Me(C){return Math.min(s.maxSamples,C.samples)}function yt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Te(C){let E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Zt(C,E){let X=C.colorSpace,mt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Es&&X!==Xi&&(be.getTransfer(X)===Ne?(mt!==fi||it!==Tn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",X)),E}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=J,this.getTextureUnits=ut,this.setTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=lt,this.setTexture3D=Bt,this.setTextureCube=xt,this.rebindTextures=Kt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=yt,this.dispose=B}function E_(i,t){function e(n,s=Xi){let r,o=be.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===fi)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===Cr)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===El)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Fo)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Uo||n===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Uo)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Ol||n===Bl||n===zl||n===Hl||n===kl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Kl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===tc||n===Oo||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:w_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,g=null,S=typeof XRWebGLBinding<"u",m=new sh,x={},_=e.getContextAttributes(),w=null,y=null,A=[],M=[],h=new dt,v=null,R=null,T=new yn;T.viewport=new Fe;let P=new yn;P.viewport=new Fe;let O=[T,P],I=new gl,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ht=A[q];return ht===void 0&&(ht=new vr,A[q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(q){let ht=A[q];return ht===void 0&&(ht=new vr,A[q]=ht),ht.getGripSpace()},this.getHand=function(q){let ht=A[q];return ht===void 0&&(ht=new vr,A[q]=ht),ht.getHandSpace()};function k(q){let ht=M.indexOf(q.inputSource);if(ht===-1)return;let lt=A[ht];lt!==void 0&&(lt.update(q.inputSource,q.frame,c||o),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<A.length;q++){let ht=M[q];ht!==null&&(M[q]=null,A[q].disconnect(ht))}L=null,B=null,m.reset();for(let q in x)delete x[q];if(t.setRenderTarget(w),d=null,p=null,f=null,s=null,y=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(h.width,h.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(h),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Bt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?Ai:Si,Bt=_.stencil?Os:di);let ct={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ct),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Dn(p.textureWidth,p.textureHeight,{format:fi,type:Tn,depthTexture:new Qn(p.textureWidth,p.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Dn(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(q){for(let ht=0;ht<q.removed.length;ht++){let lt=q.removed[ht],Bt=M.indexOf(lt);Bt>=0&&(M[Bt]=null,A[Bt].disconnect(lt))}for(let ht=0;ht<q.added.length;ht++){let lt=q.added[ht],Bt=M.indexOf(lt);if(Bt===-1){for(let ct=0;ct<A.length;ct++)if(ct>=M.length){M.push(lt),Bt=ct;break}else if(M[ct]===null){M[ct]=lt,Bt=ct;break}if(Bt===-1)break}let xt=A[Bt];xt&&xt.connect(lt)}}function W(q,ht){ht===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ht.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ht=q.near,lt=q.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),I.near=P.near=T.near=ht,I.far=P.far=T.far=lt,(L!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,B=I.far),I.layers.mask=q.layers.mask|6,T.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Bt=q.parent,xt=I.cameras;W(I,Bt);for(let ct=0;ct<xt.length;ct++)W(xt[ct],Bt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),J(q,I,Bt)};function J(q,ht,lt){lt===null?q.matrix.copy(ht.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ht.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ht.projectionMatrix),q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return x[q]};let ut=null;function ot(q,ht){if(u=ht.getViewerPose(c||o),g=ht,u!==null){let lt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Bt=!1;lt.length!==I.cameras.length&&(I.cameras.length=0,Bt=!0);for(let wt=0;wt<lt.length;wt++){let Ht=lt[wt],ce=null;if(d!==null)ce=d.getViewport(Ht);else{let rt=f.getViewSubImage(p,Ht);ce=rt.viewport,wt===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let nt=O[wt];nt===void 0&&(nt=new yn,nt.layers.enable(wt),nt.viewport=new Fe,O[wt]=nt),nt.matrix.fromArray(Ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ce.x,ce.y,ce.width,ce.height),wt===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Bt===!0&&I.cameras.push(nt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let wt=f.getDepthInformation(lt[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,s.renderState)}if(xt&&xt.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let wt=0;wt<lt.length;wt++){let Ht=lt[wt].camera;if(Ht){let ce=x[Ht];ce||(ce=new fo,x[Ht]=ce);let nt=f.getCameraImage(Ht);ce.sourceTexture=nt}}}}for(let lt=0;lt<A.length;lt++){let Bt=M[lt],xt=A[lt];Bt!==null&&xt!==void 0&&xt.update(Bt,ht,c||o)}ut&&ut(q,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Lt=new Af;Lt.setAnimationLoop(ot),this.setAnimationLoop=function(q){ut=q},this.dispose=function(){}}},A_=new Ee,Of=new fe;Of.set(-1,0,0,0,1,0,0,0,1);function R_(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Xu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,w,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),p(m,x),x.isMeshPhysicalMaterial&&d(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),S(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,_,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===xn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===xn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=t.get(x),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Of),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function p(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function S(m,x){let _=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,t,e,n){let s={},r={};function o(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,w){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(_,A);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,h=y.length;M<h;M++){let v=y[M];if(Array.isArray(v))for(let R=0,T=v.length;R<T;R++)u(v[R],M,R,A);else u(v,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,w,y,A){if(p(_,w,y,A)===!0){let M=_.__offset,h=_.value;if(Array.isArray(h)){let v=0;for(let R=0;R<h.length;R++){let T=h[R],P=S(T,!0);f(T,_.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(h,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function p(_,w,y,A){let M=_.value,h=w+"_"+y;if(Array.isArray(M)){A[h]===void 0&&(A[h]=[]);let v=A[h],R=!1;for(let T=0;T<M.length;T++)d(M[T],v,T)===!0&&(R=!0);return R}return d(M,A,h)}function d(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let A=w[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let w=_.uniforms,y=0,A=16;for(let h=0,v=w.length;h<v;h++){let R=Array.isArray(w[h])?w[h]:[w[h]];for(let T=0,P=R.length;T<P;T++){let O=R[T],I=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(w[h])||Array.isArray(O.value),B=y;for(let z=0,Y=I.length;z<Y;z++){let W=I[z],J=S(W,L),ut=y%A,ot=ut%J.boundary,Lt=ut+ot;y+=ot,Lt!==0&&A-Lt<J.storage&&(y+=A-Lt),z===0&&(B=y),y+=J.storage}let k=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new k((y-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let M=y%A;return M>0&&(y+=A-M),_.__size=y,_.__cache={},this}function S(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):he("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function I_(){return Ri===null&&(Ri=new ws(P_,16,16,ls,Yn),Ri.name="DFG_LUT",Ri.minFilter=cn,Ri.magFilter=cn,Ri.wrapS=yi,Ri.wrapT=yi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var lc=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=d,m=new Set([wl,El,bl]),x=new Set([Tn,di,Rr,Os,Ml,Sl]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,h=[],v=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,O=null,I=null,L=null,B=null;this._outputColorSpace=Ke;let k=0,z=0,Y=null,W=-1,J=null,ut=new Fe,ot=new Fe,Lt=null,q=new ae(0),ht=0,lt=e.width,Bt=e.height,xt=1,ct=null,ne=null,wt=new Fe(0,0,lt,Bt),Ht=new Fe(0,0,lt,Bt),ce=!1,nt=new ts,rt=new Za,at=!1,_t=!1,vt=new Ee,Xt=new U,zt=new Fe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function se(){return Y===null?xt:1}let F=n;function ge(b,H){return e.getContext(b,H)}let ue,Me,yt,Te,Zt,ee,C,E,X,mt,it,Tt,Rt,tt,et,bt,$,D,j,ft,Mt,It,Dt;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){let H="webgl2";if(F=ge(H,b),F===null)throw ge(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(b){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),oe("WebGLRenderer: "+b.message),b}function re(){ue=new Gx(F),ue.init(),Mt=new E_(F,ue),Me=new Ix(F,ue,t,Mt),yt=new S_(F,ue),Me.reversedDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),I=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),Te=new Xx(F),Zt=new l_,ee=new b_(F,ue,yt,Zt,Me,Mt,Te),C=new kx(T),E=new Wm(F),It=new Cx(F,E),X=new Vx(F,E,Te,It),mt=new Yx(F,X,E,It,Te),D=new qx(F,Me,ee),et=new Lx(Zt),it=new a_(T,C,ue,Me,It,et),Tt=new R_(T,Zt),Rt=new u_,tt=new g_(ue),$=new Rx(T,C,yt,mt,g,l),bt=new M_(T,mt,Me),Dt=new C_(F,Te,Me,yt),j=new Px(F,ue,Te),ft=new Wx(F,ue,Te),Te.programs=it.programs,T.capabilities=Me,T.extensions=ue,T.properties=Zt,T.renderLists=Rt,T.shadowMap=bt,T.state=yt,T.info=Te}S!==Tn&&(R=new Jx(S,e.width,e.height,a,s,r));let pt=new rh(T,F);this.xr=pt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=ue.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ue.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(b){b===void 0||b===xt||(xt=b,this.setSize(lt,Bt,!1))},this.getSize=function(b){return b.set(lt,Bt)},this.setSize=function(b,H,Z=!0){if(pt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=b,Bt=H,e.width=Math.floor(b*xt),e.height=Math.floor(H*xt),Z===!0&&(e.style.width=b+"px",e.style.height=H+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(lt*xt,Bt*xt).floor()},this.setDrawingBufferSize=function(b,H,Z){lt=b,Bt=H,xt=Z,e.width=Math.floor(b*Z),e.height=Math.floor(H*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(S===Tn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ut)},this.getViewport=function(b){return b.copy(wt)},this.setViewport=function(b,H,Z,V){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,H,Z,V),yt.viewport(ut.copy(wt).multiplyScalar(se()).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,H,Z,V){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,H,Z,V),yt.scissor(ot.copy(Ht).multiplyScalar(se()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(b){yt.setScissorTest(ce=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){ne=b},this.getClearColor=function(b){return b.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,Z=!0){let V=0;if(b){let G=!1;if(Y!==null){let Et=Y.texture.format;G=m.has(Et)}if(G){let Et=Y.texture.type,Vt=x.has(Et),Pt=$.getClearColor(),Nt=$.getClearAlpha(),jt=Pt.r,Jt=Pt.g,ye=Pt.b;Vt?(_[0]=jt,_[1]=Jt,_[2]=ye,_[3]=Nt,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=jt,w[1]=Jt,w[2]=ye,w[3]=Nt,F.clearBufferiv(F.COLOR,0,w))}else V|=F.COLOR_BUFFER_BIT}H&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),R!==null&&R.dispose(),$.dispose(),Rt.dispose(),tt.dispose(),ee.dispose(),Zt.dispose(),C.dispose(),mt.dispose(),X.dispose(),It.dispose(),Dt.dispose(),it.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Gs),pt.removeEventListener("sessionend",ps),Li.stop()};function pe(b){b.preventDefault(),Gu("WebGLRenderer: Context Lost."),P=!0}function Ft(){Gu("WebGLRenderer: Context Restored."),P=!1;let b=Te.autoReset,H=bt.enabled,Z=bt.autoUpdate,V=bt.needsUpdate,G=bt.type;re(),Te.autoReset=b,bt.enabled=H,bt.autoUpdate=Z,bt.needsUpdate=V,bt.type=G}function Ct(b){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function me(b){let H=b.target;H.removeEventListener("dispose",me),nn(H)}function nn(b){Pn(b),Zt.remove(b)}function Pn(b){let H=Zt.get(b).programs;H!==void 0&&(H.forEach(function(Z){it.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&it.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,Z,V,G,Et){H===null&&(H=ie);let Vt=G.isMesh&&G.matrixWorld.determinantAffine()<0,Pt=Hr(b,H,Z,V,G);yt.setMaterial(V,Vt);let Nt=Z.index,jt=1;if(V.wireframe===!0){if(Nt=X.getWireframeAttribute(Z),Nt===void 0)return;jt=2}let Jt=Z.drawRange,ye=Z.attributes.position,qt=Jt.start*jt,xe=(Jt.start+Jt.count)*jt;Et!==null&&(qt=Math.max(qt,Et.start*jt),xe=Math.min(xe,(Et.start+Et.count)*jt)),Nt!==null?(qt=Math.max(qt,0),xe=Math.min(xe,Nt.count)):ye!=null&&(qt=Math.max(qt,0),xe=Math.min(xe,ye.count));let ze=xe-qt;if(ze<0||ze===1/0)return;It.setup(G,V,Pt,Z,Nt);let Ue,Le=j;if(Nt!==null&&(Ue=E.get(Nt),Le=ft,Le.setIndex(Ue)),G.isMesh)V.wireframe===!0?(yt.setLineWidth(V.wireframeLinewidth*se()),Le.setMode(F.LINES)):Le.setMode(F.TRIANGLES);else if(G.isLine){let pn=V.linewidth;pn===void 0&&(pn=1),yt.setLineWidth(pn*se()),G.isLineSegments?Le.setMode(F.LINES):G.isLineLoop?Le.setMode(F.LINE_LOOP):Le.setMode(F.LINE_STRIP)}else G.isPoints?Le.setMode(F.POINTS):G.isSprite&&Le.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let pn=G._multiDrawStarts,st=G._multiDrawCounts,vn=G._multiDrawCount,Ae=Nt?E.get(Nt).bytesPerElement:1,mi=Zt.get(V).currentProgram.getUniforms();for(let mn=0;mn<vn;mn++)mi.setValue(F,"_gl_DrawID",mn),Le.render(pn[mn]/Ae,st[mn])}else if(G.isInstancedMesh)Le.renderInstances(qt,ze,G.count);else if(Z.isInstancedBufferGeometry){let pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,st=Math.min(Z.instanceCount,pn);Le.renderInstances(qt,ze,st)}else Le.render(qt,ze)};function Hs(b,H,Z,V){O!==null&&b.isNodeMaterial&&O.setObject(V,b),at===!0&&et.setState(b,Z,!1),b.transparent===!0&&b.side===$e&&b.forceSinglePass===!1?(b.side=xn,b.needsUpdate=!0,le(b,H,V),b.side=os,b.needsUpdate=!0,le(b,H,V),b.side=$e):le(b,H,V)}this.compile=function(b,H,Z=null){Z===null&&(Z=b),O!==null&&O.renderStart(b,H,Z),M=tt.get(Z),M.init(H),v.push(M),Z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),b!==Z&&b.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),_t=this.localClippingEnabled,at=et.init(this.clippingPlanes,_t),at===!0&&et.setGlobalState(this.clippingPlanes,H),O!==null&&bt.render(M.state.shadowsArray,Z,H);let V=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Et=G.material;if(Et)if(Array.isArray(Et))for(let Vt=0;Vt<Et.length;Vt++){let Pt=Et[Vt];Hs(Pt,Z,H,G),V.add(Pt)}else Hs(Et,Z,H,G),V.add(Et)}),M=v.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(b,H,Z=null){let V=this.compile(b,H,Z);return new Promise(G=>{function Et(){if(V.forEach(function(Vt){let Nt=Zt.get(Vt).currentProgram;(Nt===void 0||Nt.isReady())&&V.delete(Vt)}),V.size===0){G(b);return}setTimeout(Et,10)}ue.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ks=null;function _c(b){ks&&ks(b)}function Gs(){Li.stop()}function ps(){Li.start()}let Li=new Af;Li.setAnimationLoop(_c),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(b){ks=b,pt.setAnimationLoop(b),b===null?Li.stop():Li.start()},pt.addEventListener("sessionstart",Gs),pt.addEventListener("sessionend",ps),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(b,H);let Z=pt.enabled===!0&&pt.isPresenting===!0,V=R!==null&&(Y===null||Z)&&R.begin(T,Y);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(H),H=pt.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,H,Y),M=tt.get(b,v.length),M.init(H),M.state.textureUnits=ee.getTextureUnits(),v.push(M),vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?rt.setFromArrayCamera(H):nt.setFromProjectionMatrix(vt,$n,H.reversedDepth),_t=this.localClippingEnabled,at=et.init(this.clippingPlanes,_t),A=Rt.get(b,h.length),A.init(),h.push(A),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Vt=T.xr.getDepthSensingMesh();Vt!==null&&Br(Vt,H,-1/0,T.sortObjects)}Br(b,H,0,T.sortObjects),A.finish(),O!==null&&O.updateLights(M.state.lightsArray),T.sortObjects===!0&&A.sort(ct,ne),Kt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Kt&&$.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),at===!0&&et.beginShadows();let G=M.state.shadowsArray;if(bt.render(G,b,H),at===!0&&et.endShadows(),(V&&R.hasRenderPass())===!1){let Vt=A.opaque,Pt=A.transmissive;if(M.setupLights(),H.isArrayCamera){let Nt=H.cameras;if(Pt.length>0)for(let jt=0,Jt=Nt.length;jt<Jt;jt++){let ye=Nt[jt];on(Vt,Pt,b,ye)}Kt&&$.render(b);for(let jt=0,Jt=Nt.length;jt<Jt;jt++){let ye=Nt[jt];Ce(A,b,ye,ye.viewport)}}else Pt.length>0&&on(Vt,Pt,b,H),Kt&&$.render(b),Ce(A,b,H)}Y!==null&&z===0&&(ee.updateMultisampleRenderTarget(Y),ee.updateRenderTargetMipmap(Y)),V&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,H),It.resetDefaultState(),W=-1,J=null,v.pop(),v.length>0?(M=v[v.length-1],ee.setTextureUnits(M.state.textureUnits),at===!0&&et.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,h.pop(),h.length>0?A=h[h.length-1]:A=null,O!==null&&O.renderEnd()};function Br(b,H,Z,V){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let Vt=H.isArrayCamera?rt:nt;if(!b.frustumCulled||b.intersectsFrustum(Vt)){V&&zt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(vt);let Pt=mt.update(b),Nt=b.material;Nt.visible&&A.push(b,Pt,Nt,Z,zt.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){let Vt=H.isArrayCamera?rt:nt;if(!b.frustumCulled||b.intersectsFrustum(Vt)){let Pt=mt.update(b),Nt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),zt.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),zt.copy(Pt.boundingSphere.center)),zt.applyMatrix4(b.matrixWorld).applyMatrix4(vt)),Array.isArray(Nt)){let jt=Pt.groups;for(let Jt=0,ye=jt.length;Jt<ye;Jt++){let qt=jt[Jt],xe=Nt[qt.materialIndex];xe&&xe.visible&&A.push(b,Pt,xe,Z,zt.z,qt,H)}}else Nt.visible&&A.push(b,Pt,Nt,Z,zt.z,null,H)}}}let Et=b.children;for(let Vt=0,Pt=Et.length;Vt<Pt;Vt++)Br(Et[Vt],H,Z,V)}function Ce(b,H,Z,V){let{opaque:G,transmissive:Et,transparent:Vt}=b;M.setupLightsView(Z),at===!0&&et.setGlobalState(T.clippingPlanes,Z),V&&yt.viewport(ut.copy(V)),G.length>0&&qe(G,H,Z),Et.length>0&&qe(Et,H,Z),Vt.length>0&&qe(Vt,H,Z),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function on(b,H,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let qt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Dn(1,1,{generateMipmaps:!0,type:qt?Yn:Tn,minFilter:hi,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Et=M.state.transmissionRenderTarget[V.id],Vt=V.viewport||ut;Et.setSize(Vt.z*T.transmissionResolutionScale,Vt.w*T.transmissionResolutionScale);let Pt=T.getRenderTarget(),Nt=T.getActiveCubeFace(),jt=T.getActiveMipmapLevel();T.setRenderTarget(Et),T.getClearColor(q),ht=T.getClearAlpha(),ht<1&&T.setClearColor(16777215,.5),T.clear(),Kt&&$.render(Z);let Jt=T.toneMapping;T.toneMapping=Ti;let ye=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),at===!0&&et.setGlobalState(T.clippingPlanes,V),qe(b,Z,V),ee.updateMultisampleRenderTarget(Et),ee.updateRenderTargetMipmap(Et),ue.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let xe=0,ze=H.length;xe<ze;xe++){let Ue=H[xe],{object:Le,geometry:pn,material:st,group:vn}=Ue;if(st.side===$e&&Le.layers.test(V.layers)){let Ae=st.side;st.side=xn,st.needsUpdate=!0,Yt(Le,Z,V,pn,st,vn),st.side=Ae,st.needsUpdate=!0,qt=!0}}qt===!0&&(ee.updateMultisampleRenderTarget(Et),ee.updateRenderTargetMipmap(Et))}T.setRenderTarget(Pt,Nt,jt),T.setClearColor(q,ht),ye!==void 0&&(V.viewport=ye),T.toneMapping=Jt}function qe(b,H,Z){let V=H.isScene===!0?H.overrideMaterial:null;for(let G=0,Et=b.length;G<Et;G++){let Vt=b[G],{object:Pt,geometry:Nt,group:jt}=Vt,Jt=Vt.material;Jt.allowOverride===!0&&V!==null&&(Jt=V),Pt.layers.test(Z.layers)&&Yt(Pt,H,Z,Nt,Jt,jt)}}function Yt(b,H,Z,V,G,Et){O!==null&&G.isNodeMaterial&&O.setObject(b,G),b.onBeforeRender(T,H,Z,V,G,Et),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(T,H,Z,V,b,Et),G.transparent===!0&&G.side===$e&&G.forceSinglePass===!1?(G.side=xn,G.needsUpdate=!0,T.renderBufferDirect(Z,H,V,G,b,Et),G.side=os,G.needsUpdate=!0,T.renderBufferDirect(Z,H,V,G,b,Et),G.side=$e):T.renderBufferDirect(Z,H,V,G,b,Et),b.onAfterRender(T,H,Z,V,G,Et)}function We(b){let H=0;for(let Z of b)Z.texture!==null&&H++;return H}function le(b,H,Z){H.isScene!==!0&&(H=ie);let V=Zt.get(b),G=M.state.lights,Et=M.state.shadowsArray,Vt=G.state.version,Pt=it.getParameters(b,G.state,Et,H,Z,M.state.lightProbeGridArray),Nt=it.getProgramCacheKey(Pt),jt=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,V.fog=H.fog;let Jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=C.get(b.envMap||V.environment,Jt),V.envMapRotation=V.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,jt===void 0&&(b.addEventListener("dispose",me),jt=new Map,V.programs=jt,V.programVariants=new Map);let ye=jt.get(Nt);if(ye!==void 0){if(V.currentProgram===ye&&V.lightsStateVersion===Vt)return zr(b,Pt),ye}else Pt.uniforms=it.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,Z,Pt),b.onBeforeCompile(Pt,T),ye=it.acquireProgram(Pt,Nt),jt.set(Nt,ye),V.uniforms=Pt.uniforms;let qt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(qt.clippingPlanes=et.uniform),zr(b,Pt),V.needsLights=yc(b),V.lightsStateVersion=Vt,V.needsLights&&(qt.ambientLightColor.value=G.state.ambient,qt.sunLights.value=G.state.sun,qt.sunLightShadows.value=G.state.sunShadow,qt.directionalLights.value=G.state.directional,qt.directionalLightShadows.value=G.state.directionalShadow,qt.spotLights.value=G.state.spot,qt.spotLightShadows.value=G.state.spotShadow,qt.rectAreaLights.value=G.state.rectArea,qt.ltc_1.value=G.state.rectAreaLTC1,qt.ltc_2.value=G.state.rectAreaLTC2,qt.pointLights.value=G.state.point,qt.pointLightShadows.value=G.state.pointShadow,qt.hemisphereLights.value=G.state.hemi,qt.sunShadowMatrix.value=G.state.sunShadowMatrix,qt.sunShadowCascade.value=G.state.sunShadowCascade,qt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,qt.spotLightMatrix.value=G.state.spotLightMatrix,qt.spotLightMap.value=G.state.spotLightMap,qt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=We(M.state.lightProbeGridArray),V.currentProgram=ye,V.uniformsList=null,ye}function qi(b,H,Z,V,G){let Et=Zt.get(b),Vt=Et.currentProgram.id+","+V+","+G,Pt=Et.programVariants.get(Vt);return Pt===void 0?(Pt=le(b,H,Z),Et.programVariants.set(Vt,Pt)):(Et.currentProgram=Pt,Et.uniformsList=null,Et.outputColorSpace=V,Et.toneMapping=G),Pt}function pi(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=Ir.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function zr(b,H){let Z=Zt.get(b);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Hr(b,H,Z,V,G){H.isScene!==!0&&(H=ie),ee.resetTextureUnits();let Et=H.fog,Vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?H.environment:null,Pt=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:be.workingColorSpace,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,jt=C.get(V.envMap||Vt,Nt),Jt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ye=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),qt=!!Z.morphAttributes.position,xe=!!Z.morphAttributes.normal,ze=!!Z.morphAttributes.color,Ue=Ti;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ue=T.toneMapping);let Le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pn=Le!==void 0?Le.length:0,st=Zt.get(V),vn=M.state.lights;if(at===!0&&(_t===!0||b!==J)){let He=b===J&&V.id===W;et.setState(V,b,He)}let Ae=!1,mi=!1;V.version===st.__version?st.needsLights&&st.lightsStateVersion!==vn.state.version||G.isBatchedMesh&&st.batching===!1||!G.isBatchedMesh&&st.batching===!0||G.isBatchedMesh&&st.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&st.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&st.instancing===!1||!G.isInstancedMesh&&st.instancing===!0||G.isSkinnedMesh&&st.skinning===!1||!G.isSkinnedMesh&&st.skinning===!0||G.isInstancedMesh&&st.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&st.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&st.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&st.instancingMorph===!1&&G.morphTexture!==null||st.envMap!==jt||V.fog===!0&&st.fog!==Et||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==et.numPlanes||st.numIntersection!==et.numIntersection)||st.vertexAlphas!==Jt||st.vertexTangents!==ye||st.morphTargets!==qt||st.morphNormals!==xe||st.morphColors!==ze||st.morphTargetsCount!==pn||st.numLightProbeGrids!==We(M.state.lightProbeGridArray)?Ae=!0:(st.outputColorSpace!==Pt||st.toneMapping!==Ue)&&(mi=!0):(Ae=!0,st.__version=V.version);let mn=st.currentProgram;(Ae===!0||mi===!0)&&(mn=mi===!0?qi(V,H,G,Pt,Ue):le(V,H,G),O&&V.isNodeMaterial&&O.onUpdateProgram(V,mn,st));let Vs=!1,In=!1,ei=!1,we=mn.getUniforms(),De=st.uniforms;if(yt.useProgram(mn.program)&&(Vs=!0,In=!0,ei=!0),V.id!==W&&(W=V.id,In=!0),Vs||J!==b){yt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",b.projectionMatrix),we.setValue(F,"viewMatrix",b.matrixWorldInverse);let tn=we.map.cameraPosition;tn!==void 0&&tn.setValue(F,Xt.setFromMatrixPosition(b.matrixWorld)),Me.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,In=!0,ei=!0)}if(st.needsLights&&(vn.state.sunShadowMap.length>0&&we.setValue(F,"sunShadowMap",vn.state.sunShadowMap,ee),vn.state.directionalShadowMap.length>0&&we.setValue(F,"directionalShadowMap",vn.state.directionalShadowMap,ee),vn.state.spotShadowMap.length>0&&we.setValue(F,"spotShadowMap",vn.state.spotShadowMap,ee),vn.state.pointShadowMap.length>0&&we.setValue(F,"pointShadowMap",vn.state.pointShadowMap,ee)),G.isSkinnedMesh){we.setOptional(F,G,"bindMatrix"),we.setOptional(F,G,"bindMatrixInverse");let He=G.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),we.setValue(F,"boneTexture",He.boneTexture,ee))}G.isBatchedMesh&&(we.setOptional(F,G,"batchingTexture"),we.setValue(F,"batchingTexture",G._matricesTexture,ee),we.setOptional(F,G,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",G._indirectTexture,ee),we.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",G._colorsTexture,ee));let Ln=Z.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&D.update(G,Z,mn),(In||st.receiveShadow!==G.receiveShadow)&&(st.receiveShadow=G.receiveShadow,we.setValue(F,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&H.environment!==null&&(De.envMapIntensity.value=H.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=I_()),In){if(we.setValue(F,"toneMappingExposure",T.toneMappingExposure),st.needsLights&&$o(De,ei),Et&&V.fog===!0&&Tt.refreshFogUniforms(De,Et),Tt.refreshMaterialUniforms(De,V,xt,Bt,M.state.transmissionRenderTarget[b.id]),st.needsLights&&st.numLightProbeGrids>0){let He=y,tn=0;for(let Sn of M.state.lightProbeGridArray)Sn.texture!==null&&(He.textures[tn]=Sn.texture,He.min[tn]=Sn.boundingBox.min,He.max[tn]=Sn.boundingBox.max,He.resolution[tn]=Sn.resolution,He.intensity[tn]=Sn.intensity,tn++);for(let Sn in He)He[Sn].length=tn;De.probesSH.value=He.textures,De.probesMin.value=He.min,De.probesMax.value=He.max,De.probesResolution.value=He.resolution,De.probesIntensity.value=He.intensity}Ir.upload(F,pi(st),De,ee)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ir.upload(F,pi(st),De,ee),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(F,"center",G.center),we.setValue(F,"modelViewMatrix",G.modelViewMatrix),we.setValue(F,"normalMatrix",G.normalMatrix),we.setValue(F,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let He=V.uniformsGroups;for(let tn=0,Sn=He.length;tn<Sn;tn++){let kr=He[tn];Dt.update(kr,mn),Dt.bind(kr,mn)}}return mn}function $o(b,H){b.ambientLightColor.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function yc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,H,Z){let V=Zt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Zt.get(b.texture).__webglTexture=H,Zt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let Z=Zt.get(b);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,Z=0){Y=b,k=H,z=Z;let V=null,G=!1,Et=!1;if(b){let Pt=Zt.get(b);if(Pt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(F.FRAMEBUFFER,Pt.__webglFramebuffer),ut.copy(b.viewport),ot.copy(b.scissor),Lt=b.scissorTest,yt.viewport(ut),yt.scissor(ot),yt.setScissorTest(Lt),W=-1;return}else if(Pt.__webglFramebuffer===void 0)ee.setupRenderTarget(b);else if(Pt.__hasExternalTextures)ee.rebindTextures(b,Zt.get(b.texture).__webglTexture,Zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Jt=b.depthTexture;if(Pt.__boundDepthTexture!==Jt){if(Jt!==null&&Zt.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(b)}}let Nt=b.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Et=!0);let jt=Zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(jt[H])?V=jt[H][Z]:V=jt[H],G=!0):b.samples>0&&ee.useMultisampledRTT(b)===!1?V=Zt.get(b).__webglMultisampledFramebuffer:Array.isArray(jt)?V=jt[Z]:V=jt,ut.copy(b.viewport),ot.copy(b.scissor),Lt=b.scissorTest}else ut.copy(wt).multiplyScalar(xt).round(),ot.copy(Ht).multiplyScalar(xt).round(),Lt=ce;if(Z!==0&&(V=I),yt.bindFramebuffer(F.FRAMEBUFFER,V)&&yt.drawBuffers(b,V),yt.viewport(ut),yt.scissor(ot),yt.setScissorTest(Lt),G){let Pt=Zt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pt.__webglTexture,Z)}else if(Et){let Pt=H;for(let Nt=0;Nt<b.textures.length;Nt++){let jt=Zt.get(b.textures[Nt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Nt,jt.__webglTexture,Z,Pt)}}else if(b!==null&&Z!==0){let Pt=Zt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,Z)}W=-1};function Yi(b){let H=Zt.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=Me.textureFormatReadable(b.format),H.__typeReadable=Me.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,Z,V,G,Et,Vt,Pt=0){if(!(b&&b.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let jt=yt.getBoundFramebuffer(F.READ_FRAMEBUFFER);yt.bindFramebuffer(F.READ_FRAMEBUFFER,Nt);try{let Jt=b.textures[Pt],ye=Jt.format,qt=Jt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pt);let xe=Yi(Jt);if(xe.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-V&&Z>=0&&Z<=b.height-G&&F.readPixels(H,Z,V,G,Mt.convert(ye),Mt.convert(qt),Et)}finally{yt.bindFramebuffer(F.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(b,H,Z,V,G,Et,Vt,Pt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(H>=0&&H<=b.width-V&&Z>=0&&Z<=b.height-G){let jt=yt.getBoundFramebuffer(F.READ_FRAMEBUFFER);yt.bindFramebuffer(F.READ_FRAMEBUFFER,Nt);let Jt=b.textures[Pt],ye=Jt.format,qt=Jt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pt);let xe=Yi(Jt);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),F.readPixels(H,Z,V,G,Mt.convert(ye),Mt.convert(qt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(F.READ_FRAMEBUFFER,jt);let Ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jd(F,Ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ze),F.deleteSync(Ue),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,Z=0){let V=Math.pow(2,-Z),G=Math.floor(b.image.width*V),Et=Math.floor(b.image.height*V),Vt=H!==null?H.x:0,Pt=H!==null?H.y:0;ee.setTexture2D(b,0),yt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Vt,Pt,G,Et),yt.unbindTexture()},this.copyTextureToTexture=function(b,H,Z=null,V=null,G=0,Et=0){let Vt,Pt,Nt,jt,Jt,ye,qt,xe,ze,Ue=b.isCompressedTexture?b.mipmaps[Et]:b.image;if(Z!==null)Vt=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,jt=Z.min.x,Jt=Z.min.y,ye=Z.isBox3?Z.min.z:0;else{let we=Math.pow(2,-G);Vt=Math.floor(b.width*we),Pt=Math.floor(b.height*we),b.isDataArrayTexture?Nt=Ue.depth:b.isData3DTexture?Nt=Math.floor(Ue.depth*we):Nt=1,jt=0,Jt=0,ye=0}V!==null?(qt=V.x,xe=V.y,ze=V.z):(qt=0,xe=0,ze=0);let Le=Mt.convert(H.format),pn=Mt.convert(H.type),st;H.isData3DTexture?(ee.setTexture3D(H,0),st=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ee.setTexture2DArray(H,0),st=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(H,0),st=F.TEXTURE_2D),yt.activeTexture(F.TEXTURE0),yt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),yt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),yt.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let vn=yt.getParameter(F.UNPACK_ROW_LENGTH),Ae=yt.getParameter(F.UNPACK_IMAGE_HEIGHT),mi=yt.getParameter(F.UNPACK_SKIP_PIXELS),mn=yt.getParameter(F.UNPACK_SKIP_ROWS),Vs=yt.getParameter(F.UNPACK_SKIP_IMAGES);yt.pixelStorei(F.UNPACK_ROW_LENGTH,Ue.width),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue.height),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),yt.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,ye);let In=b.isDataArrayTexture||b.isData3DTexture,ei=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let we=Zt.get(b),De=Zt.get(H),Ln=Zt.get(we.__renderTarget),He=Zt.get(De.__renderTarget);yt.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let tn=0;tn<Nt;tn++)In&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.get(b).__webglTexture,G,ye+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.get(H).__webglTexture,Et,ze+tn)),F.blitFramebuffer(jt,Jt,jt+Vt,Jt+Pt,qt,xe,qt+Vt,xe+Pt,F.DEPTH_BUFFER_BIT,F.NEAREST);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Zt.has(b)){let we=Zt.get(b),De=Zt.get(H);yt.bindFramebuffer(F.READ_FRAMEBUFFER,L),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ln=0;Ln<Nt;Ln++)In?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.__webglTexture,G,ye+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,G),ei?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.__webglTexture,Et,ze+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,De.__webglTexture,Et),G!==0?F.blitFramebuffer(jt,Jt,jt+Vt,Jt+Pt,qt,xe,qt+Vt,xe+Pt,F.COLOR_BUFFER_BIT,F.NEAREST):ei?F.copyTexSubImage3D(st,Et,qt,xe,ze+Ln,jt,Jt,Vt,Pt):F.copyTexSubImage2D(st,Et,qt,xe,jt,Jt,Vt,Pt);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ei?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(st,Et,qt,xe,ze,Vt,Pt,Nt,Le,pn,Ue.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(st,Et,qt,xe,ze,Ue.width,Ue.height,Nt,Le,Ue.data):F.texSubImage3D(st,Et,qt,xe,ze,Vt,Pt,Nt,Le,pn,Ue):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,qt,xe,Vt,Pt,Le,pn,Ue.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,qt,xe,Ue.width,Ue.height,Le,Ue.data):F.texSubImage2D(F.TEXTURE_2D,Et,qt,xe,Vt,Pt,Le,pn,Ue);yt.pixelStorei(F.UNPACK_ROW_LENGTH,vn),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,mi),yt.pixelStorei(F.UNPACK_SKIP_ROWS,mn),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,Vs),Et===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&F.generateMipmap(st),yt.unbindTexture()},this.initRenderTarget=function(b){Zt.get(b).__webglFramebuffer===void 0&&ee.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ee.setTextureCube(b,0):b.isData3DTexture?ee.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ee.setTexture2DArray(b,0):ee.setTexture2D(b,0),yt.unbindTexture()},this.resetState=function(){k=0,z=0,Y=null,yt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Bf="1.3.32";function Vf(i,t,e){return Math.max(i,Math.min(t,e))}function L_(i,t,e){return(1-e)*i+e*t}function D_(i,t,e,n){return L_(i,t,1-Math.exp(-e*n))}function zf(i,t){return(i%t+t)%t}var N_=.05,F_=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=Vf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=D_(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<N_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function U_(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var O_=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=U_(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Wf=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},Hf=40,B_=.875,z_=new Set(["button","checkbox","image","reset","submit"]);function H_(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&z_.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function k_({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*B_;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:Hf};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:Hf,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var G_=100/6,cs={passive:!1};function kf(i,t){return i===1?G_:i===2?t:1}var V_=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Wf;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,cs),this.element.addEventListener("touchstart",this.onTouchStart,cs),this.element.addEventListener("touchmove",this.onTouchMove,cs),this.element.addEventListener("touchend",this.onTouchEnd,cs)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,cs),this.element.removeEventListener("touchstart",this.onTouchStart,cs),this.element.removeEventListener("touchmove",this.onTouchMove,cs),this.element.removeEventListener("touchend",this.onTouchEnd,cs)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=kf(t,this.window.width),r=kf(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Gf=i=>Math.min(1,1.001-2**(-10*i)),Go=new WeakMap,Xf=class qf{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new F_;emitter=new Wf;dimensions;virtualScroll;static get(t){return Go.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:f=!1,orientation:p="vertical",gestureOrientation:d=p==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:S=1,autoResize:m=!0,prevent:x,virtualScroll:_,overscroll:w=!0,autoRaf:y=!1,anchors:A=!1,autoToggle:M=!1,allowNestedScroll:h=!1,__experimental__naiveDimensions:v=!1,naiveDimensions:R=v,stopInertiaOnNavigate:T=!1,respectReducedMotion:P=!0,smoothKeyboard:O=!1}={}){window.lenisVersion=Bf,window.lenis||(window.lenis={}),window.lenis.version=Bf,p==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Gf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:f,gestureOrientation:d,orientation:p,touchMultiplier:g,wheelMultiplier:S,autoResize:m,prevent:x,virtualScroll:_,overscroll:w,autoRaf:y,anchors:A,autoToggle:M,allowNestedScroll:h,naiveDimensions:R,stopInertiaOnNavigate:T,respectReducedMotion:P,smoothKeyboard:O},this.dimensions=new O_(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new V_(n,{touchMultiplier:g,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Go.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Go.get(this.rootElement)===this&&Go.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(H_(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=k_(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?zf(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,f=this.options.allowNestedScroll==="smooth";if(c||u&&!f)return;let p=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&p!==(this.isHorizontal?"horizontal":"vertical"))return;let d=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,S=M=>typeof g=="function"&&g?.(M)||M.hasAttribute?.("data-lenis-prevent")||p==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||p==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||o&&M.hasAttribute?.("data-lenis-prevent-touch")||a&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),m=d.find(M=>M instanceof HTMLElement&&(S(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:n,deltaY:s})));if(m){f&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!d.slice(d.indexOf(m)).some(M=>M instanceof HTMLElement&&S(M))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(u)return;let x=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,_=!x&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!_){r.cancelable&&r.preventDefault();return}if(!x){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let w=s;this.options.gestureOrientation==="both"?w=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(w=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?w:s)>0||this.animatedScroll===this.limit&&(this._adopter?w:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let y=o&&this.options.syncTouch,A=o&&r.type==="touchend";A&&(w=Math.sign(w)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+w,{programmatic:!1,...y?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:u,force:f=!1,userData:p}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let d=t,g=e;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let S=null;if(typeof d=="string"?(S=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),S||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(S=d),S){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?A.left:A.top}let m=S.getBoundingClientRect(),x=getComputedStyle(S),_=this.isHorizontal?Number.parseFloat(x.scrollMarginLeft):Number.parseFloat(x.scrollMarginTop),w=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);d=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(_)?0:_)-(Number.isNaN(y)?0:y)}}if(typeof d=="number"){if(d+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let S=d-this.animatedScroll;S>this.limit/2?d-=this.limit:S<-this.limit/2&&(d+=this.limit)}}else d=Vf(0,d,this.limit);if(d===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=p??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=Gf:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(S,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),r&&(this.targetScroll=S),m||this.emit(),m&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Go.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new qf({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,u,f,p,d,g,S;if(s-(r.time??0)>2e3){r.time=Date.now();let h=window.getComputedStyle(t);if(r.computedStyle=h,o=["auto","overlay","scroll"].includes(h.overflowX),a=["auto","overlay","scroll"].includes(h.overflowY),u=["auto"].includes(h.overscrollBehaviorX),f=["auto"].includes(h.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;p=t.scrollWidth,d=t.scrollHeight,g=t.clientWidth,S=t.clientHeight,l=p>g,c=d>S,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=p,r.scrollHeight=d,r.clientWidth=g,r.clientHeight=S,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=f}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,p=r.scrollWidth,d=r.scrollHeight,g=r.clientWidth,S=r.clientHeight,u=r.hasOverscrollBehaviorX,f=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",x,_,w,y,A,M;if(m==="horizontal")x=Math.round(t.scrollLeft),_=p-g,w=e,y=o,A=l,M=u;else if(m==="vertical")x=Math.round(t.scrollTop),_=d-S,w=n,y=a,A=c,M=f;else return!1;return!M&&(x>=_||x<=0)?!0:(w>0?x<_:x>0)&&y&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?zf(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var Wo="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z",fc="#143a6b",Yf="#2468b4",hc="#f3a93a",W_="#eef1f5",us=[[-18.9,.001,.001,-.56],[-18.86,.21,.195,-.555],[-18.74,.42,.375,-.545],[-18.45,.72,.625,-.535],[-17.95,1.05,.885,-.515],[-17.45,1.3,1.08,-.48],[-17.15,1.42,1.215,-.425],[-16.7,1.56,1.42,-.32],[-16.2,1.69,1.615,-.215],[-15.6,1.8,1.79,-.12],[-14.8,1.89,1.945,-.045],[-13.8,1.955,2.04,-.01],[-12.5,1.975,2.07,0],[-10,1.975,2.07,0],[7,1.975,2.07,0],[9,1.94,1.98,.08],[11.5,1.72,1.7,.33],[14,1.35,1.32,.67],[16.2,.92,.92,1],[17.8,.55,.57,1.24],[18.6,.3,.32,1.36],[18.9,.08,.1,1.4]],Zn=(i,t,e)=>i+(t-i)*e;function Hn(i,t){let e=0;for(;e<us.length-2&&i>us[e+1][0];)e++;let n=us[Math.max(0,e-1)],s=us[e],r=us[e+1],o=us[Math.min(us.length-1,e+2)],a=r[0]-s[0],l=Math.min(1,Math.max(0,(i-s[0])/a)),c=(S,m)=>m[0]===S[0]?0:(m[t]-S[t])/(m[0]-S[0]),u=(S,m)=>S*m<=0?0:2*S*m/(S+m),f=e?u(c(n,s),c(s,r)):c(s,r)*1.6,p=e<us.length-2?u(c(s,r),c(r,o)):c(s,r),d=l*l,g=d*l;return(2*g-3*d+1)*s[t]+(g-2*d+l)*a*f+(-2*g+3*d)*r[t]+(g-d)*a*p}var dc=-18.9,pc=37.8;function ah(i,t,e){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<=t;l++)n.push(...e(a/i,l/t)),s.push(a/i,l/t);for(let a=0;a<i;a++)for(let l=0;l<t;l++){let c=a*(t+1)+l,u=c+t+1;r.push(c,u,c+1,u,u+1,c+1)}let o=new Oe;return o.setAttribute("position",new te(n,3)),o.setAttribute("uv",new te(s,2)),o.setIndex(r),o.computeVertexNormals(),o.userData={nu:i,nv:t},o}function Zf(i,t,e){let n=i.attributes.normal;for(let s=0;s<=t;s++){let r=s*(e+1),o=r+e,a=[0,1,2].map(c=>n.array[r*3+c]+n.array[o*3+c]),l=Math.hypot(...a)||1;for(let c of[r,o])for(let u=0;u<3;u++)n.array[c*3+u]=a[u]/l}return i}function X_(){let e=o=>o<.3?dc+9*Math.pow(o/.3,1.9):dc+9+(pc-9)*(o-.3)/.7,n=ah(170,72,(o,a)=>{let l=e(o),c=a*Math.PI*2,u=Math.sin(c),f=-Math.cos(c);return[u*Hn(l,1),f*Hn(l,2)+Hn(l,3),l]}),s=n.attributes.uv;for(let o=0;o<=170;o++)for(let a=0;a<=72;a++)s.setX(o*73+a,(e(o/170)-dc)/pc);let r=n.index.array;for(let o=0;o<r.length;o+=3){let a=r[o];r[o]=r[o+1],r[o+1]=a}return n.computeVertexNormals(),Zf(n,170,72)}function Vo(i,t=14){let e=[],s=f=>5*(.2969*Math.sqrt(f)-.126*f-.3516*f*f+.2843*f**3-.1036*f**4),r=f=>.03*Math.sin(Math.PI*Math.pow(f,.8));for(let f=0;f<=18;f++){let p=(1+Math.cos(Math.PI*f/18))/2;e.push([p,1,s(p),r(p)])}for(let f=1;f<=18;f++){let p=(1-Math.cos(Math.PI*f/18))/2;e.push([p,-1,s(p),r(p)])}let o=i.length-1,a=o*t,l=e.length-1,c=f=>{let p=f*o,d=Math.min(o-1,Math.floor(p)),g=p-d,S=i[d],m=i[d+1];return{p:S.p.map((x,_)=>Zn(x,m.p[_],g)),c:Zn(S.c,m.c,g),t:Zn(S.t,m.t,g),a:Zn(S.a||0,m.a||0,g),w:Zn(S.w||0,m.w||0,g)}},u=ah(a,l,(f,p)=>{let d=c(f),g=e[Math.round(p*l)],S=(g[1]*g[2]*d.t+g[3]*(d.a>45?0:1))*d.c-(g[0]-.3)*d.c*Math.sin((d.w||0)*Math.PI/180),m=d.a*Math.PI/180;return[d.p[0]-Math.sin(m)*S,d.p[1]+Math.cos(m)*S,d.p[2]+g[0]*d.c]});return Zf(u,a,l)}var oh=i=>{let t=i.clone();t.scale(-1,1,1);let e=t.index.array;for(let n=0;n<e.length;n+=3){let s=e[n];e[n]=e[n+1],e[n+1]=s}return t.computeVertexNormals(),t};function q_(){let e=document.createElement("canvas"),n=document.createElement("canvas");e.width=4096,e.height=2048,n.width=4096/2,n.height=2048/2;let s=document.createElement("canvas");s.width=4096/2,s.height=2048/2;let r=s.getContext("2d");r.fillStyle="#585858",r.fillRect(0,0,4096/2,2048/2);let o=e.getContext("2d"),a=n.getContext("2d"),l=d=>(d-dc)/pc*4096,c=d=>(1-d)*2048;o.fillStyle=W_,o.fillRect(0,0,4096,2048),a.fillStyle="#000",a.fillRect(0,0,4096,2048);for(let d of[1,-1]){let g=v=>c(d>0?v:1-v),S=(v,R)=>{o.fillStyle=R,o.beginPath(),o.moveTo(l(-18.2),g(0)),o.bezierCurveTo(l(-17.6),g(.09+v),l(-16.2),g(.125+v),l(-13),g(.13+v)),o.bezierCurveTo(l(-9),g(.134+v),l(-2),g(.13+v),l(5),g(.155+v)),o.bezierCurveTo(l(9),g(.185+v),l(11.5),g(.3+v),l(14.2),g(.5)),o.lineTo(l(19),g(.5)),o.lineTo(l(19),g(0)),o.closePath(),o.fill()};S(.022,hc),S(.006,fc),o.strokeStyle="rgba(20,30,50,.10)",o.lineWidth=2;for(let v=-15;v<17;v+=2.9)o.beginPath(),o.moveTo(l(v),g(0)),o.lineTo(l(v),g(.5)),o.stroke();o.strokeStyle="rgba(20,30,50,.55)",o.lineWidth=3;for(let v of[-13.4,12.6])o.beginPath(),o.roundRect(l(v),Math.min(g(.19),g(.355)),88,Math.abs(g(.355)-g(.19)),18),o.stroke();for(let v of[-1.9,-.7])o.beginPath(),o.roundRect(l(v),Math.min(g(.235),g(.33)),56,Math.abs(g(.33)-g(.235)),14),o.stroke();let m=0;for(let v=-11.7;v<10.3;v+=.533,m++){let R=l(v),T=g(.293),P=23,O=56;o.fillStyle="#c9ced8",o.beginPath(),o.roundRect(R-P/2-4,T-O/2-5,P+8,O+10,15),o.fill(),o.fillStyle="#0a101c",o.beginPath(),o.roundRect(R-P/2,T-O/2,P,O,11),o.fill();let I=Math.sin(m*12.9898+d*4.1)*43758.5453%1,L=Math.abs(I);L>.16&&(a.fillStyle=`rgba(255,${196+L*30|0},${120+L*50|0},${.45+L*.55})`,a.beginPath(),a.roundRect((R-P/2)/2,(T-O/2)/2,P/2,O/2,5),a.fill())}o.fillStyle="#070b14";let x=(v,R)=>{for(let T=-18.6;T<-13;T+=.02)if(-Math.cos(v*Math.PI*2)*Hn(T,2)+Hn(T,3)>=R)return T;return-13},_=(v,R)=>[l(v),g(.5-Math.acos(Math.min(1,(R-Hn(v,3))/Hn(v,2)))/(Math.PI*2))],w=[[],[],[]],y=16;for(let v=0;v<=y;v++){let R=Zn(.4945,.372,v/y);w[0].push([l(x(R,Zn(.66,.6,v/y))),g(R)])}for(let v=y;v>=0;v--){let R=Zn(.4945,.417,v/y);w[0].push([l(x(R,Zn(1.27,1.17,v/y))),g(R)])}let A=(v,R)=>R.forEach((T,P)=>{let O=R[(P+1)%R.length];for(let I=0;I<10;I++)v.push(_(Zn(T[0],O[0],I/10),Zn(T[1],O[1],I/10)))});A(w[1],[[-16.72,.59],[-15.92,.54],[-15.63,1.09],[-16.03,1.16]]),A(w[2],[[-15.79,.53],[-15.22,.51],[-15.04,.68],[-15.2,.99],[-15.5,1.08]]);for(let v of w){let R=(T,P)=>{T.beginPath(),v.forEach(O=>T.lineTo(O[0]*P,O[1]*P)),T.closePath()};o.lineJoin="round",R(o,1),o.strokeStyle="#a9b0bc",o.lineWidth=22,o.stroke(),o.strokeStyle="#4a5160",o.lineWidth=14,o.stroke(),o.strokeStyle=o.fillStyle="#070b14",o.lineWidth=9,o.stroke(),o.fill(),R(r,.5),r.fillStyle=r.strokeStyle="#0a0a0a",r.lineWidth=3,r.stroke(),r.fill(),R(a,.5),a.fillStyle="rgba(255,190,120,.10)",a.fill()}let M=-17.62,h=l(M);o.fillStyle="rgba(214,208,196,.20)",o.fillRect(0,0,h,2048),o.strokeStyle="rgba(30,38,54,.34)",o.lineWidth=2,o.beginPath(),o.moveTo(h,0),o.lineTo(h,2048),o.stroke(),o.strokeStyle="rgba(60,66,80,.28)",o.lineWidth=2;for(let v of[.12,.22,.33,.43])o.beginPath(),o.moveTo(l(-18.55),g(v)),o.lineTo(h,g(v)),o.stroke();o.strokeStyle="rgba(25,34,52,.30)",o.lineWidth=2;for(let[v,R,T,P]of[[-16.9,.17,74,60],[-15.9,.15,96,66],[-15.2,.235,60,44],[-14.4,.15,70,60],[-16.35,.27,40,40]])o.beginPath(),o.roundRect(l(v),g(R)-P/2,T,P,9),o.stroke();o.fillStyle="rgba(190,60,48,.85)",o.fillRect(l(-16.62),g(.238)-2,26,4),o.fillStyle="#0a101c",o.beginPath(),o.roundRect(l(-13.4)+34,g(.31)-24,20,48,9),o.fill(),o.fillStyle="rgba(40,48,64,.6)",o.fillRect(l(-13.4)+12,g(.262)-5,26,10),o.fillStyle="rgba(150,158,172,.9)",o.fillRect(l(-13.4)-4,g(.19)-5,96,10);for(let v=0;v<46;v++){let R=Math.sin(v*91.7+d)*.5+.5,T=Math.sin(v*37.3+d*2)*.5+.5;o.fillStyle=`rgba(70,66,58,${.012+T*.022})`,o.fillRect(l(-16+R*30),g(.17+T*.2),160+T*420,3+R*7)}o.save(),o.translate(l(d>0?-3.4:-11.4),g(.352)),o.textAlign="left",o.scale(-d,d),o.fillStyle=fc,o.font='500 138px "Bodoni Moda", serif',o.textBaseline="middle",o.scale(1,.82*4096/pc/(2048/12.7)*0+1.45),o.fillText("Deskliner",0,0),o.restore()}let u=new zn(e),f=new zn(n);u.colorSpace=f.colorSpace=Ke,u.anisotropy=16,f.anisotropy=8;let p=new zn(s);return p.anisotropy=8,{map:u,em:f,rm:p}}function Y_(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d");t.fillStyle=fc,t.fillRect(0,0,1024,1024);for(let n of[0,1]){t.save(),n&&(t.translate(0,1024),t.scale(1,-1));let s=t.createLinearGradient(0,0,0,330);s.addColorStop(0,Yf),s.addColorStop(.75,Yf),s.addColorStop(1,"#1b4f8e"),t.fillStyle=s,t.beginPath(),t.moveTo(330,0),t.bezierCurveTo(560,90,800,190,1024,330),t.lineTo(1024,0),t.closePath(),t.fill(),t.restore()}let e=new zn(i);return e.colorSpace=Ke,e}function Z_(i,t,e){let{nv:n}=i.userData,s=i.attributes.position,r=i.attributes.normal,o=i.attributes.uv,a=i.index.array,l=new Map,c={p:[],n:[],t:[],id:[]},u=[],f=[];for(let m=0;m<a.length;m+=3){let x=Math.floor(m/6),_=Math.floor(x/n),w=x%n,y=Math.floor(_/t),A=Math.floor((w+(y%2?e>>1:0))/e),M=y*1e3+A;f[M]??=[0,0,0,0,0,0,0];for(let h=0;h<3;h++){let v=a[m+h],R=M*1e6+v,T=l.get(R);if(T===void 0){T=c.id.length,l.set(R,T),c.id.push(M);let P=f[M];for(let O=0;O<3;O++){let I=s.array[v*3+O],L=r.array[v*3+O];c.p.push(I),c.n.push(L),P[O]+=I,P[O+3]+=L}P[6]++,c.t.push(o.array[v*2],o.array[v*2+1])}u.push(T)}}let p=[],d=[];for(let m of c.id){let x=f[m],_=Math.hypot(x[3],x[4],x[5])||1;p.push(x[0]/x[6],x[1]/x[6],x[2]/x[6],2),d.push(x[3]/_,x[4]/_,x[5]/_)}let g=new Oe,S=(m,x)=>new te(m,x);return g.setAttribute("position",S(c.p,3)),g.setAttribute("normal",S(c.n,3)),g.setAttribute("uv",S(c.t,2)),g.setAttribute("aC",S(p,4)),g.setAttribute("aN",S(d,3)),g.setIndex(u),g}function Jf(){let i=new Re,{map:t,em:e,rm:n}=q_(),s=L=>new ui({roughness:.34,metalness:0,clearcoat:.7,clearcoatRoughness:.12,...L}),r={body:s({map:t,roughness:1,roughnessMap:n,emissiveMap:e,emissive:16777215,emissiveIntensity:0}),white:s({color:"#dfe4ea"}),wing:s({color:"#aeb7c4",roughness:.42,clearcoat:.3}),navy:s({color:fc}),gold:s({color:hc,roughness:.3}),lip:new sn({color:"#d5dbe4",metalness:1,roughness:.16}),dark:new sn({color:"#10141c",metalness:.5,roughness:.5}),fan:new sn({color:"#59616e",metalness:.9,roughness:.32,side:$e}),tyre:new sn({color:"#0c0d10",roughness:.9})},o=(L,B,k=i)=>{let z=new Gt(L,B);return z.castShadow=z.receiveShadow=!0,k.add(z),z},a=[],l=[],c=new Je({glslVersion:Rn,side:$e,uniforms:{uHits:{value:null},uGlow:{value:1}},vertexShader:"out vec3 q; void main(){ q=position-normal*.10; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }",fragmentShader:"in vec3 q; out vec4 o; uniform vec4 uHits[8]; uniform float uGlow; float ln(float x,float w){ float f=abs(fract(x)-.5), e=fwidth(x)*1.2; return smoothstep(.5-w-e,.5-w+e,f); } void main(){ float a=0.; for(int i=0;i<8;i++) a=max(a,uHits[i].w*smoothstep(4.6,.2,distance(q,uHits[i].xyz))); float an=atan(q.x,q.y); float r=length(q.xy)<2.4&&abs(q.x)<2.3?max(ln(q.z*1.9,.10),ln(an*4.8,.05)):max(ln(q.x*1.25,.09),ln(q.z*1.1-q.x*.4,.05)); r=max(r,ln(q.z*.475,.05)*.0); vec3 c=vec3(.012,.016,.03)+vec3(1.,.60,.18)*(r*2.6+.10)*a*a*uGlow; o=vec4(c,1.); }"}),u=(L,B,k,z)=>{let Y=o(Z_(L,k,z),B);Y.frustumCulled=!1;let W=new Gt(L,c);W.visible=!1,i.add(W),l.push(W);let J=new Oe,{nu:ut,nv:ot}=L.userData,Lt=[];J.setAttribute("position",L.attributes.position);for(let ht=0;ht<ut;ht+=6)for(let lt=0;lt<ot;lt+=4){let Bt=Math.min(ut,ht+6),xt=Math.min(ot,lt+4),ct=ht*(ot+1)+lt,ne=Bt*(ot+1)+lt,wt=Bt*(ot+1)+xt,Ht=ht*(ot+1)+xt;Lt.push(ct,ne,Ht,ne,wt,Ht)}J.setIndex(Lt);let q=new Gt(J,c);return q.visible=!1,i.add(q),a.push(q),Y};u(X_(),r.body,5,6);let f=(L,B,k=0)=>{let z=B*Math.PI*2;return new U(Math.sin(z)*(Hn(L,1)+k),-Math.cos(z)*(Hn(L,2)+k)+Hn(L,3),L)},p=(L,B,k,z)=>{let Y=B.clone().sub(L),W=new Be(k,k,Y.length(),10);return W.applyQuaternion(new an().setFromUnitVectors(new U(0,1,0),Y.clone().normalize())),W.translate(...L.clone().add(B).multiplyScalar(.5).toArray()),o(W,z)};for(let L of[1,-1]){let B=z=>L>0?z:1-z;for(let[z,Y]of[[-16.75,.235],[-16.45,.205]]){let W=f(z,B(Y)),J=f(z,B(Y),.13);p(W,J,.022,r.lip),p(J,J.clone().add(new U(0,0,-.26)),.018,r.lip)}let k=f(-15.7,B(.225),.02);p(k,f(-15.62,B(.225),.16),.02,r.dark);{let z=(W,J)=>{for(let ut=-18.6;ut<-13;ut+=.02)if(-Math.cos(W*Math.PI*2)*Hn(ut,2)+Hn(ut,3)>=J)return ut;return-13},Y=(W,J,ut)=>f(z(W,J),B(W),ut);p(Y(.486,.6,.02),Y(.462,.735,.03),.014,r.dark),p(Y(.484,.715,.028),Y(.405,.69,.028),.012,r.dark)}}for(let[L,B,k,z]of[[-9.5,1,.34,.5],[3.2,1,.3,.45],[-11.2,-1,.3,.42]]){let Y=new Be(.02,.05,k,4);Y.scale(.55,1,z/.1),Y.translate(0,B*(Hn(L,2)+k/2-.03)+Hn(L,3),L),B<0&&Y.rotateZ(0),o(Y,r.white)}{let L=new Is(1,24,12);L.scale(.5,.3,1.5),L.translate(0,2,5.2),o(L,r.white)}let d=Math.tan(5.1*Math.PI/180),g=[{p:[0,-1.15,-5.6],c:8.2,t:.15,w:3},{p:[1.9,-1.1,-4.7],c:7.3,t:.145,w:3},{p:[6.4,-1.1+4.5*d,-2.35],c:4.15,t:.12,w:1.5},{p:[16.2,-1.1+14.3*d,2.9],c:1.75,t:.11,w:-.5},{p:[16.75,.3,3.25],c:1.55,t:.1,a:35},{p:[17.05,.85,3.6],c:1.3,t:.09,a:68},{p:[17.3,2.5,4.75],c:.55,t:.09,a:80}],S=Vo(g),m=oh(S);u(S,r.wing,7,6),u(m,r.wing,7,6);let x=Vo(g.slice(4).map(L=>({...L,t:L.t*1.08})));o(x,r.navy),o(oh(x),r.navy);let _=new Is(1,40,24);_.scale(1.95,.95,6.1),_.translate(0,-1.55,-.9),o(_,r.navy);for(let L of[1,-1])for(let[B,k,z,Y]of[[4.4,-1.18,1.6,1.7],[8,-.86,2.1,1.35],[11.3,-.56,3.1,1.05]]){let W=new Is(1,14,10);W.scale(.15,.2,Y),W.translate(B*L,k,z),o(W,r.wing)}let w=Vo([{p:[.3,1.35,13.4],c:3.5,t:.1},{p:[6.2,1.95,17],c:1.35,t:.09}]);u(w,r.wing,5,6),u(oh(w),r.wing,5,6);let y=[{p:[0,1.5,9.4],c:7.6,t:.085,a:90},{p:[0,2.3,11.2],c:6,t:.09,a:90},{p:[0,8.1,15.75],c:2.25,t:.085,a:90}];r.fin=s({map:Y_()}),u(Vo(y),r.fin,6,6);let A=document.createElement("canvas");A.width=A.height=512;let M=A.getContext("2d");M.scale(512/24,512/24),M.fillStyle=hc,M.fill(new Path2D(Wo));let h=new zn(A);h.colorSpace=Ke,h.anisotropy=8;for(let L of[1,-1]){let B=new Gt(new je(3.3,3.3),new ui({map:h,transparent:!0,depthWrite:!1,envMapIntensity:.6,roughness:.3,clearcoat:.7,polygonOffset:!0,polygonOffsetFactor:-2,emissive:hc,emissiveMap:h,emissiveIntensity:.06}));if(L<0){let k=B.geometry.attributes.uv;for(let z=0;z<k.count;z++)k.setX(z,1-k.getX(z))}B.position.set(.235*L,4.75,15.35),B.rotation.y=L*Math.PI/2,B.rotation.order="YXZ",L<0&&(B.scale.x=1),B.rotation.x=0,B.rotation.z=0,L<0&&(B.scale.x=1),i.add(B),B.userData.mark=L}let v=[],R=[];for(let L of[1,-1]){let B=new Re;B.position.set(5.75*L,-2.28,-5.1),i.add(B);let k=(rt,at,_t=56,vt=0,Xt=Math.PI*2)=>{let zt=new Cs(rt.map(Kt=>new dt(Kt[1],Kt[0])),_t,vt,Xt);zt.rotateX(Math.PI/2);let ie=at.clone();return ie.side=$e,o(zt,ie,B)},z=k([[-.02,1],[-.1,1.06],[-.07,1.13],[.1,1.19],[.3,1.235]],r.lip),Y=[0,1].map(rt=>{let at=new Re;at.position.y=1.2,B.add(at);for(let[_t,vt]of[[[[.3,1.235],[.8,1.29],[1.6,1.3],[2.5,1.2],[3.2,1.04],[3.3,.98]],r.navy],[[[3.3,.98],[3.2,.95],[2.4,1.12],[1.5,1.2],[.6,1.18],[.3,1.2]],r.dark]]){let Xt=k(_t,vt,34,rt*Math.PI,Math.PI);B.remove(Xt),Xt.position.y=-1.2,at.add(Xt)}return at.userData.s=rt?-1:1,at}),W=k([[.95,.99],[.5,.985],[.15,.97],[-.02,1]].reverse(),r.dark);W.material.side=$e;let J=k([[2.4,.84],[3.2,.72],[3.9,.56],[4.15,.5]],r.lip),ut=k([[3.6,.34],[4.3,.26],[4.9,.02]],r.dark),ot=new ns(.99,40);ot.translate(0,0,0);let Lt=o(ot,r.dark,B);Lt.position.z=.98,Lt.rotation.y=Math.PI,Lt.material=r.dark.clone(),Lt.material.side=$e;let q=new Re;q.position.z=.72,B.add(q),v.push(q);for(let rt=0;rt<22;rt++){let at=ah(6,2,(_t,vt)=>{let Xt=.26+_t*.7,zt=(vt-.5)*Zn(.2,.3,_t)+_t*.28,ie=Zn(.1,.34,_t);return[Math.cos(zt)*Xt,Math.sin(zt)*Xt,(vt-.5)*-ie]});at.rotateZ(rt/22*Math.PI*2),o(at,r.fan,q).castShadow=!1}let ht=new po(.29,.52,32);ht.rotateX(-Math.PI/2),ht.translate(0,0,-.2),o(ht,r.dark,q);let lt=new Ls(.15,.02,6,20,2.4);lt.translate(0,0,-.22),o(lt,r.white,q);let Bt=new Re;Bt.visible=!1,B.add(Bt);let xt=new sn({color:"#aeb8c8",metalness:.95,roughness:.28}),ct=new sn({color:"#e0a24a",metalness:1,roughness:.3}),ne=new wn({color:new ae(3.4,1.35,.32)}),wt=[],Ht=(rt,at,_t,vt,Xt,zt,ie)=>{let Kt=new Re;Kt.position.z=rt,Kt.userData={z:rt,to:zt,spin:ie},Bt.add(Kt);let se=new Be(at*.52,at*.52,Xt,36);se.rotateX(Math.PI/2),Kt.add(new Gt(se,xt));let F=new Ls(at,.022,8,60);Kt.add(new Gt(F,ct));let ge=new Ts(new Wn(at*.5,.022,Xt*.9),vt,_t),ue=new Ee,Me=new an,yt=new an;for(let Te=0;Te<_t;Te++){let Zt=Te/_t*Math.PI*2;Me.setFromAxisAngle(new U(0,0,1),Zt),yt.setFromAxisAngle(new U(1,0,0),.55),ue.compose(new U(Math.cos(Zt)*at*.75,Math.sin(Zt)*at*.75,0),Me.multiply(yt),new U(1,1,1)),ge.setMatrixAt(Te,ue)}return ge.frustumCulled=!1,Kt.add(ge),wt.push(Kt),Kt};Ht(1.15,.84,34,xt,.13,-.55,1),Ht(1.38,.78,38,xt,.12,-.32,-1),Ht(1.58,.72,42,ct,.11,-.12,1),Ht(1.76,.66,44,xt,.1,.06,-1),Ht(1.92,.6,46,ct,.09,.22,1);{let rt=new Re;rt.position.z=2.25,rt.userData={z:2.25,to:.52,spin:0},Bt.add(rt),wt.push(rt);let at=new Be(.44,.44,.5,40,1,!0);at.rotateX(Math.PI/2),rt.add(new Gt(at,ne));for(let _t of[-.26,.26]){let vt=new Ls(.6,.045,10,60);vt.translate(0,0,_t),rt.add(new Gt(vt,ct))}for(let _t=0;_t<14;_t++){let vt=_t/14*Math.PI*2,Xt=new As(.062,.36,4,10);Xt.rotateX(Math.PI/2),Xt.translate(Math.cos(vt)*.57,Math.sin(vt)*.57,0),rt.add(new Gt(Xt,_t%2?xt:ct))}}Ht(2.62,.62,40,ct,.11,1,1),Ht(2.82,.66,36,xt,.11,1.24,-1),Ht(3.02,.7,32,ct,.11,1.48,1);{let rt=new Be(.13,.13,5.4,20);rt.rotateX(Math.PI/2),rt.translate(0,0,2.3),Bt.add(new Gt(rt,xt))}let ce=new Gt(new Be(1.45,1.35,5.2,18).rotateX(Math.PI/2).translate(0,0,2.2),new wn);ce.visible=!1,ce.userData.engine=R.length,B.add(ce),R.push({E:B,s:L,lip:z,inlet:W,doors:Y,cowl:J,cone:ut,bm:Lt,F:q,core:Bt,stages:wt,hot:ne,feel:ce});let nt=Vo([{p:[5.75*L,-1.35,-4.4],c:4.6,t:.07,a:90},{p:[5.75*L,-.72,-2.6],c:3.6,t:.07,a:90}],4);o(nt,r.navy)}let T=new Re;i.add(T);let P=(L,B,k,z,Y)=>{let W=new Re;W.position.set(L,Y,B);let J=new Be(.11,.11,Y+4.15-k,14);J.translate(0,-(Y+4.15-k)/2,0),o(J,r.lip,W);let ut=new Re;ut.position.y=-(Y+4.15-k),W.add(ut),W.userData.wheel=ut,W.userData.r=k;for(let ot of[1,-1]){let Lt=new Be(k,k,z,30);Lt.rotateZ(Math.PI/2),Lt.translate(ot*(.2+z/2),0,0),o(Lt,r.tyre,ut);let q=new Be(k*.5,k*.5,z+.03,20);q.rotateZ(Math.PI/2),q.translate(ot*(.2+z/2),0,0),o(q,r.lip,ut);for(let ht=0;ht<5;ht++){let lt=new Be(k*.1,k*.1,z+.06,8);lt.rotateZ(Math.PI/2),lt.translate(ot*(.2+z/2),Math.cos(ht*1.2566)*k*.31,Math.sin(ht*1.2566)*k*.31),o(lt,r.dark,ut)}}return T.add(W),W},O=[P(3.79,.9,.58,.42,-1.2),P(-3.79,.9,.58,.42,-1.2),P(0,-12.1,.38,.24,-1.9)];return{G:i,M:r,fans:v,gear:T,legs:O,LT:[[17.1,.6,3.5,3604346,0],[-17.1,.6,3.5,16726832,0],[17.35,2.5,5.2,16777215,1],[-17.35,2.5,5.2,16777215,1],[0,1.45,18.95,16777215,0],[0,2.15,-1,16724770,2],[0,-2.5,-.5,16724770,2],[2.2,-1.25,-5.2,16773848,3],[-2.2,-1.25,-5.2,16773848,3],[0,-2.35,-12.3,16773848,3]],touchable:a,frames:l,frameM:c,engines:R}}var Xo=i=>{let t=new ae(i);return[t.r,t.g,t.b]},mc=[[0,"#10203c","#33486a","#7d7f90","#d9a27c","#ffb98a",1,1.6,200,.32,.62,1.16],[.12,"#14294b","#3d5679","#8f8f9c","#e2ae86","#ffbd8e",1.35,2.6,198,.16,.7,1.1],[.24,"#1d4478","#5578a4","#b3b0b6","#f0c49c","#ffc79a",2.2,6,190,.02,.86,1.03],[.33,"#1d4f98","#5b8cc4","#cdc6c6","#f8d8b0","#ffd2a4",3.4,12,38,0,1,1],[.45,"#1459b8","#4c96e0","#a6d0f2","#dfeef8","#fff0d8",4.2,32,30,0,1.15,.94],[.58,"#1c55aa","#5a94d8","#c6d0e8","#f6dcba","#ffe0b0",3.9,21,44,0,1.05,.96],[.68,"#274896","#7a7abe","#e6909e","#ffb67c","#ffb066",3.3,8,40,0,.86,1],[.75,"#1b2668","#5a4490","#d45c82","#ff8c4e","#ff8a45",2.2,2.6,36,.2,.62,1.12],[.777,"#121c50","#3a357a","#a04878","#de6e50","#ff8048",.8,1.2,35,.5,.6,1.2],[.8,"#0a1336","#1f275e","#503468","#824a62","#ff7a40",.28,.4,34,.7,.55,1.3],[.86,"#060d28","#0e1b48","#1b2756","#2c3764","#9fb4e6",.34,20,-14,1,.34,1.4],[1,"#050a1e","#0c1740","#18234e","#28325c","#9fb4e6",.3,21,-11,1,.33,1.45]].map(i=>({p:i[0],z:Xo(i[1]),m:Xo(i[2]),b:Xo(i[3]),h:Xo(i[4]),s:Xo(i[5]),i:i[6],e:i[7],a:i[8],st:i[9],am:i[10],x:i[11]})),J_=(i,t,e)=>Array.isArray(i)?i.map((n,s)=>n+(t[s]-n)*e):i+(t-i)*e;function $f(i){let t=0;for(;t<mc.length-2&&i>mc[t+1].p;)t++;let e=mc[t],n=mc[t+1],s=Math.min(1,Math.max(0,(i-e.p)/(n.p-e.p)));s=s*s*(3-2*s);let r={};for(let o in e)r[o]=J_(e[o],n[o],s);return r}var hs=`
uniform vec3 uZen,uMid,uBand,uHor,uSunC,uSun; uniform float uStars,uSunI;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 skyc(vec3 d,float full){
  float h=d.y,s=max(dot(d,uSun),0.),az=dot(normalize(d.xz+1e-5),normalize(uSun.xz+1e-5))*.5+.5;
  // towards the sun the horizon glows; on the other side the shadow of the earth lifts a cool pink band
  vec3 hor=mix(mix(uBand,uMid,.45),uHor,smoothstep(.1,1.,az)), band=mix(mix(uMid,uBand,.72),uBand,smoothstep(0.,.9,az));
  vec3 c=mix(hor,band,smoothstep(-.005,.085,h)); c=mix(c,uMid,smoothstep(.05,.27,h)); c=mix(c,uZen,smoothstep(.16,.8,h));
  c=mix(c,hor*.55+uMid*.12,smoothstep(0.,-.25,h));
  float low=exp(-abs(h)*5.);
  c+=uSunC*min(uSunI,3.)*(pow(s,5.)*.10*low+pow(s,48.)*.16+pow(s,420.)*.5);
  if(full>.5){ c+=uSunC*uSunI*smoothstep(.99985,.99994,s)*14.*(1.-smoothstep(.5,.8,uStars));
    if(uStars>.01&&h>-.02){vec3 q=d*210.;vec3 f=floor(q);float r=h31(f);vec3 o=vec3(h31(f+7.),h31(f+13.),h31(f+29.))*.6+.2;float m=smoothstep(.22,0.,length(q-f-o));c+=vec3(.85,.92,1.)*m*step(.982,r)*(.35+2.6*pow(h31(f+3.),6.))*uStars*smoothstep(-.02,.25,h);}}
  return c; }`;var lh=`float N(vec3 p){ return clamp((texture(uN,p).r-.27)*2.05,0.,1.); }
float dens(vec3 p,bool fine){
  float h=(p.y-uB)/(uT-uB); if(h<=0.||h>=1.) return 0.;
  vec3 q=vec3(p.x+uOff.x,p.y,p.z+uOff.y);
  float big=N(q*vec3(.00021,.0003,.00021)+.37), b=N(q*vec3(.00085,.00115,.00085));
  float top=mix(.42,1.,smoothstep(.25,.8,big)), pr=smoothstep(0.,.1,h)*smoothstep(top,top*.45,h);
  float d=b*.62+big*.38; d=(d-(1.-uCov*pr))/max(uCov*pr,.001); if(d<=0.) return 0.;
  if(fine){ float e=N(q*.0043+vec3(0.,uFrame*0.,0.)),f=N(q*.0161); d-=((1.-e)*.34+(1.-f)*.13)*(1.-d*.7); }
  return clamp(d*2.2,0.,1.); }
`,Kf="out vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",ch=`
uniform mat4 uInvP,uCamW; uniform vec3 uCam; uniform float uNear,uFar;
vec3 dirAt(vec2 v){ vec4 q=uInvP*vec4(v*2.-1.,1.,1.); return normalize((uCamW*vec4(q.xyz/q.w,0.)).xyz); }
float viewZ(float d){ return (uNear*uFar)/(uFar-d*(uFar-uNear)); }
float cosv(vec2 v){ vec4 q=uInvP*vec4(v*2.-1.,1.,1.); return -normalize(q.xyz/q.w).z; }
`,jf=`precision highp float; precision highp sampler3D;
in vec2 v; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler3D uN; uniform sampler2D uDepth; uniform float uB,uT,uCov,uSig,uFrame,uAmb,uCity; uniform vec2 uOff; uniform vec3 uPlane; uniform int uSteps; uniform vec2 uRes;
${hs}${ch}
${lh}float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(12.566*k*sqrt(k)); }
void main(){
  vec3 d=dirAt(v); float z=texture(uDepth,v).r, far=z>=1.?1e9:viewZ(z)/cosv(v);
  o0=vec4(0.); o1=vec4(9000.);
  float a=(uB-uCam.y)/d.y,b=(uT-uCam.y)/d.y, t0=max(min(a,b),0.), t1=max(a,b);
  if(uCam.y>uB&&uCam.y<uT) t0=0.;
  t1=min(min(t1,far),16000.); if(t1<=t0) return;
  float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uFrame*.61803);
  float c=dot(d,uSun), ph=mix(hg(c,.72),hg(c,-.18),.42)*5.2+.16;
  vec3 up=mix(uZen,uMid,.6)*1.15, low=mix(uHor,uMid,.45)*.62, sunL=uSunC*uSunI*smoothstep(-.02,.05,uSun.y);
  float T=1.,t=t0+ign*(9.+t0*.036)*1.4,wd=0.,ws=0.; vec3 L=vec3(0.);
  for(int i=0;i<uSteps;i++){ if(t>t1||T<.015) break;
    vec3 p=uCam+d*t; float st=9.+t*.036, x=dens(p,t<5200.);
    if(x>.003){
      x*=mix(.06,1.,smoothstep(16.,75.,length((p-uPlane)*vec3(1.,1.2,1.))))*smoothstep(4.,46.,t);
      float tau=0.; vec3 lp=p; float ls=16.; for(int j=0;j<4;j++){ lp+=uSun*ls; tau+=dens(lp,false)*ls; ls*=1.9; }
      tau*=uSig; float h=(p.y-uB)/(uT-uB);
      float li=max(exp(-tau),.42*exp(-tau*.22)), pw=1.-.55*exp(-x*9.);
      vec3 s=sunL*li*ph*pw*2.4+mix(low,up,smoothstep(0.,.85,h))*uAmb*(.55+.45*h)+vec3(1.,.55,.25)*uCity*(1.-h)*(1.-h);
      float k=exp(-x*uSig*st); L+=T*(1.-k)*s; wd+=T*(1.-k)*t; ws+=T*(1.-k); T*=k;
    } else st*=1.4;
    t+=st; }
  float al=1.-T; if(ws<.0005) return; float dist=wd/ws; vec3 col=L/max(al,1e-4);
  float fg=1.-exp(-pow(dist/7800.,1.5)); col=mix(col,skyc(d,0.),fg); al*=1.-smoothstep(9500.,15500.,dist);
  o0=vec4(col*al,al); o1=vec4(dist); }`,Qf=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uCur,uDist,uHist; uniform mat4 uPrevVP; uniform vec2 uDOff,uRes; uniform float uKeep;
${ch}
void main(){ vec4 c=vec4(0.); float dist=texture(uDist,v).r; vec2 e=1./uRes; vec4 lo=vec4(1e3),hi=vec4(-1e3); float dm=dist;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){ vec4 q=texture(uCur,v+vec2(x,y)*e); lo=min(lo,q); hi=max(hi,q); c+=q*(x==0?2.:1.)*(y==0?2.:1.)/16.; dm=min(dm,texture(uDist,v+vec2(x,y)*e).r); }
  vec3 w=uCam+dirAt(v)*dm; w.xz+=uDOff; vec4 q=uPrevVP*vec4(w,1.); vec2 u=q.xy/q.w*.5+.5;
  float k=(q.w<=0.||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))?0.:uKeep;
  vec4 m=(hi-lo)*.35; vec4 h=clamp(texture(uHist,u),lo-m,hi+m); o=mix(c,h,k); }`,tp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uScene,uDepth,uCloud; uniform vec2 uCRes; uniform float uFog;
${hs}${ch}
void main(){ vec3 c=texture(uScene,v).rgb; float z=texture(uDepth,v).r, lz=viewZ(z);
  if(z<1.){ float ds=lz/cosv(v); vec3 d=dirAt(v); c=mix(c,skyc(vec3(d.x,abs(d.y)*.3+.004,d.z),0.),(1.-exp(-pow(ds*uFog,1.25)))); }
  vec2 g=v*uCRes-.5,f=fract(g),b=(floor(g)+.5)/uCRes; vec4 s=vec4(0.); float ws=0.;
  for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1),u=b+k/uCRes; float w=mix(1.-f.x,f.x,k.x)*mix(1.-f.y,f.y,k.y)+1e-4; float q=viewZ(texture(uDepth,u).r); w/=1e-3+min(abs(q-lz)/max(lz,1.),1.); s+=texture(uCloud,u)*w; ws+=w; }
  s/=ws; o=vec4(c*(1.-s.a)+s.rgb,1.); }`,ep=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0; uniform vec2 uE; uniform float uFirst;
vec3 S(vec2 d){ vec3 c=min(texture(uT0,v+d*uE).rgb,vec3(40.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-1.05)/max(l,1e-4); c/=1.+l*.04; } return c; }
void main(){ o=vec4(S(vec2(0.))*.25+(S(vec2(-1.,-1.))+S(vec2(1.,-1.))+S(vec2(-1.,1.))+S(vec2(1.,1.)))*.125+(S(vec2(-2.,0.))+S(vec2(2.,0.))+S(vec2(0.,2.))+S(vec2(0.,-2.)))*.0625,1.); }`,np=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0,uT1; uniform vec2 uE; uniform float uMix;
void main(){ vec3 s=texture(uT0,v).rgb*4.; for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; s+=texture(uT0,v+k*uE).rgb; } for(int i=0;i<4;i++){ vec2 k=i<2?vec2(float(i)*2.-1.,0.):vec2(0.,float(i)*2.-5.); s+=texture(uT0,v+k*uE).rgb*2.; } o=vec4(texture(uT1,v).rgb+s/16.*uMix,1.); }`,ip=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0,uBloom; uniform float uExp,uTime,uRush,uIn; uniform vec3 uShade,uRays; uniform vec3 uRayC; uniform vec2 uRes;
vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04; c-=of; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float d=.24,n=1.-d*d/(p+d-.76); c*=n/p; float g=1.-1./(.15*(p-n)+1.); return mix(c,vec3(n),g); }
void main(){ vec2 q=v-.5; float r=dot(q,q); vec2 k=q*r*uRush; vec3 c=vec3(texture(uT0,v+k).r,texture(uT0,v).g,texture(uT0,v-k).b);
  c+=texture(uBloom,v).rgb*.11; if(uRays.z>.001){ vec2 st=(uRays.xy-v)/22.; vec2 p=v+st*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float a=0.,w=1.; for(int i=0;i<22;i++){ vec3 q=texture(uBloom,p).rgb; a+=min(max(q.r,max(q.g,q.b)),3.)*w; w*=.94; p+=st; } c+=uRayC*a/22.*uRays.z; } c*=uExp*uIn; c*=1.-r*.62; float sd=max(smoothstep(.62,0.,v.x)*uShade.x,max(smoothstep(.45,1.,v.x)*uShade.y,smoothstep(.60,.30,v.y)*uShade.z)); c*=mix(vec3(1.),vec3(.10,.17,.33),sd); c=neutral(c); c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
  float n=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453)-.5; o=vec4(c+n*.016,1.); }`;var $_=`
precision highp sampler3D;
uniform mat4 uShipI; uniform float uRT,uB,uT,uCov,uSig,uLowG,uFrame,uAmbT; uniform vec2 uOff; uniform sampler3D uN;
${hs}${lh}
float capZ(vec3 ro,vec3 rd,vec3 c,float a,float b,float r){ ro-=c; float A=dot(rd.xy,rd.xy),B=dot(ro.xy,rd.xy),C=dot(ro.xy,ro.xy)-r*r,h=B*B-A*C; if(h<0.||A<1e-5) return -1.; float t=(-B-sqrt(h))/A,z=ro.z+rd.z*t; return (t>.02&&z>a&&z<b)?t:-1.; }
vec3 traceW(vec3 P,vec3 R,vec3 Ng){
  vec3 ro=(uShipI*vec4(P,1.)).xyz+mat3(uShipI)*Ng*.03, rd=mat3(uShipI)*R; float t=1e9; vec3 n=vec3(0.),al=vec3(0.);
  float h=capZ(ro,rd,vec3(0.),-15.2,10.,2.02); if(h>0.){ t=h; vec3 q=ro+rd*h; n=vec3(q.xy/2.02,0.); al=q.y<-1.1?vec3(.007,.042,.147):vec3(.80,.82,.85); if(abs(q.y-.62)<.17&&fract(q.z/.533)<.42) al=vec3(.03); }
  for(int i=0;i<2;i++){ float s=i==0?1.:-1.; float e=capZ(ro,rd,vec3(5.75*s,-2.28,-5.1),.0,3.2,1.28); if(e>0.&&e<t){ t=e; vec3 q=ro+rd*e-vec3(5.75*s,-2.28,0.); n=vec3(q.xy/1.28,0.); al=vec3(.007,.042,.147); }
    vec3 pn=vec3(-.089*s,1.,0.); float dn=dot(pn,rd); if(abs(dn)>1e-4){ float w=(-1.1-dot(pn,ro))/dn; vec3 q=ro+rd*w; float x=q.x*s; if(w>.35&&w<t&&x>1.9&&x<16.3){ float le=x<6.4?-4.7+(x-1.9)*.522:-2.35+(x-6.4)*.536, te=x<6.4?2.6-(x-1.9)*.18:1.8+(x-6.4)*.29; if(q.z>le&&q.z<te){ t=w; n=dn>0.?-pn:pn; al=vec3(.42,.47,.54); } } } }
  if(t<1e8){ vec3 nw=normalize(transpose(mat3(uShipI))*n); vec3 amb=mix(uHor*.35+uMid*.1,uMid*.7+uZen*.5,nw.y*.5+.5)*uAmbT; return al*(amb+uSunC*uSunI*max(dot(nw,uSun),0.)*.42); }
  vec3 c; float wet=0.; vec3 d=R,o=P;
  if(R.y<-.004&&uLowG>.5){ float g=-P.y/R.y; o=P+R*g; d=vec3(R.x,-R.y,R.z); wet=1.; }
  c=skyc(normalize(d),0.);
  float a=(uB-o.y)/d.y,b=(uT-o.y)/d.y,t0=max(min(a,b),0.),t1=min(max(a,b),6000.);
  if(t1>t0&&t0<6000.){ float T=1.,st=(t1-t0)/18.; st=min(st,150.); vec3 L=vec3(0.); float x=t0+st*.5; for(int i=0;i<18;i++){ vec3 p=o+d*x; float k=dens(p,false); if(k>.01){ float sh=dens(p+uSun*60.,false); vec3 s=uSunC*uSunI*exp(-sh*2.6)*.62+mix(mix(uHor,uMid,.45)*.6,mix(uZen,uMid,.6)*1.1,smoothstep(uB,uT,p.y))*uAmbT; float e=exp(-k*uSig*st); L+=T*(1.-e)*s; T*=e; } x+=st; if(T<.05) break; } float fg=exp(-t0/5200.); c=mix(c,c*T+L,fg); }
  if(wet>.5){ float F=.05+.6*pow(1.-max(-R.y,0.),4.); c=c*F+vec3(.012,.013,.016)*uAmbT; }
  return c; }
`;function uh(i,t,e){i.envMapIntensity=e>.5?0:i.envMapIntensity??1,"clearcoat"in i&&e<.5&&(i.clearcoat=0),i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+$_).replace("#include <opaque_fragment>",`
    if(uRT>.5){ mat3 Vt=transpose(mat3(viewMatrix)); vec3 Nw=normalize(Vt*normal),Pw=cameraPosition-Vt*vViewPosition,Vw=normalize(cameraPosition-Pw); float nv=max(dot(Nw,Vw),0.); vec3 Rw=reflect(-Vw,Nw); float f0v=${e>.5?e.toFixed(3):`mix(.13,${e.toFixed(3)},smoothstep(.06,.2,roughnessFactor))`}; float F=f0v+(1.-f0v)*pow(1.-nv,5.)*.92; vec3 tr=traceW(Pw,Rw,Nw); float sp=max(dot(Rw,uSun),0.); tr+=uSunC*min(uSunI,3.)*(pow(sp,900.)*5.+pow(sp,90.)*.25); outgoingLight=mix(outgoingLight,tr${e>.5?"*vec3(.93,.95,1.)":""},F); }
    #include <opaque_fragment>`)};let n=i.onBeforeCompile;return i.onBeforeCompile=s=>{n(s),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uFlex; uniform vec4 uHits[8]; attribute vec4 aC; attribute vec3 aN; float gA=0.,gR=0.; vec3 gX=vec3(0.,1.,0.);
vec3 turn(vec3 v){ float a=gA*(gR-.5)*1.5, c=cos(a), s=sin(a); return v*c+cross(gX,v)*s+gX*dot(gX,v)*(1.-c); }`).replace("#include <beginnormal_vertex>",`if(aC.w>1.5){ for(int i=0;i<8;i++) gA=max(gA,uHits[i].w*smoothstep(3.3,.25,distance(aC.xyz,uHits[i].xyz))); gR=fract(sin(dot(aC.xyz,vec3(12.9,78.2,37.7)))*4375.85); gX=normalize(cross(aN,vec3(.31,.27,.91))+1e-4); }
#include <beginnormal_vertex>
objectNormal=turn(objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
if(gA>0.){ transformed=aC.xyz+turn(position-aC.xyz)*(1.-.14*gA)+aN*gA*(.35+gR*.95); }
{ float fx=max(abs(position.x)-2.,0.)/15.; if(position.z<9.) transformed.y+=uFlex*fx*fx; }`)},i.customProgramCacheKey=()=>"traced"+e,i}var qo=(i,t,e,n=ci,s=0,r=0)=>{let o=new n,a=i/2,l=t/2;return o.moveTo(s-a+e,r-l),o.lineTo(s+a-e,r-l),o.absarc(s+a-e,r-l+e,e,-Math.PI/2,0),o.lineTo(s+a,r+l-e),o.absarc(s+a-e,r+l-e,e,0,Math.PI/2),o.lineTo(s-a+e,r+l),o.absarc(s-a+e,r+l-e,e,Math.PI/2,Math.PI),o.lineTo(s-a,r-l+e),o.absarc(s-a+e,r-l+e,e,Math.PI,Math.PI*1.5),o},fn=(i,t,e,n,s,r,o=5)=>{let a=new Gi(qo(i-s*2,t-s*2,Math.max(.001,n-s)),{depth:Math.max(.001,e-s*2),bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:o,curveSegments:18});return a.translate(0,0,-Math.max(.001,e-s*2)/2),new Gt(a,r)},rn={c:new U(4.1,-1.72,-.6),yaw:-.34,tilt:-.12,w:5.6,h:3.5},zs=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new zn(n);return s.colorSpace=Ke,s.anisotropy=8,s};function K_(i,t){let e=new Re,n=new sn({color:"#59616f",metalness:.92,roughness:.36,envMapIntensity:1.15}),s=new sn({color:"#d3d9e4",metalness:1,roughness:.2}),r=new ui({color:"#04060a",roughness:.12,clearcoat:1,clearcoatRoughness:.04}),o=t({color:"#0d1016",roughness:.58}),a=t({color:"#262c37",roughness:.7});e.position.copy(rn.c),e.rotation.set(0,rn.yaw,0,"YXZ");let l=new Re;l.rotation.x=rn.tilt,e.add(l);let c=rn.w+.2,u=rn.h+.3,f=-.05,p=fn(c,u,.1,.2,.045,n,8);p.position.set(0,f,-.055),l.add(p);let d=fn(c+.012,u+.012,.022,.205,.01,s,4);d.position.set(0,f,-.004),l.add(d);let g=fn(c-.035,u-.035,.016,.185,.007,r,4);g.position.set(0,f,.006),l.add(g);let S=new Gt(new je(rn.w,rn.h),new wn({map:i}));S.position.z=.018,l.add(S);let m=new Gt(new ns(.022,16),new sn({color:"#1b2740",roughness:.1,metalness:.4}));m.position.set(0,rn.h/2+.05,.02),l.add(m);let x=new Gt(new je(.62,.1),new wn({transparent:!0,depthWrite:!1,map:zs(372,60,(ot,Lt,q)=>{ot.fillStyle="#7f8899",ot.font='400 46px "Bodoni Moda", serif',ot.textAlign="center",ot.textBaseline="middle",ot.fillText("Deskliner",Lt/2,q/2+3)})}));x.position.set(0,-rn.h/2-.1,.02),l.add(x);let _=-rn.h/2-.32,w=new Gt(new Be(.075,.075,c*.78,24),n);w.rotation.z=Math.PI/2,w.position.set(0,_+.07,.02),e.add(w);let y=3.75,A=new Re;A.position.set(0,_,y/2+.06),A.rotation.x=-Math.PI/2,e.add(A);let M=fn(c,y,.17,.22,.06,n,8);M.position.z=-.085,A.add(M);let h=fn(c+.01,y+.01,.02,.225,.009,s,3);h.position.z=-.03,A.add(h);let v=fn(c-.62,1.86,.012,.09,.004,a,2);v.position.set(0,.66,0),A.add(v);let R=(c-.74)/14.6,T=[["esc","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","del:1.6"],["`","1","2","3","4","5","6","7","8","9","0","-","=","back:1.6"],["tab:1.5","Q","W","E","R","T","Y","U","I","O","P","[","]","\\:1.1"],["caps:1.8","A","S","D","F","G","H","J","K","L",";","'","enter:1.8"],["shift:2.3","Z","X","C","V","B","N","M",",",".","/","shift:2.3"],["ctrl:1.2","fn","win","alt:1.2"," :5.4","alt:1.2","ctrl","<","^",">:1.6"]],P=340,O=c-.62,I=1.86,L=[],B=[.2,.315,.315,.315,.315,.315],k=I/2-.06;T.forEach((ot,Lt)=>{let q=B[Lt],ht=-14.6*R/2;ot.forEach(lt=>{let[Bt,xt]=lt.length>1&&lt.includes(":")?[lt.slice(0,lt.lastIndexOf(":")),+lt.slice(lt.lastIndexOf(":")+1)]:[lt,1],ct=xt*R;L.push([ht+ct/2,k-q/2,ct-.035,q-.035,Bt]),ht+=ct}),k-=q});let z=new Re;z.position.set(0,.66,0),A.add(z);for(let[ot,Lt,q,ht]of L){let lt=fn(q,ht,.045,.035,.012,o,2);lt.position.set(ot,Lt,.022),z.add(lt)}let Y=new Gt(new je(O,I),new wn({transparent:!0,depthWrite:!1,opacity:.92,map:zs(Math.round(O*P),Math.round(I*P),(ot,Lt,q)=>{ot.fillStyle="#dfe7f5",ot.textAlign="center",ot.textBaseline="middle";for(let[ht,lt,Bt,xt,ct]of L)ot.font=`500 ${ct.length>1?25:40}px Geist, sans-serif`,ot.fillText(ct==="win"?"\u229E":ct,(ht+O/2)*P,(I/2-lt)*P)})}));Y.position.set(0,.66,.0475),A.add(Y);let W=fn(2.16,1.26,.012,.1,.005,s,3);W.position.set(0,-1.06,-.002),A.add(W);let J=fn(2.14,1.24,.014,.095,.005,new sn({color:"#4c5462",metalness:.55,roughness:.3}),3);J.position.set(0,-1.06,0),A.add(J);let ut=zs(64,512,(ot,Lt,q)=>{ot.fillStyle="#0a0d13";for(let ht=0;ht<8;ht++)for(let lt=0;lt<64;lt++)ot.beginPath(),ot.arc(4+ht*8,4+lt*8,2.1,0,7),ot.fill()});for(let ot of[1,-1]){let Lt=new Gt(new je(.2,1.7),new wn({map:ut,transparent:!0,depthWrite:!1}));Lt.position.set(ot*(c/2-.17),.66,.003),A.add(Lt)}return{L:e,scr:S}}function sp(i){let t=new Re,e=ct=>new sn({roughness:.8,envMapIntensity:.55,...ct}),n=zs(8,256,(ct,ne,wt)=>{let Ht=ct.createLinearGradient(0,0,0,wt);Ht.addColorStop(0,"#b9bfca"),Ht.addColorStop(.3,"#ffffff"),Ht.addColorStop(.72,"#f2f3f6"),Ht.addColorStop(1,"#8b93a4"),ct.fillStyle=Ht,ct.fillRect(0,0,ne,wt)}),s=e({color:"#d9dce2",map:n}),r=e({color:"#f1f3f6",roughness:.5}),o=e({color:"#7f899b"}),a=zs(256,256,(ct,ne,wt)=>{ct.fillStyle="#ffffff",ct.fillRect(0,0,ne,wt);for(let Ht=0;Ht<9e3;Ht++)ct.fillStyle=`rgba(0,0,0,${Math.random()*.16})`,ct.fillRect(Math.random()*ne,Math.random()*wt,2,1)});a.wrapS=a.wrapT=jn,a.repeat.set(.5,.5);let l=e({color:"#1a2947",roughness:.95,map:a}),c=e({color:"#d89a3c",roughness:.6}),u=e({color:"#cdd2da",roughness:.42}),f=-6,p=3,d=4.3,g=1.32,S=[-10.6,-5.3,0,5.3,10.6,15.9],m=new ci;m.moveTo(-16,-3.4),m.lineTo(22,-3.4),m.lineTo(22,5.2),m.lineTo(-16,5.2),m.closePath();for(let ct of S)m.holes.push(qo(p,d,g,wi,ct,0));let x=new Gi(m,{depth:.3,bevelEnabled:!1,curveSegments:24});{let ct=x.attributes.uv,ne=x.attributes.position;for(let wt=0;wt<ct.count;wt++)ct.setXY(wt,.5,(ne.getY(wt)+3.4)/8.6)}let _=new Gt(x,s);_.position.z=f-.3,t.add(_);for(let ct of S){let ne=[[0,.62,0],[.1,.52,.1],[.16,.38,.13],[.12,.2,.1],[-.02,.04,0],[-.2,-.06,-.02],[-.34,-.1,0]],wt=72,Ht=[],ce=[],nt=qo(p,d,g).getSpacedPoints(wt).slice(0,wt);ne.forEach(([Kt,se])=>{for(let F=0;F<wt;F++){let ge=nt[F],ue=nt[(F+1)%wt],Me=nt[(F+wt-1)%wt],yt=new dt(ue.x-Me.x,ue.y-Me.y).normalize();Ht.push(ge.x+yt.y*se,ge.y-yt.x*se,Kt)}});for(let Kt=0;Kt<ne.length-1;Kt++)for(let se=0;se<wt;se++){let F=Kt*wt+se,ge=Kt*wt+(se+1)%wt;ce.push(F,F+wt,ge,ge,F+wt,ge+wt)}let rt=new Oe;rt.setAttribute("position",new te(Ht,3)),rt.setIndex(ce),rt.computeVertexNormals();let at=new Gt(rt,r);at.material.side=$e,at.position.set(ct,0,f),t.add(at);let _t=qo(p-.2,d-.2,g-.1);_t.holes.push(qo(p-.32,d-.32,g-.16,wi));let vt=new Gt(new Ps(_t,24),e({color:"#2a3140"}));vt.position.set(ct,0,f-.33),t.add(vt);let Xt=ct===5.3?.35:ct===10.6?1.6:.12,zt=fn(p-.1,Xt+.5,.05,.1,.02,r);zt.position.set(ct,d/2-Xt/2+.2,f-.27),t.add(zt);let ie=fn(.7,.1,.1,.05,.03,r);ie.position.set(ct,d/2-Xt,f-.2),t.add(ie)}for(let ct of[-7.95,-2.65,2.65,7.95,13.25]){let ne=new Gt(new je(.03,8.6),e({color:"#9aa1ae"}));ne.position.set(ct,.9,f+.004),t.add(ne)}let w=new Gt(new je(38,8),o);w.position.set(3,-7.4,f),t.add(w);let y=fn(38,.34,.5,.16,.1,r);y.position.set(3,-3.45,f+.15),t.add(y);let A=new Gt(new Be(6,6,38,24,1,!0,Math.PI/2,Math.PI/2),e({color:"#c4c9d3",side:$e}));A.rotation.z=Math.PI/2,A.position.set(3,5.2,f+6),t.add(A);let M=new Gt(new je(38,.3),new wn({color:new ae(1.5,1.05,.62)}));M.position.set(3,5.3,f+.1),t.add(M);let h=new Re;h.position.set(10.6,-2.6,-.2),h.rotation.y=-Math.PI/2+.12;let v=fn(5.6,9.6,1.1,.9,.42,l,10);v.rotation.x=-.13,h.add(v);let R=fn(4.6,2,1.3,.8,.5,l,10);R.position.set(0,4.7,-.35),h.add(R);let T=fn(3.6,1.5,.1,.16,.04,e({color:"#eef0f3",roughness:.9}));T.position.set(0,4.75,.36),h.add(T);let P=new Gt(new je(.8,.8),new sn({transparent:!0,depthWrite:!1,map:zs(256,256,ct=>{ct.scale(256/24,256/24),ct.fillStyle="#d89a3c",ct.fill(new Path2D(Wo))})}));P.position.set(0,4.75,.42),h.add(P);let O=fn(5,.06,1.2,.03,.02,c);O.position.set(0,3.2,.1),h.add(O);let I=fn(4.6,2.4,.3,.3,.12,e({color:"#22335a",map:a,roughness:.95}));I.position.set(0,-2.9,.9),h.add(I),t.add(h);let L=fn(9.6,5.6,.24,.55,.1,u,8);L.rotation.x=-Math.PI/2,L.rotation.z=-.05,L.position.set(5,-4.03,-.2),t.add(L);let B=fn(9.1,5.1,.02,.4,.008,e({color:"#b8bec9",roughness:.5}));B.rotation.copy(L.rotation),B.position.set(5,-3.905,-.2),t.add(B);let{L:k,scr:z}=K_(i,e);t.add(k);let Y=new Gt(new je(8.2,6),new wn({transparent:!0,depthWrite:!1,map:zs(256,188,(ct,ne,wt)=>{ct.filter="blur(16px)",ct.fillStyle="rgba(8,10,20,.8)",ct.fillRect(46,40,ne-92,wt-80)})}));Y.rotation.set(-Math.PI/2,0,rn.yaw,"YXZ"),Y.rotation.set(-Math.PI/2,0,rn.yaw),Y.position.set(rn.c.x-.62,-3.885,rn.c.z+1.85),t.add(Y);let W=[[.3,0],[.33,.02],[.4,.7],[.44,1],[.455,1.02],[.44,1.035],[.42,1]].map(ct=>new dt(...ct)),J=new Gt(new Cs(W,40),r);J.position.set(8.5,-3.9,1.1),t.add(J);let ut=new Gt(new ns(.41,32),e({color:"#2a160c",roughness:.15}));ut.rotation.x=-Math.PI/2,ut.position.set(8.5,-3,1.1),t.add(ut);let ot=new Gt(new Be(.415,.372,.34,40,1,!0),l);ot.position.set(8.5,-3.38,1.1),t.add(ot);let Lt=new Vi("#ffd9a8",60,40,1.7);Lt.position.set(2,6.5,5);let q=new Vi("#a8c8ff",6,7,1.6);q.position.set(3.75,-2.2,1);let ht=new Vi("#dfe9ff",26,16,1.6);ht.position.set(1,.5,-4.2);let lt=new Re;lt.add(Lt,q,ht);let Bt=lt.children.map(ct=>ct.intensity),xt=ct=>lt.children.forEach((ne,wt)=>{ne.intensity=Bt[wt]*ct});return xt(0),t.visible=!1,{G:t,scr:z,win:ht,lamps:lt,light:xt}}function rp(i,t){let e=Math.tan(i*Math.PI/360),n=t<1,s=Math.max(rn.h/(2*e)/.56,rn.w/(2*e*t)/(n?.9:.5)),r=new On(rn.tilt,rn.yaw,0,"YXZ"),o=new U(0,0,1).applyEuler(r);return{pos:rn.c.clone().addScaledVector(o,s),q:new an().setFromEuler(r)}}var gc=-15600,Ie=(()=>{let i=91;return()=>(i=i*16807%2147483647)/2147483647})();function dh(i){let t=new Je({glslVersion:Rn,uniforms:i,side:xn,depthWrite:!1,depthTest:!1,vertexShader:"out vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position*100.,1.)).xyww; }",fragmentShader:`in vec3 d; out vec4 o; uniform float uFull,uTime,uHill; uniform vec3 uBelow; uniform sampler2D uNz; ${hs} void main(){ vec3 n=normalize(d); vec3 c=skyc(n,uFull);
      if(uFull>.5&&n.y>.015){ vec2 u=n.xz/(n.y+.09); float a=texture(uNz,u*vec2(.055,.016)+uTime*.00025).r, b=texture(uNz,u*vec2(.21,.045)-uTime*.0002).r, f=texture(uNz,u*vec2(.9,.13)).r; float ci=smoothstep(.44,.95,a*.62+b*.34+f*.12); float s=max(dot(n,uSun),0.); vec3 lit=mix(uBand,uHor,.55)*1.05+uSunC*min(uSunI,3.)*(.05+.42*pow(s,6.)); c=mix(c,lit,ci*.62*smoothstep(.015,.16,n.y)*(1.-.75*uStars)); }
      if(uFull>.5&&n.y<.09&&uHill>.01){ float az=atan(n.x,-n.z), hy=n.y/max(length(n.xz),.01); vec3 hz=mix(uHor,uBand,.35)*.62+uMid*.10;
        for(int i=0;i<3;i++){ float f=float(i); vec2 q=vec2(az*(1.27+f*.32)+f*.37,.13+f*.21); float r=texture(uNz,q).r*.62+texture(uNz,q*3.7).r*.24+texture(uNz,q*13.).r*.09+texture(uNz,q*41.).r*.03; float top=(.052-f*.0135)*smoothstep(.16,.86,r)*uHill*(1.+.25*sin(az*2.+1.3+f))-.0006; float e=.0011; float in1=smoothstep(top+e,top-e,hy); float sn=max(dot(n,uSun),0.); vec3 cc=mix(hz,mix(uZen,vec3(.006,.009,.018),.58),.34+f*.27)+uSunC*min(uSunI,3.)*pow(sn,14.)*.07*(1.-f*.3); c=mix(c,cc,in1*smoothstep(.02,.35,uHill)); } }
      if(uFull>.5&&uStars>.5){ float md=dot(n,uSun), ang=acos(clamp(md,-1.,1.)); float R=.021; vec3 rr=normalize(cross(uSun,vec3(0.,1.,0.))), uu=cross(rr,uSun); vec2 mp=vec2(dot(n,rr),dot(n,uu))/R; float cr=texture(uNz,mp*.16+.3).r*.6+texture(uNz,mp*.5+.1).r*.4; float disc=smoothstep(1.02,.97,length(mp))*step(0.,md); vec3 mc=vec3(1.,.96,.88)*(.62+.75*smoothstep(.25,.75,cr))*(.55+.45*sqrt(max(1.-dot(mp,mp),0.)))*1.5; float k=smoothstep(.55,.95,uStars); c+=vec3(.55,.62,.85)*(exp(-ang*22.)*.34+exp(-ang*5.)*.07)*k; c=mix(c,mc,disc*k); }
      if(uFull<.5) c=mix(c,uBelow,smoothstep(.02,-.25,n.y)); o=vec4(c,1.); }`}),e=new Gt(new So(1,5),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function op(i){let t=new Je({glslVersion:Rn,uniforms:i,vertexShader:"out vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp float; in vec3 w; out vec4 o; uniform float uGo,uRB,uAmb,uReflA,uLand,uTime; uniform float uCityG,uCityZ; uniform vec3 uCC[15]; uniform sampler2D uRefl,uNoise2; uniform mat4 uReflM; uniform vec3 uCam; ${hs}
    uniform float uRoll,uHigh,uTime2; uniform vec3 uRip[6]; float n2(vec2 p){ return texture(uNoise2,p).r; }
    float box(float x,float a,float b,float e){ return smoothstep(a-e,a+e,x)*(1.-smoothstep(b-e,b+e,x)); }
    void main(){
      vec2 g0=vec2(w.x,w.z-uGo), g=g0-vec2(0.,uRoll); float dist=length(w-uCam), e=.02+dist*.0016; vec3 V=normalize(uCam-w);
      float f=n2(g*.0021)*.6+n2(g*.017)*.4, fine=n2(g*.11), field=n2(floor(g/vec2(420.,330.))*.137);
      vec3 grass=mix(vec3(.020,.032,.024),vec3(.052,.066,.040),f*.7+field*.4); grass*=.75+.5*fine;
      // runway space: z runs away from the threshold
      float rA=box(g0.y,-2900.,160.,1.), rB=box(g0.y,uRB-2900.,uRB+90.,1.), rw=max(rA,rB), th=rA>.5?-20.-(-g.y)*1.:0.;
      float s=rA>.5?(60.-g0.y):(uRB-g.y), sd=s+(rA>.5?uRoll:0.); // metres from the threshold
      float ax=abs(w.x), R=rw*(1.-smoothstep(30.-e,30.+e,ax));
      float tw=box(g.x,-420.,0.,1.)*max(box(mod(g.y,900.),430.,456.,e),0.)*step(.5,rw); R=max(R,tw);
      vec3 asph=vec3(.028,.030,.036)*(.62+.8*fine)*(.85+.3*n2(g*.6)); 
      asph*=1.-.45*exp(-pow(ax-3.8,2.)/7.)*smoothstep(.15,.7,n2(vec2(g.x*.12,g.y*.004)));
      float slab=1.-.35*max(1.-smoothstep(0.,.10+e,abs(mod(g.y,15.)-7.5)),1.-smoothstep(0.,.08+e,abs(mod(g.x+3.75,7.5)-3.75))); asph*=mix(slab,1.,clamp(dist/160.,0.,1.));
      float in30=1.-step(30.,ax), paint=0.;
      paint=max(paint,(1.-smoothstep(.45,.45+e,ax))*box(mod(sd,60.),14.,46.,e*2.)*step(80.,s));
      paint=max(paint,1.-smoothstep(.45,.45+e,abs(ax-28.4)));
      paint=max(paint,box(s,10.,42.,.3)*(1.-smoothstep(.9,.9+e,abs(mod(ax,3.6)-1.8)))*step(1.8,ax)*step(ax,25.));
      paint=max(paint,(1.-smoothstep(3.4,3.4+e,abs(ax-10.)))*box(s,300.,352.,.3));
      paint=max(paint,(1.-smoothstep(1.4,1.4+e,abs(ax-11.)))*(box(s,150.,172.,.3)+box(s,450.,472.,.3)+box(s,600.,622.,.3)));
      if(rA>.5) paint=s>100.?max((1.-smoothstep(.45,.45+e,ax))*box(mod(sd,60.),14.,46.,e*2.),1.-smoothstep(.45,.45+e,abs(ax-28.4))):paint;
      paint*=in30*rw*(.55+.45*smoothstep(.2,.55,n2(g*.23)));
      vec3 alb=mix(grass,asph,R); alb=mix(alb,vec3(.42,.43,.45),paint*.85);
      vec3 amb=(uMid*.7+uHor*.5+uZen*.3)*uAmb*.75, c=alb*(amb*1.25+vec3(.03,.045,.08)*uAmb+uSunC*uSunI*max(uSun.y,0.)*1.1);
      // the landing light, a pool ahead of the nose
      vec2 q=vec2(w.x,w.z+46.)/vec2(13.,34.); c+=alb*vec3(1.,.94,.8)*uLand*5.*exp(-dot(q,q)*1.6);
      if(uCityG>.01){ vec2 k=vec2(g0.x,g0.y-uCityZ); float gl=0.; for(int i=0;i<15;i++){ vec2 h=k-uCC[i].xy; gl+=exp(-dot(h,h)/(uCC[i].z*uCC[i].z*.34)); } vec2 st=abs(fract(mat2(.94,.34,-.34,.94)*k/165.)-.5); float ro=smoothstep(.055+dist*.00002,.0,min(st.x,st.y)); c+=vec3(1.,.52,.20)*min(gl,1.4)*uCityG*(.02+.10*f*f+.42*ro*(.3+f))*smoothstep(140.,330.,ax); }
      // wet tarmac: a mirrored picture, smeared towards the eye
      if(uReflA>.01){ vec4 pr=uReflM*vec4(w.x,0.,w.z,1.); vec2 u=pr.xy/pr.w; float pud=smoothstep(.38,.62,n2(g*.013+.2)*.6+n2(g*.05)*.4); float ro=mix(.030,.006,pud);
        u.x+=(n2(g*.9)-.5)*ro*.5; float rg=0.; for(int i=0;i<6;i++){ float ag=uTime2-uRip[i].z; if(ag<0.||ag>3.2) continue; vec2 dv=w.xz-uRip[i].xy; float d=length(dv), f=d-ag*4.6, wv=sin(f*4.2)*exp(-abs(f)*.95)*exp(-ag*1.25)*smoothstep(0.,.25,ag+.12)/(1.+d*.05); vec2 k=dv/max(d,.05)*wv; u+=vec2(k.x*.030,-k.y*.044+wv*.017); rg+=max(wv,0.); } vec3 r=vec3(0.); float ws=0.; for(int i=0;i<9;i++){ float k=(float(i)+.5+(n2(g*3.1+float(i)*.37)-.5))/9.; float wt=exp(-k*2.4); r+=textureLod(uRefl,vec2(u.x,u.y-(k-.12)*ro*4.),mix(1.6,.3,pud)).rgb*wt; ws+=wt; }
        float F=.03+.97*pow(1.-max(V.y,0.),5.); c=mix(c,r/ws,clamp((F+rg*.35)*mix(.34,.95,max(pud,min(rg*1.5,1.)))*mix(.12,1.,R)*uReflA,0.,1.)); }
      // the aircraft sits on the ground: tyre contact and the shade below it
      float lowK=exp(-uHigh*.09), tk=exp(-uHigh*2.2), sh=0.; vec2 b=w.xz; sh+=.55*exp(-pow(b.x/2.7,2.)-pow(b.y/17.,4.)); float wx=abs(b.x); sh=max(sh,.42*(1.-smoothstep(13.,17.5,wx))*exp(-pow((b.y+1.6-wx*.42)/mix(4.4,1.5,min(wx/16.,1.)),2.)));
      float tc=0.; for(int i=0;i<3;i++){ vec2 q2=(b-(i==0?vec2(3.79,.9):i==1?vec2(-3.79,.9):vec2(0.,-12.1)))/(i==2?vec2(.62,.5):vec2(.95,.72)); tc=max(tc,exp(-dot(q2,q2)*1.1)); }
      c*=(1.-sh*lowK)*(1.-.9*tc*tk);
      o=vec4(c,1.); }`}),e=new Gt(new je(4e4,4e4),t);return e.rotation.x=-Math.PI/2,e}function Fr(i="",t={},e=""){return new Je({glslVersion:Rn,transparent:!0,depthWrite:!1,blending:Ar,uniforms:{uH:{value:900},uGain:{value:1},uTime:{value:0},...t},vertexShader:`in vec3 color; in vec2 info; out vec3 c; uniform float uH,uGain,uTime; ${i} void main(){ vec3 P=position; vec3 C=color; float S=info.x,G=uGain; ${e} vec4 m=viewMatrix*modelMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; float d=max(-m.z,.1); float s=S*uH*projectionMatrix[1][1]*.5/d*2.; float kk=clamp(s/2.2,.06,1.); gl_PointSize=clamp(max(s,2.2),0.,uH*.09); c=C*G*kk*exp(-d*.00011); }`,fragmentShader:"in vec3 c; out vec4 o; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=exp(-r*r*16.)+.05*exp(-r*r*2.6); a*=smoothstep(1.,.7,r); o=vec4(c*a,1.); }"})}function Zo(i,t){let e=new Oe,n=[],s=[],r=[],o=new ae;for(let l of i)n.push(l[0],l[1],l[2]),o.set(l[3]),s.push(o.r*l[5],o.g*l[5],o.b*l[5]),r.push(l[4],l[6]||0);e.setAttribute("position",new te(n,3)),e.setAttribute("color",new te(s,3)),e.setAttribute("info",new te(r,2));let a=new es(e,t);return a.frustumCulled=!1,a}function ap(){let i=[],t="#ffe2b0",e="#5a86ff";for(let n of[60,gc]){for(let s=0;s<=2800;s+=40){for(let r of[-31.5,31.5])i.push([r,.35,n-s,s>2200?"#ffb347":t,.42,9,n>0&&s>100?40:0]);s>60&&s%40===0&&i.push([0,.08,n-s-20,"#fff4e0",.2,5,n>0?40:0])}for(let s=-30;s<=30;s+=3)i.push([s,.3,n+3,"#38ff8a",.36,7]),i.push([s,.3,n-2820,"#ff3a2c",.36,7]);for(let s=30;s<900;s+=20)for(let r of[9,11,13])s%20===10&&n<0&&i.push([r,.1,n-s,t,.2,5],[-r,.1,n-s,t,.2,5]);for(let s=40;s<=860;s+=30){for(let r=-4;r<=4;r+=2)i.push([r,.6,n+s+(n>0?130:0),"#fff1d6",.45,10]);if(s===310)for(let r=-26;r<=26;r+=2.6)i.push([r,.6,n+s+(n>0?130:0),"#fff1d6",.45,10])}for(let s=0;s<4;s++)i.push([-46-s*5,.7,n-330,s<2?"#ffffff":"#ff4030",.5,14]);for(let s=0;s<2700;s+=50)for(let r of[-150,-178])i.push([r,.3,n-s,e,.3,5,n>0?50:0])}return i}var Yo=[[-2600,-13800,1500],[2300,-15100,1700],[-1500,-17600,1300],[900,-19e3,1900],[4300,-13e3,1300],[-4300,-16200,1500],[3600,-18200,1500],[-900,-11900,900],[1300,-11200,800],[-760,-14250,560],[820,-13700,640],[-700,-12900,620],[640,-12300,600],[-900,-15080,520],[980,-14900,520]];function lp(i,t){let e=Yo,n=document.createElement("canvas");n.width=n.height=480;let s=n.getContext("2d",{willReadFrequently:!0});s.scale(20,20),s.fill(new Path2D(Wo));let r=s.getImageData(0,0,480,480).data,o=[];for(let S=0;S<480;S+=2)for(let m=0;m<480;m+=2)r[(S*480+m)*4+3]>128&&o.push([m/480-.5,.5-S/480]);let a=[],l=[],c=[],u=[],f=new ae;for(let S=0;S<i;S++){let m=e[Math.min(e.length-1,Math.floor(Ie()*e.length))],x=Ie()*6.283,_=Math.pow(Ie(),.72)*m[2],w=.35+m[0]*2e-4,y=Math.cos(x)*_,A=Math.sin(x)*_,M=Ie()<.3;Ie()<.5?y=Math.round(y/(M?330:82))*(M?330:82)+(Ie()-.5)*7:A=Math.round(A/(M?330:82))*(M?330:82)+(Ie()-.5)*7;let h=m[0]+y*Math.cos(w)-A*Math.sin(w),v=m[1]+y*Math.sin(w)+A*Math.cos(w),R=v>gc+900?120:250;Math.abs(h)<R&&(h+=Math.sign(h||1)*(R+20)),a.push(h,3+Ie()*Ie()*34,v);let T=Ie();f.set(T<.62?"#ffab52":T<.86?"#ffe3b8":T<.95?"#cfe0ff":T<.985?"#ff5038":"#54e0b0");let P=(M?2.1:1)*(.6+Ie()*1.6);l.push(f.r*P,f.g*P,f.b*P),c.push(1.1+Ie()*1.4,Ie());let O=o[Math.floor(Ie()*o.length)];u.push(O[0]+(Ie()-.5)*.004,O[1]+(Ie()-.5)*.004,S%2?Ie():-1)}let p=new Oe;p.setAttribute("position",new te(a,3)),p.setAttribute("color",new te(l,3)),p.setAttribute("info",new te(c,2)),p.setAttribute("goal",new te(u,3));let d=Fr("in vec3 goal; uniform float uMorph,uMS; uniform vec3 uMP; uniform vec3 uPtr;",t,`
    if(goal.z>=0.&&uMorph>0.){ float k=clamp(uMorph*1.9-goal.z*.9,0.,1.); k=k*k*(3.-2.*k); vec3 T=uMP+vec3(goal.xy*uMS,(info.y-.5)*3.);
      T.xy+=vec2(sin(uTime*.7+info.y*40.),cos(uTime*.9+info.y*31.))*.16; vec2 a=T.xy-uPtr.xy; float l=length(a); T.xy+=a/max(l,.01)*uPtr.z*exp(-l*l*.012)*9.;
      vec3 A=P; vec3 M=mix(A,T,k); M.y+=sin(k*3.1416)*(120.+info.y*260.); M.x+=sin(k*3.1416)*sin(info.y*50.)*160.; P=M; S=mix(S,.42,k); C=mix(C,vec3(1.,.62,.2)*(1.1+info.y*1.5),k); G=mix(uGain,1.,k); }
    G*=.8+.2*sin(uTime*(1.+info.y*3.)+info.y*90.);`),g=new es(p,d);return g.frustumCulled=!1,g}var hh=(i,t,e)=>{let n=new ci,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.absarc(s-e,-r+e,e,-Math.PI/2,0),n.lineTo(s,r-e),n.absarc(s-e,r-e,e,0,Math.PI/2),n.lineTo(-s+e,r),n.absarc(-s+e,r-e,e,Math.PI/2,Math.PI),n.lineTo(-s,-r+e),n.absarc(-s+e,-r+e,e,Math.PI,Math.PI*1.5),n};function xc({w:i,h:t,r:e,tex:n,tex2:s,frost:r,crop:o}){let a=new Re,l=(_,w,y,A,M,h)=>{let v=hh(i+_*2,t+_*2,e+_);v.holes.push(new wi(hh(i+w*2,t+w*2,Math.max(.05,e+w)).getPoints(24)));let R=new Gi(v,{depth:y,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:6,curveSegments:28}),T=new Gt(R,M);return T.position.z=A,a.add(T),T};l(.44,.1,.16,-.02,new ui({color:"#eceff3",roughness:.5,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.62,emissive:"#fff6ea",emissiveIntensity:.13}),.075),l(.07,0,.06,0,new ui({color:"#141b2b",roughness:.5}),.03);let c=document.createElement("canvas");c.width=256,c.height=Math.round(256*t/i);let u=c.getContext("2d",{willReadFrequently:!1});u.fillStyle="#000",u.fillRect(0,0,c.width,c.height);let f=new zn(c),p={uA:{value:n},uA2:{value:s||n},uX:{value:0},uFrost:{value:r},uWipe:{value:f},uClear:{value:0},uSz:{value:new dt(i,t)},uRad:{value:e},uSunV:{value:new U},uSunCol:{value:new U(1,1,1)},uSkyC:{value:new U(1,1,1)},uCrop:{value:new Fe(...o||[0,0,1,1])},uGainW:{value:1}},d=new Gt(new je(i,t),new Je({glslVersion:Rn,uniforms:p,vertexShader:"out vec2 v; out vec3 n,e; void main(){ v=uv; vec4 m=modelViewMatrix*vec4(position,1.); e=-m.xyz; n=normalMatrix*vec3(0.,0.,1.); gl_Position=projectionMatrix*m; }",fragmentShader:`in vec2 v; in vec3 n,e; out vec4 o; uniform sampler2D uA,uA2,uFrost,uWipe; uniform float uX,uClear,uRad,uGainW; uniform vec2 uSz; uniform vec3 uSunV,uSunCol,uSkyC; uniform vec4 uCrop;
      float F(vec2 p){ return texture(uFrost,p).r; }
      void main(){ vec2 q=abs((v-.5)*uSz)-uSz*.5+uRad; if(length(max(q,0.))+min(max(q.x,q.y),0.)>uRad) discard;
        float ed=-(length(max(q,0.))+min(max(q.x,q.y),0.)-uRad); vec3 N=normalize(n),E=normalize(e); vec2 fu=(v-.5)*uSz*.21+.5;
        float f=F(fu),f2=F(fu*2.3+.31); vec2 gr=vec2(F(fu+vec2(.003,0.))-F(fu-vec2(.003,0.)),F(fu+vec2(0.,.003))-F(fu-vec2(0.,.003)));
        vec2 c=(v-.5)*vec2(1.,1.)*2.; float mid=1.-smoothstep(uClear-.35,uClear+.12,length(c)*.82), w=max(texture(uWipe,v).r,mid);
        float ice=clamp(1.15-ed*.32,.55,1.15); ice=smoothstep(w*1.7-.25,w*1.7+.28,ice*.55+f*.62+f2*.14);
        vec2 par=E.xy*.03; vec2 u=uCrop.xy+(v-par*.4)*uCrop.zw; vec2 b=u+gr*.10*ice; float lod=ice*6.2;
        vec3 a=mix(textureLod(uA,b,lod).rgb,textureLod(uA2,b,lod).rgb,uX)*uGainW;
        vec3 fr=uSkyC*(.42+.75*f)+uSunCol*pow(max(dot(normalize(N+vec3(gr*7.,0.)),normalize(uSunV+E)),0.),26.)*1.6*f;
        vec3 col=mix(a,mix(a,fr,.36+.52*smoothstep(.12,.75,f*.8+f2*.35)),ice);
        float gl=pow(1.-max(dot(N,E),0.),4.); col+=uSkyC*gl*.6; col+=uSkyC*.07*smoothstep(.02,.0,abs(fract((v.x+v.y*.35)*.8+.12)-.5)-.09)*(1.-ice);
        col*=mix(.35,1.,smoothstep(0.,.14,ed)); o=vec4(col,1.); }`}));d.position.z=-.02,a.add(d);let g=new Gt(new Ps(hh(i+.5,t+.5,e+.25),20),new sn({color:"#0b101c",side:xn}));g.position.z=-.06,a.add(g);let S=null;return{G:a,pane:d,u:p,wipeAt:_=>{let w=_.x*c.width,y=(1-_.y)*c.height,A=30;u.globalCompositeOperation="lighter";let M=S||[w,y],h=Math.max(1,Math.ceil(Math.hypot(w-M[0],y-M[1])/7));for(let v=1;v<=h;v++){let R=M[0]+(w-M[0])*v/h,T=M[1]+(y-M[1])*v/h,P=u.createRadialGradient(R,T,2,R,T,A);P.addColorStop(0,"rgba(255,255,255,.55)"),P.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=P,u.fillRect(R-A,T-A,A*2,A*2)}S=[w,y],f.needsUpdate=!0},regrow:()=>{u.globalCompositeOperation="source-over",u.fillStyle="rgba(0,0,0,.02)",u.fillRect(0,0,c.width,c.height),f.needsUpdate=!0},lift:()=>{S=null}}}function cp(i=420){let t=[],e=[];for(let o=0;o<i;o++){let a=o%5;t.push(...a===4?[0,.15,-11.7]:[a%2?3.79:-3.79,.15,1.3]),e.push(Ie(),Ie()*2-1,Ie(),a===4?.5:1)}let n=new Oe;n.setAttribute("position",new te(t,3)),n.setAttribute("seed",new te(e,4));let s=new Je({glslVersion:Rn,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uH:{value:900},uV:{value:0},uCol:{value:new U}},vertexShader:"in vec4 seed; uniform float uTime,uH,uV; out float a; void main(){ float t=fract(uTime*(1.1+seed.x*.5)+seed.x*7.); vec3 P=position; P.x+=seed.y*(.35+t*2.6)*seed.w; P.y+=(t*(1.-t*.75)*4.2*(.35+seed.z))*seed.w*uV; P.z+=t*24.*uV*(.6+seed.z*.5); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=min((.35+t*2.6)*seed.w*uH*projectionMatrix[1][1]*.5/max(-m.z,.5),uH*.3); a=smoothstep(0.,.06,t)*(1.-t)*(1.-t)*.30*uV; }",fragmentShader:"in float a; out vec4 o; uniform vec3 uCol; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(uCol,a*smoothstep(1.,.1,r)); }"}),r=new es(n,s);return r.frustumCulled=!1,r.renderOrder=5,r}function up(){let i=new Re,t=M=>new sn({roughness:.8,...M}),e=(M,h,v)=>{let R=document.createElement("canvas");R.width=M*16,R.height=h*16;let T=R.getContext("2d");T.fillStyle="#04060c",T.fillRect(0,0,R.width,R.height);let P=v,O=()=>(P=P*16807%2147483647)/2147483647;for(let L=0;L<h;L++)for(let B=0;B<M;B++){let k=O();if(k<.12)continue;let z=.35+k*.65;T.fillStyle=`rgb(${255*z|0},${(206+O()*22)*z|0},${(138+O()*50)*z|0})`,T.fillRect(B*16+1,L*16+2,14,12)}let I=new zn(R);return I.colorSpace=Ke,I.anisotropy=8,I.wrapS=jn,I},n=t({color:"#6f7788"}),s=t({color:"#aab1bd",roughness:.5,metalness:.3}),r=t({color:"#252c3a"}),o=[],a=(M,h)=>{let v=new sn({color:"#0a0f1a",roughness:.2,metalness:.1,emissive:"#ffffff",emissiveMap:M});return v.userData.k=h,o.push(v),v},l=(M,h,v,R,T,P,O)=>{let I=new Gt(new Wn(M,h,v),R);return I.position.set(T,P,O),i.add(I),I},c=a(e(96,5,77),.85),u=a(e(40,3,1234),.85);for(let M of[1,-1]){let h=M*340;l(46,17,360,c,h,8.5,0);let v=new Gt(new Be(62,62,384,40,1,!1,-.52,1.04),s);v.rotation.x=Math.PI/2,v.rotation.y=0,v.scale.set(1,1,.42),v.position.set(h,-4.4,0),v.rotation.set(-Math.PI/2,0,0),i.add(v),l(47,1.2,362,r,h,5.7,0),l(47,1,362,r,h,11.4,0);for(let R of[-250,250])l(17,9,190,u,h-M*40,6.5,R),l(19,1,194,s,h-M*40,11.4,R);for(let[R,T]of[[430,70],[520,70],[-430,82]]){l(60,20,T,n,h+M*10,10,R);let P=new Gt(new Be(T/2,T/2,60,28,1,!1,Math.PI/2,Math.PI),s);P.rotation.z=Math.PI/2,P.rotation.y=0,P.scale.set(.42,1,1),P.position.set(h+M*10,20,R),i.add(P)}}let f=new Gt(new Be(3.3,5.2,52,24),n);f.position.set(-252,26,150),i.add(f);let p=a(e(28,1,9),1.9),d=new Gt(new Be(8.6,6.6,6,24,1,!0),p);d.position.set(-252,55,150),i.add(d);let g=new Gt(new Be(7,9.2,1.6,24),r);g.position.set(-252,58.8,150),i.add(g);let S=new Gt(new Be(6.8,3.6,3.4,24),r);S.position.set(-252,50.4,150),i.add(S);let m=new Gt(new Be(.2,.3,11,8),r);m.position.set(-252,65,150),i.add(m);let x=t({color:"#d6dbe3",roughness:.4}),_=["#16233f","#7d2b2b","#2c5a52","#c98a2f"].map(M=>t({color:M,roughness:.5})),w=0;for(let M of[1,-1])for(let h of[-290,-236,-60,0,60,236,290]){let v=new Re,R=new Gt(new As(2,29,6,18),x);R.rotation.x=Math.PI/2,v.add(R);let T=new Gt(new Wn(33,.4,4),x);T.position.set(0,-.8,1),v.add(T);for(let L of[1,-1]){let B=new Gt(new Be(1.1,1,3.6,14),_[w%4]);B.rotation.x=Math.PI/2,B.position.set(L*5.6,-2,-.9),v.add(B)}let P=new ci;P.moveTo(0,0),P.lineTo(5.4,0),P.lineTo(6.6,6.2),P.lineTo(4.4,6.2),P.closePath();let O=new Gt(new Gi(P,{depth:.35,bevelEnabled:!1}),_[w++%4]);O.rotation.y=-Math.PI/2,O.position.set(.17,1.4,9.6),v.add(O);let I=new Gt(new Wn(12,.25,2.2),x);I.position.set(0,1.1,14.6),v.add(I),v.position.set(M*(Math.abs(h)>100?246:252),4,h),v.rotation.y=M*-Math.PI/2,i.add(v)}let y=[];for(let M of[1,-1])for(let h=-330;h<=330;h+=55){for(let v of[-1.6,0,1.6])y.push([M*262,25,h+v,"#ffe9c4",1.5,15]);l(.35,25,.35,r,M*262,12.5,h)}for(let M of[1,-1])for(let h=-340;h<=340;h+=20)y.push([M*225,.5,h,"#4f7dff",.3,5]);y.push([-252,71,150,"#ff3322",1,16]);let A=Zo(y,Fr());return i.add(A),i.traverse(M=>{M.castShadow=!1,M.receiveShadow=!1}),{G:i,lit:o,P:A}}function hp(i){let t=new Wn(1,1,1);t.translate(0,.5,0);let e=new Je({glslVersion:Rn,uniforms:{...i,uK:{value:1}},vertexShader:"out vec3 q; out vec3 n; flat out float id; flat out vec3 sz; void main(){ sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); q=position*sz; n=normal; id=float(gl_InstanceID); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; in vec3 q; in vec3 n; flat in float id; flat in vec3 sz; out vec4 o; uniform float uK,uAmb,uTime; uniform vec3 uHor,uMid,uZen,uSunC; uniform float uSunI; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      void main(){ vec3 base=mix(vec3(.035,.042,.06),vec3(.08,.075,.075),h(vec2(id,3.))); vec3 c=base*(uMid+uHor)*uAmb*.8*(.6+.4*n.y); if(n.y<.5){ float u=abs(n.x)>.5?q.z:q.x; vec2 g=vec2(u/3.4,q.y/3.6), f=fract(g), i=floor(g); float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.3,f.y)*smoothstep(.86,.76,f.y); float r=h(i+id*17.3+n.xz*5.), fl=h(vec2(i.y,id)); float on=step(mix(.50,.72,h(vec2(id,21.))),r*.75+fl*.35); vec2 fw=fwidth(g); float far=clamp(max(fw.x,fw.y)*1.4,0.,1.); vec3 wc=mix(vec3(1.,.70,.36),vec3(.82,.90,1.),step(.78,h(vec2(id,9.)))); float bb=mix(.25,1.,h(vec2(id,5.)))*(abs(n.x)>.5?1.:.55); float hgt=q.y/sz.y; c+=wc*uK*bb*mix(w*on*(.35+r*.9),.075*(.5+.9*smoothstep(.35,.7,h(vec2(floor(q.y/11.),id)))),far); c+=wc*uK*.05*exp(-q.y*.09); c+=vec3(1.,.8,.55)*uK*.5*smoothstep(.975,.99,hgt)*step(.72,h(vec2(id,33.))); } else c+=vec3(1.,.12,.06)*uK*.0; o=vec4(c,1.); }`}),n=330,s=new Ts(t,e,n),r=new Ee,o=new an,a=[],l=0;for(;l<n;){let c=Yo[Math.floor(Ie()*Yo.length)],u=Math.pow(Ie(),1.4)*c[2]*.55,f=Ie()*6.283,p=c[0]+Math.cos(f)*u,d=c[1]+Math.sin(f)*u;if(Math.abs(p)<470){Ie()<.02&&l++;continue}let g=1-u/(c[2]*.55),S=22+Ie()*46+Math.pow(g,2.2)*Ie()*170,m=18+Ie()*26;o.setFromAxisAngle(new U(0,1,0),.35+c[0]*2e-4),r.compose(new U(p,0,d),o,new U(m,S,16+Ie()*24)),s.setMatrixAt(l++,r),S>95&&a.push([p,S+3,d,"#ff3a28",2.4,9])}return s.frustumCulled=!1,{o:s,tips:a}}function dp(){let i=new Re,t=new Je({glslVersion:Rn,transparent:!0,depthWrite:!1,depthTest:!1,side:$e,uniforms:{uTime:{value:0},uK:{value:0},uCol:{value:new U},uNz:{value:null},uDepth:{value:null}},vertexShader:"out vec2 v; out float dd; uniform float uTime; void main(){ v=uv; float L=uv.x*uv.x*620.; vec4 a=modelMatrix*vec4(0.,0.,L,1.), b=modelMatrix*vec4(0.,0.,L+1.,1.); vec3 dir=normalize(b.xyz-a.xyz), e=normalize(cameraPosition-a.xyz); vec3 s=normalize(cross(dir,e)); float w=.35+pow(uv.x,.9)*8.5; a.xyz+=s*(uv.y-.5)*2.*w; a.y-=uv.x*uv.x*10.; dd=length(cameraPosition-a.xyz); gl_Position=projectionMatrix*viewMatrix*a; }",fragmentShader:"in vec2 v; in float dd; out vec4 o; uniform float uTime,uK; uniform vec3 uCol; uniform sampler2D uNz,uDepth; uniform vec2 uR; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float x=v.x*v.x*620., y=abs(v.y-.5)*2.; float n=texture(uNz,vec2(x*.004-uTime*.02,v.y*.35)).r*.7+texture(uNz,vec2(x*.021-uTime*.09,v.y*.9)).r*.45; float a=smoothstep(1.,.05,y+(n-.5)*.75)*smoothstep(.02,.14,v.x)*pow(1.-v.x,1.3)*.36; a*=smoothstep(8.,46.,dd)*uK; o=vec4(uCol,a); }"});for(let e of[1,-1]){let n=new je(1,1,90,1);n.translate(.5,.5,0);let s=new Gt(n,t);s.frustumCulled=!1,s.renderOrder=6,s.position.set(5.75*e,-2.28,3),i.add(s)}return{G:i,m:t}}function fp(){let i=new Re,t={uTime:{value:0},uDepth:{value:null},uSuck:{value:0},uJet:{value:0},uWave:{value:0},uH:{value:900}},e="uniform sampler2D uDepth; bool hid(){ return gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r; }",n={glslVersion:Rn,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ar,uniforms:t},s=900,r=[],o=[];for(let m=0;m<s;m++)r.push(0,0,0),o.push(Ie(),Ie(),Ie(),Ie());let a=new Oe;a.setAttribute("position",new te(r,3)),a.setAttribute("seed",new te(o,4));let l=new es(a,new Je({...n,vertexShader:"in vec4 seed; uniform float uTime,uSuck,uH; out float k; void main(){ float t=fract(uTime*(.55+seed.x*.5)+seed.y*9.); float e=t*t; float r=mix(1.6+seed.z*5.2,.25+seed.z*.6,pow(e,.55)); float an=seed.w*6.283+e*7.+uTime*.6; vec3 P=vec3(cos(an)*r,sin(an)*r,mix(-7.5-seed.x*4.,.5,e)); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp((.035+seed.x*.05)*uH*projectionMatrix[1][1]/max(-m.z,.5),1.5,26.); k=smoothstep(0.,.25,t)*smoothstep(1.,.9,t)*uSuck*(.4+seed.z); }",fragmentShader:`in float k; out vec4 o; ${e} void main(){ if(hid()) discard; float r=length(gl_PointCoord-.5)*2.; o=vec4(vec3(1.,.62,.2)*k*3.2*exp(-r*r*5.)*smoothstep(1.,.7,r),1.); }`})),c=new Be(1,1,1,40,60,!0);c.rotateX(Math.PI/2),c.translate(0,0,.5);let u=(m,x,_,w,y)=>new Gt(c,new Je({...n,side:$e,vertexShader:`out vec3 q,n,e; uniform float uJet,uTime; void main(){ float t=position.z; float w=mix(${m.toFixed(2)},${x.toFixed(2)},pow(t,.8))*(1.+.05*sin(t*40.-uTime*50.)*t); vec3 P=vec3(position.xy*w,3.4+t*${_.toFixed(1)}*uJet); q=vec3(position.xy,t); vec4 m=modelViewMatrix*vec4(P,1.); e=-m.xyz; n=normalMatrix*vec3(position.xy,0.); gl_Position=projectionMatrix*m; }`,fragmentShader:`in vec3 q,n,e; out vec4 o; uniform float uJet,uTime; ${e} void main(){ if(hid()) discard; float f=pow(abs(dot(normalize(n),normalize(e))),${y.toFixed(1)}); float d=.62+.55*pow(.5+.5*cos(q.z*44.-uTime*3.),4.)*exp(-q.z*3.); float fl=.85+.15*sin(uTime*71.+q.z*30.); o=vec4(${w}*f*d*fl*pow(1.-q.z,1.6)*uJet*1.75,1.); }`})),f=u(.74,2.1,19,"mix(vec3(1.6,.80,.26),vec3(1.4,.34,.06),q.z)",1.6),p=u(.4,.75,11,"mix(vec3(1.5,1.9,3.2),vec3(.7,.75,1.6),q.z)",1.2),d=(m,x,_,w)=>{let y=new je(2,2);y.rotateX(m);let A=new Gt(y,new Je({...n,side:$e,vertexShader:`out vec2 v; uniform float uWave; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*${_.toFixed(1)},1.); }`,fragmentShader:`in vec2 v; out vec4 o; uniform float uWave,uTime; ${e} void main(){ if(uWave<=0.||hid()) discard; float r=length(v), a=atan(v.y,v.x), R=uWave*.97, d=r-R; float w=mix(.012,.05,uWave), e=exp(-d*d/(w*w)); float tail=smoothstep(R-.34,R,r)*step(r,R)*.05; o=vec4(${w}*(e*2.1+tail)*pow(1.-uWave,1.25)*smoothstep(1.,.9,r),1.); }`}));return A.position.y=x,A},g=d(0,0,30,"vec3(1.,.72,.38)"),S=d(-Math.PI/2,-1.75,60,"vec3(.62,.74,1.)*.7");for(let m of[l,f,p,g,S])m.frustumCulled=!1,i.add(m);return{G:i,U:t,wave2:S}}var vc=i=>new URL(i,import.meta.url).href,Qe=i=>document.querySelector(i),Nn=document.documentElement,Ur=new URLSearchParams(location.search),Ve=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),kt=(i,t,e)=>{let n=Ve((e-i)/(t-i));return n*n*(3-2*n)},Ge=(i,t,e)=>i+(t-i)*e;function vp(i){let t=i.length,e=i[0].length-1,n=(r,o)=>(i[r+1][o]-i[r][o])/(i[r+1][0]-i[r][0]),s=i.map((r,o)=>Array.from({length:e},(a,l)=>{let c=l+1;if(!o||o===t-1)return 0;let u=n(o-1,c),f=n(o,c);return u*f<=0?0:2*u*f/(u+f)}));return r=>{if(r<=i[0][0])return i[0].slice(1);if(r>=i[t-1][0])return i[t-1].slice(1);let o=0;for(;r>i[o+1][0];)o++;let a=i[o+1][0]-i[o][0],l=(r-i[o][0])/a,c=l*l,u=c*l;return Array.from({length:e},(f,p)=>(2*u-3*c+1)*i[o][p+1]+(u-2*c+l)*a*s[o][p]+(3*c-2*u)*i[o+1][p+1]+(u-c)*a*s[o+1][p])}}var kn=4.15,pp=vp([[0,0,kn,0,0],[.07,6,kn,0,0],[.12,170,kn,0,0],[.17,820,kn,0,0],[.183,1040,kn,1.2,0],[.197,1290,kn+.15,7,0],[.205,1440,kn+3,9.5,0],[.222,1790,44,12,0],[.26,2600,205,13,-3],[.3,3500,420,11,-7],[.345,4700,800,8,-3],[.39,6e3,1e3,2,0],[.66,9600,1040,1,0],[.74,11e3,1030,.5,5],[.8,12100,900,-2.5,2],[.855,13300,520,-2.5,0],[.9,14500,190,1,0],[.935,15450,38,2.6,0],[.952,15960,kn+1,4.2,0],[.965,16330,kn,0,0],[.985,16720,kn,0,0],[1,16790,kn,0,0]]),j_=vp([[0,-15.5,-2.3,-36,0,.4,-4,33,.19,-.03],[.06,-19,-2.5,-31,0,.4,-4,33,.17,-.03],[.12,-31,-2.6,-14,0,.8,-1,36,.04,0],[.165,-37,-2.7,7,0,1.2,-3,38,.03,-.13],[.21,-19,-4,33,0,1.5,-4,42,.06,.02],[.26,-14,-1,44,0,3,-14,44,.12,0],[.31,-17,4,40,0,1.5,-8,40,.14,0],[.35,6,9,46,0,1,-8,40,.1,0],[.4,56,20,96,0,0,0,40,-.27,-.25],[.6,86,20,82,0,0,0,38,-.28,-.25],[.672,78,18,88,0,0,0,38,-.12,-.12],[.7,40,13,82,0,.3,-3,38,.02,-.06],[.735,-22,6,56,0,.6,-3,37,.14,-.08],[.765,-31,3,41,0,.6,-2,36,.16,-.09],[.815,-10,15,46,0,-2,-14,44,.16,.1],[.86,7,13,50,0,-6,-34,48,.16,.1],[.905,7,6.5,47,0,-.5,-30,46,.06,-.04],[.945,-15,-.6,36,0,0,-8,42,.06,-.03],[.97,-21,-2.2,33,0,1.6,-10,42,.14,-.08],[1,-15,-2.3,42,0,8.2,-30,46,.25,-.02]]),Q_=[[.385,.485],[.475,.575],[.565,.665]],ds=.672,fs=.5,Or=.7,Ii=.07,mp=ds/(fs-Ii/2),gp=(1-ds)/(1-Or-Ii/2),ph=i=>i<fs-Ii?i*mp:i<fs?ds-mp*(fs-i)**2/(2*Ii):i<Or?ds:i<Or+Ii?ds+gp*(i-Or)**2/(2*Ii):1-(1-i)*gp,xp=i=>Ve((i-fs+Ii*.55)/(Or-fs+Ii*1.1)),fh=i=>{let t=0,e=1;for(let n=0;n<40;n++){let s=(t+e)/2;ph(s)<i?t=s:e=s}return i>ds?e:t},ty=matchMedia("(prefers-reduced-motion: reduce)").matches,Pi=matchMedia("(pointer: coarse)").matches,ti=Qe("#world"),Jo=null;try{Jo=ti.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{}var ey=Jo&&Jo.getExtension("EXT_color_buffer_float")&&!Ur.has("flat");!ey||ty?Nn.classList.add("flat"):ny().catch(i=>{console.error(i),Nn.classList.remove("gl"),Nn.classList.add("flat")});async function ny(){Nn.classList.add("gl");let i=Qe("#load"),t=Qe("#loadbar"),e=0,n=()=>{t.style.transform=`scaleX(${++e/10})`},s=new Eo,r=(N,K)=>s.loadAsync(vc(N)).then(Q=>(K&&(Q.colorSpace=Ke),Q.anisotropy=8,n(),Q)),o=Promise.race([Promise.all([document.fonts.load('500 40px "Bodoni Moda"'),document.fonts.load('400 40px "Bodoni Moda"')]),new Promise(N=>setTimeout(N,2500))]),[a,l,c,u,f,p,d,g,S]=await Promise.all([new Promise((N,K)=>{let Q=new Image;Q.onload=()=>{n(),N(Q)},Q.onerror=K,Q.src=vc("noise.webp")}),r("frost.webp"),r("../cruise.webp",1),r("../hero-dawn.webp",1),r("../hero-day.webp",1),r("../hero-dusk.webp",1),r("../hero-night.webp",1),r("../log-panel.webp",1),r("laptop.webp",1),o]);l.wrapS=l.wrapT=jn;let m=new lc({canvas:ti,context:Jo,antialias:!1});m.autoClear=!1,m.info.autoReset=!1,m.shadowMap.enabled=!0,m.shadowMap.type=Ns,m.outputColorSpace=Es;let x=(()=>{let N=document.createElement("canvas");N.width=2048,N.height=1024;let K=N.getContext("2d",{willReadFrequently:!0});K.drawImage(a,0,0);let Q=K.getImageData(0,0,2048,1024).data,gt=new Uint8Array(128**3),Ut=0;for(let Qt=0;Qt<128;Qt++)for(let de=0;de<128;de++){let ke=(((Qt>>4)*128+de)*2048+(Qt&15)*128)*4;for(let Ye=0;Ye<128;Ye++,ke+=4)gt[Ut++]=Q[ke]}let At=new gr(gt,128,128,128);At.format=Cr,At.type=Tn,At.minFilter=At.magFilter=cn,At.wrapS=At.wrapT=At.wrapR=jn,At.unpackAlignment=1,At.needsUpdate=!0;let Wt=new Uint8Array(256*256*4);for(let Qt=0;Qt<256;Qt++)for(let de=0;de<256;de++){let ke=gt[(Qt>>1)*128+(de>>1)],Ye=(Qt*256+de)*4;Wt[Ye]=Wt[Ye+1]=Wt[Ye+2]=Ve((ke-60)*1.7,0,255),Wt[Ye+3]=255}let $t=new ws(Wt,256,256);return $t.wrapS=$t.wrapT=jn,$t.minFilter=hi,$t.magFilter=cn,$t.generateMipmaps=!0,$t.anisotropy=8,$t.needsUpdate=!0,{t:At,t2:$t}})(),_=()=>new U,w=()=>new Ee,y={uBand:{value:_()},uZen:{value:_()},uMid:{value:_()},uHor:{value:_()},uSunC:{value:_()},uSun:{value:_()},uStars:{value:0},uSunI:{value:1},uAmb:{value:1},uCam:{value:_()},uInvP:{value:w()},uCamW:{value:w()},uNear:{value:.4},uFar:{value:26e3},uBelow:{value:_()},uTime:{value:0}},A={value:1},M=new Qi,h=new yn(36,1,.4,26e3);M.add(h);let v=dh({...y,uFull:{value:1},uHill:A,uNz:{value:x.t2}});M.add(v);let R=new Qi,T=dh({...y,uFull:{value:0},uHill:{value:0},uNz:{value:x.t2}});R.add(T);let P={...y,uGo:{value:0},uRB:{value:gc},uReflA:{value:1},uLand:{value:0},uRefl:{value:null},uNoise2:{value:x.t2},uCityG:{value:0},uTime2:y.uTime,uRip:{value:Array.from({length:6},()=>new U(0,0,-99))},uRoll:{value:0},uHigh:{value:0},uCityZ:{value:0},uCC:{value:Yo.map(N=>new U(...N))},uReflM:{value:w()}},O=op(P);M.add(O);let I=Jf(),L=new Re;L.add(I.G),M.add(L),n();let B={uBand:y.uBand,uZen:y.uZen,uMid:y.uMid,uHor:y.uHor,uSunC:y.uSunC,uSun:y.uSun,uStars:y.uStars,uSunI:y.uSunI,uAmbT:y.uAmb,uShipI:{value:w()},uRT:{value:1},uB:{value:330},uT:{value:760},uCov:{value:.5},uSig:{value:.02},uFrame:{value:0},uLowG:{value:1},uFlex:{value:0},uHits:{value:Array.from({length:8},()=>new Fe(0,0,0,0))},uOff:{value:new dt},uN:{value:x.t}};{let N=new Set;I.G.traverse(K=>{let Q=K.material;!Q||N.has(Q)||!Q.isMeshStandardMaterial||Q.transparent||(N.add(Q),Q.metalness>.95?uh(Q,B,.72):Q.isMeshPhysicalMaterial&&uh(Q,B,.045))})}I.frameM.uniforms.uHits.value=B.uHits.value,I.touchable.forEach(N=>{N.material=new wn({side:$e})});let k=sp(S);M.add(k.G,k.lamps);let z=new br(16777215,1);z.castShadow=!0,z.shadow.mapSize.set(2048,2048),Object.assign(z.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:120}),z.shadow.bias=-4e-4,z.shadow.normalBias=.05,M.add(z,z.target);let Y=new br(9416959,0);M.add(Y,Y.target);let W=I.LT.map(N=>[N[0],N[1],N[2],N[3],[.5,.7,.6,.62][N[4]],[14,60,34,60][N[4]],N[4]]),J=Zo(W,Fr("",{},"float k=info.y,t=fract(uTime*.82); if(k>.5&&k<1.5) G*=(step(t,.05)+step(abs(t-.16),.025)); else if(k>1.5&&k<2.5) G*=smoothstep(.12,.0,abs(fract(uTime*.82+.5)-.5)); else if(k>2.5) G*=uGain>0.?uBeam:0.;"));J.material.uniforms.uBeam={value:1},J.material.uniforms.uFlex=B.uFlex,J.material.vertexShader=J.material.vertexShader.replace("vec4 m=viewMatrix","{ float fx=max(abs(P.x)-2.,0.)/15.; P.y+=uFlex*fx*fx; } vec4 m=viewMatrix").replace("uniform float uH","uniform float uFlex; uniform float uH"),J.material.vertexShader=J.material.vertexShader.replace("uniform float uH","uniform float uBeam; uniform float uH"),I.G.add(J);let ut=Zo(ap(),Fr("uniform float uRoll;",{uRoll:{value:0}},"if(info.y>1.) P.z+=mod(uRoll,info.y);"));M.add(ut);let ot=hp(y),Lt=Zo(ot.tips,Fr("",{},"G*=smoothstep(.35,.1,abs(fract(uTime*.45+P.x*.01)-.5));"));M.add(ot.o,Lt);let q=dp();q.m.uniforms.uNz.value=x.t2;let ht=new Qi;ht.add(q.G);let lt=fp();ht.add(lt.G),lt.G.visible=!1;let Bt=new Vi("#ffb35a",0,26,1.5);M.add(Bt);let xt=up();M.add(xt.G);let ct=cp(Pi?220:420);M.add(ct);let ne=0,wt=0,Ht=0,ce={uMorph:{value:0},uMS:{value:40},uMP:{value:_()},uPtr:{value:_()}},nt=lp(Pi?18e3:34e3,ce);M.add(nt);let rt=null,at=(()=>{let N=document.createElement("video");N.src=vc("../cruise.mp4"),N.muted=N.loop=N.playsInline=!0,N.preload="auto";let K=new co(N);return K.colorSpace=Ke,K.generateMipmaps=!0,K.minFilter=hi,N.addEventListener("canplay",()=>{rt=N},{once:!0}),K})(),_t=[xc({w:5,h:2.8125,r:.62,tex:c,frost:l}),xc({w:5,h:2.6,r:.62,tex:u,tex2:f,frost:l}),xc({w:2.55,h:3.9,r:.95,tex:g,frost:l,crop:[0,.145,1,.855]})],vt=[u,f,p,d];_t.forEach(N=>{h.add(N.G),N.G.visible=!1});let Xt=Yn,zt=new Gt(new je(2,2)),ie=new Qi,Kt=new Ds(-1,1,1,-1,0,1);zt.frustumCulled=!1,ie.add(zt);let se=(N,K,Q={})=>new Je({glslVersion:Rn,vertexShader:Kf,fragmentShader:N,uniforms:K,depthTest:!1,depthWrite:!1,defines:Q}),F=(N,K)=>{zt.material=N,m.setRenderTarget(K),m.render(ie,Kt)},ge=(N,K,Q={})=>new Dn(Math.max(2,N|0),Math.max(2,K|0),{type:Xt,depthBuffer:!1,...Q}),ue=se(jf,{...y,uN:{value:x.t},uDepth:{value:null},uB:{value:330},uT:{value:760},uCov:{value:.6},uSig:{value:.03},uFrame:{value:0},uCity:{value:0},uOff:{value:new dt},uPlane:{value:_()},uSteps:{value:64},uRes:{value:new dt}}),Me=se(Qf,{...y,uCur:{value:null},uDist:{value:null},uHist:{value:null},uPrevVP:{value:w()},uDOff:{value:new dt},uRes:{value:new dt},uKeep:{value:.9}}),yt=se(tp,{...y,uScene:{value:null},uDepth:{value:null},uCloud:{value:null},uCRes:{value:new dt},uFog:{value:1e-4}}),Te=se("precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0; void main(){ o=texture(uT0,v); }",{uT0:{value:null}});Te.transparent=!0,Te.blending=xl,Te.blendSrc=vl,Te.blendDst=Co;let Zt=new an,ee=new an,C=new On,E=new On,X=_(),mt=w(),it=new ae(1,1,1),Tt=se(ep,{uT0:{value:null},uE:{value:new dt},uFirst:{value:0}}),Rt=se(np,{uT0:{value:null},uT1:{value:null},uE:{value:new dt},uMix:{value:.85}}),tt=se(ip,{uT0:{value:null},uBloom:{value:null},uExp:{value:1},uTime:{value:0},uRush:{value:0},uIn:{value:0},uShade:{value:_()},uRays:{value:_()},uRayC:{value:_()},uRes:{value:new dt}}),et=[[1.75,.5,72,4],[1.35,.42,64,4],[1,.36,54,4],[.85,.3,44,2],[.7,.25,34,0]],bt=Ur.has("q")?+Ur.get("q"):Pi?2:(navigator.hardwareConcurrency||4)>=8?0:1,$=null,D=0,j=0,ft=1;function Mt(N,K){let[Q,gt,Ut,At]=et[bt],Wt=typeof N=="number";D=Wt?N:ti.clientWidth,j=Wt?K:ti.clientHeight,ft=Wt?1:Math.min(devicePixelRatio||1,Q)*(D*j>26e5&&bt?.85:1);let $t=Math.round(D*ft),Qt=Math.round(j*ft);if(m.setPixelRatio(1),m.setSize($t,Qt,!1),$){for(let gn of[$.s,$.c,$.h0,$.h1,$.m,$.rf,$.rc,...$.d,...$.u])gn.dispose();$.s.depthTexture?.dispose(),$.rf.depthTexture?.dispose()}let de=ge($t,Qt,{depthBuffer:!0,samples:At});de.depthTexture=new Qn($t,Qt,An),de.depthTexture.minFilter=de.depthTexture.magFilter=Xe;let ke=Math.round($t*gt),Ye=Math.round(Qt*gt),_n=ge($t*.5,Qt*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:hi});$={w:$t,h:Qt,cw:ke,ch:Ye,s:de,c:ge(ke,Ye,{count:2}),h0:ge(ke,Ye),h1:ge(ke,Ye),m:ge($t,Qt),rf:_n,rc:ge($t*.25,Qt*.25,{count:2}),d:[],u:[],fresh:!0};for(let gn=1;gn<=6;gn++)$.d.push(ge($t>>gn,Qt>>gn)),gn<6&&$.u.push(ge($t>>gn,Qt>>gn));_n.depthTexture=new Qn(_n.width,_n.height,An),_n.depthTexture.minFilter=_n.depthTexture.magFilter=Xe,$.steps=Ut,B.uRT.value=bt<3?1:0,ue.uniforms.uRes.value.set(ke,Ye),Me.uniforms.uRes.value.set(ke,Ye),yt.uniforms.uCRes.value.set(ke,Ye),P.uRefl.value=_n.texture;for(let gn of[J,ut,nt,ct,xt.P,Lt])gn.material.uniforms.uH.value=Qt;h.aspect=$t/Qt}Mt();let It=0,Dt=innerWidth;addEventListener("resize",()=>{le?.busy||Pi&&innerWidth===Dt||(Dt=innerWidth,clearTimeout(It),It=setTimeout(Mt,120))});let re=new Lr(m),pt=null,pe=-9,Ft=new yn,Ct=new Xf({autoRaf:!1,lerp:.085,wheelMultiplier:.9});Ct.stop();let me=Qe("main"),nn=Qe("header"),Pn=()=>Math.max(1,me.offsetHeight-innerHeight),Hs=()=>Ve(scrollY/Pn()),ks=(N,K)=>{Ct.start(),Ct.scrollTo(N*Pn(),{duration:K??Ve(Math.abs(N-Hs())*17,1.6,8),easing:Q=>Q<.5?4*Q*Q*Q:1-Math.pow(-2*Q+2,3)/2})},_c=[...document.querySelectorAll("main > section")].map(N=>{let[K,Q]=N.dataset.at.split(",").map(Number);return{el:N,a:K,b:Q,cab:"cabin"in N.dataset,on:null}}),Gs=N=>N.dataset.s?+N.dataset.s:fh(+N.dataset.p),ps=[...document.querySelectorAll("#plan button")];ps.forEach(N=>N.addEventListener("click",()=>ks(Gs(N)))),ps.forEach(N=>{let K=Gs(N);K>0&&K<1&&(N.parentNode.style.left=K*100+"%")}),Qe("#takeoff").addEventListener("click",()=>ks(fh(.44),11));let Li=Qe("#alt"),Br=Qe("#planfill"),Ce={x:0,y:0,sx:0,sy:0,on:0,px:0},on=new Ro;addEventListener("pointermove",N=>{Ce.x=N.clientX/innerWidth*2-1,Ce.y=1-N.clientY/innerHeight*2,Ce.on=1},{passive:!0}),addEventListener("pointerdown",N=>{Ce.x=N.clientX/innerWidth*2-1,Ce.y=1-N.clientY/innerHeight*2,Ce.on=1,N.pointerType==="touch"&&setTimeout(()=>{Ce.on=0},500)},{passive:!0}),document.addEventListener("pointerleave",()=>{Ce.on=0});let qe=Hs(),Yt=ph(qe),We=xp(qe),le=null,qi=0,pi=0,zr=0,Hr=new dt,$o=w(),yc=0,Yi=0,b=0,H=0,Z=-1,V=_(),G=_(),Et=_(),Vt=B.uHits.value.map(N=>({v:N,age:9})),Pt=P.uRip.value,Nt=_(),jt=_(),Jt=_(),ye=null,qt=0,xe=0,ze=null,Ue=-9,Le=null,pn=(N,K,Q)=>{let gt=Vt[qt++%8];gt.v.set(N,K,Q,gt.v.w*.4),gt.age=0},st={on:!1,i:0,t:0,k:0,shake:0,over:-1,glow:0,n:0,quit:!1},vn=N=>1+(1.9+1)*Math.pow(N-1,3)+1.9*Math.pow(N-1,2),Ae=Qe("#enginetip");I.engines.forEach(N=>N.doors.forEach(K=>{K.children[1].visible=!1}));function mi(N){st.on||k.G.visible||(Object.assign(st,{on:!0,i:N,t:0,n:0,quit:!1,s0:qe}),Nn.classList.add("show"),ye?.())}function mn(N){let K=I.engines[st.i];if(st.glow+=((st.over>=0?1:0)-st.glow)*(1-Math.exp(-N*7)),st.over>=0&&(I.fans[st.over].rotation.z+=N*16*st.glow),!st.on){st.k=0,st.shake=0,lt.G.visible&&(lt.G.visible=!1,Bt.intensity=0);return}!st.quit&&Math.abs(qe-st.s0)>.006&&(st.quit=!0,Nn.classList.remove("show")),st.t+=N*(st.quit?st.t<3.4?6:2:1);let Q=st.t,gt=Ve(Q<3.35?vn(Ve((Q-.75)/1.15)):1-Math.pow(Ve((Q-3.35)/.5),3),0,1.2),Ut=kt(0,1.6,Q)*(1-kt(5.1,6.2,Q)),At=Ve((Q-3.92)/1.35);st.k=kt(.05,1.15,Q)*(1-kt(4.75,6.1,Q)),st.quit&&(st.k*=Ve(1-(Math.abs(qe-st.s0)-.006)*45)),st.shake=Ut*.16*(gt>.5?.6:1)+(Q>3.92?1.5*Math.exp(-(Q-3.92)*2.6):0),K.lip.position.z=K.inlet.position.z=-1.75*gt,K.F.position.z=.72-.95*gt,K.bm.visible=gt<.03,K.doors.forEach(Qt=>{Qt.rotation.z=Qt.userData.s*1.28*gt,Qt.children[1].visible=gt>.01}),lt.wave2.visible=L.position.y<14,K.cowl.position.z=1.75*gt,K.cone.position.z=2.1*gt,K.core.visible=gt>.004,K.stages.forEach(Qt=>{Qt.position.z=Qt.userData.z+Qt.userData.to*gt,Qt.rotation.z+=N*Qt.userData.spin*(4+Ut*15)}),I.fans[st.i].rotation.z+=N*Ut*24;let Wt=1+.22*Math.sin(Q*19)+.12*Math.sin(Q*43);K.hot.color.setRGB(3.4*Wt*Ut+.3,1.35*Wt*Ut+.1,.32*Wt*Ut),lt.G.visible=!0,L.updateMatrixWorld(!0),lt.G.position.copy(I.G.localToWorld(G.copy(K.E.position))),lt.G.quaternion.copy(L.quaternion);let $t=lt.U;if($t.uTime.value=b,$t.uSuck.value=Ut*(1-kt(3.7,3.95,Q)),$t.uJet.value=kt(3.9,4.05,Q)*(1-kt(4.7,5.9,Q)),$t.uWave.value=At>0&&At<1?1-Math.pow(1-At,2):0,Bt.position.copy(I.G.localToWorld(G.set(K.E.position.x+K.s*.7,K.E.position.y+.1,K.E.position.z+(Q<3.9?2.4:5.2)))),Bt.intensity=gt*Ut*42*Wt+(Q>3.92?260*Math.exp(-(Q-3.92)*2.2):0),Q>3.92&&st.n<14){let Qt=Math.floor((Q-3.92)/.055);for(;st.n<Qt&&st.n<14;){let de=st.n++,ke=Math.ceil(de/2)*(de%2?1:-1)*2.7;pn(K.s*1.9,.35,-4.5+ke),de<4&&Pt[xe++%6].set(L.position.x+K.s*(4+de*2.5),-4+de*4,b)}}Q>6.25&&(st.on=!1,st.k=0,Nn.classList.remove("show"),K.lip.position.z=K.inlet.position.z=0,K.F.position.z=.72,K.bm.visible=!0,K.core.visible=!1,K.cowl.position.z=K.cone.position.z=0,K.doors.forEach(Qt=>{Qt.rotation.z=0,Qt.children[1].visible=!1}))}addEventListener("click",N=>{if(N.target.closest("a,button,input,label,#after,#laptop")||le?.moved)return;on.setFromCamera(G.set(N.clientX/innerWidth*2-1,1-N.clientY/innerHeight*2,.5),h),L.updateMatrixWorld(!0);let K=on.intersectObjects([...I.engines.map(Q=>Q.feel),...I.touchable],!1)[0];K&&K.object.userData.engine!==void 0&&!Nn.classList.contains("past")&&mi(K.object.userData.engine)});function Vs(N,K){let Q=null,gt=Ce.on&&!k.G.visible&&!(le&&le.busy)&&Z<0&&!st.on;if(st.over=-1,gt){on.setFromCamera(G.set(Ce.x,Ce.y,.5),h),L.updateMatrixWorld(!0);let At=on.intersectObjects([...I.engines.map($t=>$t.feel),...I.touchable],!1)[0];At&&At.object.userData.engine!==void 0&&(st.over=At.object.userData.engine);let Wt=st.over<0?At:null;if(st.over>=0){let $t=I.engines[st.over].E;I.G.localToWorld(G.set($t.position.x,$t.position.y-1.5,$t.position.z)).project(h),Ae.style.transform=`translate(${((G.x*.5+.5)*ti.clientWidth).toFixed(0)}px,${((.5-G.y*.5)*ti.clientHeight).toFixed(0)}px)`}else if(Wt)if(Q=Wt,I.G.worldToLocal(Jt.copy(Wt.point)),!ze||Jt.distanceTo(Nt)>.85){let $t=Vt[qt++%8];$t.v.set(Jt.x,Jt.y,Jt.z,$t.age>1.6?0:$t.v.w*.5),$t.age=0,ze=$t,Nt.copy(Jt),Le?.()}else ze.age=Math.min(ze.age,.34);else if(K[1]<30&&on.ray.direction.y<-.002){let $t=-on.ray.origin.y/on.ray.direction.y;$t<170&&(Jt.copy(on.ray.origin).addScaledVector(on.ray.direction,$t),Jt.distanceTo(jt)>1.5+$t*.03&&b-Ue>.09&&(Pt[xe++%6].set(Jt.x,Jt.z,b),jt.copy(Jt),Ue=b))}}Q||(ze=null);let Ut=0;for(let At of Vt){At.age+=N;let Wt=At.age<.36?1:0;At.v.w+=(Wt-At.v.w)*(1-Math.exp(-N*(Wt?11:2.6))),At.v.w<.002&&(At.v.w=0),Ut=Math.max(Ut,At.v.w)}I.frames.forEach(At=>{At.visible=Ut>.004}),ti.style.cursor=st.over>=0?"pointer":Q?"crosshair":"",Qe("#photopad").style.cursor=st.over>=0?"pointer":"",Ae.classList.toggle("on",st.over>=0&&!Pi),I.engines[0].lip.material.emissive&&I.engines.forEach((At,Wt)=>{At.lip.material.emissive.set("#ffae42"),At.lip.material.emissiveIntensity=(Wt===st.over||st.on&&Wt===st.i,0)})}function In(N,K){b+=N;let Q=Yt;le?(Yt=le.p,We=0):(qe+=(K-qe)*(1-Math.exp(-N*7)),Math.abs(K-qe)<1e-6&&(qe=K),Yt=ph(qe),We=xp(qe)),pi=Ge(pi,(Yt-Q)/Math.max(N,.001),1-Math.exp(-N*6)),Yi=Math.min(1,Yi+N/1.6),y.uTime.value=b;let gt=$f(le?le.sky:Yt),Ut=pp(Yt),At=j_(Yt+.058*kt(.3,.8,We)*(1-kt(ds,.79,Yt))),Wt=Ve((1.25-h.aspect)/.7);y.uZen.value.set(...gt.z),y.uMid.value.set(...gt.m),y.uHor.value.set(...gt.h),y.uBand.value.set(...gt.b),y.uSunC.value.set(...gt.s),y.uSunI.value=gt.i,y.uStars.value=gt.st,y.uAmb.value=gt.am;let $t=gt.e*Math.PI/180,Qt=gt.a*Math.PI/180;y.uSun.value.set(Math.sin(Qt)*Math.cos($t),Math.sin($t),-Math.cos(Qt)*Math.cos($t)).normalize();let de=Ut[0],ke=kt(kn+1,60,Ut[1]),Ye=ke*(1-kt(.9,.95,Yt));L.position.set(Math.sin(b*.5)*.35*Ye,Ut[1]+Math.sin(b*.73)*.3*Ye,0),L.rotation.set(Ut[2]*Math.PI/180+Math.sin(b*.6)*.004*Ye,0,(Ut[3]+Math.sin(b*.41)*.9*Ye)*Math.PI/180,"YXZ");let _n=1-kt(.225,.25,Yt)+kt(.875,.9,Yt);I.gear.visible=_n>.02,I.legs.forEach((St,Se)=>{St.rotation.x=Se===2?(1-_n)*-1.5:0,St.rotation.z=Se===0?(1-_n)*-1.45:Se===1?(1-_n)*1.45:0}),I.fans.forEach((St,Se)=>{St.rotation.z+=N*(3+22*kt(.08,.16,Yt)*(1-kt(.965,1,Yt)*.85))*1});let gn=72*kt(.1,.155,Yt)*(1-kt(.2,.225,Yt));ne+=gn*N;let wc=Ut[1]-kn;Ht=Ge(Ht,Ve(gn+Ve((de-wt)/Math.max(N,.004),0,60),0,90),1-Math.exp(-N*7)),wt=de,P.uRoll.value=ut.material.uniforms.uRoll.value=ne,P.uHigh.value=Math.max(0,wc),I.legs.forEach(St=>{St.userData.wheel.rotation.x-=Math.min(Ht/St.userData.r,47)*N});let Tc=Ht/72*(1-kt(0,.5,wc));L.position.y+=(Math.sin(b*43)*.012+Math.sin(b*27.3)*.01)*Tc,L.rotation.x+=Math.sin(b*33)*9e-4*Tc,L.rotation.z+=Math.sin(b*21.7)*.0012*Tc;{let St=ct.material.uniforms;St.uV.value=Ve(Ht/72)*(1-kt(.05,1.6,wc))*(1+1.6*kt(.95,.953,Yt)*(1-kt(.955,.972,Yt))),St.uTime.value=b,St.uCol.value.set(...gt.h).multiplyScalar(.75).addScaledVector(G.set(...gt.m),.5).addScalar(.06),ct.visible=St.uV.value>.02}mn(N),Ce.sx+=(Ce.x*Ce.on-Ce.sx)*(1-Math.exp(-N*3)),Ce.sy+=(Ce.y*Ce.on-Ce.sy)*(1-Math.exp(-N*3));let wh=1+Wt*.75,Th=kt(.13,.18,Yt)*(1-kt(.2,.23,Yt))+kt(.945,.953,Yt)*(1-kt(.955,.975,Yt));Et.set(At[0]*wh,At[1],At[2]*wh),Et.applyAxisAngle(V.set(0,1,0),-Ce.sx*.07+Math.sin(b*.13)*.012),Et.y+=Ce.sy*-1.1*(Et.y>0?1:.25);let Sp=Math.max(1.05,Ut[1]+Et.y);h.position.set(Et.x+Math.sin(b*31)*.035*Th,Sp+Math.sin(b*37)*.05*Th,Et.z),V.set(At[3],Ut[1]+At[4]+Wt*(At[4]>5?-2:0),At[5]),h.up.set(0,1,0),h.lookAt(V),h.fov=At[6]+Wt*8;let Ac=Ge(At[7],0,Wt),Rc=Ge(At[8],At[8]*.5+.13,Wt);h.setViewOffset($.w,$.h,-Ac*$.w,Rc*$.h,$.w,$.h),h.updateProjectionMatrix(),h.updateMatrixWorld(!0);let jo=We>0&&We<1;if(qi=0,k.G.visible=jo,k.light(jo?kt(.02,.3,We)*(1-kt(.72,.98,We)):0),jo){Zt.copy(h.quaternion),C.setFromQuaternion(Zt,"YXZ"),ee.setFromEuler(E.set(0,C.y,0)),k.G.position.copy(h.position).add(X.set(0,0,7.6).applyQuaternion(ee)),k.G.quaternion.copy(ee),k.lamps.position.copy(k.G.position),k.lamps.quaternion.copy(ee);let St=Un=>Un*Un*Un*(Un*(Un*6-15)+10),Se=St(Ve(We/.42))*(1-St(Ve((We-.7)/.3)));qi=Se;let gs=rp(40,h.aspect),qr=kt(.3,1,Se),Fn=Ge(-7.6,-2.4,kt(.08,.56,Se)),xs=kt(0,.3,Se),xi=ee.clone().invert().multiply(Zt).slerp(gs.q,qr);X.set(0,0,Fn).lerp(gs.pos,kt(.32,1,Se)),X.z+=7.6,h.position.add(X.applyQuaternion(ee)),h.quaternion.copy(ee).multiply(xi),h.fov=Ge(h.fov,40,Se);let vs=Ge(Ac*(1-xs),Wt>.5?0:.145,kt(.35,1,Se)),Zs=Ge(Rc*(1-xs),Wt>.5?.13:.02,kt(.35,1,Se));h.setViewOffset($.w,$.h,-vs*$.w,Zs*$.h,$.w,$.h),h.updateProjectionMatrix(),k.win.color.setRGB(...gt.h).lerp(it,.35)}if(le){let St=le;St.yaw+=(St.ty-St.yaw)*(1-Math.exp(-N*9)),St.pit+=(St.tp-St.pit)*(1-Math.exp(-N*9)),St.dist+=(St.td-St.dist)*(1-Math.exp(-N*7)),h.clearViewOffset(),h.fov=38;let Se=St.dist*(1+Ve((1.2-h.aspect)/.7)*.9);h.position.set(Math.sin(St.yaw)*Math.cos(St.pit)*Se,Math.max(.9,Ut[1]+Math.sin(St.pit)*Se),-Math.cos(St.yaw)*Math.cos(St.pit)*Se),h.lookAt(0,Ut[1]+.4,-1),h.updateProjectionMatrix()}if(st.k>5e-4){let St=st.i?-1:1,Se=1+Wt*.95,gs=Zt.copy(h.quaternion),qr=h.fov;L.updateMatrixWorld(!0);let Fn=I.G.localToWorld(new U(5.75*St+St*(5.6+st.t*.25)*Se,-.95,-5.1-(7.2-st.t*.35)*Se)),xs=I.G.localToWorld(new U(5.75*St,-2.05,-2.9));Fn.y=Math.max(1.1,Fn.y);let xi=h.position.clone();h.position.copy(Fn),h.lookAt(xs);let vs=h.quaternion.clone();if(h.position.lerpVectors(xi,Fn,st.k),xi.z>L.position.z){let Un=Math.sin(st.k*Math.PI);h.position.x+=St*9*Un,h.position.y=Math.max(1.1,h.position.y-1.5*Un)}h.quaternion.copy(gs).slerp(vs,st.k);let Zs=st.shake*.09;h.position.x+=Math.sin(b*61)*Zs,h.position.y+=Math.sin(b*73)*Zs,h.fov=Ge(qr,40,st.k),h.view?.enabled&&h.setViewOffset($.w,$.h,h.view.offsetX*(1-st.k),h.view.offsetY*(1-st.k)+Wt*.1*$.h*st.k,$.w,$.h),h.updateProjectionMatrix()}if(h.updateMatrixWorld(!0),window.__cam){let St=window.__cam;h.clearViewOffset(),h.fov=St[6]||30,h.position.set(St[0],Ut[1]+St[1],St[2]),h.lookAt(St[3],Ut[1]+St[4],St[5]),h.updateProjectionMatrix(),h.updateMatrixWorld(!0)}y.uCam.value.copy(h.position),y.uInvP.value.copy(h.projectionMatrixInverse),y.uCamW.value.copy(h.matrixWorld),v.position.copy(h.position),Vs(N,Ut);let bp=kt(-.5,3,gt.e)*(gt.st>.9?.5:1);z.position.copy(L.position).addScaledVector(y.uSun.value,60),z.target.position.copy(L.position),z.color.setRGB(...gt.s),z.intensity=gt.i*1.25*bp,Y.position.copy(h.position).add(G.set(-10,26,0)),Y.target.position.copy(L.position);{let St=1-kt(.18,.26,Yt);Y.color.set(St>.01?"#ffe6cc":"#9db8ff"),Y.intensity=Math.max(St*1.15,gt.st*1.7*kt(.78,.86,Yt))}let Ep=kt(500,820,Ut[1])*(1-kt(.76,.84,Yt));if(y.uBelow.value.set(...gt.h).lerp(G.set(...gt.m),.3).multiplyScalar(Ge(.12,.62,Ep)),Math.abs(Yt-pe)>.008){let St=pt;pt=re.fromScene(R,0,.1,100),M.environment=pt.texture,St?.dispose(),pe=Yt}M.environmentIntensity=gt.am*1.05,L.updateMatrixWorld(!0),B.uShipI.value.copy(L.matrixWorld).invert();let wp=Math.max(gt.st,.25);I.M.body.emissiveIntensity=Ge(0,1.7,kt(.02,.5,gt.st)),J.material.uniforms.uGain.value=Ge(.35,1,wp),J.material.uniforms.uBeam.value=1-kt(.27,.33,Yt)+kt(.85,.875,Yt),J.material.uniforms.uTime.value=nt.material.uniforms.uTime.value=b;let Xr=Ut[1]<760||Yt>.78;O.visible=Xr,O.position.set(h.position.x,0,h.position.z),P.uGo.value=de,ut.position.z=de,ut.visible=Xr,A.value=1-kt(150,760,Ut[1]);{xt.G.visible=Xr&&(Yt<.3||Yt>.86),xt.G.position.z=de+(Yt<.5?330:-17130);let St=Math.max(.12,kt(0,.5,gt.st));xt.lit.forEach(Se=>{Se.emissiveIntensity=Se.userData.k*St}),xt.P.material.uniforms.uGain.value=St}ut.material.uniforms.uGain.value=Ge(.25,1.1,kt(0,.6,gt.st)),P.uLand.value=(1-kt(6,26,Ut[1]))*Ge(.2,1,gt.st);let qs=Yt<.5,Ah=qs?11400:0,ms=le?Ut[1]<700?Math.max(.12,gt.st):0:qs?.55*(1-kt(.3,.36,Yt)):kt(.77,.84,Yt);P.uCityG.value=ms,P.uCityZ.value=Ah,nt.visible=ms>.01;let Cc=kt(.963,.998,Yt);ce.uMorph.value=Cc;let Tp=Ge(1,.62,Wt);ce.uMS.value=54*Tp,ce.uMP.value.set(Ge(12,0,Wt),Ge(47,62,Wt),-150-de),nt.position.z=ot.o.position.z=Lt.position.z=de+Ah,ot.o.visible=ms>(qs?.3:.01),ot.o.scale.y=qs?.36:1,Lt.visible=!qs&&ms>.01,ot.o.material.uniforms.uK.value=Math.max(.12,gt.st)*(qs?.9:1.25)*Math.min(1,ms*2),Lt.material.uniforms.uGain.value=ms,Lt.material.uniforms.uTime.value=b;{let St=q.m.uniforms;St.uK.value=kt(830,985,Ut[1])*(1-.55*gt.st),q.G.visible=St.uK.value>.01,St.uTime.value=b,St.uCol.value.set(...gt.h).multiplyScalar(1.05).addScaledVector(G.set(...gt.s),Math.min(gt.i,3)*.42).addScaledVector(G.set(...gt.m),.22)}B.uFlex.value=Ge(-.22,.62,ke*(1-kt(.95,.965,Yt)))+Math.sin(b*1.3)*.03*ke+Math.sin(b*37)*.012*Ve(Ht/72)*(1-ke),nt.material.uniforms.uGain.value=ms*5;let Rh=kt(.33,.4,Yt)*(1-kt(.74,.8,Yt));if(tt.uniforms.uShade.value.set((1-Wt)*Math.max(.48,Rh*.86),0,Wt*Math.max(.5,Rh*.9)),Cc>.5){on.setFromCamera(G.set(Ce.x,Ce.y,.5),h);let St=(-150-on.ray.origin.z)/on.ray.direction.z;ce.uPtr.value.set(on.ray.origin.x+on.ray.direction.x*St,on.ray.origin.y+on.ray.direction.y*St,Ce.on*kt(.9,1,Cc))}else ce.uPtr.value.z=0;zr+=N*Ge(4,42,ke);let un=ue.uniforms;un.uOff.value.set(900,-de-zr);let Qo=kt(.3,.4,Yt)*(1-kt(.79,.87,Yt));un.uCov.value=Ge(Ge(.5,.41,kt(.8,.9,Yt)),.74,Qo)-kt(.95,1,Yt)*.1,un.uB.value=Ge(330,430,Qo),un.uT.value=Ge(760,985,Qo),un.uSig.value=Ge(.022,.032,Qo),un.uPlane.value.copy(L.position),un.uCity.value=kt(.78,.85,Yt)*.22,un.uFrame.value=yc++%64;for(let St of["uB","uT","uCov","uSig","uFrame"])B[St].value=un[St].value;B.uOff.value.copy(un.uOff.value),B.uLowG.value=Xr?1:0,yt.uniforms.uFog.value=Ge(75e-6,6e-5,kt(.8,.9,Yt));let ni=-1,ta=Math.tan(h.fov*Math.PI/360),ea=ta*h.aspect;if(_t.forEach((St,Se)=>{let[gs,qr]=Q_[Se],Fn=(Yt-gs)/(qr-gs),xs=Fn>0&&Fn<1&&!le;if(St.G.visible=xs,!xs)return;ni=Se;let xi=1-Math.pow(1-Ve(Fn/.36),3),vs=Math.pow(Ve((Fn-.68)/.32),2.6),Zs=(Fn-.36)*.5,Un=Se===2,na=Wt>.5?(Un?4.5:6.2)/(ea*2*.92):Math.max((Un?5.6:4.1)/(ta*2*.8),(Un?3.4:5.9)/(ea*2*.5)),Pc=-(na+(1-xi)*150-vs*(na+2)-Zs*.5),Ap=Wt>.5?0:ea*na*(Un?.42:.405),Rp=Wt>.5?ta*na*(Un?.3:.34):0;St.G.position.set(Ap+vs*4.6+(1-xi)*16-Ac*2*ea*-Pc,Rp-(1-xi)*9+Math.sin(b*.8+Se)*.035-Rc*2*ta*-Pc,Pc),St.G.rotation.set(-Ce.sy*.1+Math.sin(b*.5+Se)*.012,(Wt>.5?0:-.24)-(1-xi)*.7+Ce.sx*.16+Math.sin(b*.43+Se*2)*.016-vs*.5,(1-xi)*.22),St.u.uClear.value=kt(.2,.5,Fn)*(Pi?1.3:[.98,.98,1.12][Se]);let Cp=h.matrixWorldInverse;if(St.u.uSunV.value.copy(y.uSun.value).transformDirection(Cp),St.u.uSunCol.value.set(...gt.s).multiplyScalar(gt.i*.4),St.u.uSkyC.value.set(...gt.m).multiplyScalar(.5).addScaledVector(G.set(...gt.h),.55).multiplyScalar(gt.am),St.u.uGainW.value=1.06/gt.x,Se===1){let Ph=Ve((Fn-.3)/.42)*2.999,Ic=Math.floor(Ph);St.u.uA.value=vt[Ic],St.u.uA2.value=vt[Ic+1],St.u.uX.value=kt(.25,.75,Ph-Ic)}}),ni!==Z){Z=ni;let St=at.image;ni===0?St.play().catch(()=>{}):St.pause()}if(ni===0&&rt&&rt.readyState>2&&!rt.paused&&(_t[0].u.uA.value=at),ni>=0&&Ce.on&&!Pi){on.setFromCamera(G.set(Ce.x,Ce.y,.5),h);let St=on.intersectObject(_t[ni].pane)[0];St?_t[ni].wipeAt(St.uv):_t[ni].lift()}(H+=N)>.12&&(H=0,ni>=0&&_t[ni].regrow()),m.info.reset();let Ch=Xr?1-kt(20,90,Ut[1]):0;if(P.uReflA.value=Ch,Ch>.01){Ft.copy(h,!1),Ft.position.set(h.position.x,-h.position.y,h.position.z),Ft.up.set(0,-1,0);let St=h.getWorldDirection(G);V.copy(Ft.position).add(Et.set(St.x,-St.y,St.z)),Ft.up.set(0,1,0),Ft.lookAt(V),Ft.updateMatrixWorld(!0),Ft.projectionMatrix.copy(h.projectionMatrix),Ft.projectionMatrixInverse.copy(h.projectionMatrixInverse),P.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Ft.projectionMatrix).multiply(Ft.matrixWorldInverse),O.visible=!1,v.position.copy(Ft.position),m.setRenderTarget($.rf),m.clear(),m.render(M,Ft),O.visible=!0,mt.copy(y.uCamW.value),y.uCam.value.copy(Ft.position),y.uCamW.value.copy(Ft.matrixWorld),un.uDepth.value=$.rf.depthTexture,un.uSteps.value=26,un.uRes.value.set($.rc.width,$.rc.height),F(ue,$.rc),Te.uniforms.uT0.value=$.rc.textures[0],F(Te,$.rf),y.uCam.value.copy(h.position),y.uCamW.value.copy(mt),v.position.copy(h.position),m.shadowMap.autoUpdate=!1}m.setRenderTarget($.s),m.clear(),m.render(M,h),m.shadowMap.autoUpdate=!0,un.uDepth.value=$.s.depthTexture,un.uSteps.value=$.steps,un.uRes.value.set($.cw,$.ch),F(ue,$.c);let Ys=Me.uniforms;Ys.uCur.value=$.c.textures[0],Ys.uDist.value=$.c.textures[1],Ys.uHist.value=$.h0.texture,Ys.uDOff.value.set(un.uOff.value.x-Hr.x,un.uOff.value.y-Hr.y),Ys.uPrevVP.value.copy($o),Ys.uKeep.value=$.fresh?0:.9,$.fresh=!1,F(Me,$.h1),[$.h0,$.h1]=[$.h1,$.h0],Hr.copy(un.uOff.value),$o.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),yt.uniforms.uScene.value=$.s.texture,yt.uniforms.uDepth.value=$.s.depthTexture,yt.uniforms.uCloud.value=$.h0.texture,F(yt,$.m),lt.U.uDepth.value=$.s.depthTexture,lt.U.uH.value=$.h,(lt.G.visible||q.G.visible)&&(q.G.position.copy(L.position),q.G.rotation.set(0,0,L.rotation.z),q.m.uniforms.uDepth.value=$.s.depthTexture,m.setRenderTarget($.m),m.render(ht,h));let Di=$.m;$.d.forEach((St,Se)=>{Tt.uniforms.uT0.value=Di.texture,Tt.uniforms.uE.value.set(1/Di.width,1/Di.height),Tt.uniforms.uFirst.value=Se?0:1,F(Tt,St),Di=St});for(let St=4;St>=0;St--)Rt.uniforms.uT0.value=Di.texture,Rt.uniforms.uT1.value=$.d[St].texture,Rt.uniforms.uE.value.set(1/Di.width,1/Di.height),F(Rt,$.u[St]),Di=$.u[St];let gi=tt.uniforms;gi.uT0.value=$.m.texture,gi.uBloom.value=Di.texture,gi.uExp.value=gt.x,gi.uTime.value=b,gi.uRush.value=Ve(Math.abs(pi)*.3,0,.022),gi.uIn.value=kt(0,1,Yi);{V.copy(y.uSun.value).multiplyScalar(9e3).add(h.position).project(h);let St=h.getWorldDirection(G).dot(y.uSun.value),Se=Math.max(Math.abs(V.x),Math.abs(V.y));gi.uRays.value.set(V.x*.5+.5,V.y*.5+.5,St>.05&&gt.st<.9?.17*(1-kt(1,1.9,Se))*Ge(1,.35,qi):0),gi.uRayC.value.set(...gt.s)}le?gi.uShade.value.set(0,0,0):jo&&gi.uShade.value.multiplyScalar(Ge(1,Wt>.5?.72:.62,qi)),F(tt,null)}let ei=Qe("#laptop"),we=[[-1,1],[1,-1]].map(N=>new U(N[0]*rn.w/2,N[1]*rn.h/2,0)),De=null,Ln=!1;function He(){if(!De&&We>.02&&We<1&&!Ur.has("test")&&(De=document.createElement("iframe"),De.title="Deskliner, the real app",De.src=vc("../live/laptop.html?v=2"),De.addEventListener("load",()=>{setTimeout(()=>{Ln=!0},900),De.contentWindow.addEventListener("wheel",N=>{N.preventDefault(),ti.dispatchEvent(new WheelEvent("wheel",{deltaY:N.deltaY,deltaMode:N.deltaMode,cancelable:!0,bubbles:!0}))},{passive:!1})}),ei.prepend(De)),De&&Math.abs(qe-.6)>.16&&(De.remove(),De=null,Ln=!1),ei.classList.toggle("on",Ln&&We>.425&&We<.695&&!le),We>.3&&We<.85){let[N,K]=we.map(Ut=>Ut.clone().applyMatrix4(k.scr.matrixWorld).project(h)),Q=ti.clientWidth,gt=ti.clientHeight;ei.style.transform=`translate(${((N.x*.5+.5)*Q).toFixed(1)}px,${((.5-N.y*.5)*gt).toFixed(1)}px) scale(${((K.x-N.x)*.5*Q/1280).toFixed(5)})`}}Qe("#startform").addEventListener("submit",N=>{N.preventDefault();let K=Qe("#task").value.trim()||"Finish chapter 4";Qe("#task").blur(),De?.contentWindow.takeoff?.(K),Qe("#startnote").textContent="You are off, sped up for this test. In the app it takes exactly your focus time."});function tn(){for(let Q of _c){let gt=Q.cab?We:Yt,Ut=!le&&(Q.cab?We>Q.a&&We<Q.b:(We<=.02||We>=.98)&&Yt>=Q.a&&Yt<=Q.b),At=Q.cab?.07:.016;if(Ut!==Q.on&&(Q.el.classList.toggle("on",Ut),Q.on=Ut),Ut){let Wt=Q.a<=0?1:kt(Q.a,Q.a+At,gt),$t=Q.b>=1?1:1-kt(Q.b-At,Q.b,gt);Q.el.style.opacity=Math.min(Wt,$t).toFixed(3),Q.el.style.setProperty("--y",((1-Wt)*46-(1-$t)*46).toFixed(1)+"px")}}let N=Math.round(Ve((pp(Yt)[1]-kn)/1036,0,1)*3400)*10;Li.textContent=N<30?"On the ground":N.toLocaleString("en-US")+" ft",Br.style.transform=`scaleX(${qe.toFixed(4)})`;let K=0;ps.forEach((Q,gt)=>{qe>=Gs(Q)-.035&&(K=gt)}),He(),ps.forEach((Q,gt)=>{gt===K?Q.setAttribute("aria-current","step"):Q.removeAttribute("aria-current")})}In(.016,qe);{let N=[];M.traverse(Q=>{Q.visible||N.push(Q)}),h.traverse(Q=>{!Q.visible&&!N.includes(Q)&&N.push(Q)});let K=[];N.forEach(Q=>{Q.visible=!0}),M.traverse(Q=>{Q.frustumCulled&&(K.push(Q),Q.frustumCulled=!1)}),await m.compileAsync(M,h),m.setRenderTarget($.s),m.render(M,h),q.G.visible=lt.G.visible=!0,await m.compileAsync(ht,h),m.setRenderTarget($.m),m.render(ht,h),lt.G.visible=!1,N.forEach(Q=>{Q.visible=!1}),K.forEach(Q=>{Q.frustumCulled=!0}),$.fresh=!0,Yi=0}if(n(),Ur.has("test")){window.__w={async at(N,K=3){Yt=N<0?ds:N,pi=0,qe=N<0?fs-Ii*.55-(Or-fs+Ii*1.1)*N:fh(N),Yi=1,$.fresh=!0;{let Q=qe;for(let gt=0;gt<K;gt++)In(gt?.016:.001,Q)}return tn(),Jo.finish(),m.info.render.triangles},set lv(N){bt=N,Mt()},photo(N){le=N&&{p:.45,sky:.45,yaw:0,pit:.1,dist:42,...N,ty:N.yaw??0,tp:N.pit??.1,td:N.dist??42}},setT(N){b=N},get cam(){return h},get sp(){return qe},engine(N){mi(N)},en:st,step(N,K){qe=N,In(K??.016,N)},get p(){return Yt},W:_t,ptr:Ce},i.classList.add("gone"),Ct.start();return}let Sn=Qe("#photo"),kr={runway:0,climb:.29,clouds:.5,city:.872},Gr=Qe("#photonote"),mh=null,gh=N=>{le.p=kr[N.dataset.place],$.fresh=!0,Sn.querySelectorAll("[data-place]").forEach(K=>K.setAttribute("aria-pressed",K===N))};function _p(N){mh=N.currentTarget,le={p:kr.clouds,sky:.735,yaw:2.7,pit:.12,dist:48,ty:2.25,tp:.1,td:40,busy:!1},Qe("#sky3").value=73.5,Gr.textContent="";let K=Sn.querySelector("[data-place=clouds]");gh(K),Nn.classList.add("photo"),Sn.hidden=!1,Ct.stop(),K.focus({preventScroll:!0})}function xh(){le=null,$.fresh=!0,Nn.classList.remove("photo"),Sn.hidden=!0,Ct.start(),setTimeout(()=>mh?.focus({preventScroll:!0}),120)}document.querySelectorAll(".photo-open").forEach(N=>N.addEventListener("click",_p)),Qe("#photoX").addEventListener("click",xh),Sn.querySelectorAll("[data-place]").forEach(N=>N.addEventListener("click",()=>gh(N))),Qe("#sky3").addEventListener("input",N=>{le.sky=N.target.value/100});let Ws=Qe("#photopad"),Xs=new Map,Vr=0,Mc=()=>{le.tp=Ve(le.tp,-.32,1.25),le.td=Ve(le.td,22,95)},vh=N=>{Xs.delete(N.pointerId),Vr=0};Ws.addEventListener("pointerdown",N=>{Ws.setPointerCapture(N.pointerId),Xs.set(N.pointerId,[N.clientX,N.clientY]),Vr=0,le.moved=!1,le.x0=N.clientX,le.y0=N.clientY}),Ws.addEventListener("pointerup",vh),Ws.addEventListener("pointercancel",vh),Ws.addEventListener("pointermove",N=>{let K=Xs.get(N.pointerId);if(!(!K||!le)){if(Math.hypot(N.clientX-le.x0,N.clientY-le.y0)>6&&(le.moved=!0),Xs.set(N.pointerId,[N.clientX,N.clientY]),Xs.size>1){let[Q,gt]=[...Xs.values()],Ut=Math.hypot(Q[0]-gt[0],Q[1]-gt[1]);Vr&&(le.td*=Vr/Ut),Vr=Ut}else le.ty+=(N.clientX-K[0])*.0052,le.tp+=(N.clientY-K[1])*.004;Mc()}}),Ws.addEventListener("wheel",N=>{N.preventDefault(),le&&(le.td*=1+Ve(N.deltaY,-120,120)*.0012,Mc())},{passive:!1}),addEventListener("keydown",N=>{if(!le||le.busy)return;if(N.key==="Escape")return xh();if(N.target.id==="sky3")return;let K={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[N.key];K&&(N.preventDefault(),le.ty+=K[0],le.tp+=K[1],Mc())});let yp="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z";async function _h(N,K,Q){if(le.busy)return;le.busy=!0,Gr.textContent="Taking your photo",await new Promise(de=>setTimeout(de,50)),Mt(N,K),$.fresh=!0;for(let de=0;de<26;de++)In(.012,0);let gt=document.createElement("canvas");gt.width=N,gt.height=K;let Ut=gt.getContext("2d");Ut.drawImage(ti,0,0,N,K);let At=Math.min(N,K)*.034;Ut.fillStyle="#f3a93a",Ut.save(),Ut.translate(At*1.5,K-At*2.5),Ut.scale(At/24,At/24),Ut.fill(new Path2D(yp)),Ut.restore(),Ut.fillStyle="rgba(255,255,255,.94)",Ut.font=`400 ${At*.95}px "Bodoni Moda", serif`,Ut.textBaseline="middle",Ut.fillText("Deskliner",At*2.75,K-At*1.98),Mt(),$.fresh=!0,le.busy=!1;let Wt=await new Promise(de=>gt.toBlob(de,"image/jpeg",.94)),$t=new File([Wt],Q,{type:"image/jpeg"});if(Pi&&navigator.canShare?.({files:[$t]}))try{await navigator.share({files:[$t]}),Gr.textContent="Shared.";return}catch(de){if(de.name==="AbortError"){Gr.textContent="";return}}let Qt=document.createElement("a");Qt.href=URL.createObjectURL(Wt),Qt.download=Q,Qt.click(),setTimeout(()=>URL.revokeObjectURL(Qt.href),8e3),Gr.textContent="Saved in your downloads."}Qe("#shotwide").addEventListener("click",()=>_h(Pi?1920:2560,Pi?1080:1440,"deskliner-wallpaper.jpg")),Qe("#shottall").addEventListener("click",()=>_h(1170,2532,"deskliner-phone.jpg"));let Pe=null,Ko={c:0,p:0},Zi=(N,K,Q,gt)=>{let Ut=Pe.a.createOscillator(),At=Pe.a.createGain(),Wt=Pe.a.currentTime+K;Ut.frequency.value=N,At.gain.setValueAtTime(0,Wt),At.gain.linearRampToValueAtTime(gt,Wt+.02),At.gain.exponentialRampToValueAtTime(8e-4,Wt+Q),Ut.connect(At).connect(Pe.out),Ut.start(Wt),Ut.stop(Wt+Q)},Mp=()=>{let N=Pe.a.createBufferSource(),K=Pe.a.createBiquadFilter(),Q=Pe.a.createGain(),gt=Pe.a.currentTime;N.buffer=Pe.b,K.type="bandpass",K.frequency.setValueAtTime(2300,gt),K.frequency.exponentialRampToValueAtTime(900,gt+.4),K.Q.value=5,Q.gain.setValueAtTime(2.6,gt),Q.gain.exponentialRampToValueAtTime(.001,gt+.5),N.connect(K).connect(Q).connect(Pe.out),N.start(gt,1,.6)},Sc=Qe("#sound");Sc.addEventListener("click",()=>{if(!Pe){let N=new AudioContext,K=N.createBuffer(1,N.sampleRate*4,N.sampleRate),Q=K.getChannelData(0),gt=0;for(let Qt=0;Qt<Q.length;Qt++)gt=gt*.97+(Math.random()*2-1)*.03,Q[Qt]=gt*6;let Ut=(Qt,de,ke)=>{let Ye=N.createBufferSource();Ye.buffer=K,Ye.loop=!0;let _n=N.createBiquadFilter();_n.type=Qt,_n.frequency.value=de;let gn=N.createGain();return gn.gain.value=ke,Ye.connect(_n).connect(gn),Ye.start(0,Math.random()*3),{F:_n,G:gn}},At=N.createGain();At.gain.value=0,At.connect(N.destination);let Wt=Ut("lowpass",160,.5),$t=Ut("bandpass",700,.1);Wt.G.connect(At),$t.G.connect(At),Pe={a:N,b:K,out:At,eng:Wt,wind:$t,on:!1}}Pe.on=!Pe.on,Pe.a.resume(),Pe.out.gain.setTargetAtTime(Pe.on?.5:0,Pe.a.currentTime,.4),Sc.setAttribute("aria-pressed",Pe.on),Sc.textContent=Pe.on?"Sound on":"Sound off"}),ti.addEventListener("webglcontextlost",N=>{N.preventDefault(),m.setAnimationLoop(null),Nn.classList.remove("gl"),Nn.classList.add("flat")}),ye=()=>{if(!Pe?.on)return;let N=Pe.a,K=N.currentTime,Q=N.createOscillator(),gt=N.createOscillator(),Ut=N.createGain(),At=N.createBiquadFilter();Q.type="sawtooth",gt.type="triangle";for(let[de,ke]of[[Q,1],[gt,2.01]])de.frequency.setValueAtTime(48*ke,K),de.frequency.exponentialRampToValueAtTime(410*ke,K+3.3),de.frequency.exponentialRampToValueAtTime(520*ke,K+3.9),de.frequency.exponentialRampToValueAtTime(70*ke,K+6),de.connect(At),de.start(K),de.stop(K+6.2);At.type="lowpass",At.frequency.setValueAtTime(260,K),At.frequency.exponentialRampToValueAtTime(2600,K+3.6),At.frequency.exponentialRampToValueAtTime(200,K+6),Ut.gain.setValueAtTime(1e-4,K),Ut.gain.exponentialRampToValueAtTime(.13,K+1.2),Ut.gain.linearRampToValueAtTime(.2,K+3.8),Ut.gain.exponentialRampToValueAtTime(5e-4,K+6.1),At.connect(Ut).connect(Pe.out),Zi(150,.78,.25,.3),Zi(210,1.5,.2,.2),Zi(120,3.82,.2,.5);let Wt=N.createBufferSource(),$t=N.createBiquadFilter(),Qt=N.createGain();Wt.buffer=Pe.b,$t.type="lowpass",$t.frequency.setValueAtTime(2400,K+3.92),$t.frequency.exponentialRampToValueAtTime(110,K+6),Qt.gain.setValueAtTime(0,K),Qt.gain.setValueAtTime(3.4,K+3.92),Qt.gain.exponentialRampToValueAtTime(.002,K+6.1),Wt.connect($t).connect(Qt).connect(Pe.out),Wt.start(K+3.9,.5,2.4),Zi(44,3.92,1.5,1.6)};{let N=0;Le=()=>{Pe?.on&&Zi([392,440,523,587,659][N++%5]*2,0,.22,.035)}}window.__lenis=Ct,In(.016,qe),tn(),await new Promise(N=>setTimeout(N,60)),i.classList.add("gone"),Ct.start();let yh="",Mh=performance.now(),bc=0,Sh=0,bh=0,Wr=0,Eh=bt,Ec=!1;at.image.load(),m.setAnimationLoop(N=>{let K=N-Mh;Mh=N;let Q=Ve(K/1e3,.001,.05);if(Ct.raf(N),le?.busy)return;let gt=We,Ut=Yt;nn.classList.toggle("solid",scrollY>me.offsetHeight-90);{let At=(1-kt(0,innerHeight*.42,scrollY-Pn())).toFixed(3);At!==yh&&(yh=At,Nn.style.setProperty("--out",At),Nn.classList.toggle("past",At<.02))}if(In(Q,Hs()),tn(),Ko.c=gt,Ko.p=Ut,Pe?.on){Ko.c<.3&&We>=.3&&We<.6&&(Zi(784,0,1.5,.2),Zi(622,.42,1.8,.18)),Ko.p<.952&&Yt>=.952&&Yt<.97&&(Mp(),Zi(52,.02,.7,.8));let At=Pe.a.currentTime,Wt=kt(.07,.16,Yt)*(1-kt(.93,1,Yt)*.7);Pe.eng.F.frequency.setTargetAtTime(110+Wt*260+Math.abs(pi)*700,At,.3),Pe.eng.G.gain.setTargetAtTime(.25+Wt*.5,At,.3),Pe.wind.G.gain.setTargetAtTime((kt(.16,.3,Yt)*.22+Math.min(.3,Math.abs(pi)*2))*(1-qi*.7),At,.3),Pe.eng.F.frequency.setTargetAtTime((110+Wt*260+Math.abs(pi)*700)*(1-qi*.45),At,.3)}if(bh++>50&&K<250&&!document.hidden&&(bc+=K,++Sh===45)){let At=bc/45;if(bc=Sh=0,Ur.has("q")||Ec)return;Wr&&At>Wr*.88?(bt=Eh,Mt(),Ec=!0):At>22&&bt<et.length-1?(Wr||(Eh=bt),Wr=At,bt++,Mt(),bh=0):Wr=0,Nn.dataset.level=bt+(Ec?" kept":"")}})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
