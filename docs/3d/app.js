var Qd=0,ku=1,ef=2;var Ws=1,tf=2,zr=3,ms=0,wn=1,Kt=2,Xs=0,Hr=1,qs=2,Gu=3,Vu=4,Dl=5;var Ys=100,nf=101,sf=102,rf=103,of=104,af=200,Nl=201,lf=202,cf=203,Wu=204,Go=205,uf=206,hf=207,df=208,ff=209,pf=210,mf=211,gf=212,vf=213,xf=214,ja=0,Qa=1,el=2,wr=3,tl=4,nl=5,il=6,sl=7,Xu=0,_f=1,yf=2,Fi=0,qu=1,Yu=2,Zu=3,Ju=4,$u=5,Ku=6,ju=7;var Qu=300,es=301,gs=302,Vo=303,Wo=304,li=1e3,Pi=1001,rl=1002,jt=1003,Fl=1004;var eh=1005;var pn=1006,Mf=1007;var yi=1008;var Fn=1009,th=1010,nh=1011,kr=1012,Ul=1013,Mi=1014,Un=1015,ti=1016,Ol=1017,Bl=1018,Zs=1020,ih=35902,sh=35899,rh=1021,oh=1022,Si=1023,Li=1026,Ui=1027,Gr=1028,zl=1029,vs=1030,Hl=1031;var kl=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Gl=35840,Vl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37488,$l=37489,Jo=37490,Kl=37491,jl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,lc=37818,cc=37819,uc=37820,hc=37821,dc=36492,fc=36494,pc=36495,mc=36283,gc=36284,$o=36285,vc=36286;var go=2300,ol=2301,Ja=2302,Au=2303,Ru=2400,Cu=2401,Pu=2402;var Sf=3200;var xc=0,bf=1,ts="",sn="srgb",Ns="srgb-linear",vo="linear",kt="srgb";var $a=7680;var Ef=519,wf=512,Tf=513,Af=514,ah=515,Rf=516,Cf=517,lh=518,ch=519,Pf=35044,_c=35048;var _n="300 es",oi=2e3,Tr=2001;function Pm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Im={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Im.Float16Array=Float16Array);function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=Ar("canvas");return i.style.display="block",i}var pd={},Rr=null;function uh(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function Lf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pt(...i){i=Lf(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=Lf(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in pd||(pd[e]=!0,pt(...i))}function Df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nf={[ja]:ja,[el]:il,[tl]:tl,[wr]:nl,[Qa]:Qa,[il]:el,[sl]:sl,[nl]:wr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eu=Math.PI/180,al=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function Dm(i,e){return(i%e+e)%e}function tu(i,e,t){return(1-t)*i+t*e}function yc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],S=r[o+3];if(p!==S||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+p*S;m<0&&(d=-d,f=-f,g=-g,S=-S,m=-m);let v=1-a;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);v=Math.sin(v*_)/w,a=Math.sin(a*_)/w,l=l*v+d*a,c=c*v+f*a,h=h*v+g*a,p=p*v+S*a}else{l=l*v+d*a,c=c*v+f*a,h=h*v+g*a,p=p*v+S*a;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*p+l*f-c*d,e[t+1]=l*g+h*d+c*p-a*f,e[t+2]=c*g+h*f+a*d-l*p,e[t+3]=h*g-a*p-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"YZX":this._x=d*h*p+c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p-d*f*g;break;case"XZY":this._x=d*h*p-c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p+d*f*g;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new N,md=new hn,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],f=n[5],g=n[8],S=s[0],m=s[3],v=s[6],_=s[1],w=s[4],y=s[7],A=s[2],M=s[5],u=s[8];return r[0]=o*S+a*_+l*A,r[3]=o*m+a*w+l*M,r[6]=o*v+a*y+l*u,r[1]=c*S+h*_+p*A,r[4]=c*m+h*w+p*M,r[7]=c*v+h*y+p*u,r[2]=d*S+f*_+g*A,r[5]=d*m+f*w+g*M,r[8]=d*v+f*y+g*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*p+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=p*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new vt,gd=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Dt=Um();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Ar("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var Bm=0,ru=new N,Cn=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=pn,o=yi,a=Si,l=Fn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Vr(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Qu;Cn.DEFAULT_ANISOTROPY=1;var zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],g=l[9],S=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,A=(v+1)/2,M=(h+d)/4,u=(p+S)/4,x=(g+m)/4;return w>y&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=u/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=u/r,s=x/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(p-S)*(p-S)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(p-S)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pr=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,p,d,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,p,d,f,g,S,m)}set(e,t,n,s,r,o,a,l,c,h,p,d,f,g,S,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=p,v[14]=d,v[3]=f,v[7]=g,v[11]=S,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*p,g=a*h,S=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+g*c,t[5]=d-S*c,t[9]=-a*l,t[2]=S-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,g=c*h,S=c*p;t[0]=d+S*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=S+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,g=c*h,S=c*p;t[0]=d-S*a,t[4]=-o*p,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=S-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*p,g=a*h,S=a*p;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+S,t[1]=l*p,t[5]=S*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=S-d*p,t[8]=g*p+f,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*p+g,t[10]=d-S*p}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+S,t[5]=o*h,t[9]=f*p-g,t[2]=g*p-f,t[6]=a*h,t[10]=S*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Hm)}lookAt(e,t,n){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),rs.crossVectors(n,Kn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),rs.crossVectors(n,Kn)),rs.normalize(),_a.crossVectors(Kn,rs),s[0]=rs.x,s[4]=_a.x,s[8]=Kn.x,s[1]=rs.y,s[5]=_a.y,s[9]=Kn.y,s[2]=rs.z,s[6]=_a.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],f=n[13],g=n[2],S=n[6],m=n[10],v=n[14],_=n[3],w=n[7],y=n[11],A=n[15],M=s[0],u=s[4],x=s[8],C=s[12],T=s[1],I=s[5],U=s[9],L=s[13],F=s[2],z=s[6],K=s[10],X=s[14],se=s[3],Q=s[7],H=s[11],Z=s[15];return r[0]=o*M+a*T+l*F+c*se,r[4]=o*u+a*I+l*z+c*Q,r[8]=o*x+a*U+l*K+c*H,r[12]=o*C+a*L+l*X+c*Z,r[1]=h*M+p*T+d*F+f*se,r[5]=h*u+p*I+d*z+f*Q,r[9]=h*x+p*U+d*K+f*H,r[13]=h*C+p*L+d*X+f*Z,r[2]=g*M+S*T+m*F+v*se,r[6]=g*u+S*I+m*z+v*Q,r[10]=g*x+S*U+m*K+v*H,r[14]=g*C+S*L+m*X+v*Z,r[3]=_*M+w*T+y*F+A*se,r[7]=_*u+w*I+y*z+A*Q,r[11]=_*x+w*U+y*K+A*H,r[15]=_*C+w*L+y*X+A*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],f=e[14],g=e[3],S=e[7],m=e[11],v=e[15],_=l*f-c*d,w=a*f-c*p,y=a*d-l*p,A=o*f-c*h,M=o*d-l*h,u=o*p-a*h;return t*(S*_-m*w+v*y)-n*(g*_-m*A+v*M)+s*(g*w-S*A+v*u)-r*(g*y-S*M+m*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],f=e[11],g=e[12],S=e[13],m=e[14],v=e[15],_=t*a-n*o,w=t*l-s*o,y=t*c-r*o,A=n*l-s*a,M=n*c-r*a,u=s*c-r*l,x=h*S-p*g,C=h*m-d*g,T=h*v-f*g,I=p*m-d*S,U=p*v-f*S,L=d*v-f*m,F=_*L-w*U+y*I+A*T-M*C+u*x;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(a*L-l*U+c*I)*z,e[1]=(s*U-n*L-r*I)*z,e[2]=(S*u-m*M+v*A)*z,e[3]=(d*M-p*u-f*A)*z,e[4]=(l*T-o*L-c*C)*z,e[5]=(t*L-s*T+r*C)*z,e[6]=(m*y-g*u-v*w)*z,e[7]=(h*u-d*y+f*w)*z,e[8]=(o*U-a*T+c*x)*z,e[9]=(n*T-t*U-r*x)*z,e[10]=(g*M-S*y+v*_)*z,e[11]=(p*y-h*M-f*_)*z,e[12]=(a*C-o*I-l*x)*z,e[13]=(t*I-n*C+s*x)*z,e[14]=(S*w-g*A-m*_)*z,e[15]=(h*A-p*w+d*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,p=a+a,d=r*c,f=r*h,g=r*p,S=o*h,m=o*p,v=a*p,_=l*c,w=l*h,y=l*p,A=n.x,M=n.y,u=n.z;return s[0]=(1-(S+v))*A,s[1]=(f+y)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+v))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(g+w)*u,s[9]=(m-_)*u,s[10]=(1-(d+S))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ur.set(s[0],s[1],s[2]).length(),a=ur.set(s[4],s[5],s[6]).length(),l=ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,p=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=p,fi.elements[9]*=p,fi.elements[10]*=p,t.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Tr)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===oi)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Tr)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new N,fi=new Nt,zm=new N(0,0,0),Hm=new N(1,1,1),rs=new N,_a=new N,Kn=new N,xd=new Nt,_d=new hn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},km=0,yd=new N,hr=new hn,Vi=new Nt,ya=new N,oo=new N,Gm=new N,Vm=new hn,Md=new N(1,0,0),Sd=new N(0,1,0),bd=new N(0,0,1),Ed={type:"added"},Wm={type:"removed"},dr={type:"childadded",child:null},ou={type:"childremoved",child:null},au=!0,lu=!0,Wn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Vn,n=new hn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new vt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=lu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(oo,ya,this.up):Vi.lookAt(ya,oo,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Vi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),dr.child=e,this.dispatchEvent(dr),dr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu=e}};Wn.DEFAULT_UP=new N(0,1,0);var Rt=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),v=this._getHandJoint(c,S);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function cu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=Dm(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cu(o,r,e+1/3),this.g=cu(o,r,e),this.b=cu(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Dt.workingToColorSpace(Ln.copy(this),e),Math.round(wt(Ln.r*255,0,255))*65536+Math.round(wt(Ln.g*255,0,255))*256+Math.round(wt(Ln.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=sn){Dt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Cs),pi.s===0&&(pi.h=Cs.h),Cs.s===0&&(Cs.h=pi.h);let n=tu(pi.h,Cs.h,t),s=tu(pi.s,Cs.s,t),r=tu(pi.l,Cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ut;ut.NAMES=Ff;var cs=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new N,Wi=new N,uu=new N,Xi=new N,fr=new N,pr=new N,wd=new N,hu=new N,du=new N,fu=new N,pu=new zt,mu=new zt,gu=new zt,_o=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Wi.subVectors(n,t),uu.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Wi),l=mi.dot(uu),c=Wi.dot(Wi),h=Wi.dot(uu),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Wi.subVectors(e,t),mi.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),pr.subVectors(r,n),hu.subVectors(e,n);let l=fr.dot(hu),c=pr.dot(hu);if(l<=0&&c<=0)return t.copy(n);du.subVectors(e,s);let h=fr.dot(du),p=pr.dot(du);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(fr,o);fu.subVectors(e,r);let f=fr.dot(fu),g=pr.dot(fu);if(g>=0&&f<=g)return t.copy(r);let S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(pr,a);let m=h*g-f*p;if(m<=0&&p-h>=0&&f-g>=0)return wd.subVectors(r,s),a=(p-h)/(p-h+(f-g)),t.copy(s).addScaledVector(wd,a);let v=1/(m+S+d);return o=S*v,a=d*v,t.copy(n).addScaledVector(fr,o).addScaledVector(pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ao),Sa.subVectors(this.max,ao),mr.subVectors(e.a,ao),gr.subVectors(e.b,ao),vr.subVectors(e.c,ao),!vu(qm,mr,gr,vr,Sa)))return!1;os.subVectors(gr,mr),as.subVectors(vr,gr),Ps.subVectors(mr,vr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ps.z,Ps.y,os.z,0,-os.x,as.z,0,-as.x,Ps.z,0,-Ps.x,-os.y,os.x,0,-as.y,as.x,0,-Ps.y,Ps.x,0];return vu(t,mr,gr,vr,Sa)?(ba.crossVectors(os,as),t=[ba.x,ba.y,ba.z],vu(t,mr,gr,vr,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,Ma=new ci,mr=new N,gr=new N,vr=new N,os=new N,as=new N,Ps=new N,ao=new N,Sa=new N,ba=new N,Is=new N,qm=[1,0,0,0,1,0,0,0,1];function vu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fn=new N,Ea=new ge,Ym=0,Gn=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fm(e,this.array)}};var yo=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mo=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zm=new ci,lo=new N,xu=new N,Ji=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(xu)),this.expandByPoint(lo.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jm=0,ri=new Nt,_u=new Wn,xr=new N,jn=new ci,co=new ci,Ri=new N,wa=new N,Ta=new N,Ht=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?Mo:yo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,jn.min),Ta.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(wa.addVectors(jn.min,co.min),Ta.addVectors(jn.max,co.max),jn.expandByPoint(wa),jn.expandByPoint(Ta)):(jn.expandByPoint(co.min),jn.expandByPoint(co.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ri.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(e,c),Ri.add(xr)),s=Math.max(s,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;let h=new N,p=new N,d=new N,f=new ge,g=new ge,S=new ge,m=new N,v=new N;function _(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,T),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),S.fromBufferAttribute(r,I),p.sub(h),d.sub(h),g.sub(f),S.sub(f);let U=1/(g.x*S.y-S.x*g.y);isFinite(U)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(U),v.copy(d).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(U),a[C].add(m),a[T].add(m),a[I].add(m),l[C].add(v),l[T].add(v),l[I].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,T=w.length;C<T;++C){let I=w[C],U=I.start,L=I.count;for(let F=U,z=Math.min(e.count,U+L);F<z;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new N,A=new N,M=new N,u=new N;function x(C){M.fromBufferAttribute(s,C),u.copy(M);let T=a[C];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(u.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(u,y).normalize()),A.crossVectors(u,T);let U=A.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,T=n.count;C<T;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,p=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),S=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*h;for(let v=0;v<h;v++)d[g++]=c[f++]}return new Gn(d,h,p)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yu=new N,$m=new N,Km=new vt,vi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yu.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Km.getNormalMatrix(e),s=this.coplanarPoint(yu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jm=0,$i=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Hr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=Go,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yi=new N,Mu=new N,Aa=new N,Ra=new N,Dr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mu.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Ra.dot(this.direction),l=-Ra.dot(Aa),c=Ra.lengthSq(),h=Math.abs(1-o*o),p,d,f,g;if(h>0)if(p=o*l-a,d=o*a-l,g=r*h,p>=0)if(d>=-g)if(d<=g){let S=1/h;p*=S,d*=S,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Mu).addScaledVector(Aa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,S=t.y-o.y,m=t.z-o.z,v=n.x-o.x,_=n.y-o.y,w=n.z-o.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(h),u,x,C,T,I,U,L,F,z,K,X,se;if(y>=A&&y>=M?(C=l,U=p,z=g,se=v,l>=0?(u=c,x=h,T=d,I=f,L=S,F=m,K=_,X=w):(u=h,x=c,T=f,I=d,L=m,F=S,K=w,X=_)):A>=M?(C=c,U=d,z=S,se=_,c>=0?(u=h,x=l,T=f,I=p,L=m,F=g,K=w,X=v):(u=l,x=h,T=p,I=f,L=g,F=m,K=v,X=w)):(C=h,U=f,z=m,se=w,h>=0?(u=l,x=c,T=p,I=d,L=g,F=S,K=v,X=_):(u=c,x=l,T=d,I=p,L=S,F=g,K=_,X=v)),C===0)return null;let Q=u/C,H=x/C,Z=1/C,$=T-Q*U,he=I-H*U,k=L-Q*z,ee=F-H*z,ue=K-Q*se,Te=X-H*se,de=ue*ee-Te*k,ce=$*Te-he*ue,Qe=k*he-ee*$;if(s){if(de<0||ce<0||Qe<0)return null}else if((de<0||ce<0||Qe<0)&&(de>0||ce>0||Qe>0))return null;let ye=de+ce+Qe;if(ye===0)return null;let Xe=Z*(de*U+ce*z+Qe*se);return(ye>0?Xe<0:Xe>0)?null:this.at(Xe/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Td=new Nt,Ls=new Dr,Ca=new Ji,Ad=new N,Pa=new N,Ia=new N,La=new N,Rd=new N,Cd=new N,Pd=new N,Da=new ge,Na=new ge,Fa=new ge,Su=new zt,Ua=new zt,Id=new N,Oa=new N,We=class extends Wn{constructor(e=new Ht,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ua.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(Su.fromBufferAttribute(o[c],t),a?Ua.addScaledVector(Su,p):Ua.addScaledVector(Su.sub(n),p))}n.add(Ua)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Ca.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ca,Ad)===null||Ls.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Td),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],v=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=w;y<A;y+=3){let M=a.getX(y),u=a.getX(y+1),x=a.getX(y+2);s=Ba(this,v,e,n,c,h,p,M,u,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let m=g,v=S;m<v;m+=3){let _=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=Ba(this,o,e,n,c,h,p,_,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],v=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=w;y<A;y+=3){let M=y,u=y+1,x=y+2;s=Ba(this,v,e,n,c,h,p,M,u,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=g,v=S;m<v;m+=3){let _=m,w=m+1,y=m+2;s=Ba(this,o,e,n,c,h,p,_,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qm(i,e,t,n,s,r,o,a){let l;if(e.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ms,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oa);return c<t.near||c>t.far?null:{distance:c,point:Oa.clone(),object:i}}function Ba(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Pa),i.getVertexAttribute("position",l,Ia),i.getVertexAttribute("position",c,La);let h=Qm(i,e,t,n,Pa,Ia,La,Id);if(h){let p=new N;_o.getBarycoord(Id,Pa,Ia,La,p),s&&(i.getVertexAttribute("uv",a,Da),i.getVertexAttribute("uv",l,Na),i.getVertexAttribute("uv",c,Fa),h.uv=new ge().addScaledVector(Da,p.x).addScaledVector(Na,p.y).addScaledVector(Fa,p.z)),r&&(i.getVertexAttribute("uv1",a,Da),i.getVertexAttribute("uv1",l,Na),i.getVertexAttribute("uv1",c,Fa),h.uv1=new ge().addScaledVector(Da,p.x).addScaledVector(Na,p.y).addScaledVector(Fa,p.z)),o&&(i.getVertexAttribute("normal",a,Rd),i.getVertexAttribute("normal",l,Cd),i.getVertexAttribute("normal",c,Pd),h.normal=new N().addScaledVector(Rd,p.x).addScaledVector(Cd,p.y).addScaledVector(Pd,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};_o.getNormal(Pa,Ia,La,d.normal),h.face=d,h.barycoord=p}return h}var Fs=class extends Cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,h=jt,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var So=class extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Nt,Ld=new Nt,za=[],Dd=new ci,e0=new Nt,uo=new We,ho=new Ji,Us=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new So(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Dd.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),ho.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Ld.multiplyMatrices(n,_r),uo.matrixWorld=Ld,uo.raycast(e,za);for(let o=0,a=za.length;o<a;o++){let l=za[o];l.instanceId=r,l.object=this,t.push(l)}za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new So(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,Gr,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ds=new Ji,t0=new ge(.5,.5),Ha=new N,us=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],f=r[7],g=r[8],S=r[9],m=r[10],v=r[11],_=r[12],w=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,v-g,A-_).normalize(),s[1].setComponents(c+o,f+h,v+g,A+_).normalize(),s[2].setComponents(c+a,f+p,v+S,A+w).normalize(),s[3].setComponents(c-a,f-p,v-S,A-w).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,v-m,A-y).normalize();else if(s[4].setComponents(c-l,f-d,v-m,A-y).normalize(),t===oi)s[5].setComponents(c+l,f+d,v+m,A+y).normalize();else if(t===Tr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=t0.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ha.x=s.normal.x>0?e.max.x:e.min.x,Ha.y=s.normal.y>0?e.max.y:e.min.y,Ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new Nt,ul=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hl=class extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new Nt,Iu=new Dr,ka=new Ji,Ga=new N,Ki=class extends Wn{constructor(e=new Ht,t=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Fd.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(Fd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,S=f;g<S;g++){let m=c.getX(g);Ga.fromBufferAttribute(p,m),Ud(Ga,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let g=d,S=f;g<S;g++)Ga.fromBufferAttribute(p,g),Ud(Ga,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ud(i,e,t,n,s,r,o){let a=Iu.distanceSqToPoint(i);if(a<t){let l=new N;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bo=class extends Cn{constructor(e,t,n,s,r=pn,o=pn,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function p(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Eo=class extends Cn{constructor(e=[],t=es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xn=class extends Cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Cn{constructor(e,t,n=Mi,s,r,o,a=jt,l=jt,c,h=Li,p=1){if(h!==Li&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wo=class extends ui{constructor(e,t=Mi,n=es,s,r,o=jt,a=jt,l,c=Li){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nn=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(p,2));function g(S,m,v,_,w,y,A,M,u,x,C){let T=y/u,I=A/x,U=y/2,L=A/2,F=M/2,z=u+1,K=x+1,X=0,se=0,Q=new N;for(let H=0;H<K;H++){let Z=H*I-L;for(let $=0;$<z;$++){let he=$*T-U;Q[S]=he*_,Q[m]=Z*w,Q[v]=F,c.push(Q.x,Q.y,Q.z),Q[S]=0,Q[m]=0,Q[v]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),p.push($/u),p.push(1-H/x),X+=1}}for(let H=0;H<x;H++)for(let Z=0;Z<u;Z++){let $=d+Z+z*H,he=d+Z+z*(H+1),k=d+(Z+1)+z*(H+1),ee=d+(Z+1)+z*H;l.push($,he,ee),l.push(he,k,ee),se+=6}a.addGroup(f,se,C),f+=se,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Os=class i extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,p=Math.PI/2*e,d=t,f=2*p+d,g=n*2+r,S=s+1,m=new N,v=new N;for(let _=0;_<=g;_++){let w=0,y=0,A=0,M=0;if(_<=n){let C=_/n,T=C*Math.PI/2;y=-h-e*Math.cos(T),A=e*Math.sin(T),M=-e*Math.cos(T),w=C*p}else if(_<=n+r){let C=(_-n)/r;y=-h+C*t,A=e,M=0,w=p+C*d}else{let C=(_-n-r)/n,T=C*Math.PI/2;y=h+e*Math.sin(T),A=e*Math.cos(T),M=e*Math.sin(T),w=p+d+C*p}let u=Math.max(0,Math.min(1,w/f)),x=0;_===0?x=-.5/s:_===g&&(x=.5/s);for(let C=0;C<=s;C++){let T=C/s,I=T*Math.PI*2,U=Math.sin(I),L=Math.cos(I);v.x=-A*L,v.y=y,v.z=A*U,a.push(v.x,v.y,v.z),m.set(-A*L,M,A*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+x,u)}if(_>0){let C=(_-1)*S;for(let T=0;T<s;T++){let I=C+T,U=C+T+1,L=_*S+T,F=_*S+T+1;o.push(I,U,L),o.push(U,F,L)}}}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},hs=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let f=n+p/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],g=0,S=[],m=n/2,v=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function _(){let y=new N,A=new N,M=0,u=(t-e)/n;for(let x=0;x<=r;x++){let C=[],T=x/r,I=T*(t-e)+e;for(let U=0;U<=s;U++){let L=U/s,F=L*l+a,z=Math.sin(F),K=Math.cos(F);A.x=I*z,A.y=-T*n+m,A.z=I*K,p.push(A.x,A.y,A.z),y.set(z,u,K).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-T),C.push(g++)}S.push(C)}for(let x=0;x<s;x++)for(let C=0;C<r;C++){let T=S[C][x],I=S[C+1][x],U=S[C+1][x+1],L=S[C][x+1];(e>0||C!==0)&&(h.push(T,I,L),M+=3),(t>0||C!==r-1)&&(h.push(I,U,L),M+=3)}c.addGroup(v,M,0),v+=M}function w(y){let A=g,M=new ge,u=new N,x=0,C=y===!0?e:t,T=y===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let F=U/s*l+a,z=Math.cos(F),K=Math.sin(F);u.x=C*K,u.y=m*T,u.z=C*z,p.push(u.x,u.y,u.z),d.push(0,T,0),M.x=z*.5+.5,M.y=K*.5*T+.5,f.push(M.x,M.y),g++}for(let U=0;U<s;U++){let L=A+U,F=I+U;y===!0?h.push(F,F+1,L):h.push(F+1,F,L),x+=3}c.addGroup(v,x,y===!0?1:2),v+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ao=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dl=class i extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new N,y=new N,A=new N;for(let M=0;M<t.length;M+=3)f(t[M+0],w),f(t[M+1],y),f(t[M+2],A),l(w,y,A,_)}function l(_,w,y,A){let M=A+1,u=[];for(let x=0;x<=M;x++){u[x]=[];let C=_.clone().lerp(y,x/M),T=w.clone().lerp(y,x/M),I=M-x;for(let U=0;U<=I;U++)U===0&&x===M?u[x][U]=C:u[x][U]=C.clone().lerp(T,U/I)}for(let x=0;x<M;x++)for(let C=0;C<2*(M-x)-1;C++){let T=Math.floor(C/2);C%2===0?(d(u[x][T+1]),d(u[x+1][T]),d(u[x][T])):(d(u[x][T+1]),d(u[x+1][T+1]),d(u[x+1][T]))}}function c(_){let w=new N;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let _=new N;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=m(_)/2/Math.PI+.5,A=v(_)/Math.PI+.5;o.push(y,1-A)}g(),p()}function p(){for(let _=0;_<o.length;_+=6){let w=o[_+0],y=o[_+2],A=o[_+4],M=Math.max(w,y,A),u=Math.min(w,y,A);M>.9&&u<.1&&(w<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,w){let y=_*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function g(){let _=new N,w=new N,y=new N,A=new N,M=new ge,u=new ge,x=new ge;for(let C=0,T=0;C<r.length;C+=9,T+=6){_.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(o[T+0],o[T+1]),u.set(o[T+2],o[T+3]),x.set(o[T+4],o[T+5]),A.copy(_).add(w).add(y).divideScalar(3);let I=m(A);S(M,T+0,_,I),S(u,T+2,w,I),S(x,T+4,y,I)}}function S(_,w,y,A){A<0&&_.x===1&&(o[w]=_.x-1),y.x===0&&y.z===0&&(o[w]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function v(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Nt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(wt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Nr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+p)+(l-a)/p;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Od=new N,Bd=new N,bu=new dh,Eu=new dh,wu=new dh,pl=class extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bd.subVectors(s[0],s[1]).add(s[0]),c=Bd);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),bu.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,g,S,m),Eu.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,g,S,m),wu.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Eu.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),wu.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(bu.calc(l),Eu.calc(l),wu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function n0(i,e){let t=1-i;return t*t*e}function i0(i,e){return 2*(1-i)*i*e}function s0(i,e){return i*i*e}function po(i,e,t,n){return n0(i,e)+i0(i,t)+s0(i,n)}function r0(i,e){let t=1-i;return t*t*t*e}function o0(i,e){let t=1-i;return 3*t*t*i*e}function a0(i,e){return 3*(1-i)*i*i*e}function l0(i,e){return i*i*i*e}function mo(i,e,t,n,s){return r0(i,e)+o0(i,t)+a0(i,n)+l0(i,s)}var Ro=class extends Qn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends Qn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y),mo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends Qn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Qn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Qn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Qn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y),po(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(zd(a,l.x,c.x,h.x,p.x),zd(a,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:pl,CubicBezierCurve:Ro,CubicBezierCurve3:ml,EllipseCurve:Nr,LineCurve:Co,LineCurve3:gl,QuadraticBezierCurve:Po,QuadraticBezierCurve3:vl,SplineCurve:Io}),xl=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ni=class extends xl{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Po(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ro(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Io(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Nr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xi=class extends Ni{constructor(e){super(e),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ni().fromJSON(s))}return this}};function c0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Uf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=p0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,p=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>p&&(p=g)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Lo(r,o,t,a,l,c,0),o}function Uf(i,e,t,n,s){let r;if(s===w0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hd(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(No(r),r=r.next),r}function Bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||on(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&_0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?h0(i,n,s,r):u0(i)){e.push(l.i,i.i,c.i),No(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=d0(Bs(i),e),Lo(i,e,t,n,s,r,2)):o===2&&f0(i,e,t,n,s,r):Lo(Bs(i),e,t,n,s,r,1);break}}}function u0(i){let e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=p&&g.y<=f&&fo(s,a,r,l,o,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function h0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,p,d),S=Math.max(a,l,c),m=Math.max(h,p,d),v=Du(f,g,e,t,n),_=Du(S,m,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=v&&y&&y.z<=_;){if(w.x>=f&&w.x<=S&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&fo(a,h,l,p,c,d,w.x,w.y)&&on(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&fo(a,h,l,p,c,d,y.x,y.y)&&on(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=v;){if(w.x>=f&&w.x<=S&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&fo(a,h,l,p,c,d,w.x,w.y)&&on(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&fo(a,h,l,p,c,d,y.x,y.y)&&on(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function d0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fr(n,s)&&Bf(n,t,t.next,s)&&Do(n,s)&&Do(s,n)&&(e.push(n.i,t.i,s.i),No(t),No(t.next),t=i=s),t=t.next}while(t!==i);return Bs(t)}function f0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let l=zf(o,a);o=Bs(o,o.next),l=Bs(l,l.next),Lo(o,e,t,n,s,r,0),Lo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function p0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Uf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(M0(c))}s.sort(m0);for(let r=0;r<s.length;r++)t=g0(s[r],t);return t}function m0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function g0(i,e){let t=v0(i,e);if(!t)return e;let n=zf(t,i);return Bs(n,n.next),Bs(t,t.next)}function v0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,t))return t;do{if(Fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Of(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);Do(t,i)&&(p<h||p===h&&(t.x>o.x||t.x===o.x&&x0(o,t)))&&(o=t,h=p)}t=t.next}while(t!==a);return o}function x0(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function _0(i,e,t,n){let s=i;do s.z===0&&(s.z=Du(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Du(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function M0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Of(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function fo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Of(i,e,t,n,s,r,o,a)}function S0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!b0(i,e)&&(Do(i,e)&&Do(e,i)&&E0(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||Fr(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function Bf(i,e,t,n){let s=Wa(on(i,e,t)),r=Wa(on(i,e,n)),o=Wa(on(t,n,i)),a=Wa(on(t,n,e));return!!(s!==r&&o!==a||s===0&&Va(i,t,e)||r===0&&Va(i,n,e)||o===0&&Va(t,i,n)||a===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wa(i){return i>0?1:i<0?-1:0}function b0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function E0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zf(i,e){let t=Nu(i.i,i.x,i.y),n=Nu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hd(i,e,t,n){let s=Nu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fu=class{static triangulate(e,t,n=2){return c0(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kd(e),Gd(n,e);let o=e.length;t.forEach(kd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Gd(n,t[l]);let a=Fu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ji=class i extends Ht{constructor(e=new xi([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:T0,w,y=!1,A,M,u,x;if(v){w=v.getSpacedPoints(h),y=!0,d=!1;let re=v.isCatmullRomCurve3?v.closed:!1;A=v.computeFrenetFrames(h,re),M=new N,u=new N,x=new N}d||(m=0,f=0,g=0,S=0);let C=a.extractPoints(c),T=C.shape,I=C.holes;!Ii.isClockWise(T)&&(T=T.reverse());for(let re=0,xe=I.length;re<xe;re++){let pe=I[re];Ii.isClockWise(pe)&&(I[re]=pe.reverse())}function L(re){let pe=10000000000000001e-36,De=re[0];for(let Se=1;Se<=re.length;Se++){let rt=Se%re.length,Ge=re[rt],qe=Ge.x-De.x,Ze=Ge.y-De.y,Ke=qe*qe+Ze*Ze,O=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(De.x),Math.abs(De.y)),xt=pe*O*O;if(Ke<=xt){re.splice(rt,1),Se--;continue}De=Ge}}L(T),I.forEach(L);let F=I.length,z=T;for(let re=0;re<F;re++){let xe=I[re];T=T.concat(xe)}function K(re,xe,pe){return xe||dt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(xe,pe)}let X=T.length;function se(re,xe,pe){let De,Se,rt,Ge=re.x-xe.x,qe=re.y-xe.y,Ze=pe.x-re.x,Ke=pe.y-re.y,O=Ge*Ge+qe*qe,xt=Ge*Ke-qe*Ze;if(Math.abs(xt)>Number.EPSILON){let ot=Math.sqrt(O),gt=Math.sqrt(Ze*Ze+Ke*Ke),ve=xe.x-qe/ot,Ot=xe.y+Ge/ot,at=pe.x-Ke/gt,nt=pe.y+Ze/gt,P=((at-ve)*Ke-(nt-Ot)*Ze)/(Ge*Ke-qe*Ze);De=ve+Ge*P-re.x,Se=Ot+qe*P-re.y;let b=De*De+Se*Se;if(b<=2)return new ge(De,Se);rt=Math.sqrt(b/2)}else{let ot=!1;Ge>Number.EPSILON?Ze>Number.EPSILON&&(ot=!0):Ge<-Number.EPSILON?Ze<-Number.EPSILON&&(ot=!0):Math.sign(qe)===Math.sign(Ke)&&(ot=!0),ot?(De=-qe,Se=Ge,rt=Math.sqrt(O)):(De=Ge,Se=qe,rt=Math.sqrt(O/2))}return new ge(De/rt,Se/rt)}let Q=[];for(let re=0,xe=z.length,pe=xe-1,De=re+1;re<xe;re++,pe++,De++)pe===xe&&(pe=0),De===xe&&(De=0),Q[re]=se(z[re],z[pe],z[De]);let H=[],Z,$=Q.concat();for(let re=0,xe=F;re<xe;re++){let pe=I[re];Z=[];for(let De=0,Se=pe.length,rt=Se-1,Ge=De+1;De<Se;De++,rt++,Ge++)rt===Se&&(rt=0),Ge===Se&&(Ge=0),Z[De]=se(pe[De],pe[rt],pe[Ge]);H.push(Z),$=$.concat(Z)}let he;if(m===0)he=Ii.triangulateShape(z,I);else{let re=[],xe=[];for(let pe=0;pe<m;pe++){let De=pe/m,Se=f*Math.cos(De*Math.PI/2),rt=g*Math.sin(De*Math.PI/2)+S;for(let Ge=0,qe=z.length;Ge<qe;Ge++){let Ze=K(z[Ge],Q[Ge],rt);ce(Ze.x,Ze.y,-Se),De===0&&re.push(Ze)}for(let Ge=0,qe=F;Ge<qe;Ge++){let Ze=I[Ge];Z=H[Ge];let Ke=[];for(let O=0,xt=Ze.length;O<xt;O++){let ot=K(Ze[O],Z[O],rt);ce(ot.x,ot.y,-Se),De===0&&Ke.push(ot)}De===0&&xe.push(Ke)}}he=Ii.triangulateShape(re,xe)}let k=he.length,ee=g+S;for(let re=0;re<X;re++){let xe=d?K(T[re],$[re],ee):T[re];y?(u.copy(A.normals[0]).multiplyScalar(xe.x),M.copy(A.binormals[0]).multiplyScalar(xe.y),x.copy(w[0]).add(u).add(M),ce(x.x,x.y,x.z)):ce(xe.x,xe.y,0)}for(let re=1;re<=h;re++)for(let xe=0;xe<X;xe++){let pe=d?K(T[xe],$[xe],ee):T[xe];y?(u.copy(A.normals[re]).multiplyScalar(pe.x),M.copy(A.binormals[re]).multiplyScalar(pe.y),x.copy(w[re]).add(u).add(M),ce(x.x,x.y,x.z)):ce(pe.x,pe.y,p/h*re)}for(let re=m-1;re>=0;re--){let xe=re/m,pe=f*Math.cos(xe*Math.PI/2),De=g*Math.sin(xe*Math.PI/2)+S;for(let Se=0,rt=z.length;Se<rt;Se++){let Ge=K(z[Se],Q[Se],De);ce(Ge.x,Ge.y,p+pe)}for(let Se=0,rt=I.length;Se<rt;Se++){let Ge=I[Se];Z=H[Se];for(let qe=0,Ze=Ge.length;qe<Ze;qe++){let Ke=K(Ge[qe],Z[qe],De);y?ce(Ke.x,Ke.y+w[h-1].y,w[h-1].x+pe):ce(Ke.x,Ke.y,p+pe)}}}ue(),Te();function ue(){let re=s.length/3;if(d){let xe=0,pe=X*xe;for(let De=0;De<k;De++){let Se=he[De];Qe(Se[2]+pe,Se[1]+pe,Se[0]+pe)}xe=h+m*2,pe=X*xe;for(let De=0;De<k;De++){let Se=he[De];Qe(Se[0]+pe,Se[1]+pe,Se[2]+pe)}}else{for(let xe=0;xe<k;xe++){let pe=he[xe];Qe(pe[2],pe[1],pe[0])}for(let xe=0;xe<k;xe++){let pe=he[xe];Qe(pe[0]+X*h,pe[1]+X*h,pe[2]+X*h)}}n.addGroup(re,s.length/3-re,0)}function Te(){let re=s.length/3,xe=0;de(z,xe),xe+=z.length;for(let pe=0,De=I.length;pe<De;pe++){let Se=I[pe];de(Se,xe),xe+=Se.length}n.addGroup(re,s.length/3-re,1)}function de(re,xe){let pe=re.length;for(;--pe>=0;){let De=pe,Se=pe-1;Se<0&&(Se=re.length-1);for(let rt=0,Ge=h+m*2;rt<Ge;rt++){let qe=X*rt,Ze=X*(rt+1),Ke=xe+De+qe,O=xe+Se+qe,xt=xe+Se+Ze,ot=xe+De+Ze;ye(Ke,O,xt,ot)}}}function ce(re,xe,pe){l.push(re),l.push(xe),l.push(pe)}function Qe(re,xe,pe){Xe(re),Xe(xe),Xe(pe);let De=s.length/3,Se=_.generateTopUV(n,s,De-3,De-2,De-1);ft(Se[0]),ft(Se[1]),ft(Se[2])}function ye(re,xe,pe,De){Xe(re),Xe(xe),Xe(De),Xe(xe),Xe(pe),Xe(De);let Se=s.length/3,rt=_.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);ft(rt[0]),ft(rt[1]),ft(rt[3]),ft(rt[1]),ft(rt[2]),ft(rt[3])}function Xe(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function ft(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return A0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lu[s.type]().fromJSON(s)),new i(n,e.options)}},T0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],v=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-p),new ge(d,1-g),new ge(S,1-v)]:[new ge(a,1-l),new ge(h,1-p),new ge(f,1-g),new ge(m,1-v)]}};function A0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fo=class i extends dl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zs=class i extends Ht{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=wt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,p=new N,d=new ge,f=new N,g=new N,S=new N,m=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,f.x=v*1,f.y=-m,f.z=v*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,f.x=v*1,f.y=-m,f.z=v*0,g.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(g)}for(let _=0;_<=t;_++){let w=n+_*h*s,y=Math.sin(w),A=Math.cos(w);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*y,p.y=e[M].y,p.z=e[M].x*A,o.push(p.x,p.y,p.z),d.x=_/t,d.y=M/(e.length-1),a.push(d.x,d.y);let u=l[3*M+0]*y,x=l[3*M+1],C=l[3*M+0]*A;c.push(u,x,C)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let y=w+_*e.length,A=y,M=y+e.length,u=y+e.length+1,x=y+1;r.push(A,M,x),r.push(u,x,M)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=e/a,d=t/l,f=[],g=[],S=[],m=[];for(let v=0;v<h;v++){let _=v*d-o;for(let w=0;w<c;w++){let y=w*p-r;g.push(y,-_,0),S.push(0,0,1),m.push(w/a),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<a;_++){let w=_+c*v,y=_+c*(v+1),A=_+1+c*(v+1),M=_+1+c*v;f.push(w,y,M),f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hs=class i extends Ht{constructor(e=new xi([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function c(h){let p=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Ii.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,v=g.length;m<v;m++){let _=g[m];Ii.isClockWise(_)===!0&&(g[m]=_.reverse())}let S=Ii.triangulateShape(f,g);for(let m=0,v=g.length;m<v;m++){let _=g[m];f=f.concat(_)}for(let m=0,v=f.length;m<v;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,v=S.length;m<v;m++){let _=S[m],w=_[0]+p,y=_[1]+p,A=_[2]+p;n.push(w,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return R0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function R0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ks=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new N,d=new N,f=[],g=[],S=[],m=[];for(let v=0;v<=n;v++){let _=[],w=v/n,y=o+w*a,A=e*Math.cos(y),M=Math.sqrt(e*e-A*A),u=0;v===0&&o===0?u=.5/t:v===n&&l===Math.PI&&(u=-.5/t);for(let x=0;x<=t;x++){let C=x/t,T=s+C*r;p.x=-M*Math.cos(T),p.y=A,p.z=M*Math.sin(T),g.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),m.push(C+u,1-w),_.push(c++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let w=h[v][_+1],y=h[v][_],A=h[v+1][_],M=h[v+1][_+1];(v!==0||o>0)&&f.push(w,y,M),(v!==n-1||l<Math.PI)&&f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gs=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new N,f=new N,g=new N;for(let S=0;S<=n;S++){let m=o+S/n*a;for(let v=0;v<=s;v++){let _=v/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),p.push(v/s),p.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let v=(s+1)*S+m-1,_=(s+1)*(S-1)+m-1,w=(s+1)*(S-1)+m,y=(s+1)*S+m;l.push(v,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vd(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function C0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Hf={clone:Js,merge:On},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=C0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_l=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_i=class extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yl=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,a=2*t-n;break;case Pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,l=2*n-t;break;case Pu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),S=g*g,m=S*g,v=-d*m+2*d*S-d*g,_=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*S+.5*g,y=f*m-f*S;for(let A=0;A!==a;++A)r[A]=v*o[h+A]+_*o[c+A]+w*o[l+A]+y*o[p+A];return r}},bl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},El=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-t)/(s-t),S=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let S=o[c+g],m=o[l+g],v=f*d+g*2,_=p[v],w=p[v+1],y=e*d+g*2,A=h[y],M=h[y+1],u=D0(n,t,_,A,s);r[g]=kf(u,S,w,M,m)}return r}};function kf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function L0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function D0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=kf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=L0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xa(e.settings)&&(n.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break;case Au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xa(this.settings)&&(Wd(this.settings.inTangents,e),Wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xa(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Lm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,d=p-n,f=p+n;for(let g=0;g!==n;++g){let S=t[p+g];if(S!==t[d+g]||S!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ol;var fs=class extends ei{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=go;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="color";var Al=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="number";var Rl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ei{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=go;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="vector";var Ka={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new Pl,Ur=class{constructor(e){this.manager=e!==void 0?e:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=new WeakMap,Il=class extends Ur{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ka.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=Mr.get(o);p===void 0&&(p=[],Mr.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=Ar("img");function l(){h(),t&&t(this);let p=Mr.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onLoad&&f.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function c(p){h(),s&&s(p),Ka.remove(`image:${e}`);let d=Mr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(p)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ka.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Oo=class extends Ur{constructor(e){super(e)}load(e,t,n,s){let r=new Cn,o=new Il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Bo=class extends Wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Tu=new Nt,Yd=new N,Zd=new N,zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new N,Ya=new hn,Ci=new N,Ho=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Ya,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qa,Ya,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new N,Jd=new ge,$d=new ge,Rn=class extends Ho{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return al*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,$d),t.subVectors($d,Jd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uu=class extends zo{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends Bo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vs=class extends Ho{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends zo{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Sr=-90,br=1,Br=class extends Wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Sr,br,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Sr,br,e,t);r.layers=this.layers,this.add(r);let o=new Rn(Sr,br,e,t);o.layers=this.layers,this.add(o);let a=new Rn(Sr,br,e,t);a.layers=this.layers,this.add(a);let l=new Rn(Sr,br,e,t);l.layers=this.layers,this.add(l);let c=new Rn(Sr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ll=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",N0=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",F0="[^"+ph.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",mh),O0=/(WCOD+)?/.source.replace("WCOD",F0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),H0=new RegExp("^"+U0+O0+B0+z0+"$"),k0=["material","materials","bones","map"],Za=["__proto__","constructor","prototype"],Bu=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N0,"")}static parseTrackName(e){let t=H0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Za.includes(n)||Za.includes(t.objectIndex)||Za.includes(s)||Za.includes(r)){dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Bu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var Kd=new Nt,ko=class{constructor(e,t,n=0,s=1/0){this.ray=new Dr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kd),this}intersectObject(e,t=!0,n=[]){return zu(e,this,n,t),n.sort(jd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zu(e[s],this,n,t);return n.sort(jd),n}};function jd(i,e){return i.distance-e.distance}function zu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zu(r[o],e,t,!0)}}var Hu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function gh(i,e,t,n){let s=G0(n);switch(t){case rh:return i*e;case Gr:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case Hl:return i*e*2/s.components*s.byteLength;case oh:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case kl:return i*e*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:case Jl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Jo:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(i){switch(i){case Fn:case th:return{byteLength:1,components:1};case kr:case nh:case ti:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Mi:case Ul:case Un:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function up(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function W0(i){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,p),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let S=d[f],m=d[g];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,S=d.length;g<S;g++){let m=d[g];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ug=`#ifdef USE_ANISOTROPY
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Gg=`uniform sampler2D dfgLUT;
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
}`,Vg=`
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ev=`#if defined( USE_POINTS_UV )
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
#endif`,tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`#ifdef USE_MORPHTARGETS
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
#endif`,av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fv=`#ifdef USE_NORMALMAP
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
#endif`,pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cv=`float getShadowMask() {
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
}`,Pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`uniform float backgroundBlurriness;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`#include <common>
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
}`,Kv=`#if DEPTH_PACKING == 3200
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
}`,jv=`#define DISTANCE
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
}`,Qv=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tx=`uniform sampler2D tEquirect;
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
}`,vx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,Tt={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:$0,aomap_fragment:K0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:ug,color_pars_fragment:hg,color_pars_vertex:dg,color_vertex:fg,common:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:vg,emissivemap_fragment:xg,emissivemap_pars_fragment:_g,colorspace_fragment:yg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:bg,envmap_pars_fragment:Eg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Ug,envmap_vertex:Tg,fog_vertex:Ag,fog_pars_vertex:Rg,fog_fragment:Cg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Fg,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:Hg,lights_physical_fragment:kg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Vg,lights_fragment_maps:Wg,lights_fragment_end:Xg,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:$g,map_fragment:Kg,map_pars_fragment:jg,map_particle_fragment:Qg,map_particle_pars_fragment:ev,metalnessmap_fragment:tv,metalnessmap_pars_fragment:nv,morphinstance_vertex:iv,morphcolor_vertex:sv,morphnormal_vertex:rv,morphtarget_pars_vertex:ov,morphtarget_vertex:av,normal_fragment_begin:lv,normal_fragment_maps:cv,normal_pars_fragment:uv,normal_pars_vertex:hv,normal_vertex:dv,normalmap_pars_fragment:fv,clearcoat_normal_fragment_begin:pv,clearcoat_normal_fragment_maps:mv,clearcoat_pars_fragment:gv,iridescence_pars_fragment:vv,opaque_fragment:xv,packing:_v,premultiplied_alpha_fragment:yv,project_vertex:Mv,dithering_fragment:Sv,dithering_pars_fragment:bv,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:wv,shadowmap_pars_fragment:Tv,shadowmap_pars_vertex:Av,shadowmap_vertex:Rv,shadowmask_pars_fragment:Cv,skinbase_vertex:Pv,skinning_pars_vertex:Iv,skinning_vertex:Lv,skinnormal_vertex:Dv,specularmap_fragment:Nv,specularmap_pars_fragment:Fv,tonemapping_fragment:Uv,tonemapping_pars_fragment:Ov,transmission_fragment:Bv,transmission_pars_fragment:zv,uv_pars_fragment:Hv,uv_pars_vertex:kv,uv_vertex:Gv,worldpos_vertex:Vv,background_vert:Wv,background_frag:Xv,backgroundCube_vert:qv,backgroundCube_frag:Yv,cube_vert:Zv,cube_frag:Jv,depth_vert:$v,depth_frag:Kv,distance_vert:jv,distance_frag:Qv,equirect_vert:ex,equirect_frag:tx,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:ux,meshnormal_frag:hx,meshphong_vert:dx,meshphong_frag:fx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:vx,points_vert:xx,points_frag:_x,shadow_vert:yx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:bx},Qo=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Xs});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=pn),new Br(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Br(1,10,null),this._boxMesh=new We(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===es||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(i,e,t){return new Qo(i,{minFilter:yi,generateMipmaps:e,type:ti,colorSpace:Ns,depthBuffer:t})}function qr(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:wn,blending:Xs,depthTest:!1,depthWrite:!1})}function Vf(i){return qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(i){return qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ex=256,Xf=256,wx=512,_h=class{constructor(e){this._cubeMapGenerator=new bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(yc(6/r),16),Ex),a=Math.min(2*o,Xf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ec(o,!1,!1),n.texture.minFilter=pn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tx());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yc(s),Xf),wx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tx(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ke={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Bi={basic:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:On([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:On([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ut(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:On([ke.points,ke.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:On([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:On([ke.common,ke.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:On([ke.sprite,ke.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:On([ke.common,ke.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:On([ke.lights,ke.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Bi.physical={uniforms:On([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Mc={r:0,b:0,g:0},Ax=new Nt,hp=new vt;hp.set(-1,0,0,0,1,0,0,0,1);function Rx(i,e,t,n,s,r){let o=new ut(0),a=s===!0?0:1,l,c,h=null,p=0,d=null,f=new WeakMap,g=null;function S(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let u=M.mapping;(u===es||u===gs||u===Vo||u===Wo)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(A):M=e.get(M)}return M}function m(A){let M=A.background,u=f.get(A);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},f.set(A,u));let x=A.backgroundBlurriness;if(u.texture!==M||u.version!==M.pmremVersion||u.blurriness!==x){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new _h(i)),u.renderTarget=g.fromTexture(M,x,u.renderTarget),u.texture!==M&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),M.addEventListener("dispose",u.onTextureDispose),u.texture=M),u.version=M.pmremVersion,u.blurriness=x}return u.renderTarget.texture}function v(A){let M=!1,u=S(A);u===null?w(o,a):u&&u.isColor&&(w(u,1),M=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,M){let u=S(M);u&&u.isCubeTexture?(c===void 0&&(c=new We(new Nn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Js(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(M.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=Dt.getTransfer(u.colorSpace)!==kt,(h!==u||p!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,p=u.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new We(new tn(2,2),new Zt({name:"BackgroundMaterial",uniforms:Js(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(u.colorSpace)!==kt,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||p!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,p=u.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,M){A.getRGB(Mc,fh(i)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:v,addToRenderList:_,dispose:y}}function Cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,U,L,F,z){let K=!1,X=p(I,F,L,U);r!==X&&(r=X,c(r.object)),K=f(I,F,L,z),K&&g(I,F,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(I,U,L,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function p(I,U,L,F){let z=F.wireframe===!0,K=n[U.id];K===void 0&&(K={},n[U.id]=K);let X=I.isInstancedMesh===!0?I.id:0,se=K[X];se===void 0&&(se={},K[X]=se);let Q=se[L.id];Q===void 0&&(Q={},se[L.id]=Q);let H=Q[z];return H===void 0&&(H=d(l()),Q[z]=H),H}function d(I){let U=[],L=[],F=[];for(let z=0;z<t;z++)U[z]=0,L[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,U,L,F){let z=r.attributes,K=U.attributes,X=0,se=L.getAttributes();for(let Q in se)if(se[Q].location>=0){let Z=z[Q],$=K[Q];if($===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),Z===void 0||Z.attribute!==$||$&&Z.data!==$.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function g(I,U,L,F){let z={},K=U.attributes,X=0,se=L.getAttributes();for(let Q in se)if(se[Q].location>=0){let Z=K[Q];Z===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let $={};$.attribute=Z,Z&&Z.data&&($.data=Z.data),z[Q]=$,X++}r.attributes=z,r.attributesNum=X,r.index=F}function S(){let I=r.newAttributes;for(let U=0,L=I.length;U<L;U++)I[U]=0}function m(I){v(I,0)}function v(I,U){let L=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;L[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),z[I]!==U&&(i.vertexAttribDivisor(I,U),z[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let L=0,F=U.length;L<F;L++)U[L]!==I[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function w(I,U,L,F,z,K,X){X===!0?i.vertexAttribIPointer(I,U,L,z,K):i.vertexAttribPointer(I,U,L,F,z,K)}function y(I,U,L,F){S();let z=F.attributes,K=L.getAttributes(),X=U.defaultAttributeValues;for(let se in K){let Q=K[se];if(Q.location>=0){let H=z[se];if(H===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(H=I.instanceColor)),H!==void 0){let Z=H.normalized,$=H.itemSize,he=e.get(H);if(he===void 0)continue;let k=he.buffer,ee=he.type,ue=he.bytesPerElement,Te=ee===i.INT||ee===i.UNSIGNED_INT||H.gpuType===Ul;if(H.isInterleavedBufferAttribute){let de=H.data,ce=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Qe=H.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ye=0;ye<Q.locationSize;ye++)v(Q.location+ye,de.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ye=0;ye<Q.locationSize;ye++)m(Q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ye=0;ye<Q.locationSize;ye++)w(Q.location+ye,$/Q.locationSize,ee,Z,ce*ue,(Qe+$/Q.locationSize*ye)*ue,Te)}else{if(H.isInstancedBufferAttribute){for(let de=0;de<Q.locationSize;de++)v(Q.location+de,H.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let de=0;de<Q.locationSize;de++)m(Q.location+de);i.bindBuffer(i.ARRAY_BUFFER,k);for(let de=0;de<Q.locationSize;de++)w(Q.location+de,$/Q.locationSize,ee,Z,$*ue,$/Q.locationSize*de*ue,Te)}}else if(X!==void 0){let Z=X[se];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(Q.location,Z);break;case 3:i.vertexAttrib3fv(Q.location,Z);break;case 4:i.vertexAttrib4fv(Q.location,Z);break;default:i.vertexAttrib1fv(Q.location,Z)}}}}_()}function A(){C();for(let I in n){let U=n[I];for(let L in U){let F=U[L];for(let z in F){let K=F[z];for(let X in K)h(K[X].object),delete K[X];delete F[z]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let L in U){let F=U[L];for(let z in F){let K=F[z];for(let X in K)h(K[X].object),delete K[X];delete F[z]}}delete n[I.id]}function u(I){for(let U in n){let L=n[U];for(let F in L){let z=L[F];if(z[I.id]===void 0)continue;let K=z[I.id];for(let X in K)h(K[X].object),delete K[X];delete z[I.id]}}}function x(I){for(let U in n){let L=n[U],F=I.isInstancedMesh===!0?I.id:0,z=L[F];if(z!==void 0){for(let K in z){let X=z[K];for(let se in X)h(X[se].object),delete X[se];delete z[K]}delete L[F],Object.keys(L).length===0&&delete n[U]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:u,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function Px(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(u){return!(u!==Si&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(u){let x=u===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Fn&&u!==Un&&!x&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:M}}function Lx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let g=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,v=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,w=_*4,y=v.clippingState||null;l.value=y,y=h(g,d,w,f);for(let A=0;A!==w;++A)y[A]=t[A];v.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,f,g){let S=p!==null?p.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let v=f+S*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<v)&&(m=new Float32Array(v));for(let w=0,y=f;w!==S;++w,y+=4)o.copy(p[w]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var qf=256,Dx=3,Nx=20,dp=256,fp=16,Fx=3,Ux=new N,Ox=new ut,Xr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Ox));let m=new Br(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qf,yc(e))}_fromTexture(e,t){e.mapping===es||e.mapping===gs?this._setSize(e.image.length===0?qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ec(e,!1,!1),n=Math.log2(e)-Dx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=zx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Bx(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function zx(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function Hx(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function kx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vo||f===Wo)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new Qo(g.height);return S.fromEquirectangularTexture(i,d),e.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Vo||f===Wo,S=f===es||f===gs;if(g||S){let m=t.get(d),v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Xr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||S&&_&&l(_)?(n===null&&(n=new Xr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Vo?d.mapping=es:f===Wo&&(d.mapping=gs),d}function l(d){let f=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Gx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function p(g){let S=g.index,m=g.attributes.position,v=0;if(m===void 0)return;let _=S!==null?S.count:m.count-1,w=m.count>=65535?Mo:yo,y=new w(Math.ceil(_/3)*6,1),A=y.array;if(S!==null){let u=S.array;v=S.version;for(let x=0,C=0;x<_;x+=3){let T=u[x+0],I=u[x+1],U=u[x+2];A[C++]=T,A[C++]=I,A[C++]=I,A[C++]=U,A[C++]=U,A[C++]=T}}else{v=m.version;for(let u=0,x=0;u<_;u+=3){let C=u+0,T=u+1,I=u+2;A[x++]=C,A[x++]=T,A[x++]=T,A[x++]=I,A[x++]=I,A[x++]=C}}y.version=v;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function d(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&p(g)}else p(g);return r.get(g)}function f(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Wx(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,p*o,f),t.update(d,n,f))}function h(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let S=0;for(let m=0;m<f;m++)S+=d[m];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,e,t){let n=new WeakMap,s=new zt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let C=function(){u.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),S===!0&&(w=3);let y=a.attributes.position.count*w,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*A*4*p),u=new xo(M,y,A,p);u.type=Un,u.needsUpdate=!0;let x=w*4;for(let T=0;T<p;T++){let I=m[T],U=v[T],L=_[T],F=y*A*4*T;for(let z=0;z<I.count;z++){let K=z*x;f===!0&&(s.fromBufferAttribute(I,z),M[F+K+0]=s.x,M[F+K+1]=s.y,M[F+K+2]=s.z,M[F+K+3]=0),g===!0&&(s.fromBufferAttribute(U,z),M[F+K+4]=s.x,M[F+K+5]=s.y,M[F+K+6]=s.z,M[F+K+7]=0),S===!0&&(s.fromBufferAttribute(L,z),M[F+K+8]=s.x,M[F+K+9]=s.y,M[F+K+10]=s.z,M[F+K+11]=L.itemSize===4?s.w:1)}}d={count:p,texture:u,size:new ge(y,A)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Zx={[qu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ju]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function Jx(i,e,t,n,s,r){let o=new Bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ht;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let p=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new We(h,p),f=new Vs(-1,1,1,-1,0,1),g=null,S=null,m=!1,v,_=null,w=[],y=!1,A=performance.now();this.setSize=function(M,u){o.setSize(M,u),a!==null&&a.setSize(M,u),l!==null&&l.setSize(M,u);for(let x=0;x<w.length;x++){let C=w[x];C.setSize&&C.setSize(M,u)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let u=o.width,x=o.height;w.length>0&&a===null&&(a=new Bn(u,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(u,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(T=>T.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ui(u,x),r===!0&&(c.format=Ui,c.type=Zs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(u,x),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,u){if(m||M.toneMapping===Fi&&w.length===0)return!1;if(_=u,u!==null){let x=u.width,C=u.height;(o.width!==x||o.height!==C)&&this.setSize(x,C)}return y===!1&&M.setRenderTarget(o),v=M.toneMapping,M.toneMapping=Fi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=v,m=!0;let u=performance.now(),x=(u-A)/1e3;A=u;let C=o,T=a;for(let I=0;I<w.length;I++){let U=w[I];U.enabled!==!1&&(U.render(M,T,C,x),U.needsSwap!==!1&&(C=T,T=T===a?l:a))}if(g!==M.outputColorSpace||S!==M.toneMapping){g=M.outputColorSpace,S=M.toneMapping,p.defines={},Dt.getTransfer(g)===kt&&(p.defines.SRGB_TRANSFER="");let I=Zx[S];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var pp=new Cn,mp=new ui(1,1),gp=new wo(1),vp=new xo,xp=new Pr,_p=new Eo,Yf=[],Zf=[],Jf=new Float32Array(16),$f=new Float32Array(9),Kf=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function e_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Mn(t,n)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),Mn(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),Mn(t,n)}}function i_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function a_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function Ac(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(mp):r=pp,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xp,s)}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(gp):r=_p,t.setTextureCube(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vp,s)}function m_(i){switch(i){case 5126:return $x;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function x_(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function __(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function y_(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S_(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b_(i,e){i.uniform1iv(this.addr,e)}function E_(i,e){i.uniform2iv(this.addr,e)}function w_(i,e){i.uniform3iv(this.addr,e)}function T_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function C_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function I_(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ac(mp):o=pp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function L_(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xp,r[o])}function D_(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ac(gp):o=_p;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function N_(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vp,r[o])}function F_(i){switch(i){case 5126:return g_;case 35664:return v_;case 35665:return x_;case 35666:return __;case 35674:return y_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return E_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}var yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function jf(i,e){i.seq.push(e),i.map[e.id]=e}function U_(i,e,t){let n=i.name,s=n.length;for(vh.lastIndex=0;;){let r=vh.exec(n),o=vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jf(t,c===void 0?new yh(a,i,e):new Mh(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new Sh(a),jf(t,p)),t=p}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);U_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,B_=0;function z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ep=new vt;function H_(i){Dt._getMatrix(ep,Dt.workingColorSpace,i);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+z_(i.getShaderSource(e),a)}else return r}function k_(i,e){let t=H_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G_={[qu]:"Linear",[Yu]:"Reinhard",[Zu]:"Cineon",[Ju]:"ACESFilmic",[Ku]:"AgX",[ju]:"Neutral",[$u]:"Custom"};function V_(i,e){let t=G_[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new N;function W_(){Dt.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function q_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ip(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(Z_,J_)}function J_(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(i){return i.replace($_,K_)}function K_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var j_={[Ws]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Q_(i){return j_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[gs]:"ENVMAP_MODE_REFRACTION"};function ty(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ey[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ny={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function iy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ny[i.combine]||"ENVMAP_BLENDING_NONE"}function sy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Q_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ty(t),p=iy(t),d=X_(t),f=q_(r),g=s.createProgram(),S,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(S=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?V_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,k_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=bh(o),o=np(o,t),o=ip(o,t),a=bh(a),a=np(a,t),a=ip(a,t),o=sp(o),a=sp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===_n?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_n?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+S+o,w=v+m+a,y=Qf(s,s.VERTEX_SHADER,_),A=Qf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",F=I.trim(),z=U.trim(),K=L.trim(),X=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let Q=tp(s,y,"vertex"),H=tp(s,A,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+Q+`
`+H)}else F!==""?pt("WebGLProgram: Program Info Log:",F):(z===""||K==="")&&(se=!1);se&&(T.diagnostics={runnable:X,programLog:F,vertexShader:{log:z,prefix:S},fragmentShader:{log:K,prefix:m}})}s.deleteShader(y),s.deleteShader(A),u=new Wr(s,g),x=Y_(s,g)}let u;this.getUniforms=function(){return u===void 0&&M(this),u};let x;this.getAttributes=function(){return x===void 0&&M(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,O_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var ry=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function oy(i){return i===vs||i===Jo||i===$o}function ay(i,e,t,n,s,r){let o=new Ir,a=new Eh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(u){return l.add(u),u===0?"uv":`uv${u}`}function g(u,x,C,T,I,U){let L=T.fog,F=I.geometry,z=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?T.environment:null,K=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,X=e.get(u.envMap||z,K),se=d[u.type],Q=n.precision;u.precision!==null&&(Q=n.getMaxPrecision(u.precision),Q!==u.precision&&pt("WebGLProgram.getParameters:",u.precision,"not supported, using",Q,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Z=H!==void 0?H.length:0,$=0;F.morphAttributes.position!==void 0&&($=1),F.morphAttributes.normal!==void 0&&($=2),F.morphAttributes.color!==void 0&&($=3);let he,k,ee,ue;if(se){let Oe=Bi[se];he=Oe.vertexShader,k=Oe.fragmentShader}else{he=u.vertexShader,k=u.fragmentShader;let Oe=a.getVertexShaderStage(u),Mt=a.getFragmentShaderStage(u);a.update(u,Oe,Mt),ee=Oe.id,ue=Mt.id}let Te=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),ce=I.isInstancedMesh===!0,Qe=I.isBatchedMesh===!0,ye=!!u.map,Xe=!!u.matcap,ft=!!X,re=ft&&X.isPMREMTexture===!0,xe=!!u.aoMap,pe=!!u.lightMap,De=!!u.bumpMap&&u.wireframe===!1,Se=!!u.normalMap,rt=!!u.displacementMap,Ge=!!u.emissiveMap,qe=!!u.metalnessMap,Ze=!!u.roughnessMap,Ke=u.anisotropy>0,O=u.clearcoat>0,xt=u.diffuseRoughness>0,ot=u.dispersion>0,gt=u.retroreflectivity>0,ve=u.iridescence>0,Ot=u.sheen>0,at=u.transmission>0,nt=Ke&&!!u.anisotropyMap,P=O&&!!u.clearcoatMap,b=O&&!!u.clearcoatNormalMap,q=O&&!!u.clearcoatRoughnessMap,me=xt&&!!u.diffuseRoughnessMap,le=ve&&!!u.iridescenceMap,Ae=ve&&!!u.iridescenceThicknessMap,Pe=Ot&&!!u.sheenColorMap,ae=Ot&&!!u.sheenRoughnessMap,oe=!!u.specularMap,Re=!!u.specularColorMap,Ye=!!u.specularIntensityMap,D=at&&!!u.transmissionMap,te=at&&!!u.thicknessMap,G=!!u.gradientMap,we=!!u.alphaMap,Le=u.alphaTest>0,Ue=!!u.alphaHash,lt=!!u.extensions,_e=Fi;u.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(_e=i.toneMapping);let yt=re?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,et={shaderID:se,shaderType:u.type,shaderName:u.name,vertexShader:he,fragmentShader:k,defines:u.defines,customVertexShaderID:ee,customFragmentShaderID:ue,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:Q,batching:Qe,batchingColor:Qe&&I._colorsTexture!==null,instancing:ce,instancingColor:ce&&I.instanceColor!==null,instancingMorph:ce&&I.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:ye,matcap:Xe,envMap:ft,envMapMode:ft&&X.mapping,envMapPMREM:re,envMapMaxLod:re?yt.length-1:null,envMapSize:re?yt[0].width:null,aoMap:xe,lightMap:pe,bumpMap:De,normalMap:Se,displacementMap:rt,emissiveMap:Ge,normalMapObjectSpace:Se&&u.normalMapType===bf,normalMapTangentSpace:Se&&u.normalMapType===xc,packedNormalMap:Se&&u.normalMapType===xc&&oy(u.normalMap.format),metalnessMap:qe,roughnessMap:Ze,anisotropy:Ke,anisotropyMap:nt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:xt,diffuseRoughnessMap:me,dispersion:ot,retroreflection:gt,iridescence:ve,iridescenceMap:le,iridescenceThicknessMap:Ae,sheen:Ot,sheenColorMap:Pe,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:Re,specularIntensityMap:Ye,transmission:at,transmissionMap:D,thicknessMap:te,gradientMap:G,opaque:u.transparent===!1&&u.blending===Hr&&u.alphaToCoverage===!1,alphaMap:we,alphaTest:Le,alphaHash:Ue,combine:u.combine,mapUv:ye&&f(u.map.channel),aoMapUv:xe&&f(u.aoMap.channel),lightMapUv:pe&&f(u.lightMap.channel),bumpMapUv:De&&f(u.bumpMap.channel),normalMapUv:Se&&f(u.normalMap.channel),displacementMapUv:rt&&f(u.displacementMap.channel),emissiveMapUv:Ge&&f(u.emissiveMap.channel),metalnessMapUv:qe&&f(u.metalnessMap.channel),roughnessMapUv:Ze&&f(u.roughnessMap.channel),anisotropyMapUv:nt&&f(u.anisotropyMap.channel),clearcoatMapUv:P&&f(u.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(u.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(u.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(u.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&f(u.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(u.sheenRoughnessMap.channel),specularMapUv:oe&&f(u.specularMap.channel),specularColorMapUv:Re&&f(u.specularColorMap.channel),specularIntensityMapUv:Ye&&f(u.specularIntensityMap.channel),transmissionMapUv:D&&f(u.transmissionMap.channel),thicknessMapUv:te&&f(u.thicknessMap.channel),alphaMapUv:we&&f(u.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Se||Ke),vertexNormals:!!F.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(ye||we),fog:!!L,useFog:u.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||F.attributes.normal===void 0&&Se===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:$,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:ye&&u.map.isVideoTexture===!0&&Dt.getTransfer(u.map.colorSpace)===kt,decodeVideoTextureEmissive:Ge&&u.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(u.emissiveMap.colorSpace)===kt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Kt,flipSided:u.side===wn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:lt&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&u.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function S(u){let x=[];if(u.shaderID?x.push(u.shaderID):(x.push(u.customVertexShaderID),x.push(u.customFragmentShaderID)),u.defines!==void 0)for(let C in u.defines)x.push(C),x.push(u.defines[C]);return u.isRawShaderMaterial===!1&&(m(x,u),v(x,u)),x.push(u.customProgramCacheKey),x.join()}function m(u,x){u.push(x.precision),u.push(x.outputColorSpace),u.push(x.envMapMode),u.push(x.envMapPMREM),u.push(x.envMapMaxLod),u.push(x.envMapSize),u.push(x.mapUv),u.push(x.alphaMapUv),u.push(x.lightMapUv),u.push(x.aoMapUv),u.push(x.bumpMapUv),u.push(x.normalMapUv),u.push(x.displacementMapUv),u.push(x.emissiveMapUv),u.push(x.metalnessMapUv),u.push(x.roughnessMapUv),u.push(x.anisotropyMapUv),u.push(x.clearcoatMapUv),u.push(x.clearcoatNormalMapUv),u.push(x.clearcoatRoughnessMapUv),u.push(x.diffuseRoughnessMapUv),u.push(x.iridescenceMapUv),u.push(x.iridescenceThicknessMapUv),u.push(x.sheenColorMapUv),u.push(x.sheenRoughnessMapUv),u.push(x.specularMapUv),u.push(x.specularColorMapUv),u.push(x.specularIntensityMapUv),u.push(x.transmissionMapUv),u.push(x.thicknessMapUv),u.push(x.combine),u.push(x.fogExp2),u.push(x.sizeAttenuation),u.push(x.morphTargetsCount),u.push(x.numSunLights),u.push(x.numDirLights),u.push(x.numPointLights),u.push(x.numSpotLights),u.push(x.numSpotLightMaps),u.push(x.numHemiLights),u.push(x.numRectAreaLights),u.push(x.numSunLightShadows),u.push(x.numDirLightShadows),u.push(x.numPointLightShadows),u.push(x.numSpotLightShadows),u.push(x.numSpotLightShadowsWithMaps),u.push(x.numLightProbeGrids),u.push(x.shadowMapType),u.push(x.toneMapping),u.push(x.numClippingPlanes),u.push(x.numClipIntersection),u.push(x.depthPacking)}function v(u,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),u.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),u.push(o.mask)}function _(u){let x=d[u.type],C;if(x){let T=Bi[x];C=Hf.clone(T.uniforms)}else C=u.uniforms;return C}function w(u,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new sy(i,x,u,s),c.push(C),h.set(x,C)),C}function y(u){if(--u.usedTimes===0){let x=c.indexOf(u);c[x]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function A(u){a.remove(u)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function ly(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function op(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ap(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,S,m,v){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:v},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=S,_.renderOrder=d.renderOrder,_.z=m,_.group=v),e++,_}function l(d,f,g,S,m,v,_){_.reversedDepth===!0&&(m=-m);let w=a(d,f,g,S,m,v);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,f,g,S,m,v){let _=a(d,f,g,S,m,v);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||cy),n.length>1&&n.sort(f||op),s.length>1&&s.sort(f||op)}function p(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function uy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ap,i.set(n,[o])):s>=r.length?(o=new ap,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ut};break;case"SpotLight":t={position:new N,direction:new N,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function dy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fy=0;function py(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function my(i){let e=new hy,t=dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Nt,o=new Nt;function a(c){let h=0,p=0,d=0,f=0,g=0,S=0,m=0,v=0,_=0,w=0,y=0,A=0,M=0,u=0,x=0,C=0;c.sort(py);for(let I=0,U=c.length;I<U;I++){let L=c[I],F=L.color,z=L.intensity,K=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===vs?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*z,p+=F.g*z,d+=F.b*z;else if(L.isSunLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,H=t.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=H,n.sunShadowMap[g]=X;let Z=Q.getViewportCount();for(let $=0;$<Z;$++)n.sunShadowMatrix[S+$]=Q.getMatrix($),n.sunShadowCascade[S+$]=Q._cascadeData[$];S+=Z,g++}n.sun[f]=se,f++}else if(L.isDirectionalLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,H=t.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=se,m++}else if(L.isSpotLight){let se=e.get(L);se.position.setFromMatrixPosition(L.matrixWorld),se.color.copy(F).multiplyScalar(z),se.distance=K,se.coneCos=Math.cos(L.angle),se.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),se.decay=L.decay,n.spot[_]=se;let Q=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,Q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=Q.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=X,u++}_++}else if(L.isRectAreaLight){let se=e.get(L);se.color.copy(F).multiplyScalar(z),se.halfWidth.set(L.width*.5,0,0),se.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=se,w++}else if(L.isPointLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),se.distance=L.distance,se.decay=L.decay,L.castShadow){let Q=L.shadow,H=t.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[v]=H,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=L.shadow.matrix,M++}n.point[v]=se,v++}else if(L.isHemisphereLight){let se=e.get(L);se.skyColor.copy(L.color).multiplyScalar(z),se.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[y]=se,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==v||T.spotLength!==_||T.rectAreaLength!==w||T.hemiLength!==y||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==M||T.numSpotShadows!==u||T.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=v,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,T.sunLength=f,T.directionalLength=m,T.pointLength=v,T.spotLength=_,T.rectAreaLength=w,T.hemiLength=y,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=M,T.numSpotShadows=u,T.numSpotMaps=x,n.version=fy++)}function l(c,h){let p=0,d=0,f=0,g=0,S=0,m=0,v=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(v),p++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),d++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),g++}else if(y.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(v),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(v),m++}}}return{setup:a,setupView:l,state:n}}function lp(i){let e=new my(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lp(i),e.set(s,[a])):r>=o.length?(a=new lp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,_y=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],yy=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],cp=new Nt,Ko=new N,xh=new N;function My(i,e,t){let n=new us,s=new ge,r=new ge,o=new zt,a=new yl,l=new Ml,c={},h=t.maxTextureSize,p={[ms]:wn,[wn]:ms,[Kt]:Kt},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:vy,fragmentShader:xy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new We(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let v=this.type;this.render=function(M,u,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===tf&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=v!==this.type;L&&u.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=M.length;F<z;F++){let K=M[F],X=K.shadow;if(X===void 0){pt("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let se=X.getFrameExtents();s.multiply(se),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,X.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Q,X.map===null||L===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===zr){if(K.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Bn(s.x,s.y,{format:vs,type:ti,minFilter:pn,magFilter:pn,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new ui(s.x,s.y,Un),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=Li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt}else K.isPointLight?(X.map=new Qo(s.x),X.map.depthTexture=new wo(s.x,Mi)):(X.map=new Bn(s.x,s.y),X.map.depthTexture=new ui(s.x,s.y,Mi)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=Li,this.type===Ws?(X.map.depthTexture.compareFunction=Q?lh:ah,X.map.depthTexture.minFilter=pn,X.map.depthTexture.magFilter=pn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let H=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,x);let Z=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:x.layers;for(let $=0;$<H;$++){let he=X.getCamera($);if(K.isPointLight){let k=X.camera,ee=X.matrix,ue=K.distance||k.far;ue!==k.far&&(k.far=ue,k.updateProjectionMatrix()),Ko.setFromMatrixPosition(K.matrixWorld),k.position.copy(Ko),xh.copy(k.position),xh.add(_y[$]),k.up.copy(yy[$]),k.lookAt(xh),k.updateMatrixWorld(),ee.makeTranslation(-Ko.x,-Ko.y,-Ko.z),cp.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X._frustum.setFromProjectionMatrix(cp,k.coordinateSystem,k.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,$),i.clear();else{$===0&&(i.setRenderTarget(X.map),i.clear());let k=X.getViewport($);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),U.viewport(o)}n=X.getFrustum($),y(u,x,he,K,Z,this.type)}X.isPointLightShadow!==!0&&this.type===zr&&_(X,x),X.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(C,T,I)};function _(M,u){let x=e.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bn(s.x,s.y,{format:vs,type:ti}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(u,null,x,d,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(u,null,x,f,S,null)}function w(M,u,x,C){let T=null,I=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)T=I;else if(T=x.isPointLight===!0?l:a,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let U=T.uuid,L=u.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let z=F[L];z===void 0&&(z=T.clone(),F[L]=z,u.addEventListener("dispose",A)),T=z}if(T.visible=u.visible,T.wireframe=u.wireframe,C===zr?T.side=u.shadowSide!==null?u.shadowSide:u.side:T.side=u.shadowSide!==null?u.shadowSide:p[u.side],T.alphaMap=u.alphaMap,T.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,T.map=u.map,T.clipShadows=u.clipShadows,T.clippingPlanes=u.clippingPlanes,T.clipIntersection=u.clipIntersection,T.displacementMap=u.displacementMap,T.displacementScale=u.displacementScale,T.displacementBias=u.displacementBias,T.wireframeLinewidth=u.wireframeLinewidth,T.linewidth=u.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=x}return T}function y(M,u,x,C,T,I){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===zr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let F=e.update(M),z=M.material;if(Array.isArray(z)){let K=F.groups;for(let X=0,se=K.length;X<se;X++){let Q=K[X],H=z[Q.materialIndex];if(H&&H.visible){let Z=w(M,H,C,I);M.onBeforeShadow(i,M,u,x,F,Z,Q),i.renderBufferDirect(x,null,F,Z,M,Q),M.onAfterShadow(i,M,u,x,F,Z,Q)}}}else if(z.visible){let K=w(M,z,C,I);M.onBeforeShadow(i,M,u,x,F,K,null),i.renderBufferDirect(x,null,F,K,M,null),M.onAfterShadow(i,M,u,x,F,K,null)}}let L=M.children;for(let F=0,z=L.length;F<z;F++)y(L[F],u,x,C,T,I)}function A(M){M.target.removeEventListener("dispose",A);for(let x in c){let C=c[x],T=M.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function Sy(i,e){function t(){let D=!1,te=new zt,G=null,we=new zt(0,0,0,0);return{setMask:function(Le){G!==Le&&!D&&(i.colorMask(Le,Le,Le,Le),G=Le)},setLocked:function(Le){D=Le},setClear:function(Le,Ue,lt,_e,yt){yt===!0&&(Le*=_e,Ue*=_e,lt*=_e),te.set(Le,Ue,lt,_e),we.equals(te)===!1&&(i.clearColor(Le,Ue,lt,_e),we.copy(te))},reset:function(){D=!1,G=null,we.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,G=null,we=null,Le=null;return{setReversed:function(Ue){if(te!==Ue){let lt=e.get("EXT_clip_control");Ue?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),te=Ue;let _e=Le;Le=null,this.setClear(_e)}},getReversed:function(){return te},setTest:function(Ue){Ue?de(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Ue){G!==Ue&&!D&&(i.depthMask(Ue),G=Ue)},setFunc:function(Ue){if(te&&(Ue=Nf[Ue]),we!==Ue){switch(Ue){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Ue}},setLocked:function(Ue){D=Ue},setClear:function(Ue){Le!==Ue&&(Le=Ue,te&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){D=!1,G=null,we=null,Le=null,te=!1}}}function s(){let D=!1,te=null,G=null,we=null,Le=null,Ue=null,lt=null,_e=null,yt=null;return{setTest:function(et){D||(et?de(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(et){te!==et&&!D&&(i.stencilMask(et),te=et)},setFunc:function(et,Oe,Mt){(G!==et||we!==Oe||Le!==Mt)&&(i.stencilFunc(et,Oe,Mt),G=et,we=Oe,Le=Mt)},setOp:function(et,Oe,Mt){(Ue!==et||lt!==Oe||_e!==Mt)&&(i.stencilOp(et,Oe,Mt),Ue=et,lt=Oe,_e=Mt)},setLocked:function(et){D=et},setClear:function(et){yt!==et&&(i.clearStencil(et),yt=et)},reset:function(){D=!1,te=null,G=null,we=null,Le=null,Ue=null,lt=null,_e=null,yt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},p={},d={},f=new WeakMap,g=[],S=null,m=!1,v=null,_=null,w=null,y=null,A=null,M=null,u=null,x=new ut(0,0,0),C=0,T=!1,I=null,U=null,L=null,F=null,z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=se>=1):Q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=se>=2);let H=null,Z={},$=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),k=new zt().fromArray($),ee=new zt().fromArray(he);function ue(D,te,G,we){let Le=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(D,Ue),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<G;lt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(te+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ue}let Te={};Te[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(wr),Se(!1),rt(ku),de(i.CULL_FACE),pe(Xs);function de(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ce(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Qe(D,te){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[D]===te?!1:(i.bindFramebuffer(D,te),d[D]=te,!0)}function ye(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Xe(D,te){let G=g,we=!1;if(D){G=f.get(te),G===void 0&&(G=[],f.set(te,G));let Le=D.textures;if(G.length!==Le.length||G[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,lt=Le.length;Ue<lt;Ue++)G[Ue]=i.COLOR_ATTACHMENT0+Ue;G.length=Le.length,we=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,we=!0);we&&i.drawBuffers(G)}function ft(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let re={[Ys]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};re[rf]=i.MIN,re[of]=i.MAX;let xe={[af]:i.ZERO,[Nl]:i.ONE,[lf]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[uf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(D,te,G,we,Le,Ue,lt,_e,yt,et){if(D===Xs){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),D!==Dl){if(D!==v||et!==T){if((_!==Ys||A!==Ys)&&(i.blendEquation(i.FUNC_ADD),_=Ys,A=Ys),et)switch(D){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",D);break}else switch(D){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",D);break}w=null,y=null,M=null,u=null,x.set(0,0,0),C=0,v=D,T=et}return}Le=Le||te,Ue=Ue||G,lt=lt||we,(te!==_||Le!==A)&&(i.blendEquationSeparate(re[te],re[Le]),_=te,A=Le),(G!==w||we!==y||Ue!==M||lt!==u)&&(i.blendFuncSeparate(xe[G],xe[we],xe[Ue],xe[lt]),w=G,y=we,M=Ue,u=lt),(_e.equals(x)===!1||yt!==C)&&(i.blendColor(_e.r,_e.g,_e.b,yt),x.copy(_e),C=yt),v=D,T=!1}function De(D,te){D.side===Kt?ce(i.CULL_FACE):de(i.CULL_FACE);let G=D.side===wn;te&&(G=!G),Se(G),D.blending===Hr&&D.transparent===!1?pe(Xs):pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;a.setTest(we),we&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function rt(D){D!==Qd?(de(i.CULL_FACE),D!==U&&(D===ku?i.cullFace(i.BACK):D===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),U=D}function Ge(D){D!==L&&(X&&i.lineWidth(D),L=D)}function qe(D,te,G){D?(de(i.POLYGON_OFFSET_FILL),(F!==te||z!==G)&&(F=te,z=G,o.getReversed()&&(te=-te,G=-G),i.polygonOffset(te,G))):ce(i.POLYGON_OFFSET_FILL)}function Ze(D){D?de(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Ke(D){D===void 0&&(D=i.TEXTURE0+K-1),H!==D&&(i.activeTexture(D),H=D)}function O(D,te,G){G===void 0&&(H===null?G=i.TEXTURE0+K-1:G=H);let we=Z[G];we===void 0&&(we={type:void 0,texture:void 0},Z[G]=we),(we.type!==D||we.texture!==te)&&(H!==G&&(i.activeTexture(G),H=G),i.bindTexture(D,te||Te[D]),we.type=D,we.texture=te)}function xt(){let D=Z[H];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function ve(){try{i.texSubImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function P(){try{i.texStorage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function me(){try{i.texImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function le(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function Ae(D,te){p[D]!==te&&(i.pixelStorei(D,te),p[D]=te)}function Pe(D){k.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),k.copy(D))}function ae(D){ee.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ee.copy(D))}function oe(D,te){let G=c.get(te);G===void 0&&(G=new WeakMap,c.set(te,G));let we=G.get(D);we===void 0&&(we=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,we,we),G.set(D,we))}function Re(D,te,G){let Le=c.get(te).get(D);l[Le]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,G),l[Le]=G)}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},H=null,Z={},d={},l={},f=new WeakMap,g=[],S=null,m=!1,v=null,_=null,w=null,y=null,A=null,M=null,u=null,x=new ut(0,0,0),C=0,T=!1,I=null,U=null,L=null,F=null,z=null,k.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:ce,bindFramebuffer:Qe,getBoundFramebuffer:ye,drawBuffers:Xe,useProgram:ft,setBlending:pe,setMaterial:De,setFlipSided:Se,setCullFace:rt,setLineWidth:Ge,setPolygonOffset:qe,setScissorTest:Ze,activeTexture:Ke,bindTexture:O,unbindTexture:xt,compressedTexImage2D:ot,compressedTexImage3D:gt,texImage2D:q,texImage3D:me,pixelStorei:Ae,getParameter:le,updateUBOMapping:oe,uniformBlockBinding:Re,texStorage2D:P,texStorage3D:b,texSubImage2D:ve,texSubImage3D:Ot,compressedTexSubImage2D:at,compressedTexSubImage3D:nt,scissor:Pe,viewport:ae,reset:Ye}}function by(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,p=new Set,d,f=new WeakMap,g=new Set,S=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,b){return m?new OffscreenCanvas(P,b):Ar("canvas")}function _(P,b,q){let me=1,le=nt(P);if((le.width>q||le.height>q)&&(me=q/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ae=Math.floor(me*le.width),Pe=Math.floor(me*le.height);d===void 0&&(d=v(Ae,Pe));let ae=b?v(Ae,Pe):d;return ae.width=Ae,ae.height=Pe,ae.getContext("2d").drawImage(P,0,0,Ae,Pe),pt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ae+"x"+Pe+")."),ae}else return"data"in P&&pt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function w(P){return P.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,b,q,me,le,Ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;me&&(Pe=e.get("EXT_texture_norm16"),Pe||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=b;if(b===i.RED&&(q===i.FLOAT&&(ae=i.R32F),q===i.HALF_FLOAT&&(ae=i.R16F),q===i.UNSIGNED_BYTE&&(ae=i.R8),q===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.R16_EXT),q===i.SHORT&&Pe&&(ae=Pe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.R8UI),q===i.UNSIGNED_SHORT&&(ae=i.R16UI),q===i.UNSIGNED_INT&&(ae=i.R32UI),q===i.BYTE&&(ae=i.R8I),q===i.SHORT&&(ae=i.R16I),q===i.INT&&(ae=i.R32I)),b===i.RG&&(q===i.FLOAT&&(ae=i.RG32F),q===i.HALF_FLOAT&&(ae=i.RG16F),q===i.UNSIGNED_BYTE&&(ae=i.RG8),q===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RG16_EXT),q===i.SHORT&&Pe&&(ae=Pe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RG8UI),q===i.UNSIGNED_SHORT&&(ae=i.RG16UI),q===i.UNSIGNED_INT&&(ae=i.RG32UI),q===i.BYTE&&(ae=i.RG8I),q===i.SHORT&&(ae=i.RG16I),q===i.INT&&(ae=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),q===i.UNSIGNED_INT&&(ae=i.RGB32UI),q===i.BYTE&&(ae=i.RGB8I),q===i.SHORT&&(ae=i.RGB16I),q===i.INT&&(ae=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),q===i.UNSIGNED_INT&&(ae=i.RGBA32UI),q===i.BYTE&&(ae=i.RGBA8I),q===i.SHORT&&(ae=i.RGBA16I),q===i.INT&&(ae=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGB16_EXT),q===i.SHORT&&Pe&&(ae=Pe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),b===i.RGBA){let oe=Ae?vo:Dt.getTransfer(le);q===i.FLOAT&&(ae=i.RGBA32F),q===i.HALF_FLOAT&&(ae=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ae=oe===kt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGBA16_EXT),q===i.SHORT&&Pe&&(ae=Pe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function u(P,b){let q;return P?b===null||b===Mi||b===Zs?q=i.DEPTH24_STENCIL8:b===Un?q=i.DEPTH32F_STENCIL8:b===kr&&(q=i.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===Zs?q=i.DEPTH_COMPONENT24:b===Un?q=i.DEPTH_COMPONENT32F:b===kr&&(q=i.DEPTH_COMPONENT16),q}function x(P,b){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function C(P){let b=new WeakRef(P);n.get(P).__ref=b,g.add(b),S.register(P,b,b)}function T(P){let b=n.get(P).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function I(P){L(P.target)}function U(P){F(P.target)}function L(P){P.removeEventListener("dispose",I),T(P),K(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function F(P){P.removeEventListener("dispose",U),T(P),se(P)}function z(){for(let P of g){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):L(b))}g.clear(),p.clear()}function K(P){let b=n.get(P);if(b.__webglInit===void 0)return;let q=P.source,me=f.get(q);if(me){let le=me[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&X(P),Object.keys(me).length===0&&f.delete(q)}n.remove(P)}function X(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let q=P.source,me=f.get(q);delete me[b.__cacheKey],o.memory.textures--}function se(P){let b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&L(q),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let Ae=0;Ae<b.__webglFramebuffer[le].length;Ae++)i.deleteFramebuffer(b.__webglFramebuffer[le][Ae]);else i.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)i.deleteFramebuffer(b.__webglFramebuffer[le]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let me=P.textures;for(let le=0,Ae=me.length;le<Ae;le++){let Pe=n.get(me[le]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(me[le])}n.remove(P)}let Q=0;function H(){Q=0}function Z(){return Q}function $(P){Q=P}function he(){let P=Q;return P>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,P}function k(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function ee(P,b){let q=n.get(P);if(P.isVideoTexture&&Ot(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let me=P.image;if(me===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(q,P,b);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function ue(P,b){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){pe(q,P,b);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function Te(P,b){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){pe(q,P,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function de(P,b){let q=n.get(P);if(P.version>0&&q.__version!==P.version){De(q,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let ce={[li]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},Qe={[jt]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[eh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ye={[wf]:i.NEVER,[ch]:i.ALWAYS,[Tf]:i.LESS,[ah]:i.LEQUAL,[Af]:i.EQUAL,[lh]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function Xe(P,b){let q=b.magFilter,me=b.minFilter;if(b.type===Un&&b.format!==Li&&b.format!==Ui&&e.has("OES_texture_float_linear")===!1&&((q!==jt||me!==jt&&me!==Fl)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=jt,me=me!==jt&&me!==pn&&b.mipmaps.length>0?Fl:jt),i.texParameteri(P,i.TEXTURE_WRAP_S,ce[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ce[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ce[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Qe[q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Qe[me]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jt||b.minFilter!==eh&&b.minFilter!==yi||b.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ft(P,b){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",I),C(b));let me=b.source,le=f.get(me);le===void 0&&(le={},f.set(me,le));let Ae=k(b);if(Ae!==P.__cacheKey){le[Ae]===void 0&&(le[Ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),le[Ae].usedTimes++;let Pe=le[P.__cacheKey];Pe!==void 0&&(le[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&X(b)),P.__cacheKey=Ae,P.__webglTexture=le[Ae].texture}return q}function re(P,b,q){return Math.floor(Math.floor(P/q)/b)}function xe(P,b,q,me){let Ae=P.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,me,b.data);else{Ae.sort((Ye,D)=>Ye.start-D.start);let Pe=0;for(let Ye=1;Ye<Ae.length;Ye++){let D=Ae[Pe],te=Ae[Ye],G=D.start+D.count,we=re(te.start,b.width,4),Le=re(D.start,b.width,4);te.start<=G+1&&we===Le&&re(te.start+te.count-1,b.width,4)===we?D.count=Math.max(D.count,te.start+te.count-D.start):(++Pe,Ae[Pe]=te)}Ae.length=Pe+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ye=0,D=Ae.length;Ye<D;Ye++){let te=Ae[Ye],G=Math.floor(te.start/4),we=Math.ceil(te.count/4),Le=G%b.width,Ue=Math.floor(G/b.width),lt=we,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,Le,Ue,lt,_e,q,me,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function pe(P,b,q){let me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(me=i.TEXTURE_3D);let le=ft(P,b),Ae=b.source;t.bindTexture(me,P.__webglTexture,i.TEXTURE0+q);let Pe=n.get(Ae);if(Ae.version!==Pe.__version||le===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let _e=Dt.getPrimaries(Dt.workingColorSpace),yt=b.colorSpace===ts?null:Dt.getPrimaries(b.colorSpace),et=b.colorSpace===ts||_e===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let oe=_(b.image,!1,s.maxTextureSize);oe=at(b,oe);let Re=r.convert(b.format,b.colorSpace),Ye=r.convert(b.type),D=M(b.internalFormat,Re,Ye,b.normalized,b.colorSpace,b.isVideoTexture);Xe(me,b);let te,G=b.mipmaps,we=b.isVideoTexture!==!0,Le=Pe.__version===void 0||le===!0,Ue=Ae.dataReady,lt=x(b,oe);if(b.isDepthTexture)D=u(b.format===Ui,b.type),Le&&(we?t.texStorage2D(i.TEXTURE_2D,1,D,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,D,oe.width,oe.height,0,Re,Ye,null));else if(b.isDataTexture)if(G.length>0){we&&Le&&t.texStorage2D(i.TEXTURE_2D,lt,D,G[0].width,G[0].height);for(let _e=0,yt=G.length;_e<yt;_e++)te=G[_e],we?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,te.width,te.height,Re,Ye,te.data):t.texImage2D(i.TEXTURE_2D,_e,D,te.width,te.height,0,Re,Ye,te.data);b.generateMipmaps=!1}else we?(Le&&t.texStorage2D(i.TEXTURE_2D,lt,D,oe.width,oe.height),Ue&&xe(b,oe,Re,Ye)):t.texImage2D(i.TEXTURE_2D,0,D,oe.width,oe.height,0,Re,Ye,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,D,G[0].width,G[0].height,oe.depth);for(let _e=0,yt=G.length;_e<yt;_e++)if(te=G[_e],b.format!==Si)if(Re!==null)if(we){if(Ue)if(b.layerUpdates.size>0){let et=gh(te.width,te.height,b.format,b.type);for(let Oe of b.layerUpdates){let Mt=te.data.subarray(Oe*et/te.data.BYTES_PER_ELEMENT,(Oe+1)*et/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Oe,te.width,te.height,1,Re,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,te.width,te.height,oe.depth,Re,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,D,te.width,te.height,oe.depth,0,te.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,te.width,te.height,oe.depth,Re,Ye,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,D,te.width,te.height,oe.depth,0,Re,Ye,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{we&&Le&&t.texStorage2D(i.TEXTURE_2D,lt,D,G[0].width,G[0].height);for(let _e=0,yt=G.length;_e<yt;_e++)te=G[_e],b.format!==Si?Re!==null?we?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,te.width,te.height,Re,te.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,D,te.width,te.height,0,te.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,te.width,te.height,Re,Ye,te.data):t.texImage2D(i.TEXTURE_2D,_e,D,te.width,te.height,0,Re,Ye,te.data)}else if(b.isDataArrayTexture)if(we){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,D,oe.width,oe.height,oe.depth),Ue)if(b.layerUpdates.size>0){let _e=gh(oe.width,oe.height,b.format,b.type);for(let yt of b.layerUpdates){let et=oe.data.subarray(yt*_e/oe.data.BYTES_PER_ELEMENT,(yt+1)*_e/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,oe.width,oe.height,1,Re,Ye,et)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Re,Ye,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,oe.width,oe.height,oe.depth,0,Re,Ye,oe.data);else if(b.isData3DTexture)we?(Le&&t.texStorage3D(i.TEXTURE_3D,lt,D,oe.width,oe.height,oe.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Re,Ye,oe.data)):t.texImage3D(i.TEXTURE_3D,0,D,oe.width,oe.height,oe.depth,0,Re,Ye,oe.data);else if(b.isFramebufferTexture){if(Le)if(we)t.texStorage2D(i.TEXTURE_2D,lt,D,oe.width,oe.height);else{let _e=oe.width,yt=oe.height;for(let et=0;et<lt;et++)t.texImage2D(i.TEXTURE_2D,et,D,_e,yt,0,Re,Ye,null),_e>>=1,yt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==_e){_e.appendChild(oe),p.add(b),_e.onpaint=Mt=>{let Lt=Mt.changedElements;for(let un of p)Lt.includes(un.image)&&(un.needsUpdate=!0)},_e.requestPaint();return}let yt;try{yt=_e.getElementImageDefaultSize(oe)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;_e.requestPaint();return}let et=Math.ceil(yt.width),Oe=Math.ceil(yt.height);if(et===0||Oe===0)return;(Le||P.__width!==et||P.__height!==Oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,et,Oe,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=et,P.__height=Oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:et,height:Oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(G.length>0){if(we&&Le){let _e=nt(G[0]);t.texStorage2D(i.TEXTURE_2D,lt,D,_e.width,_e.height)}for(let _e=0,yt=G.length;_e<yt;_e++)te=G[_e],we?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re,Ye,te):t.texImage2D(i.TEXTURE_2D,_e,D,Re,Ye,te);b.generateMipmaps=!1}else if(we){if(Le){let _e=nt(oe);t.texStorage2D(i.TEXTURE_2D,lt,D,_e.width,_e.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ye,oe)}else t.texImage2D(i.TEXTURE_2D,0,D,Re,Ye,oe);w(b)&&b.mipmapsAutoUpdate===!0&&y(me),Pe.__version=Ae.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function De(P,b,q){if(b.image.length!==6)return;let me=ft(P,b),le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let Ae=n.get(le);if(le.version!==Ae.__version||me===!0){t.activeTexture(i.TEXTURE0+q);let Pe=Dt.getPrimaries(Dt.workingColorSpace),ae=b.colorSpace===ts?null:Dt.getPrimaries(b.colorSpace),oe=b.colorSpace===ts||Pe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,Ye=b.image[0]&&b.image[0].isDataTexture,D=[];for(let Oe=0;Oe<6;Oe++)!Re&&!Ye?D[Oe]=_(b.image[Oe],!0,s.maxCubemapSize):D[Oe]=Ye?b.image[Oe].image:b.image[Oe],D[Oe]=at(b,D[Oe]);let te=D[0],G=r.convert(b.format,b.colorSpace),we=r.convert(b.type),Le=M(b.internalFormat,G,we,b.normalized,b.colorSpace),Ue=b.isVideoTexture!==!0,lt=Ae.__version===void 0||me===!0,_e=le.dataReady,yt=x(b,te);Xe(i.TEXTURE_CUBE_MAP,b);let et;if(b.isDepthTexture){if(Le=u(b.format===Ui,b.type),lt)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,te.width,te.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,te.width,te.height,0,G,we,null)}else if(Re){Ue&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Le,te.width,te.height);for(let Oe=0;Oe<6;Oe++){et=D[Oe].mipmaps;for(let Mt=0;Mt<et.length;Mt++){let Lt=et[Mt];b.format!==Si?G!==null?Ue?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,0,0,Lt.width,Lt.height,G,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,Le,Lt.width,Lt.height,0,Lt.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,0,0,Lt.width,Lt.height,G,we,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt,Le,Lt.width,Lt.height,0,G,we,Lt.data)}}}else{if(et=b.mipmaps,Ue&&lt){et.length>0&&yt++;let Oe=nt(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Le,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(Ye){Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,D[Oe].width,D[Oe].height,G,we,D[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,D[Oe].width,D[Oe].height,0,G,we,D[Oe].data);for(let Mt=0;Mt<et.length;Mt++){let un=et[Mt].image[Oe].image;Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,0,0,un.width,un.height,G,we,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,Le,un.width,un.height,0,G,we,un.data)}}else{Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,G,we,D[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,G,we,D[Oe]);for(let Mt=0;Mt<et.length;Mt++){let Lt=et[Mt];Ue?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,0,0,G,we,Lt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Mt+1,Le,G,we,Lt.image[Oe])}}}w(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ae.__version=le.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Se(P,b,q,me,le,Ae){let Pe=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),oe=M(q.internalFormat,Pe,ae,q.normalized,q.colorSpace),Re=n.get(b),Ye=n.get(q);if(Ye.__renderTarget=b,!Re.__hasExternalTextures){let D=Math.max(1,b.width>>Ae),te=Math.max(1,b.height>>Ae);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Ae,oe,D,te,b.depth,0,Pe,ae,null):t.texImage2D(le,Ae,oe,D,te,0,Pe,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,le,Ye.__webglTexture,0,gt(b)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,le,Ye.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(P,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let me=b.depthTexture,le=me&&me.isDepthTexture?me.type:null,Ae=u(b.stencilBuffer,le),Pe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),Ae,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),Ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,P)}else{let me=b.textures;for(let le=0;le<me.length;le++){let Ae=me[le],Pe=r.convert(Ae.format,Ae.colorSpace),ae=r.convert(Ae.type),oe=M(Ae.internalFormat,Pe,ae,Ae.normalized,Ae.colorSpace);ve(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),oe,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,oe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(P,b,q){let me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(b.depthTexture);le.__renderTarget=b;let Ae=me?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||Ae.width!==b.width||Ae.height!==b.height)&&(Ae.width=b.width,Ae.height=b.height,b.depthTexture.needsUpdate=!0),me?de(b.depthTexture,0):ee(b.depthTexture,0);let Pe=le.__webglTexture,ae=gt(b),oe=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Re=b.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Li)ve(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,oe,Pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Re,oe,Pe,0);else if(b.depthTexture.format===Ui)ve(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,oe,Pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Re,oe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(P){let b=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let me=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),me){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=me}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let me=0;me<6;me++)Ge(b.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?Ge(b.__webglFramebuffer[0],P,0):Ge(b.__webglFramebuffer,P,0);else if(q){b.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[me]),b.__webglDepthbuffer[me]===void 0)b.__webglDepthbuffer[me]=i.createRenderbuffer(),rt(b.__webglDepthbuffer[me],P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ae)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),rt(b.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(P,b,q){let me=n.get(P);b!==void 0&&Se(me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&qe(P)}function Ke(P){let b=P.texture,q=n.get(P),me=n.get(b);P.addEventListener("dispose",U),C(P);let le=P.textures,Ae=P.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=b.version,o.memory.textures++),Ae){q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0){q.__webglFramebuffer[ae]=[];for(let oe=0;oe<b.mipmaps.length;oe++)q.__webglFramebuffer[ae][oe]=i.createFramebuffer()}else q.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)q.__webglFramebuffer[ae]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ae=0,oe=le.length;ae<oe;ae++){let Re=n.get(le[ae]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ae=0;ae<le.length;ae++){let oe=le[ae];q.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ae]);let Re=r.convert(oe.format,oe.colorSpace),Ye=r.convert(oe.type),D=M(oe.internalFormat,Re,Ye,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),te=gt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,D,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,q.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)Se(q.__webglFramebuffer[ae][oe],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else Se(q.__webglFramebuffer[ae],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);w(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ae=0,oe=le.length;ae<oe;ae++){let Re=le[ae],Ye=n.get(Re),D=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ye.__webglTexture),Xe(D,Re),Se(q.__webglFramebuffer,P,Re,i.COLOR_ATTACHMENT0+ae,D,0),w(Re)&&y(D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,me.__webglTexture),Xe(ae,b),b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)Se(q.__webglFramebuffer[oe],P,b,i.COLOR_ATTACHMENT0,ae,oe);else Se(q.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,ae,0);w(b)?y(ae):b.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&qe(P)}function O(P){let b=P.textures;for(let q=0,me=b.length;q<me;q++){let le=b[q];if(w(le)&&le.mipmapsAutoUpdate===!0){let Ae=A(P),Pe=n.get(le).__webglTexture;t.bindTexture(Ae,Pe),y(Ae),t.unbindTexture()}}}let xt=[];function ot(P){if(P.samples>0){if(ve(P)===!1){let b=P.textures,q=P.width,me=P.height,le=i.COLOR_BUFFER_BIT,Ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(P),ae=b.length>1;if(ae)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let Ye=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,q,me,0,0,q,me,le,i.NEAREST),l===!0&&(xt.length=0,xt.push(i.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&xt.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let Ye=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function ve(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ot(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function at(P,b){let q=P.colorSpace,me=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ns&&q!==ts&&(Dt.getTransfer(q)===kt?(me!==Si||le!==Fn)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",q)),b}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=H,this.getTextureUnits=Z,this.setTextureUnits=$,this.setTexture2D=ee,this.setTexture2DArray=ue,this.setTexture3D=Te,this.setTextureCube=de,this.rebindTextures=Ze,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ve,this.dispose=z}function Ey(i,e){function t(n,s=ts){let r,o=Dt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===nh)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===oh)return i.RGB;if(n===Si)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Gr)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Vl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Jo||n===Kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===$o||n===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:wy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,g=null,S=typeof XRWebGLBinding<"u",m=new Th,v={},_=t.getContextAttributes(),w=null,y=null,A=[],M=[],u=new ge,x=null,C=null,T=new Rn;T.viewport=new zt;let I=new Rn;I.viewport=new zt;let U=[T,I],L=new Ll,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ee=A[k];return ee===void 0&&(ee=new Lr,A[k]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(k){let ee=A[k];return ee===void 0&&(ee=new Lr,A[k]=ee),ee.getGripSpace()},this.getHand=function(k){let ee=A[k];return ee===void 0&&(ee=new Lr,A[k]=ee),ee.getHandSpace()};function K(k){let ee=M.indexOf(k.inputSource);if(ee===-1)return;let ue=A[ee];ue!==void 0&&(ue.update(k.inputSource,k.frame,c||o),ue.dispatchEvent({type:k.type,data:k.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",se);for(let k=0;k<A.length;k++){let ee=M[k];ee!==null&&(M[k]=null,A[k].disconnect(ee))}F=null,z=null,m.reset();for(let k in v)delete v[k];if(e.setRenderTarget(w),f=null,d=null,p=null,s=null,y=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(u.width,u.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(u),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Te=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?Ui:Li,Te=_.stencil?Zs:Mi);let ce={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Bn(d.textureWidth,d.textureHeight,{format:Si,type:Fn,depthTexture:new ui(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Bn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(k){for(let ee=0;ee<k.removed.length;ee++){let ue=k.removed[ee],Te=M.indexOf(ue);Te>=0&&(M[Te]=null,A[Te].disconnect(ue))}for(let ee=0;ee<k.added.length;ee++){let ue=k.added[ee],Te=M.indexOf(ue);if(Te===-1){for(let ce=0;ce<A.length;ce++)if(ce>=M.length){M.push(ue),Te=ce;break}else if(M[ce]===null){M[ce]=ue,Te=ce;break}if(Te===-1)break}let de=A[Te];de&&de.connect(ue)}}function Q(k,ee){ee===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ee.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ee=k.near,ue=k.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),L.near=I.near=T.near=ee,L.far=I.far=T.far=ue,(F!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,z=L.far),L.layers.mask=k.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Te=k.parent,de=L.cameras;Q(L,Te);for(let ce=0;ce<de.length;ce++)Q(de[ce],Te);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),H(k,L,Te)};function H(k,ee,ue){ue===null?k.matrix.copy(ee.matrixWorld):(k.matrix.copy(ue.matrixWorld),k.matrix.invert(),k.matrix.multiply(ee.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ee.projectionMatrix),k.projectionMatrixInverse.copy(ee.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=al*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(k){return v[k]};let Z=null;function $(k,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Te=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,Te=!0);for(let ye=0;ye<ue.length;ye++){let Xe=ue[ye],ft=null;if(f!==null)ft=f.getViewport(Xe);else{let xe=p.getViewSubImage(d,Xe);ft=xe.viewport,ye===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let re=U[ye];re===void 0&&(re=new Rn,re.layers.enable(ye),re.viewport=new zt,U[ye]=re),re.matrix.fromArray(Xe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Xe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ft.x,ft.y,ft.width,ft.height),ye===0&&(L.matrix.copy(re.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Te===!0&&L.cameras.push(re)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let ye=p.getDepthInformation(ue[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(de&&de.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let ye=0;ye<ue.length;ye++){let Xe=ue[ye].camera;if(Xe){let ft=v[Xe];ft||(ft=new To,v[Xe]=ft);let re=p.getCameraImage(Xe);ft.sourceTexture=re}}}}for(let ue=0;ue<A.length;ue++){let Te=M[ue],de=A[ue];Te!==null&&de!==void 0&&de.update(Te,ee,c||o)}Z&&Z(k,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let he=new up;he.setAnimationLoop($),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}},Ay=new Nt,yp=new vt;yp.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,fh(i)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,_,w,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),p(m,v)):v.isMeshPhongMaterial?(r(m,v),h(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),d(m,v),v.isMeshPhysicalMaterial&&f(m,v,y)):v.isMeshMatcapMaterial?(r(m,v),g(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),S(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(o(m,v),v.isLineDashedMaterial&&a(m,v)):v.isPointsMaterial?l(m,v,_,w):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===wn&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===wn&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let _=e.get(v),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yp),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function o(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function a(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,_,w){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*_,m.scale.value=w*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function p(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function d(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function f(m,v,_){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===wn&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,v){v.matcap&&(m.matcap.value=v.matcap)}function S(m,v){let _=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,e,t,n){let s={},r={};function o(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,w){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,u=y.length;M<u;M++){let x=y[M];if(Array.isArray(x))for(let C=0,T=x.length;C<T;C++)h(x[C],M,C,A);else h(x,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,y,A){if(d(_,w,y,A)===!0){let M=_.__offset,u=_.value;if(Array.isArray(u)){let x=0;for(let C=0;C<u.length;C++){let T=u[C],I=S(T,!0);p(T,_.__data,x),x+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function p(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function d(_,w,y,A){let M=_.value,u=w+"_"+y;if(Array.isArray(M)){A[u]===void 0&&(A[u]=[]);let x=A[u],C=!1;for(let T=0;T<M.length;T++)f(M[T],x,T)===!0&&(C=!0);return C}return f(M,A,u)}function f(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let A=w[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let w=_.uniforms,y=0,A=16;for(let u=0,x=w.length;u<x;u++){let C=Array.isArray(w[u])?w[u]:[w[u]];for(let T=0,I=C.length;T<I;T++){let U=C[T],L=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(w[u])||Array.isArray(U.value),z=y;for(let X=0,se=L.length;X<se;X++){let Q=L[X],H=S(Q,F),Z=y%A,$=Z%H.boundary,he=Z+$;y+=$,he!==0&&A-he<H.storage&&(y+=A-he),X===0&&(z=y),y+=H.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((y-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let M=y%A;return M>0&&(y+=A-M),_.__size=y,_.__cache={},this}function S(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function v(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:v}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Iy(){return Oi===null&&(Oi=new Fs(Py,16,16,vs,ti),Oi.name="DFG_LUT",Oi.minFilter=pn,Oi.magFilter=pn,Oi.wrapS=Pi,Oi.wrapT=Pi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var wc=class{constructor(e={}){let{canvas:t=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=f,m=new Set([kl,Hl,zl]),v=new Set([Fn,Mi,kr,Zs,Ol,Bl]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,u=[],x=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,U=null,L=null,F=null,z=null;this._outputColorSpace=sn;let K=0,X=0,se=null,Q=-1,H=null,Z=new zt,$=new zt,he=null,k=new ut(0),ee=0,ue=t.width,Te=t.height,de=1,ce=null,Qe=null,ye=new zt(0,0,ue,Te),Xe=new zt(0,0,ue,Te),ft=!1,re=new us,xe=new ul,pe=!1,De=!1,Se=new Nt,rt=new N,Ge=new zt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Ke(){return se===null?de:1}let O=n;function xt(E,B){return t.getContext(E,B)}let ot,gt,ve,Ot,at,nt,P,b,q,me,le,Ae,Pe,ae,oe,Re,Ye,D,te,G,we,Le,Ue;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),O===null){let B="webgl2";if(O=xt(B,E),O===null)throw xt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(E){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),dt("WebGLRenderer: "+E.message),E}function lt(){ot=new Gx(O),ot.init(),we=new Ey(O,ot),gt=new Ix(O,ot,e,we),ve=new Sy(O,ot),gt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),L=O.createFramebuffer(),F=O.createFramebuffer(),z=O.createFramebuffer(),Ot=new Xx(O),at=new ly,nt=new by(O,ot,ve,at,gt,we,Ot),P=new kx(T),b=new W0(O),Le=new Cx(O,b),q=new Vx(O,b,Ot,Le),me=new Yx(O,q,b,Le,Ot),D=new qx(O,gt,nt),oe=new Lx(at),le=new ay(T,P,ot,gt,Le,oe),Ae=new Ry(T,at),Pe=new uy,ae=new gy(ot),Ye=new Rx(T,P,ve,me,g,l),Re=new My(T,me,gt),Ue=new Cy(O,Ot,gt,ve),te=new Px(O,ot,Ot),G=new Wx(O,ot,Ot),Ot.programs=le.programs,T.capabilities=gt,T.extensions=ot,T.properties=at,T.renderLists=Pe,T.shadowMap=Re,T.state=ve,T.info=Ot}S!==Fn&&(C=new Jx(S,t.width,t.height,a,s,r));let _e=new Ah(T,O);this.xr=_e,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(E){E===void 0||E===de||(de=E,this.setSize(ue,Te,!1))},this.getSize=function(E){return E.set(ue,Te)},this.setSize=function(E,B,j=!0){if(_e.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,Te=B,t.width=Math.floor(E*de),t.height=Math.floor(B*de),j===!0&&(t.style.width=E+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(ue*de,Te*de).floor()},this.setDrawingBufferSize=function(E,B,j){ue=E,Te=B,de=j,t.width=Math.floor(E*j),t.height=Math.floor(B*j),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(S===Fn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,B,j,Y){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,B,j,Y),ve.viewport(Z.copy(ye).multiplyScalar(Ke()).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,B,j,Y){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,B,j,Y),ve.scissor($.copy(Xe).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){ve.setScissorTest(ft=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){Qe=E},this.getClearColor=function(E){return E.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,j=!0){let Y=0;if(E){let J=!1;if(se!==null){let Ce=se.texture.format;J=m.has(Ce)}if(J){let Ce=se.texture.type,Me=v.has(Ce),Ie=Ye.getClearColor(),ze=Ye.getClearAlpha(),$e=Ie.r,He=Ie.g,_t=Ie.b;Me?(_[0]=$e,_[1]=He,_[2]=_t,_[3]=ze,O.clearBufferuiv(O.COLOR,0,_)):(w[0]=$e,w[1]=He,w[2]=_t,w[3]=ze,O.clearBufferiv(O.COLOR,0,w))}else Y|=O.COLOR_BUFFER_BIT}B&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),C!==null&&C.dispose(),Ye.dispose(),Pe.dispose(),ae.dispose(),nt.dispose(),at.dispose(),P.dispose(),me.dispose(),q.dispose(),Le.dispose(),Ue.dispose(),le.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",js),_e.removeEventListener("sessionend",eo),Ei.stop()};function yt(E){E.preventDefault(),uh("WebGLRenderer: Context Lost."),I=!0}function et(){uh("WebGLRenderer: Context Restored."),I=!1;let E=Ot.autoReset,B=Re.enabled,j=Re.autoUpdate,Y=Re.needsUpdate,J=Re.type;lt(),Ot.autoReset=E,Re.enabled=B,Re.autoUpdate=j,Re.needsUpdate=Y,Re.type=J}function Oe(E){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){let B=E.target;B.removeEventListener("dispose",Mt),Lt(B)}function Lt(E){un(E),at.remove(E)}function un(E){let B=at.get(E).programs;B!==void 0&&(B.forEach(function(j){le.releaseProgram(j)}),(E.isShaderMaterial||E.isNodeMaterial)&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,j,Y,J,Ce){B===null&&(B=qe);let Me=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ie=ss(E,B,j,Y,J);ve.setMaterial(Y,Me);let ze=j.index,$e=1;if(Y.wireframe===!0){if(ze=q.getWireframeAttribute(j),ze===void 0)return;$e=2}let He=j.drawRange,_t=j.attributes.position,je=He.start*$e,St=(He.start+He.count)*$e;Ce!==null&&(je=Math.max(je,Ce.start*$e),St=Math.min(St,(Ce.start+Ce.count)*$e)),ze!==null?(je=Math.max(je,0),St=Math.min(St,ze.count)):_t!=null&&(je=Math.max(je,0),St=Math.min(St,_t.count));let Qt=St-je;if(Qt<0||Qt===1/0)return;Le.setup(J,Y,Ie,j,ze);let Vt,bt=te;if(ze!==null&&(Vt=b.get(ze),bt=G,bt.setIndex(Vt)),J.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*Ke()),bt.setMode(O.LINES)):bt.setMode(O.TRIANGLES);else if(J.isLine){let mn=Y.linewidth;mn===void 0&&(mn=1),ve.setLineWidth(mn*Ke()),J.isLineSegments?bt.setMode(O.LINES):J.isLineLoop?bt.setMode(O.LINE_LOOP):bt.setMode(O.LINE_STRIP)}else J.isPoints?bt.setMode(O.POINTS):J.isSprite&&bt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let mn=J._multiDrawStarts,Je=J._multiDrawCounts,En=J._multiDrawCount,Pt=ze?b.get(ze).bytesPerElement:1,wi=at.get(Y).currentProgram.getUniforms();for(let gn=0;gn<En;gn++)wi.setValue(O,"_gl_DrawID",gn),bt.render(mn[gn]/Pt,Je[gn])}else if(J.isInstancedMesh)bt.renderInstances(je,Qt,J.count);else if(j.isInstancedBufferGeometry){let mn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Je=Math.min(j.instanceCount,mn);bt.renderInstances(je,Qt,Je)}else bt.render(je,Qt)};function Kr(E,B,j,Y){U!==null&&E.isNodeMaterial&&U.setObject(Y,E),pe===!0&&oe.setState(E,j,!1),E.transparent===!0&&E.side===Kt&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Jt(E,B,Y),E.side=ms,E.needsUpdate=!0,Jt(E,B,Y),E.side=Kt):Jt(E,B,Y)}this.compile=function(E,B,j=null){j===null&&(j=E),U!==null&&U.renderStart(E,B,j),M=ae.get(j),M.init(B),x.push(M),j.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),E!==j&&E.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),De=this.localClippingEnabled,pe=oe.init(this.clippingPlanes,De),pe===!0&&oe.setGlobalState(this.clippingPlanes,B),U!==null&&Re.render(M.state.shadowsArray,j,B);let Y=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let Me=0;Me<Ce.length;Me++){let Ie=Ce[Me];Kr(Ie,j,B,J),Y.add(Ie)}else Kr(Ce,j,B,J),Y.add(Ce)}),M=x.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(E,B,j=null){let Y=this.compile(E,B,j);return new Promise(J=>{function Ce(){if(Y.forEach(function(Me){let ze=at.get(Me).currentProgram;(ze===void 0||ze.isReady())&&Y.delete(Me)}),Y.size===0){J(E);return}setTimeout(Ce,10)}ot.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let jr=null;function Qr(E){jr&&jr(E)}function js(){Ei.stop()}function eo(){Ei.start()}let Ei=new up;Ei.setAnimationLoop(Qr),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(E){jr=E,_e.setAnimationLoop(E),E===null?Ei.stop():Ei.start()},_e.addEventListener("sessionstart",js),_e.addEventListener("sessionend",eo),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(E,B);let j=_e.enabled===!0&&_e.isPresenting===!0,Y=C!==null&&(se===null||j)&&C.begin(T,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(B),B=_e.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,B,se),M=ae.get(E,x.length),M.init(B),M.state.textureUnits=nt.getTextureUnits(),x.push(M),Se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xe.setFromArrayCamera(B):re.setFromProjectionMatrix(Se,oi,B.reversedDepth),De=this.localClippingEnabled,pe=oe.init(this.clippingPlanes,De),A=Pe.get(E,u.length),A.init(),u.push(A),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Me=T.xr.getDepthSensingMesh();Me!==null&&Ss(Me,B,-1/0,T.sortObjects)}Ss(E,B,0,T.sortObjects),A.finish(),U!==null&&U.updateLights(M.state.lightsArray),T.sortObjects===!0&&A.sort(ce,Qe),Ze=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ze&&Ye.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),pe===!0&&oe.beginShadows();let J=M.state.shadowsArray;if(Re.render(J,E,B),pe===!0&&oe.endShadows(),(Y&&C.hasRenderPass())===!1){let Me=A.opaque,Ie=A.transmissive;if(M.setupLights(),B.isArrayCamera){let ze=B.cameras;if(Ie.length>0)for(let $e=0,He=ze.length;$e<He;$e++){let _t=ze[$e];la(Me,Ie,E,_t)}Ze&&Ye.render(E);for(let $e=0,He=ze.length;$e<He;$e++){let _t=ze[$e];bs(A,E,_t,_t.viewport)}}else Ie.length>0&&la(Me,Ie,E,B),Ze&&Ye.render(E),bs(A,E,B)}se!==null&&X===0&&(nt.updateMultisampleRenderTarget(se),nt.updateRenderTargetMipmap(se)),Y&&C.end(T),E.isScene===!0&&E.onAfterRender(T,E,B),Le.resetDefaultState(),Q=-1,H=null,x.pop(),x.length>0?(M=x[x.length-1],nt.setTextureUnits(M.state.textureUnits),pe===!0&&oe.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,u.pop(),u.length>0?A=u[u.length-1]:A=null,U!==null&&U.renderEnd()};function Ss(E,B,j,Y){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Me=B.isArrayCamera?xe:re;if(!E.frustumCulled||E.intersectsFrustum(Me)){Y&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let Ie=me.update(E),ze=E.material;ze.visible&&A.push(E,Ie,ze,j,Ge.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Me=B.isArrayCamera?xe:re;if(!E.frustumCulled||E.intersectsFrustum(Me)){let Ie=me.update(E),ze=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ge.copy(Ie.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(ze)){let $e=Ie.groups;for(let He=0,_t=$e.length;He<_t;He++){let je=$e[He],St=ze[je.materialIndex];St&&St.visible&&A.push(E,Ie,St,j,Ge.z,je,B)}}else ze.visible&&A.push(E,Ie,ze,j,Ge.z,null,B)}}}let Ce=E.children;for(let Me=0,Ie=Ce.length;Me<Ie;Me++)Ss(Ce[Me],B,j,Y)}function bs(E,B,j,Y){let{opaque:J,transmissive:Ce,transparent:Me}=E;M.setupLightsView(j),pe===!0&&oe.setGlobalState(T.clippingPlanes,j),Y&&ve.viewport(Z.copy(Y)),J.length>0&&Qs(J,B,j),Ce.length>0&&Qs(Ce,B,j),Me.length>0&&Qs(Me,B,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function la(E,B,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let je=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Bn(1,1,{generateMipmaps:!0,type:je?ti:Fn,minFilter:yi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Ce=M.state.transmissionRenderTarget[Y.id],Me=Y.viewport||Z;Ce.setSize(Me.z*T.transmissionResolutionScale,Me.w*T.transmissionResolutionScale);let Ie=T.getRenderTarget(),ze=T.getActiveCubeFace(),$e=T.getActiveMipmapLevel();T.setRenderTarget(Ce),T.getClearColor(k),ee=T.getClearAlpha(),ee<1&&T.setClearColor(16777215,.5),T.clear(),Ze&&Ye.render(j);let He=T.toneMapping;T.toneMapping=Fi;let _t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),pe===!0&&oe.setGlobalState(T.clippingPlanes,Y),Qs(E,j,Y),nt.updateMultisampleRenderTarget(Ce),nt.updateRenderTargetMipmap(Ce),ot.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let St=0,Qt=B.length;St<Qt;St++){let Vt=B[St],{object:bt,geometry:mn,material:Je,group:En}=Vt;if(Je.side===Kt&&bt.layers.test(Y.layers)){let Pt=Je.side;Je.side=wn,Je.needsUpdate=!0,Bt(bt,j,Y,mn,Je,En),Je.side=Pt,Je.needsUpdate=!0,je=!0}}je===!0&&(nt.updateMultisampleRenderTarget(Ce),nt.updateRenderTargetMipmap(Ce))}T.setRenderTarget(Ie,ze,$e),T.setClearColor(k,ee),_t!==void 0&&(Y.viewport=_t),T.toneMapping=He}function Qs(E,B,j){let Y=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Ce=E.length;J<Ce;J++){let Me=E[J],{object:Ie,geometry:ze,group:$e}=Me,He=Me.material;He.allowOverride===!0&&Y!==null&&(He=Y),Ie.layers.test(j.layers)&&Bt(Ie,B,j,ze,He,$e)}}function Bt(E,B,j,Y,J,Ce){U!==null&&J.isNodeMaterial&&U.setObject(E,J),E.onBeforeRender(T,B,j,Y,J,Ce),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(T,B,j,Y,E,Ce),J.transparent===!0&&J.side===Kt&&J.forceSinglePass===!1?(J.side=wn,J.needsUpdate=!0,T.renderBufferDirect(j,B,Y,J,E,Ce),J.side=ms,J.needsUpdate=!0,T.renderBufferDirect(j,B,Y,J,E,Ce),J.side=Kt):T.renderBufferDirect(j,B,Y,J,E,Ce),E.onAfterRender(T,B,j,Y,J,Ce)}function Xt(E){let B=0;for(let j of E)j.texture!==null&&B++;return B}function Jt(E,B,j){B.isScene!==!0&&(B=qe);let Y=at.get(E),J=M.state.lights,Ce=M.state.shadowsArray,Me=J.state.version,Ie=le.getParameters(E,J.state,Ce,B,j,M.state.lightProbeGridArray),ze=le.getProgramCacheKey(Ie),$e=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let He=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=P.get(E.envMap||Y.environment,He),Y.envMapRotation=Y.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",Mt),$e=new Map,Y.programs=$e,Y.programVariants=new Map);let _t=$e.get(ze);if(_t!==void 0){if(Y.currentProgram===_t&&Y.lightsStateVersion===Me)return ht(E,Ie),_t}else Ie.uniforms=le.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,j,Ie),E.onBeforeCompile(Ie,T),_t=le.acquireProgram(Ie,ze),$e.set(ze,_t),Y.uniforms=Ie.uniforms;let je=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(je.clippingPlanes=oe.uniform),ht(E,Ie),Y.needsLights=ca(E),Y.lightsStateVersion=Me,Y.needsLights&&(je.ambientLightColor.value=J.state.ambient,je.sunLights.value=J.state.sun,je.sunLightShadows.value=J.state.sunShadow,je.directionalLights.value=J.state.directional,je.directionalLightShadows.value=J.state.directionalShadow,je.spotLights.value=J.state.spot,je.spotLightShadows.value=J.state.spotShadow,je.rectAreaLights.value=J.state.rectArea,je.ltc_1.value=J.state.rectAreaLTC1,je.ltc_2.value=J.state.rectAreaLTC2,je.pointLights.value=J.state.point,je.pointLightShadows.value=J.state.pointShadow,je.hemisphereLights.value=J.state.hemi,je.sunShadowMatrix.value=J.state.sunShadowMatrix,je.sunShadowCascade.value=J.state.sunShadowCascade,je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,je.spotLightMatrix.value=J.state.spotLightMatrix,je.spotLightMap.value=J.state.spotLightMap,je.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Xt(M.state.lightProbeGridArray),Y.currentProgram=_t,Y.uniformsList=null,_t}function Be(E,B,j,Y,J){let Ce=at.get(E),Me=Ce.currentProgram.id+","+Y+","+J,Ie=Ce.programVariants.get(Me);return Ie===void 0?(Ie=Jt(E,B,j),Ce.programVariants.set(Me,Ie)):(Ce.currentProgram=Ie,Ce.uniformsList=null,Ce.outputColorSpace=Y,Ce.toneMapping=J),Ie}function qt(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Wr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ht(E,B){let j=at.get(E);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function ss(E,B,j,Y,J){B.isScene!==!0&&(B=qe),nt.resetTextureUnits();let Ce=B.fog,Me=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Ie=se===null?T.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Dt.workingColorSpace,ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,$e=P.get(Y.envMap||Me,ze),He=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,_t=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),je=!!j.morphAttributes.position,St=!!j.morphAttributes.normal,Qt=!!j.morphAttributes.color,Vt=Fi;Y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Vt=T.toneMapping);let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,mn=bt!==void 0?bt.length:0,Je=at.get(Y),En=M.state.lights;if(pe===!0&&(De===!0||E!==H)){let Ut=E===H&&Y.id===Q;oe.setState(Y,E,Ut)}let Pt=!1,wi=!1;Y.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==En.state.version||J.isBatchedMesh&&Je.batching===!1||!J.isBatchedMesh&&Je.batching===!0||J.isBatchedMesh&&Je.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Je.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Je.instancing===!1||!J.isInstancedMesh&&Je.instancing===!0||J.isSkinnedMesh&&Je.skinning===!1||!J.isSkinnedMesh&&Je.skinning===!0||J.isInstancedMesh&&Je.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Je.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Je.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Je.instancingMorph===!1&&J.morphTexture!==null||Je.envMap!==$e||Y.fog===!0&&Je.fog!==Ce||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==oe.numPlanes||Je.numIntersection!==oe.numIntersection)||Je.vertexAlphas!==He||Je.vertexTangents!==_t||Je.morphTargets!==je||Je.morphNormals!==St||Je.morphColors!==Qt||Je.morphTargetsCount!==mn||Je.numLightProbeGrids!==Xt(M.state.lightProbeGridArray)?Pt=!0:(Je.outputColorSpace!==Ie||Je.toneMapping!==Vt)&&(wi=!0):(Pt=!0,Je.__version=Y.version);let gn=Je.currentProgram;(Pt===!0||wi===!0)&&(gn=wi===!0?Be(Y,B,J,Ie,Vt):Jt(Y,B,J),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,gn,Je));let er=!1,Yn=!1,Zn=!1,Et=gn.getUniforms(),$t=Je.uniforms;if(ve.useProgram(gn.program)&&(er=!0,Yn=!0,Zn=!0),Y.id!==Q&&(Q=Y.id,Yn=!0),er||H!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(O,"projectionMatrix",E.projectionMatrix),Et.setValue(O,"viewMatrix",E.matrixWorldInverse);let nn=Et.map.cameraPosition;nn!==void 0&&nn.setValue(O,rt.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&Et.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Et.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),H!==E&&(H=E,Yn=!0,Zn=!0)}if(Je.needsLights&&(En.state.sunShadowMap.length>0&&Et.setValue(O,"sunShadowMap",En.state.sunShadowMap,nt),En.state.directionalShadowMap.length>0&&Et.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,nt),En.state.spotShadowMap.length>0&&Et.setValue(O,"spotShadowMap",En.state.spotShadowMap,nt),En.state.pointShadowMap.length>0&&Et.setValue(O,"pointShadowMap",En.state.pointShadowMap,nt)),J.isSkinnedMesh){Et.setOptional(O,J,"bindMatrix"),Et.setOptional(O,J,"bindMatrixInverse");let Ut=J.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Et.setValue(O,"boneTexture",Ut.boneTexture,nt))}J.isBatchedMesh&&(Et.setOptional(O,J,"batchingTexture"),Et.setValue(O,"batchingTexture",J._matricesTexture,nt),Et.setOptional(O,J,"batchingIdTexture"),Et.setValue(O,"batchingIdTexture",J._indirectTexture,nt),Et.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Et.setValue(O,"batchingColorTexture",J._colorsTexture,nt));let vn=j.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&D.update(J,j,gn),(Yn||Je.receiveShadow!==J.receiveShadow)&&(Je.receiveShadow=J.receiveShadow,Et.setValue(O,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&($t.envMapIntensity.value=B.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=Iy()),Yn){if(Et.setValue(O,"toneMappingExposure",T.toneMappingExposure),Je.needsLights&&Yt($t,Zn),Ce&&Y.fog===!0&&Ae.refreshFogUniforms($t,Ce),Ae.refreshMaterialUniforms($t,Y,de,Te,M.state.transmissionRenderTarget[E.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Ut=y,nn=0;for(let Hn of M.state.lightProbeGridArray)Hn.texture!==null&&(Ut.textures[nn]=Hn.texture,Ut.min[nn]=Hn.boundingBox.min,Ut.max[nn]=Hn.boundingBox.max,Ut.resolution[nn]=Hn.resolution,Ut.intensity[nn]=Hn.intensity,nn++);for(let Hn in Ut)Ut[Hn].length=nn;$t.probesSH.value=Ut.textures,$t.probesMin.value=Ut.min,$t.probesMax.value=Ut.max,$t.probesResolution.value=Ut.resolution,$t.probesIntensity.value=Ut.intensity}Wr.upload(O,qt(Je),$t,nt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Wr.upload(O,qt(Je),$t,nt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Et.setValue(O,"center",J.center),Et.setValue(O,"modelViewMatrix",J.modelViewMatrix),Et.setValue(O,"normalMatrix",J.normalMatrix),Et.setValue(O,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Ut=Y.uniformsGroups;for(let nn=0,Hn=Ut.length;nn<Hn;nn++){let ua=Ut[nn];Ue.update(ua,gn),Ue.bind(ua,gn)}}return gn}function Yt(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function ca(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,B,j){let Y=at.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),at.get(E.texture).__webglTexture=B,at.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let j=at.get(E);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,j=0){se=E,K=B,X=j;let Y=null,J=!1,Ce=!1;if(E){let Ie=at.get(E);if(Ie.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,Ie.__webglFramebuffer),Z.copy(E.viewport),$.copy(E.scissor),he=E.scissorTest,ve.viewport(Z),ve.scissor($),ve.setScissorTest(he),Q=-1;return}else if(Ie.__webglFramebuffer===void 0)nt.setupRenderTarget(E);else if(Ie.__hasExternalTextures)nt.rebindTextures(E,at.get(E.texture).__webglTexture,at.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let He=E.depthTexture;if(Ie.__boundDepthTexture!==He){if(He!==null&&at.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ce=!0);let $e=at.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[B])?Y=$e[B][j]:Y=$e[B],J=!0):E.samples>0&&nt.useMultisampledRTT(E)===!1?Y=at.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[j]:Y=$e,Z.copy(E.viewport),$.copy(E.scissor),he=E.scissorTest}else Z.copy(ye).multiplyScalar(de).round(),$.copy(Xe).multiplyScalar(de).round(),he=ft;if(j!==0&&(Y=L),ve.bindFramebuffer(O.FRAMEBUFFER,Y)&&ve.drawBuffers(E,Y),ve.viewport(Z),ve.scissor($),ve.setScissorTest(he),J){let Ie=at.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ie.__webglTexture,j)}else if(Ce){let Ie=B;for(let ze=0;ze<E.textures.length;ze++){let $e=at.get(E.textures[ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ze,$e.__webglTexture,j,Ie)}}else if(E!==null&&j!==0){let Ie=at.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,j)}Q=-1};function Hi(E){let B=at.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=gt.textureFormatReadable(E.format),B.__typeReadable=gt.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,j,Y,J,Ce,Me,Ie=0){if(!(E&&E.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=at.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(ze=ze[Me]),Array.isArray(ze)&&(ze=ze[0]),ze){let $e=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,ze);try{let He=E.textures[Ie],_t=He.format,je=He.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);let St=Hi(He);if(St.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Y&&j>=0&&j<=E.height-J&&O.readPixels(B,j,Y,J,we.convert(_t),we.convert(je),Ce)}finally{ve.bindFramebuffer(O.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,B,j,Y,J,Ce,Me,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=at.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(ze=ze[Me]),Array.isArray(ze)&&(ze=ze[0]),ze)if(B>=0&&B<=E.width-Y&&j>=0&&j<=E.height-J){let $e=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,ze);let He=E.textures[Ie],_t=He.format,je=He.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);let St=Hi(He);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Qt),O.bufferData(O.PIXEL_PACK_BUFFER,Ce.byteLength,O.STREAM_READ),O.readPixels(B,j,Y,J,we.convert(_t),we.convert(je),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(O.READ_FRAMEBUFFER,$e);let Vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Df(O,Vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Qt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ce),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Qt),O.deleteSync(Vt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,j=0){let Y=Math.pow(2,-j),J=Math.floor(E.image.width*Y),Ce=Math.floor(E.image.height*Y),Me=B!==null?B.x:0,Ie=B!==null?B.y:0;nt.setTexture2D(E,0),ve.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Me,Ie,J,Ce),ve.unbindTexture()},this.copyTextureToTexture=function(E,B,j=null,Y=null,J=0,Ce=0){let Me,Ie,ze,$e,He,_t,je,St,Qt,Vt=E.isCompressedTexture?E.mipmaps[Ce]:E.image;if(j!==null)Me=j.max.x-j.min.x,Ie=j.max.y-j.min.y,ze=j.isBox3?j.max.z-j.min.z:1,$e=j.min.x,He=j.min.y,_t=j.isBox3?j.min.z:0;else{let Et=Math.pow(2,-J);Me=Math.floor(E.width*Et),Ie=Math.floor(E.height*Et),E.isDataArrayTexture?ze=Vt.depth:E.isData3DTexture?ze=Math.floor(Vt.depth*Et):ze=1,$e=0,He=0,_t=0}Y!==null?(je=Y.x,St=Y.y,Qt=Y.z):(je=0,St=0,Qt=0);let bt=we.convert(B.format),mn=we.convert(B.type),Je;B.isData3DTexture?(nt.setTexture3D(B,0),Je=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(nt.setTexture2DArray(B,0),Je=O.TEXTURE_2D_ARRAY):(nt.setTexture2D(B,0),Je=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let En=ve.getParameter(O.UNPACK_ROW_LENGTH),Pt=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),wi=ve.getParameter(O.UNPACK_SKIP_PIXELS),gn=ve.getParameter(O.UNPACK_SKIP_ROWS),er=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,$e),ve.pixelStorei(O.UNPACK_SKIP_ROWS,He),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,_t);let Yn=E.isDataArrayTexture||E.isData3DTexture,Zn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Et=at.get(E),$t=at.get(B),vn=at.get(Et.__renderTarget),Ut=at.get($t.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,vn.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let nn=0;nn<ze;nn++)Yn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.get(E).__webglTexture,J,_t+nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.get(B).__webglTexture,Ce,Qt+nn)),O.blitFramebuffer($e,He,$e+Me,He+Ie,je,St,je+Me,St+Ie,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||at.has(E)){let Et=at.get(E),$t=at.get(B);ve.bindFramebuffer(O.READ_FRAMEBUFFER,F),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let vn=0;vn<ze;vn++)Yn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,J,_t+vn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,J),Zn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.__webglTexture,Ce,Qt+vn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$t.__webglTexture,Ce),J!==0?O.blitFramebuffer($e,He,$e+Me,He+Ie,je,St,je+Me,St+Ie,O.COLOR_BUFFER_BIT,O.NEAREST):Zn?O.copyTexSubImage3D(Je,Ce,je,St,Qt+vn,$e,He,Me,Ie):O.copyTexSubImage2D(Je,Ce,je,St,$e,He,Me,Ie);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Zn?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Je,Ce,je,St,Qt,Me,Ie,ze,bt,mn,Vt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Je,Ce,je,St,Qt,Vt.width,Vt.height,ze,bt,Vt.data):O.texSubImage3D(Je,Ce,je,St,Qt,Me,Ie,ze,bt,mn,Vt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ce,je,St,Me,Ie,bt,mn,Vt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ce,je,St,Vt.width,Vt.height,bt,Vt.data):O.texSubImage2D(O.TEXTURE_2D,Ce,je,St,Me,Ie,bt,mn,Vt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,En),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,wi),ve.pixelStorei(O.UNPACK_SKIP_ROWS,gn),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,er),Ce===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Je),ve.unbindTexture()},this.initRenderTarget=function(E){at.get(E).__webglFramebuffer===void 0&&nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?nt.setTextureCube(E,0):E.isData3DTexture?nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?nt.setTexture2DArray(E,0):nt.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){K=0,X=0,se=null,ve.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var Mp="1.3.32";function Tp(i,e,t){return Math.max(i,Math.min(e,t))}function Ly(i,e,t){return(1-t)*i+t*e}function Dy(i,e,t,n){return Ly(i,e,1-Math.exp(-t*n))}function Sp(i,e){return(i%e+e)%e}var Ny=.05,Fy=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=Tp(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=Dy(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<Ny&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function Uy(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}var Oy=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){this.wrapper=i,this.content=e,t&&(this.debouncedResize=Uy(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ap=class{events={};emit(i,...e){let t=this.events[i]||[];for(let n=0,s=t.length;n<s;n++)t[n]?.(...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},bp=40,By=.875,zy=new Set(["button","checkbox","image","reset","submit"]);function Hy(i,e){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&zy.has(i.type)?e===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function ky({key:i,shiftKey:e},t,n,s){if(e&&i!==" ")return;let r=t*By;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:bp};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:bp,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:e?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var Gy=100/6,xs={passive:!1};function Ep(i,e){return i===1?Gy:i===2?e:1}var Vy=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Ap;constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,xs),this.element.addEventListener("touchstart",this.onTouchStart,xs),this.element.addEventListener("touchmove",this.onTouchMove,xs),this.element.addEventListener("touchend",this.onTouchEnd,xs)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,xs),this.element.removeEventListener("touchstart",this.onTouchStart,xs),this.element.removeEventListener("touchmove",this.onTouchMove,xs),this.element.removeEventListener("touchend",this.onTouchEnd,xs)}onTouchStart=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:e}=i,{deltaX:t,deltaY:n}=i,s=Ep(e,this.window.width),r=Ep(e,this.window.height);t*=s,n*=r,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},wp=i=>Math.min(1,1.001-2**(-10*i)),ta=new WeakMap,Rp=class Cp{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new Fy;emitter=new Ap;dimensions;virtualScroll;static get(e){return ta.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:p=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:S=1,autoResize:m=!0,prevent:v,virtualScroll:_,overscroll:w=!0,autoRaf:y=!1,anchors:A=!1,autoToggle:M=!1,allowNestedScroll:u=!1,__experimental__naiveDimensions:x=!1,naiveDimensions:C=x,stopInertiaOnNavigate:T=!1,respectReducedMotion:I=!0,smoothKeyboard:U=!1}={}){window.lenisVersion=Mp,window.lenis||(window.lenis={}),window.lenis.version=Mp,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=wp:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:p,gestureOrientation:f,orientation:d,touchMultiplier:g,wheelMultiplier:S,autoResize:m,prevent:v,virtualScroll:_,overscroll:w,autoRaf:y,anchors:A,autoToggle:M,allowNestedScroll:u,naiveDimensions:C,stopInertiaOnNavigate:T,respectReducedMotion:I,smoothKeyboard:U},this.dimensions=new Oy(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Vy(n,{touchMultiplier:g,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ta.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),ta.get(this.rootElement)===this&&ta.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(Hy(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let r=n;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=ky(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Sp(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,p=this.options.allowNestedScroll==="smooth";if(c||h&&!p)return;let d=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=t.slice(0,t.indexOf(this.rootElement)),g=this.options.prevent,S=M=>typeof g=="function"&&g?.(M)||M.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||o&&M.hasAttribute?.("data-lenis-prevent-touch")||a&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),m=f.find(M=>M instanceof HTMLElement&&(S(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:n,deltaY:s})));if(m){p&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(M=>M instanceof HTMLElement&&S(M))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(h)return;let v=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,_=!v&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!_){r.cancelable&&r.preventDefault();return}if(!v){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let w=s;this.options.gestureOrientation==="both"?w=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(w=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?w:s)>0||this.animatedScroll===this.limit&&(this._adopter?w:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let y=o&&this.options.syncTouch,A=o&&r.type==="touchend";A&&(w=Math.sign(w)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+w,{programmatic:!1,...y?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:p=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!p)return;let f=e,g=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let S=null;if(typeof f=="string"?(S=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),S||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(S=f),S){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?A.left:A.top}let m=S.getBoundingClientRect(),v=getComputedStyle(S),_=this.isHorizontal?Number.parseFloat(v.scrollMarginLeft):Number.parseFloat(v.scrollMarginTop),w=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);f=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(_)?0:_)-(Number.isNaN(y)?0:y)}}if(typeof f=="number"){if(f+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let S=f-this.animatedScroll;S>this.limit/2?f-=this.limit:S<-this.limit/2&&(f+=this.limit)}}else f=Tp(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=wp:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(S,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),r&&(this.targetScroll=S),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(ta.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),s=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Cp({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,h,p,d,f,g,S;if(s-(r.time??0)>2e3){r.time=Date.now();let u=window.getComputedStyle(e);if(r.computedStyle=u,o=["auto","overlay","scroll"].includes(u.overflowX),a=["auto","overlay","scroll"].includes(u.overflowY),h=["auto"].includes(u.overscrollBehaviorX),p=["auto"].includes(u.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,f=e.scrollHeight,g=e.clientWidth,S=e.clientHeight,l=d>g,c=f>S,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=g,r.clientHeight=S,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=p}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,g=r.clientWidth,S=r.clientHeight,h=r.hasOverscrollBehaviorX,p=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",v,_,w,y,A,M;if(m==="horizontal")v=Math.round(e.scrollLeft),_=d-g,w=t,y=o,A=l,M=h;else if(m==="vertical")v=Math.round(e.scrollTop),_=f-S,w=n,y=a,A=c,M=p;else return!1;return!M&&(v>=_||v<=0)?!0:(w>0?v<_:v>0)&&y&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Sp(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var na="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z",Ic="#143a6b",Pp="#2468b4",Cc="#f3a93a",Wy="#eef1f5",_s=[[-18.9,.001,.001,-.56],[-18.86,.21,.195,-.555],[-18.74,.42,.375,-.545],[-18.45,.72,.625,-.535],[-17.95,1.05,.885,-.515],[-17.45,1.3,1.08,-.48],[-17.15,1.42,1.215,-.425],[-16.7,1.56,1.42,-.32],[-16.2,1.69,1.615,-.215],[-15.6,1.8,1.79,-.12],[-14.8,1.89,1.945,-.045],[-13.8,1.955,2.04,-.01],[-12.5,1.975,2.07,0],[-10,1.975,2.07,0],[7,1.975,2.07,0],[9,1.94,1.98,.08],[11.5,1.72,1.7,.33],[14,1.35,1.32,.67],[16.2,.92,.92,1],[17.8,.55,.57,1.24],[18.6,.3,.32,1.36],[18.9,.08,.1,1.4]],ni=(i,e,t)=>i+(e-i)*t;function qn(i,e){let t=0;for(;t<_s.length-2&&i>_s[t+1][0];)t++;let n=_s[Math.max(0,t-1)],s=_s[t],r=_s[t+1],o=_s[Math.min(_s.length-1,t+2)],a=r[0]-s[0],l=Math.min(1,Math.max(0,(i-s[0])/a)),c=(S,m)=>m[0]===S[0]?0:(m[e]-S[e])/(m[0]-S[0]),h=(S,m)=>S*m<=0?0:2*S*m/(S+m),p=t?h(c(n,s),c(s,r)):c(s,r)*1.6,d=t<_s.length-2?h(c(s,r),c(r,o)):c(s,r),f=l*l,g=f*l;return(2*g-3*f+1)*s[e]+(g-2*f+l)*a*p+(-2*g+3*f)*r[e]+(g-f)*a*d}var Pc=-18.9,Lc=37.8;function Rh(i,e,t){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<=e;l++)n.push(...t(a/i,l/e)),s.push(a/i,l/e);for(let a=0;a<i;a++)for(let l=0;l<e;l++){let c=a*(e+1)+l,h=c+e+1;r.push(c,h,c+1,h,h+1,c+1)}let o=new Ht;return o.setAttribute("position",new st(n,3)),o.setAttribute("uv",new st(s,2)),o.setIndex(r),o.computeVertexNormals(),o.userData={nu:i,nv:e},o}function Ip(i,e,t){let n=i.attributes.normal;for(let s=0;s<=e;s++){let r=s*(t+1),o=r+t,a=[0,1,2].map(c=>n.array[r*3+c]+n.array[o*3+c]),l=Math.hypot(...a)||1;for(let c of[r,o])for(let h=0;h<3;h++)n.array[c*3+h]=a[h]/l}return i}function Xy(){let t=o=>o<.3?Pc+9*Math.pow(o/.3,1.9):Pc+9+(Lc-9)*(o-.3)/.7,n=Rh(170,72,(o,a)=>{let l=t(o),c=a*Math.PI*2,h=Math.sin(c),p=-Math.cos(c);return[h*qn(l,1),p*qn(l,2)+qn(l,3),l]}),s=n.attributes.uv;for(let o=0;o<=170;o++)for(let a=0;a<=72;a++)s.setX(o*73+a,(t(o/170)-Pc)/Lc);let r=n.index.array;for(let o=0;o<r.length;o+=3){let a=r[o];r[o]=r[o+1],r[o+1]=a}return n.computeVertexNormals(),Ip(n,170,72)}function Zr(i,e=14){let t=[],s=p=>5*(.2969*Math.sqrt(p)-.126*p-.3516*p*p+.2843*p**3-.1036*p**4),r=p=>.03*Math.sin(Math.PI*Math.pow(p,.8));for(let p=0;p<=18;p++){let d=(1+Math.cos(Math.PI*p/18))/2;t.push([d,1,s(d),r(d)])}for(let p=1;p<=18;p++){let d=(1-Math.cos(Math.PI*p/18))/2;t.push([d,-1,s(d),r(d)])}let o=i.length-1,a=o*e,l=t.length-1,c=p=>{let d=p*o,f=Math.min(o-1,Math.floor(d)),g=d-f,S=i[f],m=i[f+1];return{p:S.p.map((v,_)=>ni(v,m.p[_],g)),c:ni(S.c,m.c,g),t:ni(S.t,m.t,g),a:ni(S.a||0,m.a||0,g),w:ni(S.w||0,m.w||0,g)}},h=Rh(a,l,(p,d)=>{let f=c(p),g=t[Math.round(d*l)],S=(g[1]*g[2]*f.t+g[3]*(f.a>45?0:1))*f.c-(g[0]-.3)*f.c*Math.sin((f.w||0)*Math.PI/180),m=f.a*Math.PI/180;return[f.p[0]-Math.sin(m)*S,f.p[1]+Math.cos(m)*S,f.p[2]+g[0]*f.c]});return Ip(h,a,l)}var Rc=i=>{let e=i.clone();e.scale(-1,1,1);let t=e.index.array;for(let n=0;n<t.length;n+=3){let s=t[n];t[n]=t[n+1],t[n+1]=s}return e.computeVertexNormals(),e};function qy(){let t=document.createElement("canvas"),n=document.createElement("canvas");t.width=4096,t.height=2048,n.width=4096/2,n.height=2048/2;let s=document.createElement("canvas");s.width=4096/2,s.height=2048/2;let r=s.getContext("2d");r.fillStyle="#585858",r.fillRect(0,0,4096/2,2048/2);let o=t.getContext("2d"),a=n.getContext("2d"),l=f=>(f-Pc)/Lc*4096,c=f=>(1-f)*2048;o.fillStyle=Wy,o.fillRect(0,0,4096,2048),a.fillStyle="#000",a.fillRect(0,0,4096,2048);for(let f of[1,-1]){let g=x=>c(f>0?x:1-x),S=(x,C)=>{o.fillStyle=C,o.beginPath(),o.moveTo(l(-18.2),g(0)),o.bezierCurveTo(l(-17.6),g(.09+x),l(-16.2),g(.125+x),l(-13),g(.13+x)),o.bezierCurveTo(l(-9),g(.134+x),l(-2),g(.13+x),l(5),g(.155+x)),o.bezierCurveTo(l(9),g(.185+x),l(11.5),g(.3+x),l(14.2),g(.5)),o.lineTo(l(19),g(.5)),o.lineTo(l(19),g(0)),o.closePath(),o.fill()};S(.022,Cc),S(.006,Ic),o.strokeStyle="rgba(20,30,50,.10)",o.lineWidth=2;for(let x=-15;x<17;x+=2.9)o.beginPath(),o.moveTo(l(x),g(0)),o.lineTo(l(x),g(.5)),o.stroke();o.strokeStyle="rgba(20,30,50,.55)",o.lineWidth=3;for(let x of[-13.4,12.6])o.beginPath(),o.roundRect(l(x),Math.min(g(.19),g(.355)),88,Math.abs(g(.355)-g(.19)),18),o.stroke();for(let x of[-1.9,-.7])o.beginPath(),o.roundRect(l(x),Math.min(g(.235),g(.33)),56,Math.abs(g(.33)-g(.235)),14),o.stroke();let m=0;for(let x=-11.7;x<10.3;x+=.533,m++){let C=l(x),T=g(.293),I=23,U=56;o.fillStyle="#c9ced8",o.beginPath(),o.roundRect(C-I/2-4,T-U/2-5,I+8,U+10,15),o.fill(),o.fillStyle="#0a101c",o.beginPath(),o.roundRect(C-I/2,T-U/2,I,U,11),o.fill();let L=Math.sin(m*12.9898+f*4.1)*43758.5453%1,F=Math.abs(L);F>.16&&(a.fillStyle=`rgba(255,${196+F*30|0},${120+F*50|0},${.45+F*.55})`,a.beginPath(),a.roundRect((C-I/2)/2,(T-U/2)/2,I/2,U/2,5),a.fill())}o.fillStyle="#070b14";let v=(x,C)=>{for(let T=-18.6;T<-13;T+=.02)if(-Math.cos(x*Math.PI*2)*qn(T,2)+qn(T,3)>=C)return T;return-13},_=(x,C)=>[l(x),g(.5-Math.acos(Math.min(1,(C-qn(x,3))/qn(x,2)))/(Math.PI*2))],w=[[],[],[]],y=16;for(let x=0;x<=y;x++){let C=ni(.4945,.372,x/y);w[0].push([l(v(C,ni(.66,.6,x/y))),g(C)])}for(let x=y;x>=0;x--){let C=ni(.4945,.417,x/y);w[0].push([l(v(C,ni(1.27,1.17,x/y))),g(C)])}let A=(x,C)=>C.forEach((T,I)=>{let U=C[(I+1)%C.length];for(let L=0;L<10;L++)x.push(_(ni(T[0],U[0],L/10),ni(T[1],U[1],L/10)))});A(w[1],[[-16.72,.59],[-15.92,.54],[-15.63,1.09],[-16.03,1.16]]),A(w[2],[[-15.79,.53],[-15.22,.51],[-15.04,.68],[-15.2,.99],[-15.5,1.08]]);for(let x of w){let C=(T,I)=>{T.beginPath(),x.forEach(U=>T.lineTo(U[0]*I,U[1]*I)),T.closePath()};o.lineJoin="round",C(o,1),o.strokeStyle="#a9b0bc",o.lineWidth=22,o.stroke(),o.strokeStyle="#4a5160",o.lineWidth=14,o.stroke(),o.strokeStyle=o.fillStyle="#070b14",o.lineWidth=9,o.stroke(),o.fill(),C(r,.5),r.fillStyle=r.strokeStyle="#0a0a0a",r.lineWidth=3,r.stroke(),r.fill(),C(a,.5),a.fillStyle="rgba(255,190,120,.10)",a.fill()}let M=-17.62,u=l(M);o.fillStyle="rgba(214,208,196,.20)",o.fillRect(0,0,u,2048),o.strokeStyle="rgba(30,38,54,.34)",o.lineWidth=2,o.beginPath(),o.moveTo(u,0),o.lineTo(u,2048),o.stroke(),o.strokeStyle="rgba(60,66,80,.28)",o.lineWidth=2;for(let x of[.12,.22,.33,.43])o.beginPath(),o.moveTo(l(-18.55),g(x)),o.lineTo(u,g(x)),o.stroke();o.strokeStyle="rgba(25,34,52,.30)",o.lineWidth=2;for(let[x,C,T,I]of[[-16.9,.17,74,60],[-15.9,.15,96,66],[-15.2,.235,60,44],[-14.4,.15,70,60],[-16.35,.27,40,40]])o.beginPath(),o.roundRect(l(x),g(C)-I/2,T,I,9),o.stroke();o.fillStyle="rgba(190,60,48,.85)",o.fillRect(l(-16.62),g(.238)-2,26,4),o.fillStyle="#0a101c",o.beginPath(),o.roundRect(l(-13.4)+34,g(.31)-24,20,48,9),o.fill(),o.fillStyle="rgba(40,48,64,.6)",o.fillRect(l(-13.4)+12,g(.262)-5,26,10),o.fillStyle="rgba(150,158,172,.9)",o.fillRect(l(-13.4)-4,g(.19)-5,96,10);for(let x=0;x<46;x++){let C=Math.sin(x*91.7+f)*.5+.5,T=Math.sin(x*37.3+f*2)*.5+.5;o.fillStyle=`rgba(70,66,58,${.012+T*.022})`,o.fillRect(l(-16+C*30),g(.17+T*.2),160+T*420,3+C*7)}o.save(),o.translate(l(f>0?-3.4:-11.4),g(.352)),o.textAlign="left",o.scale(-f,f),o.fillStyle=Ic,o.font='500 138px "Bodoni Moda", serif',o.textBaseline="middle",o.scale(1,.82*4096/Lc/(2048/12.7)*0+1.45),o.fillText("Deskliner",0,0),o.restore()}let h=new Xn(t),p=new Xn(n);h.colorSpace=p.colorSpace=sn,h.anisotropy=16,p.anisotropy=8;let d=new Xn(s);return d.anisotropy=8,{map:h,em:p,rm:d}}function Yy(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle=Ic,e.fillRect(0,0,1024,1024);for(let n of[0,1]){e.save(),n&&(e.translate(0,1024),e.scale(1,-1));let s=e.createLinearGradient(0,0,0,330);s.addColorStop(0,Pp),s.addColorStop(.75,Pp),s.addColorStop(1,"#1b4f8e"),e.fillStyle=s,e.beginPath(),e.moveTo(330,0),e.bezierCurveTo(560,90,800,190,1024,330),e.lineTo(1024,0),e.closePath(),e.fill(),e.restore()}let t=new Xn(i);return t.colorSpace=sn,t}function Zy(i,e,t){let{nv:n}=i.userData,s=i.attributes.position,r=i.attributes.normal,o=i.attributes.uv,a=i.index.array,l=new Map,c={p:[],n:[],t:[],id:[]},h=[],p=[];for(let m=0;m<a.length;m+=3){let v=Math.floor(m/6),_=Math.floor(v/n),w=v%n,y=Math.floor(_/e),A=Math.floor((w+(y%2?t>>1:0))/t),M=y*1e3+A;p[M]??=[0,0,0,0,0,0,0];for(let u=0;u<3;u++){let x=a[m+u],C=M*1e6+x,T=l.get(C);if(T===void 0){T=c.id.length,l.set(C,T),c.id.push(M);let I=p[M];for(let U=0;U<3;U++){let L=s.array[x*3+U],F=r.array[x*3+U];c.p.push(L),c.n.push(F),I[U]+=L,I[U+3]+=F}I[6]++,c.t.push(o.array[x*2],o.array[x*2+1])}h.push(T)}}let d=[],f=[];for(let m of c.id){let v=p[m],_=Math.hypot(v[3],v[4],v[5])||1;d.push(v[0]/v[6],v[1]/v[6],v[2]/v[6],2),f.push(v[3]/_,v[4]/_,v[5]/_)}let g=new Ht,S=(m,v)=>new st(m,v);return g.setAttribute("position",S(c.p,3)),g.setAttribute("normal",S(c.n,3)),g.setAttribute("uv",S(c.t,2)),g.setAttribute("aC",S(d,4)),g.setAttribute("aN",S(f,3)),g.setIndex(h),g}function Lp(){let i=new Rt,{map:e,em:t,rm:n}=qy(),s=H=>new _i({roughness:.34,metalness:0,clearcoat:.7,clearcoatRoughness:.12,...H}),r={body:s({map:e,roughness:1,roughnessMap:n,emissiveMap:t,emissive:16777215,emissiveIntensity:0}),white:s({color:"#dfe4ea"}),wing:s({color:"#aeb7c4",roughness:.42,clearcoat:.3}),navy:s({color:Ic}),gold:s({color:Cc,roughness:.3}),lip:new ln({color:"#d5dbe4",metalness:1,roughness:.16}),dark:new ln({color:"#10141c",metalness:.5,roughness:.5}),fan:new ln({color:"#59616e",metalness:.9,roughness:.32,side:Kt}),tyre:new ln({color:"#0c0d10",roughness:.9})},o=(H,Z,$=i)=>{let he=new We(H,Z);return he.castShadow=he.receiveShadow=!0,$.add(he),he},a=[],l=[],c=new Zt({glslVersion:_n,side:Kt,uniforms:{uHits:{value:null},uGlow:{value:1}},vertexShader:"out vec3 q; void main(){ q=position-normal*.10; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }",fragmentShader:"in vec3 q; out vec4 o; uniform vec4 uHits[8]; uniform float uGlow; float ln(float x,float w){ float f=abs(fract(x)-.5), e=fwidth(x)*1.2; return smoothstep(.5-w-e,.5-w+e,f); } void main(){ float a=0.; for(int i=0;i<8;i++) a=max(a,uHits[i].w*smoothstep(4.6,.2,distance(q,uHits[i].xyz))); float an=atan(q.x,q.y); float r=length(q.xy)<2.4&&abs(q.x)<2.3?max(ln(q.z*1.9,.10),ln(an*4.8,.05)):max(ln(q.x*1.25,.09),ln(q.z*1.1-q.x*.4,.05)); r=max(r,ln(q.z*.475,.05)*.0); vec3 c=vec3(.012,.016,.03)+vec3(1.,.60,.18)*(r*2.6+.10)*a*a*uGlow; o=vec4(c,1.); }"}),h=(H,Z,$,he)=>{let k=o(Zy(H,$,he),Z);k.frustumCulled=!1;let ee=new We(H,c);ee.visible=!1,i.add(ee),l.push(ee);let ue=new Ht,{nu:Te,nv:de}=H.userData,ce=[];ue.setAttribute("position",H.attributes.position);for(let ye=0;ye<Te;ye+=6)for(let Xe=0;Xe<de;Xe+=4){let ft=Math.min(Te,ye+6),re=Math.min(de,Xe+4),xe=ye*(de+1)+Xe,pe=ft*(de+1)+Xe,De=ft*(de+1)+re,Se=ye*(de+1)+re;ce.push(xe,pe,Se,pe,De,Se)}ue.setIndex(ce);let Qe=new We(ue,c);return Qe.visible=!1,i.add(Qe),a.push(Qe),k};h(Xy(),r.body,5,6);let p=(H,Z,$=0)=>{let he=Z*Math.PI*2;return new N(Math.sin(he)*(qn(H,1)+$),-Math.cos(he)*(qn(H,2)+$)+qn(H,3),H)},d=(H,Z,$,he)=>{let k=Z.clone().sub(H),ee=new Gt($,$,k.length(),10);return ee.applyQuaternion(new hn().setFromUnitVectors(new N(0,1,0),k.clone().normalize())),ee.translate(...H.clone().add(Z).multiplyScalar(.5).toArray()),o(ee,he)};for(let H of[1,-1]){let Z=he=>H>0?he:1-he;for(let[he,k]of[[-16.75,.235],[-16.45,.205]]){let ee=p(he,Z(k)),ue=p(he,Z(k),.13);d(ee,ue,.022,r.lip),d(ue,ue.clone().add(new N(0,0,-.26)),.018,r.lip)}let $=p(-15.7,Z(.225),.02);d($,p(-15.62,Z(.225),.16),.02,r.dark);{let he=(ee,ue)=>{for(let Te=-18.6;Te<-13;Te+=.02)if(-Math.cos(ee*Math.PI*2)*qn(Te,2)+qn(Te,3)>=ue)return Te;return-13},k=(ee,ue,Te)=>p(he(ee,ue),Z(ee),Te);d(k(.486,.6,.02),k(.462,.735,.03),.014,r.dark),d(k(.484,.715,.028),k(.405,.69,.028),.012,r.dark)}}for(let[H,Z,$,he]of[[-9.5,1,.34,.5],[3.2,1,.3,.45],[-11.2,-1,.3,.42]]){let k=new Gt(.02,.05,$,4);k.scale(.55,1,he/.1),k.translate(0,Z*(qn(H,2)+$/2-.03)+qn(H,3),H),Z<0&&k.rotateZ(0),o(k,r.white)}{let H=new ks(1,24,12);H.scale(.5,.3,1.5),H.translate(0,2,5.2),o(H,r.white)}let f=Math.tan(5.1*Math.PI/180),g=[{p:[0,-1.15,-5.6],c:8.2,t:.15,w:3},{p:[1.9,-1.1,-4.7],c:7.3,t:.145,w:3},{p:[6.4,-1.1+4.5*f,-2.35],c:4.15,t:.12,w:1.5},{p:[16.2,-1.1+14.3*f,2.9],c:1.75,t:.11,w:-.5},{p:[16.75,.3,3.25],c:1.55,t:.1,a:35},{p:[17.05,.85,3.6],c:1.3,t:.09,a:68},{p:[17.3,2.5,4.75],c:.55,t:.09,a:80}],S=Zr(g),m=Rc(S);h(S,r.wing,7,6),h(m,r.wing,7,6);let v=Zr(g.slice(4).map(H=>({...H,t:H.t*1.08})));o(v,r.navy),o(Rc(v),r.navy);let _=new ks(1,40,24);_.scale(1.95,.95,6.1),_.translate(0,-1.55,-.9),o(_,r.navy);for(let H of[1,-1])for(let[Z,$,he,k]of[[4.4,-1.18,1.6,1.7],[8,-.86,2.1,1.35],[11.3,-.56,3.1,1.05]]){let ee=new ks(1,14,10);ee.scale(.15,.2,k),ee.translate(Z*H,$,he),o(ee,r.wing)}let w=Zr([{p:[.3,1.35,13.4],c:3.5,t:.1},{p:[6.2,1.95,17],c:1.35,t:.09}]);h(w,r.wing,5,6),h(Rc(w),r.wing,5,6);let y=[{p:[0,1.5,9.4],c:7.6,t:.085,a:90},{p:[0,2.3,11.2],c:6,t:.09,a:90},{p:[0,8.1,15.75],c:2.25,t:.085,a:90}];r.fin=s({map:Yy()}),h(Zr(y),r.fin,6,6);let A=[],M=document.createElement("canvas");M.width=M.height=512;let u=M.getContext("2d");u.scale(512/24,512/24),u.fillStyle="#ffffff",u.fill(new Path2D(na));let x=new Xn(M);x.colorSpace=sn,x.anisotropy=8;for(let H of[1,-1]){let Z=new We(new tn(3.3,3.3),new _i({color:Cc,map:x,transparent:!0,depthWrite:!1,envMapIntensity:.6,roughness:.3,clearcoat:.7,polygonOffset:!0,polygonOffsetFactor:-2,emissive:Cc,emissiveMap:x,emissiveIntensity:.06}));if(H<0){let $=Z.geometry.attributes.uv;for(let he=0;he<$.count;he++)$.setX(he,1-$.getX(he))}Z.position.set(.235*H,4.75,15.35),Z.rotation.y=H*Math.PI/2,Z.rotation.order="YXZ",H<0&&(Z.scale.x=1),Z.rotation.x=0,Z.rotation.z=0,H<0&&(Z.scale.x=1),i.add(Z),Z.userData.mark=H,A.push(Z.material)}let C=[],T=[];for(let H of[1,-1]){let Z=new Rt;Z.position.set(5.75*H,-2.28,-5.1),i.add(Z);let $=(qe,Ze,Ke=56,O=0,xt=Math.PI*2)=>{let ot=new zs(qe.map(ve=>new ge(ve[1],ve[0])),Ke,O,xt);ot.rotateX(Math.PI/2);let gt=Ze.clone();return gt.side=Kt,o(ot,gt,Z)},he=$([[-.02,1],[-.1,1.06],[-.07,1.13],[.1,1.19],[.3,1.235]],r.lip),k=[0,1].map(qe=>{let Ze=new Rt;Ze.position.y=1.2,Z.add(Ze);for(let[Ke,O]of[[[[.3,1.235],[.8,1.29],[1.6,1.3],[2.5,1.2],[3.2,1.04],[3.3,.98]],r.navy],[[[3.3,.98],[3.2,.95],[2.4,1.12],[1.5,1.2],[.6,1.18],[.3,1.2]],r.dark]]){let xt=$(Ke,O,34,qe*Math.PI,Math.PI);Z.remove(xt),xt.position.y=-1.2,Ze.add(xt)}return Ze.userData.s=qe?-1:1,Ze}),ee=$([[.95,.99],[.5,.985],[.15,.97],[-.02,1]].reverse(),r.dark);ee.material.side=Kt;let ue=$([[2.4,.84],[3.2,.72],[3.9,.56],[4.15,.5]],r.lip),Te=$([[3.6,.34],[4.3,.26],[4.9,.02]],r.dark),de=new hs(.99,40);de.translate(0,0,0);let ce=o(de,r.dark,Z);ce.position.z=.98,ce.rotation.y=Math.PI,ce.material=r.dark.clone(),ce.material.side=Kt;let Qe=new Rt;Qe.position.z=.72,Z.add(Qe),C.push(Qe);for(let qe=0;qe<22;qe++){let Ze=Rh(6,2,(Ke,O)=>{let xt=.26+Ke*.7,ot=(O-.5)*ni(.2,.3,Ke)+Ke*.28,gt=ni(.1,.34,Ke);return[Math.cos(ot)*xt,Math.sin(ot)*xt,(O-.5)*-gt]});Ze.rotateZ(qe/22*Math.PI*2),o(Ze,r.fan,Qe).castShadow=!1}let ye=new Ao(.29,.52,32);ye.rotateX(-Math.PI/2),ye.translate(0,0,-.2),o(ye,r.dark,Qe);let Xe=new Gs(.15,.02,6,20,2.4);Xe.translate(0,0,-.22),o(Xe,r.white,Qe);let ft=new Rt;ft.visible=!1,Z.add(ft);let re=new ln({color:"#aeb8c8",metalness:.95,roughness:.28}),xe=new ln({color:"#e0a24a",metalness:1,roughness:.3}),pe=new Dn({color:new ut(3.4,1.35,.32)}),De=[],Se=(qe,Ze,Ke,O,xt,ot,gt)=>{let ve=new Rt;ve.position.z=qe,ve.userData={z:qe,to:ot,spin:gt},ft.add(ve);let Ot=new Gt(Ze*.52,Ze*.52,xt,36);Ot.rotateX(Math.PI/2),ve.add(new We(Ot,re));let at=new Gs(Ze,.022,8,60);ve.add(new We(at,xe));let nt=new Us(new Nn(Ze*.5,.022,xt*.9),O,Ke),P=new Nt,b=new hn,q=new hn;for(let me=0;me<Ke;me++){let le=me/Ke*Math.PI*2;b.setFromAxisAngle(new N(0,0,1),le),q.setFromAxisAngle(new N(1,0,0),.55),P.compose(new N(Math.cos(le)*Ze*.75,Math.sin(le)*Ze*.75,0),b.multiply(q),new N(1,1,1)),nt.setMatrixAt(me,P)}return nt.frustumCulled=!1,ve.add(nt),De.push(ve),ve};Se(1.15,.84,34,re,.13,-.55,1),Se(1.38,.78,38,re,.12,-.32,-1),Se(1.58,.72,42,xe,.11,-.12,1),Se(1.76,.66,44,re,.1,.06,-1),Se(1.92,.6,46,xe,.09,.22,1);{let qe=new Rt;qe.position.z=2.25,qe.userData={z:2.25,to:.52,spin:0},ft.add(qe),De.push(qe);let Ze=new Gt(.44,.44,.5,40,1,!0);Ze.rotateX(Math.PI/2),qe.add(new We(Ze,pe));for(let Ke of[-.26,.26]){let O=new Gs(.6,.045,10,60);O.translate(0,0,Ke),qe.add(new We(O,xe))}for(let Ke=0;Ke<14;Ke++){let O=Ke/14*Math.PI*2,xt=new Os(.062,.36,4,10);xt.rotateX(Math.PI/2),xt.translate(Math.cos(O)*.57,Math.sin(O)*.57,0),qe.add(new We(xt,Ke%2?re:xe))}}Se(2.62,.62,40,xe,.11,1,1),Se(2.82,.66,36,re,.11,1.24,-1),Se(3.02,.7,32,xe,.11,1.48,1);{let qe=new Gt(.13,.13,5.4,20);qe.rotateX(Math.PI/2),qe.translate(0,0,2.3),ft.add(new We(qe,re))}let rt=new We(new Gt(1.45,1.35,5.2,18).rotateX(Math.PI/2).translate(0,0,2.2),new Dn);rt.visible=!1,rt.userData.engine=T.length,Z.add(rt),T.push({E:Z,s:H,lip:he,inlet:ee,doors:k,cowl:ue,cone:Te,bm:ce,F:Qe,core:ft,stages:De,hot:pe,feel:rt});let Ge=Zr([{p:[5.75*H,-1.35,-4.4],c:4.6,t:.07,a:90},{p:[5.75*H,-.72,-2.6],c:3.6,t:.07,a:90}],4);o(Ge,r.navy)}let I=new Rt;i.add(I);let U=(H,Z,$,he,k)=>{let ee=new Rt;ee.position.set(H,k,Z);let ue=new Gt(.11,.11,k+4.15-$,14);ue.translate(0,-(k+4.15-$)/2,0),o(ue,r.lip,ee);let Te=new Rt;Te.position.y=-(k+4.15-$),ee.add(Te),ee.userData.wheel=Te,ee.userData.base=Te.position.y,ee.userData.at=[H,Z];{let de=new Gt(.078,.078,1.1,14);de.translate(0,.55,0),o(de,r.lip,Te).userData.still=1}ee.userData.r=$;for(let de of[1,-1]){let ce=new Gt($,$,he,30);ce.rotateZ(Math.PI/2),ce.translate(de*(.2+he/2),0,0),o(ce,r.tyre,Te);let Qe=new Gt($*.5,$*.5,he+.03,20);Qe.rotateZ(Math.PI/2),Qe.translate(de*(.2+he/2),0,0),o(Qe,r.lip,Te);for(let ye=0;ye<5;ye++){let Xe=new Gt($*.1,$*.1,he+.06,8);Xe.rotateZ(Math.PI/2),Xe.translate(de*(.2+he/2),Math.cos(ye*1.2566)*$*.31,Math.sin(ye*1.2566)*$*.31),o(Xe,r.dark,Te)}}return I.add(ee),ee},L=[U(3.79,.9,.58,.42,-1.2),U(-3.79,.9,.58,.42,-1.2),U(0,-12.1,.38,.24,-1.9)],F=H=>H<6.4?2.6-(H-1.9)*.178:1.8+(H-6.4)*.29,z=H=>-1.1+(H-1.9)*f,K=[],X=[],se=[];for(let H of[1,-1]){for(let[Z,$,he,k]of[[2.35,6.2,1.55,1.2],[6.75,12.3,1.15,.82]]){let ee=(Z+$)/2,ue=F(ee)-.85,Te=Zr([{p:[Z,z(Z)-.03,F(Z)-he*.72],c:he,t:.13},{p:[$,z($)-.03,F($)-k*.72],c:k,t:.13}],6),de=H>0?Te:Rc(Te);de.translate(-ee*H,-z(ee),-ue);let ce=new Rt;ce.position.set(ee*H,z(ee),ue),o(de,r.wing,ce),ce.userData={x:ee,y:z(ee),z:ue},i.add(ce),K.push(ce)}for(let Z of[5.1,7.6,9.4,11.2]){let $=new Rt,he=new Nn(1.6,.035,.82);he.translate(0,0,.41);let k=z(Z)+.2-(Z-5)*.012,ee=F(Z)-1.85+(Z-5)*.06;$.position.set(Z*H,k,ee),o(he,r.white,$),$.userData={x:Z,y:k},$.visible=!1,i.add($),X.push($)}}for(let H of[1,-1]){let Z=new Rt,$=new Nn(.4,.035,2.1);$.translate(-H*.2,0,0),Z.position.set(H*.42,-1.93,-12.3),o($,r.white,Z),i.add(Z),se.push({g:Z,s:H,k:2});let he=new Rt,k=new Nn(1.5,.05,1.7);k.translate(H*.75,0,0),he.position.set(H*.3,-2.32,.9),o(k,r.navy,he),i.add(he),se.push({g:he,s:H,k:H>0?0:1})}return{G:i,M:r,fans:C,gear:I,legs:L,LT:[[17.1,.6,3.5,3604346,0],[-17.1,.6,3.5,16726832,0],[17.35,2.5,5.2,16777215,1],[-17.35,2.5,5.2,16777215,1],[0,1.45,18.95,16777215,0],[0,2.15,-1,16724770,2],[0,-2.5,-.5,16724770,2],[2.2,-1.25,-5.2,16773848,3],[-2.2,-1.25,-5.2,16773848,3],[0,-2.35,-12.3,16773848,3]],touchable:a,frames:l,frameM:c,engines:T,marks:A,flaps:K,spoilers:X,doors:se}}var ia=i=>{let e=new ut(i);return[e.r,e.g,e.b]},Dc=[[0,"#10203c","#33486a","#7d7f90","#d9a27c","#ffb98a",1,1.6,200,.32,.62,1.16],[.12,"#14294b","#3d5679","#8f8f9c","#e2ae86","#ffbd8e",1.35,2.6,198,.16,.7,1.1],[.24,"#1d4478","#5578a4","#b3b0b6","#f0c49c","#ffc79a",2.2,6,190,.02,.86,1.03],[.33,"#1d4f98","#5b8cc4","#cdc6c6","#f8d8b0","#ffd2a4",3.4,12,38,0,1,1],[.45,"#1459b8","#4c96e0","#a6d0f2","#dfeef8","#fff0d8",4.2,32,30,0,1.15,.94],[.58,"#1c55aa","#5a94d8","#c6d0e8","#f6dcba","#ffe0b0",3.9,21,44,0,1.05,.96],[.68,"#274896","#7a7abe","#e6909e","#ffb67c","#ffb066",3.3,8,40,0,.86,1],[.75,"#1b2668","#5a4490","#d45c82","#ff8c4e","#ff8a45",2.2,2.6,36,.2,.62,1.12],[.777,"#121c50","#3a357a","#a04878","#de6e50","#ff8048",.8,1.2,35,.5,.6,1.2],[.8,"#0a1336","#1f275e","#503468","#824a62","#ff7a40",.28,.4,34,.7,.55,1.3],[.86,"#060d28","#0e1b48","#1b2756","#2c3764","#9fb4e6",.34,20,-14,1,.34,1.4],[1,"#050a1e","#0c1740","#18234e","#28325c","#9fb4e6",.3,21,-11,1,.33,1.45]].map(i=>({p:i[0],z:ia(i[1]),m:ia(i[2]),b:ia(i[3]),h:ia(i[4]),s:ia(i[5]),i:i[6],e:i[7],a:i[8],st:i[9],am:i[10],x:i[11]})),Jy=(i,e,t)=>Array.isArray(i)?i.map((n,s)=>n+(e[s]-n)*t):i+(e-i)*t;function Dp(i){let e=0;for(;e<Dc.length-2&&i>Dc[e+1].p;)e++;let t=Dc[e],n=Dc[e+1],s=Math.min(1,Math.max(0,(i-t.p)/(n.p-t.p)));s=s*s*(3-2*s);let r={};for(let o in t)r[o]=Jy(t[o],n[o],s);return r}var ys=`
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
  return c; }`;var Ch=`float N(vec3 p){ return clamp((texture(uN,p).r-.27)*2.05,0.,1.); }
float dens(vec3 p,bool fine){
  float h=(p.y-uB)/(uT-uB); if(h<=0.||h>=1.) return 0.;
  vec3 q=vec3(p.x+uOff.x,p.y,p.z+uOff.y);
  float big=N(q*vec3(.00021,.0003,.00021)+.37), b=N(q*vec3(.00085,.00115,.00085));
  float top=mix(.42,1.,smoothstep(.25,.8,big)), pr=smoothstep(0.,.1,h)*smoothstep(top,top*.45,h);
  float d=b*.62+big*.38; d=(d-(1.-uCov*pr))/max(uCov*pr,.001); if(d<=0.) return 0.;
  if(fine){ float e=N(q*.0043+vec3(0.,uFrame*0.,0.)),f=N(q*.0161); d-=((1.-e)*.34+(1.-f)*.13)*(1.-d*.7); }
  return clamp(d*2.2,0.,1.); }
`,Np="out vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Ph=`
uniform mat4 uInvP,uCamW; uniform vec3 uCam; uniform float uNear,uFar;
vec3 dirAt(vec2 v){ vec4 q=uInvP*vec4(v*2.-1.,1.,1.); return normalize((uCamW*vec4(q.xyz/q.w,0.)).xyz); }
float viewZ(float d){ return (uNear*uFar)/(uFar-d*(uFar-uNear)); }
float cosv(vec2 v){ vec4 q=uInvP*vec4(v*2.-1.,1.,1.); return -normalize(q.xyz/q.w).z; }
`,Fp=`precision highp float; precision highp sampler3D;
in vec2 v; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler3D uN; uniform sampler2D uDepth; uniform float uB,uT,uCov,uSig,uFrame,uAmb,uCity; uniform vec2 uOff; uniform vec3 uPlane; uniform int uSteps; uniform vec4 uFl; uniform vec2 uRes;
${ys}${Ph}
${Ch}float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(12.566*k*sqrt(k)); }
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
      if(uFl.w>.001){ float fd=length(p-uFl.xyz); s+=vec3(.72,.84,1.35)*uFl.w*(exp(-fd*.0105)*9.+exp(-fd*.0026)*1.1); } float k=exp(-x*uSig*st); L+=T*(1.-k)*s; wd+=T*(1.-k)*t; ws+=T*(1.-k); T*=k;
    } else st*=1.4;
    t+=st; }
  float al=1.-T; if(ws<.0005) return; float dist=wd/ws; vec3 col=L/max(al,1e-4);
  float fg=1.-exp(-pow(dist/7800.,1.5)); col=mix(col,skyc(d,0.),fg); al*=1.-smoothstep(9500.,15500.,dist);
  o0=vec4(col*al,al); o1=vec4(dist); }`,Up=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uCur,uDist,uHist; uniform mat4 uPrevVP; uniform vec2 uDOff,uRes; uniform float uKeep;
${Ph}
void main(){ vec4 c=vec4(0.); float dist=texture(uDist,v).r; vec2 e=1./uRes; vec4 lo=vec4(1e3),hi=vec4(-1e3); float dm=dist;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){ vec4 q=texture(uCur,v+vec2(x,y)*e); lo=min(lo,q); hi=max(hi,q); c+=q*(x==0?2.:1.)*(y==0?2.:1.)/16.; dm=min(dm,texture(uDist,v+vec2(x,y)*e).r); }
  vec3 w=uCam+dirAt(v)*dm; w.xz+=uDOff; vec4 q=uPrevVP*vec4(w,1.); vec2 u=q.xy/q.w*.5+.5;
  float k=(q.w<=0.||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))?0.:uKeep;
  vec4 m=(hi-lo)*.35; vec4 h=clamp(texture(uHist,u),lo-m,hi+m); o=mix(c,h,k); }`,Op=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uScene,uDepth,uCloud; uniform vec2 uCRes; uniform float uFog;
${ys}${Ph}
void main(){ vec3 c=texture(uScene,v).rgb; float z=texture(uDepth,v).r, lz=viewZ(z);
  if(z<1.){ float ds=lz/cosv(v); vec3 d=dirAt(v); c=mix(c,skyc(vec3(d.x,abs(d.y)*.3+.004,d.z),0.),(1.-exp(-pow(ds*uFog,1.25)))); }
  vec2 g=v*uCRes-.5,f=fract(g),b=(floor(g)+.5)/uCRes; vec4 s=vec4(0.); float ws=0.;
  for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1),u=b+k/uCRes; float w=mix(1.-f.x,f.x,k.x)*mix(1.-f.y,f.y,k.y)+1e-4; float q=viewZ(texture(uDepth,u).r); w/=1e-3+min(abs(q-lz)/max(lz,1.),1.); s+=texture(uCloud,u)*w; ws+=w; }
  s/=ws; o=vec4(c*(1.-s.a)+s.rgb,1.); }`,Bp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0; uniform vec2 uE; uniform float uFirst;
vec3 S(vec2 d){ vec3 c=min(texture(uT0,v+d*uE).rgb,vec3(40.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-1.05)/max(l,1e-4); c/=1.+l*.04; } return c; }
void main(){ o=vec4(S(vec2(0.))*.25+(S(vec2(-1.,-1.))+S(vec2(1.,-1.))+S(vec2(-1.,1.))+S(vec2(1.,1.)))*.125+(S(vec2(-2.,0.))+S(vec2(2.,0.))+S(vec2(0.,2.))+S(vec2(0.,-2.)))*.0625,1.); }`,zp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0,uT1; uniform vec2 uE; uniform float uMix;
void main(){ vec3 s=texture(uT0,v).rgb*4.; for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; s+=texture(uT0,v+k*uE).rgb; } for(int i=0;i<4;i++){ vec2 k=i<2?vec2(float(i)*2.-1.,0.):vec2(0.,float(i)*2.-5.); s+=texture(uT0,v+k*uE).rgb*2.; } o=vec4(texture(uT1,v).rgb+s/16.*uMix,1.); }`,Hp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0,uBloom; uniform float uExp,uTime,uRush,uIn; uniform vec4 uAir; uniform vec3 uAirC; uniform sampler2D uNz; uniform vec3 uShade,uRays; uniform vec3 uRayC; uniform vec2 uRes;
vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04; c-=of; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float d=.24,n=1.-d*d/(p+d-.76); c*=n/p; float g=1.-1./(.15*(p-n)+1.); return mix(c,vec3(n),g); }
vec3 h33(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); a+=dot(a,a.yxz+33.33); return fract((a.xxy+a.yzz)*a.zyx); }
vec3 drop(vec2 u,float n,float amt){ vec2 g=u*n+vec2(0.,uTime*.012*n), id=floor(g); vec3 r=h33(id+n); float life=fract(uTime*(.10+r.z*.16)+r.x*7.); vec2 c=.5+(r.xy-.5)*.5; c.y-=life*life*.24; vec2 d=(fract(g)-c)*vec2(1.,.82); float rad=.05+.20*r.z*r.z, on=step(1.-amt*.5,r.y)*smoothstep(1.,.8,life)*smoothstep(0.,.05,life); float m=smoothstep(rad,rad*.72,length(d))*on; return vec3(-d/rad*m,m); }
void main(){ vec2 q=v-.5; float r=dot(q,q); vec2 k=q*r*uRush, v0=v; float as=uRes.x/max(uRes.y,1.), dm=0.; vec3 d3=vec3(0.); if(uAir.y>.01){ d3=drop(v*vec2(as,1.),6.,uAir.y*.8)+drop(v*vec2(as,1.)+3.7,13.,uAir.y*.55)*.7; v0+=d3.xy*vec2(.05,.07); dm=min(d3.z,1.); } vec3 c=vec3(texture(uT0,v0+k).r,texture(uT0,v0).g,texture(uT0,v0-k).b); c*=1.-dm*.09; c+=uAirC*dm*.35*smoothstep(.2,.9,d3.y);
  if(uAir.x+uAir.z>.003){ vec2 w=q*vec2(as,1.); float l=length(w), a=atan(w.y,w.x)/6.28318; float n=textureLod(uNz,vec2(a*2.,log(l+.02)*.22-uTime*.55),0.).r*.62+textureLod(uNz,vec2(a*5.+.3,log(l+.02)*.5-uTime*1.15),0.).r*.38; float ws=smoothstep(.40,.86,n)*smoothstep(.02,.42,l)*uAir.x; c=mix(c,uAirC,clamp(ws*.85+uAir.z,0.,.94)); }
  c+=texture(uBloom,v).rgb*.11; if(uRays.z>.001){ vec2 st=(uRays.xy-v)/22.; vec2 p=v+st*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float a=0.,w=1.; for(int i=0;i<22;i++){ vec3 q=texture(uBloom,p).rgb; a+=min(max(q.r,max(q.g,q.b)),3.)*w; w*=.94; p+=st; } c+=uRayC*a/22.*uRays.z; } c*=uExp*uIn; c*=1.-r*.62; float sd=max(smoothstep(.62,0.,v.x)*uShade.x,max(smoothstep(.45,1.,v.x)*uShade.y,smoothstep(.60,.30,v.y)*uShade.z)); c*=mix(vec3(1.),vec3(.10,.17,.33),sd); c=neutral(c); c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
  float n=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453)-.5; o=vec4(c+n*.016,1.); }`;var $y=`
precision highp sampler3D;
uniform mat4 uShipI; uniform vec3 uLA[3],uLB[3],uLO[3]; uniform float uLF,uLG,uCab; uniform float uRT,uB,uT,uCov,uSig,uLowG,uFrame,uAmbT; uniform vec2 uOff; uniform sampler3D uN;
${ys}${Ch}
float capZ(vec3 ro,vec3 rd,vec3 c,float a,float b,float r){ ro-=c; float A=dot(rd.xy,rd.xy),B=dot(ro.xy,rd.xy),C=dot(ro.xy,ro.xy)-r*r,h=B*B-A*C; if(h<0.||A<1e-5) return -1.; float t=(-B-sqrt(h))/A,z=ro.z+rd.z*t; return (t>.02&&z>a&&z<b)?t:-1.; }
vec3 traceW(vec3 P,vec3 R,vec3 Ng){
  vec3 ro=(uShipI*vec4(P,1.)).xyz+mat3(uShipI)*Ng*.03, rd=mat3(uShipI)*R; float t=1e9; vec3 n=vec3(0.),al=vec3(0.);
  float h=capZ(ro,rd,vec3(0.),-15.2,10.,2.02); if(h>0.){ t=h; vec3 q=ro+rd*h; n=vec3(q.xy/2.02,0.); al=q.y<-1.1?uLB[0]:vec3(.80,.82,.85); if(abs(q.y-.62)<.17&&fract(q.z/.533)<.42) al=vec3(.03); }
  for(int i=0;i<2;i++){ float s=i==0?1.:-1.; float e=capZ(ro,rd,vec3(5.75*s,-2.28,-5.1),.0,3.2,1.28); if(e>0.&&e<t){ t=e; vec3 q=ro+rd*e-vec3(5.75*s,-2.28,0.); n=vec3(q.xy/1.28,0.); al=uLB[0]; }
    vec3 pn=vec3(-.089*s,1.,0.); float dn=dot(pn,rd); if(abs(dn)>1e-4){ float w=(-1.1-dot(pn,ro))/dn; vec3 q=ro+rd*w; float x=q.x*s; if(w>.35&&w<t&&x>1.9&&x<16.3){ float le=x<6.4?-4.7+(x-1.9)*.522:-2.35+(x-6.4)*.536, te=x<6.4?2.6-(x-1.9)*.18:1.8+(x-6.4)*.29; if(q.z>le&&q.z<te){ t=w; n=dn>0.?-pn:pn; al=vec3(.42,.47,.54); } } } }
  if(t<1e8){ vec3 nw=normalize(transpose(mat3(uShipI))*n); vec3 amb=mix(uHor*.35+uMid*.1,uMid*.7+uZen*.5,nw.y*.5+.5)*uAmbT; return al*(amb+uSunC*uSunI*max(dot(nw,uSun),0.)*.42); }
  vec3 c; float wet=0.; vec3 d=R,o=P;
  if(R.y<-.004&&uLowG>.5){ float g=-P.y/R.y; o=P+R*g; d=vec3(R.x,-R.y,R.z); wet=1.; }
  c=skyc(normalize(d),0.);
  float a=(uB-o.y)/d.y,b=(uT-o.y)/d.y,t0=max(min(a,b),0.),t1=min(max(a,b),6000.);
  if(t1>t0&&t0<6000.){ float T=1.,st=(t1-t0)/18.; st=min(st,150.); vec3 L=vec3(0.); float x=t0+st*.5; for(int i=0;i<18;i++){ vec3 p=o+d*x; float k=dens(p,false); if(k>.01){ float sh=dens(p+uSun*60.,false); vec3 s=uSunC*uSunI*exp(-sh*2.6)*.62+mix(mix(uHor,uMid,.45)*.6,mix(uZen,uMid,.6)*1.1,smoothstep(uB,uT,p.y))*uAmbT; float e=exp(-k*uSig*st); L+=T*(1.-e)*s; T*=e; } x+=st; if(T<.05) break; } float fg=exp(-t0/5200.); c=mix(c,c*T+L,fg); }
  if(wet>.5){ float F=.05+.6*pow(1.-max(-R.y,0.),4.); c=c*F+vec3(.012,.013,.016)*uAmbT; }
  return c; }
`;function Ih(i,e,t){i.envMapIntensity=t>.5?0:i.envMapIntensity??1,"clearcoat"in i&&t<.5&&(i.clearcoat=0),i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+$y).replace("#include <color_fragment>",`#include <color_fragment>
    vec3 lvP=(uShipI*vec4(cameraPosition-transpose(mat3(viewMatrix))*vViewPosition,1.)).xyz; float lvE=0.;
    { vec3 d0=diffuseColor.rgb; float m0=1.-smoothstep(.022,.085,distance(d0,uLO[0])), m1=1.-smoothstep(.10,.22,distance(d0,uLO[1])), m2=1.-smoothstep(.14,.40,distance(d0,uLO[2])); m0*=smoothstep(.055,.10,d0.b); m1*=1.-m0; float zf=uLF+sin(lvP.y*2.6+lvP.x*1.7)*.35+sin(lvP.y*7.1)*.12, k=smoothstep(zf-.10,zf+.10,lvP.z); vec3 a=d0+(uLA[0]-uLO[0])*m0+(uLA[1]-uLO[1])*m1+(uLA[2]-uLO[2])*m2, b=d0+(uLB[0]-uLO[0])*m0+(uLB[1]-uLO[1])*m1+(uLB[2]-uLO[2])*m2; diffuseColor.rgb=max(mix(a,b,k),0.); float e=lvP.z-zf; lvE=(exp(-e*e*14.)*2.6+exp(-max(e,0.)*1.1)*step(0.,e)*.35)*uLG; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    totalEmissiveRadiance*=smoothstep(uCab+.3,uCab-.3,lvP.z)*(1.+5.*exp(-pow((lvP.z-uCab+1.)*.55,2.))); totalEmissiveRadiance+=mix(uLB[2],vec3(1.,.9,.75),.35)*lvE;`).replace("#include <opaque_fragment>",`
    if(uRT>.5){ mat3 Vt=transpose(mat3(viewMatrix)); vec3 Nw=normalize(Vt*normal),Pw=cameraPosition-Vt*vViewPosition,Vw=normalize(cameraPosition-Pw); float nv=max(dot(Nw,Vw),0.); vec3 Rw=reflect(-Vw,Nw); float f0v=${t>.5?t.toFixed(3):`mix(.13,${t.toFixed(3)},smoothstep(.06,.2,roughnessFactor))`}; float F=f0v+(1.-f0v)*pow(1.-nv,5.)*.92; vec3 tr=traceW(Pw,Rw,Nw); float sp=max(dot(Rw,uSun),0.); tr+=uSunC*min(uSunI,3.)*(pow(sp,900.)*5.+pow(sp,90.)*.25); outgoingLight=mix(outgoingLight,tr${t>.5?"*vec3(.93,.95,1.)":""},F); }
    #include <opaque_fragment>`)};let n=i.onBeforeCompile;return i.onBeforeCompile=s=>{n(s),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uFlex; uniform vec4 uHits[8]; attribute vec4 aC; attribute vec3 aN; float gA=0.,gR=0.; vec3 gX=vec3(0.,1.,0.);
vec3 turn(vec3 v){ float a=gA*(gR-.5)*1.5, c=cos(a), s=sin(a); return v*c+cross(gX,v)*s+gX*dot(gX,v)*(1.-c); }`).replace("#include <beginnormal_vertex>",`if(aC.w>1.5){ for(int i=0;i<8;i++) gA=max(gA,uHits[i].w*smoothstep(3.3,.25,distance(aC.xyz,uHits[i].xyz))); gR=fract(sin(dot(aC.xyz,vec3(12.9,78.2,37.7)))*4375.85); gX=normalize(cross(aN,vec3(.31,.27,.91))+1e-4); }
#include <beginnormal_vertex>
objectNormal=turn(objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
if(gA>0.){ transformed=aC.xyz+turn(position-aC.xyz)*(1.-.14*gA)+aN*gA*(.35+gR*.95); }
{ float fx=max(abs(position.x)-2.,0.)/15.; if(position.z<9.) transformed.y+=uFlex*fx*fx; }`)},i.customProgramCacheKey=()=>"traced"+t,i}var sa=(i,e,t,n=xi,s=0,r=0)=>{let o=new n,a=i/2,l=e/2;return o.moveTo(s-a+t,r-l),o.lineTo(s+a-t,r-l),o.absarc(s+a-t,r-l+t,t,-Math.PI/2,0),o.lineTo(s+a,r+l-t),o.absarc(s+a-t,r+l-t,t,0,Math.PI/2),o.lineTo(s-a+t,r+l),o.absarc(s-a+t,r+l-t,t,Math.PI/2,Math.PI),o.lineTo(s-a,r-l+t),o.absarc(s-a+t,r-l+t,t,Math.PI,Math.PI*1.5),o},Sn=(i,e,t,n,s,r,o=5)=>{let a=new ji(sa(i-s*2,e-s*2,Math.max(.001,n-s)),{depth:Math.max(.001,t-s*2),bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:o,curveSegments:18});return a.translate(0,0,-Math.max(.001,t-s*2)/2),new We(a,r)},cn={c:new N(4.1,-1.72,-.6),yaw:-.34,tilt:-.12,w:5.6,h:3.5},$s=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Xn(n);return s.colorSpace=sn,s.anisotropy=8,s};function Ky(i,e){let t=new Rt,n=new ln({color:"#59616f",metalness:.92,roughness:.36,envMapIntensity:1.15}),s=new ln({color:"#d3d9e4",metalness:1,roughness:.2}),r=new _i({color:"#04060a",roughness:.12,clearcoat:1,clearcoatRoughness:.04}),o=e({color:"#0d1016",roughness:.58}),a=e({color:"#262c37",roughness:.7});t.position.copy(cn.c),t.rotation.set(0,cn.yaw,0,"YXZ");let l=new Rt;l.rotation.x=cn.tilt,t.add(l);let c=cn.w+.2,h=cn.h+.3,p=-.05,d=Sn(c,h,.1,.2,.045,n,8);d.position.set(0,p,-.055),l.add(d);let f=Sn(c+.012,h+.012,.022,.205,.01,s,4);f.position.set(0,p,-.004),l.add(f);let g=Sn(c-.035,h-.035,.016,.185,.007,r,4);g.position.set(0,p,.006),l.add(g);let S=new We(new tn(cn.w,cn.h),new Dn({map:i}));S.position.z=.018,l.add(S);let m=new We(new hs(.022,16),new ln({color:"#1b2740",roughness:.1,metalness:.4}));m.position.set(0,cn.h/2+.05,.02),l.add(m);let v=new We(new tn(.62,.1),new Dn({transparent:!0,depthWrite:!1,map:$s(372,60,($,he,k)=>{$.fillStyle="#7f8899",$.font='400 46px "Bodoni Moda", serif',$.textAlign="center",$.textBaseline="middle",$.fillText("Deskliner",he/2,k/2+3)})}));v.position.set(0,-cn.h/2-.1,.02),l.add(v);let _=-cn.h/2-.32,w=new We(new Gt(.075,.075,c*.78,24),n);w.rotation.z=Math.PI/2,w.position.set(0,_+.07,.02),t.add(w);let y=3.75,A=new Rt;A.position.set(0,_,y/2+.06),A.rotation.x=-Math.PI/2,t.add(A);let M=Sn(c,y,.17,.22,.06,n,8);M.position.z=-.085,A.add(M);let u=Sn(c+.01,y+.01,.02,.225,.009,s,3);u.position.z=-.03,A.add(u);let x=Sn(c-.62,1.86,.012,.09,.004,a,2);x.position.set(0,.66,0),A.add(x);let C=(c-.74)/14.6,T=[["esc","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","del:1.6"],["`","1","2","3","4","5","6","7","8","9","0","-","=","back:1.6"],["tab:1.5","Q","W","E","R","T","Y","U","I","O","P","[","]","\\:1.1"],["caps:1.8","A","S","D","F","G","H","J","K","L",";","'","enter:1.8"],["shift:2.3","Z","X","C","V","B","N","M",",",".","/","shift:2.3"],["ctrl:1.2","fn","win","alt:1.2"," :5.4","alt:1.2","ctrl","<","^",">:1.6"]],I=340,U=c-.62,L=1.86,F=[],z=[.2,.315,.315,.315,.315,.315],K=L/2-.06;T.forEach(($,he)=>{let k=z[he],ee=-14.6*C/2;$.forEach(ue=>{let[Te,de]=ue.length>1&&ue.includes(":")?[ue.slice(0,ue.lastIndexOf(":")),+ue.slice(ue.lastIndexOf(":")+1)]:[ue,1],ce=de*C;F.push([ee+ce/2,K-k/2,ce-.035,k-.035,Te]),ee+=ce}),K-=k});let X=new Rt;X.position.set(0,.66,0),A.add(X);for(let[$,he,k,ee]of F){let ue=Sn(k,ee,.045,.035,.012,o,2);ue.position.set($,he,.022),X.add(ue)}let se=new We(new tn(U,L),new Dn({transparent:!0,depthWrite:!1,opacity:.92,map:$s(Math.round(U*I),Math.round(L*I),($,he,k)=>{$.fillStyle="#dfe7f5",$.textAlign="center",$.textBaseline="middle";for(let[ee,ue,Te,de,ce]of F)$.font=`500 ${ce.length>1?25:40}px Geist, sans-serif`,$.fillText(ce==="win"?"\u229E":ce,(ee+U/2)*I,(L/2-ue)*I)})}));se.position.set(0,.66,.0475),A.add(se);let Q=Sn(2.16,1.26,.012,.1,.005,s,3);Q.position.set(0,-1.06,-.002),A.add(Q);let H=Sn(2.14,1.24,.014,.095,.005,new ln({color:"#4c5462",metalness:.55,roughness:.3}),3);H.position.set(0,-1.06,0),A.add(H);let Z=$s(64,512,($,he,k)=>{$.fillStyle="#0a0d13";for(let ee=0;ee<8;ee++)for(let ue=0;ue<64;ue++)$.beginPath(),$.arc(4+ee*8,4+ue*8,2.1,0,7),$.fill()});for(let $ of[1,-1]){let he=new We(new tn(.2,1.7),new Dn({map:Z,transparent:!0,depthWrite:!1}));he.position.set($*(c/2-.17),.66,.003),A.add(he)}return{L:t,scr:S}}function kp(i){let e=new Rt,t=ce=>new ln({roughness:.8,envMapIntensity:.55,...ce}),n=$s(8,256,(ce,Qe,ye)=>{let Xe=ce.createLinearGradient(0,0,0,ye);Xe.addColorStop(0,"#b9bfca"),Xe.addColorStop(.3,"#ffffff"),Xe.addColorStop(.72,"#f2f3f6"),Xe.addColorStop(1,"#8b93a4"),ce.fillStyle=Xe,ce.fillRect(0,0,Qe,ye)}),s=t({color:"#d9dce2",map:n}),r=t({color:"#f1f3f6",roughness:.5}),o=t({color:"#7f899b"}),a=$s(256,256,(ce,Qe,ye)=>{ce.fillStyle="#ffffff",ce.fillRect(0,0,Qe,ye);for(let Xe=0;Xe<9e3;Xe++)ce.fillStyle=`rgba(0,0,0,${Math.random()*.16})`,ce.fillRect(Math.random()*Qe,Math.random()*ye,2,1)});a.wrapS=a.wrapT=li,a.repeat.set(.5,.5);let l=t({color:"#1a2947",roughness:.95,map:a}),c=t({color:"#d89a3c",roughness:.6}),h=t({color:"#cdd2da",roughness:.42}),p=-6,d=3,f=4.3,g=1.32,S=[-10.6,-5.3,0,5.3,10.6,15.9],m=new xi;m.moveTo(-16,-3.4),m.lineTo(22,-3.4),m.lineTo(22,5.2),m.lineTo(-16,5.2),m.closePath();for(let ce of S)m.holes.push(sa(d,f,g,Ni,ce,0));let v=new ji(m,{depth:.3,bevelEnabled:!1,curveSegments:24});{let ce=v.attributes.uv,Qe=v.attributes.position;for(let ye=0;ye<ce.count;ye++)ce.setXY(ye,.5,(Qe.getY(ye)+3.4)/8.6)}let _=new We(v,s);_.position.z=p-.3,e.add(_);for(let ce of S){let Qe=[[0,.62,0],[.1,.52,.1],[.16,.38,.13],[.12,.2,.1],[-.02,.04,0],[-.2,-.06,-.02],[-.34,-.1,0]],ye=72,Xe=[],ft=[],re=sa(d,f,g).getSpacedPoints(ye).slice(0,ye);Qe.forEach(([Ze,Ke])=>{for(let O=0;O<ye;O++){let xt=re[O],ot=re[(O+1)%ye],gt=re[(O+ye-1)%ye],ve=new ge(ot.x-gt.x,ot.y-gt.y).normalize();Xe.push(xt.x+ve.y*Ke,xt.y-ve.x*Ke,Ze)}});for(let Ze=0;Ze<Qe.length-1;Ze++)for(let Ke=0;Ke<ye;Ke++){let O=Ze*ye+Ke,xt=Ze*ye+(Ke+1)%ye;ft.push(O,O+ye,xt,xt,O+ye,xt+ye)}let xe=new Ht;xe.setAttribute("position",new st(Xe,3)),xe.setIndex(ft),xe.computeVertexNormals();let pe=new We(xe,r);pe.material.side=Kt,pe.position.set(ce,0,p),e.add(pe);let De=sa(d-.2,f-.2,g-.1);De.holes.push(sa(d-.32,f-.32,g-.16,Ni));let Se=new We(new Hs(De,24),t({color:"#2a3140"}));Se.position.set(ce,0,p-.33),e.add(Se);let rt=ce===5.3?.35:ce===10.6?1.6:.12,Ge=Sn(d-.1,rt+.5,.05,.1,.02,r);Ge.position.set(ce,f/2-rt/2+.2,p-.27),e.add(Ge);let qe=Sn(.7,.1,.1,.05,.03,r);qe.position.set(ce,f/2-rt,p-.2),e.add(qe)}for(let ce of[-7.95,-2.65,2.65,7.95,13.25]){let Qe=new We(new tn(.03,8.6),t({color:"#9aa1ae"}));Qe.position.set(ce,.9,p+.004),e.add(Qe)}let w=new We(new tn(38,8),o);w.position.set(3,-7.4,p),e.add(w);let y=Sn(38,.34,.5,.16,.1,r);y.position.set(3,-3.45,p+.15),e.add(y);let A=new We(new Gt(6,6,38,24,1,!0,Math.PI/2,Math.PI/2),t({color:"#c4c9d3",side:Kt}));A.rotation.z=Math.PI/2,A.position.set(3,5.2,p+6),e.add(A);let M=new We(new tn(38,.3),new Dn({color:new ut(1.5,1.05,.62)}));M.position.set(3,5.3,p+.1),e.add(M);let u=new Rt;u.position.set(10.6,-2.6,-.2),u.rotation.y=-Math.PI/2+.12;let x=Sn(5.6,9.6,1.1,.9,.42,l,10);x.rotation.x=-.13,u.add(x);let C=Sn(4.6,2,1.3,.8,.5,l,10);C.position.set(0,4.7,-.35),u.add(C);let T=Sn(3.6,1.5,.1,.16,.04,t({color:"#eef0f3",roughness:.9}));T.position.set(0,4.75,.36),u.add(T);let I=new We(new tn(.8,.8),new ln({transparent:!0,depthWrite:!1,map:$s(256,256,ce=>{ce.scale(256/24,256/24),ce.fillStyle="#d89a3c",ce.fill(new Path2D(na))})}));I.position.set(0,4.75,.42),u.add(I);let U=Sn(5,.06,1.2,.03,.02,c);U.position.set(0,3.2,.1),u.add(U);let L=Sn(4.6,2.4,.3,.3,.12,t({color:"#22335a",map:a,roughness:.95}));L.position.set(0,-2.9,.9),u.add(L),e.add(u);let F=Sn(9.6,5.6,.24,.55,.1,h,8);F.rotation.x=-Math.PI/2,F.rotation.z=-.05,F.position.set(5,-4.03,-.2),e.add(F);let z=Sn(9.1,5.1,.02,.4,.008,t({color:"#b8bec9",roughness:.5}));z.rotation.copy(F.rotation),z.position.set(5,-3.905,-.2),e.add(z);let{L:K,scr:X}=Ky(i,t);e.add(K);let se=new We(new tn(8.2,6),new Dn({transparent:!0,depthWrite:!1,map:$s(256,188,(ce,Qe,ye)=>{ce.filter="blur(16px)",ce.fillStyle="rgba(8,10,20,.8)",ce.fillRect(46,40,Qe-92,ye-80)})}));se.rotation.set(-Math.PI/2,0,cn.yaw,"YXZ"),se.rotation.set(-Math.PI/2,0,cn.yaw),se.position.set(cn.c.x-.62,-3.885,cn.c.z+1.85),e.add(se);let Q=[[.3,0],[.33,.02],[.4,.7],[.44,1],[.455,1.02],[.44,1.035],[.42,1]].map(ce=>new ge(...ce)),H=new We(new zs(Q,40),r);H.position.set(8.5,-3.9,1.1),e.add(H);let Z=new We(new hs(.41,32),t({color:"#2a160c",roughness:.15}));Z.rotation.x=-Math.PI/2,Z.position.set(8.5,-3,1.1),e.add(Z);let $=new We(new Gt(.415,.372,.34,40,1,!0),l);$.position.set(8.5,-3.38,1.1),e.add($);let he=new Qi("#ffd9a8",60,40,1.7);he.position.set(2,6.5,5);let k=new Qi("#a8c8ff",6,7,1.6);k.position.set(3.75,-2.2,1);let ee=new Qi("#dfe9ff",26,16,1.6);ee.position.set(1,.5,-4.2);let ue=new Rt;ue.add(he,k,ee);let Te=ue.children.map(ce=>ce.intensity),de=ce=>ue.children.forEach((Qe,ye)=>{Qe.intensity=Te[ye]*ce});return de(0),e.visible=!1,{G:e,scr:X,win:ee,lamps:ue,light:de}}function Gp(i,e){let t=Math.tan(i*Math.PI/360),n=e<1,s=Math.max(cn.h/(2*t)/.56,cn.w/(2*t*e)/(n?.9:.5)),r=new Vn(cn.tilt,cn.yaw,0,"YXZ"),o=new N(0,0,1).applyEuler(r);return{pos:cn.c.clone().addScaledVector(o,s),q:new hn().setFromEuler(r)}}var Nc=-15600,Ft=(()=>{let i=91;return()=>(i=i*16807%2147483647)/2147483647})();function Dh(i){let e=new Zt({glslVersion:_n,uniforms:i,side:wn,depthWrite:!1,depthTest:!1,vertexShader:"out vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position*100.,1.)).xyww; }",fragmentShader:`in vec3 d; out vec4 o; uniform float uFull,uTime,uHill; uniform vec3 uBelow; uniform sampler2D uNz; ${ys} void main(){ vec3 n=normalize(d); vec3 c=skyc(n,uFull);
      if(uFull>.5&&n.y>.015){ vec2 u=n.xz/(n.y+.09); float a=texture(uNz,u*vec2(.055,.016)+uTime*.00025).r, b=texture(uNz,u*vec2(.21,.045)-uTime*.0002).r, f=texture(uNz,u*vec2(.9,.13)).r; float ci=smoothstep(.44,.95,a*.62+b*.34+f*.12); float s=max(dot(n,uSun),0.); vec3 lit=mix(uBand,uHor,.55)*1.05+uSunC*min(uSunI,3.)*(.05+.42*pow(s,6.)); c=mix(c,lit,ci*.62*smoothstep(.015,.16,n.y)*(1.-.75*uStars)); }
      if(uFull>.5&&n.y<.09&&uHill>.01){ float az=atan(n.x,-n.z), hy=n.y/max(length(n.xz),.01); vec3 hz=mix(uHor,uBand,.35)*.62+uMid*.10;
        for(int i=0;i<3;i++){ float f=float(i); vec2 q=vec2(az*(1.27+f*.32)+f*.37,.13+f*.21); float r=texture(uNz,q).r*.62+texture(uNz,q*3.7).r*.24+texture(uNz,q*13.).r*.09+texture(uNz,q*41.).r*.03; float top=(.052-f*.0135)*smoothstep(.16,.86,r)*uHill*(1.+.25*sin(az*2.+1.3+f))-.0006; float e=.0011; float in1=smoothstep(top+e,top-e,hy); float sn=max(dot(n,uSun),0.); vec3 cc=mix(hz,mix(uZen,vec3(.006,.009,.018),.58),.34+f*.27)+uSunC*min(uSunI,3.)*pow(sn,14.)*.07*(1.-f*.3); c=mix(c,cc,in1*smoothstep(.02,.35,uHill)); } }
      if(uFull>.5&&uStars>.5){ float md=dot(n,uSun), ang=acos(clamp(md,-1.,1.)); float R=.021; vec3 rr=normalize(cross(uSun,vec3(0.,1.,0.))), uu=cross(rr,uSun); vec2 mp=vec2(dot(n,rr),dot(n,uu))/R; float cr=texture(uNz,mp*.16+.3).r*.6+texture(uNz,mp*.5+.1).r*.4; float disc=smoothstep(1.02,.97,length(mp))*step(0.,md); vec3 mc=vec3(1.,.96,.88)*(.62+.75*smoothstep(.25,.75,cr))*(.55+.45*sqrt(max(1.-dot(mp,mp),0.)))*1.5; float k=smoothstep(.55,.95,uStars); c+=vec3(.55,.62,.85)*(exp(-ang*22.)*.34+exp(-ang*5.)*.07)*k; c=mix(c,mc,disc*k); }
      if(uFull<.5) c=mix(c,uBelow,smoothstep(.02,-.25,n.y)); o=vec4(c,1.); }`}),t=new We(new Fo(1,5),e);return t.frustumCulled=!1,t.renderOrder=-10,t}function Vp(i){let e=new Zt({glslVersion:_n,uniforms:i,vertexShader:"out vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp float; in vec3 w; out vec4 o; uniform float uGo,uRB,uAmb,uReflA,uLand,uTime; uniform float uCityG,uCityZ; uniform vec3 uCC[15]; uniform sampler2D uRefl,uNoise2; uniform mat4 uReflM; uniform vec3 uCam; ${ys}
    uniform float uRoll,uHigh,uTime2; uniform vec3 uRip[6]; uniform vec4 uWv; float n2(vec2 p){ return texture(uNoise2,p).r; }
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
      if(uWv.w>.001){ float d=length(w.xz-uWv.xy), f=d-uWv.z, wob=(n2(w.xz*.09)-.5)*2.2; f+=wob; float wd=.7+uWv.z*.035, b1=exp(-f*f/(wd*wd))+.5*exp(-pow((f+wd*4.)/wd,2.))+.25*exp(-pow((f+wd*8.)/wd,2.)), tr=smoothstep(-8.-uWv.z*.7,0.,f)*smoothstep(1.5,-1.,f); c+=vec3(1.,.62,.22)*uWv.w*(b1*2.6+tr*.22)*(.35+.65*n2(w.xz*vec2(.35,.07)+.3)); }
      o=vec4(c,1.); }`}),t=new We(new tn(4e4,4e4),e);return t.rotation.x=-Math.PI/2,t}function Jr(i="",e={},t=""){return new Zt({glslVersion:_n,transparent:!0,depthWrite:!1,blending:qs,uniforms:{uH:{value:900},uGain:{value:1},uTime:{value:0},...e},vertexShader:`in vec3 color; in vec2 info; out vec3 c; uniform float uH,uGain,uTime; ${i} void main(){ vec3 P=position; vec3 C=color; float S=info.x,G=uGain; ${t} vec4 m=viewMatrix*modelMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; float d=max(-m.z,.1); float s=S*uH*projectionMatrix[1][1]*.5/d*2.; float kk=clamp(s/2.2,.06,1.); gl_PointSize=clamp(max(s,2.2),0.,uH*.09); c=C*G*kk*exp(-d*.00011); }`,fragmentShader:"in vec3 c; out vec4 o; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=exp(-r*r*16.)+.05*exp(-r*r*2.6); a*=smoothstep(1.,.7,r); o=vec4(c*a,1.); }"})}function oa(i,e){let t=new Ht,n=[],s=[],r=[],o=new ut;for(let l of i)n.push(l[0],l[1],l[2]),o.set(l[3]),s.push(o.r*l[5],o.g*l[5],o.b*l[5]),r.push(l[4],l[6]||0);t.setAttribute("position",new st(n,3)),t.setAttribute("color",new st(s,3)),t.setAttribute("info",new st(r,2));let a=new Ki(t,e);return a.frustumCulled=!1,a}var Wp="uniform float uFront; uniform vec4 uWv; uniform float uWz;",Xp="{ float wf=length(P.xz+vec2(0.,uWz)-uWv.xy)-uWv.z; G*=1.+16.*uWv.w*smoothstep(-95.,0.,wf)*smoothstep(10.,0.,wf); S*=1.+.9*uWv.w*smoothstep(-60.,0.,wf)*smoothstep(10.,0.,wf); } G*=step(uFront,P.z)*(1.+5.*exp(-max(P.z-uFront,0.)*.012)); ";function qp(){let i=[],e="#ffe2b0",t="#5a86ff";for(let n of[60,Nc]){for(let s=0;s<=2800;s+=40){for(let r of[-31.5,31.5])i.push([r,.35,n-s,s>2200?"#ffb347":e,.42,9,n>0&&s>100?40:0]);s>60&&s%40===0&&i.push([0,.08,n-s-20,"#fff4e0",.2,5,n>0?40:0])}for(let s=-30;s<=30;s+=3)i.push([s,.3,n+3,"#38ff8a",.36,7]),i.push([s,.3,n-2820,"#ff3a2c",.36,7]);for(let s=30;s<900;s+=20)for(let r of[9,11,13])s%20===10&&n<0&&i.push([r,.1,n-s,e,.2,5],[-r,.1,n-s,e,.2,5]);for(let s=40;s<=860;s+=30){for(let r=-4;r<=4;r+=2)i.push([r,.6,n+s+(n>0?130:0),"#fff1d6",.45,10]);if(s===310)for(let r=-26;r<=26;r+=2.6)i.push([r,.6,n+s+(n>0?130:0),"#fff1d6",.45,10])}for(let s=0;s<4;s++)i.push([-46-s*5,.7,n-330,s<2?"#ffffff":"#ff4030",.5,14]);for(let s=0;s<2700;s+=50)for(let r of[-150,-178])i.push([r,.3,n-s,t,.3,5,n>0?50:0])}return i}var ra=[[-2600,-13800,1500],[2300,-15100,1700],[-1500,-17600,1300],[900,-19e3,1900],[4300,-13e3,1300],[-4300,-16200,1500],[3600,-18200,1500],[-900,-11900,900],[1300,-11200,800],[-760,-14250,560],[820,-13700,640],[-700,-12900,620],[640,-12300,600],[-900,-15080,520],[980,-14900,520]];function Yp(i,e){let t=ra,n=document.createElement("canvas");n.width=n.height=480;let s=n.getContext("2d",{willReadFrequently:!0});s.scale(20,20),s.fill(new Path2D(na));let r=s.getImageData(0,0,480,480).data,o=[];for(let S=0;S<480;S+=2)for(let m=0;m<480;m+=2)r[(S*480+m)*4+3]>128&&o.push([m/480-.5,.5-S/480]);let a=[],l=[],c=[],h=[],p=new ut;for(let S=0;S<i;S++){let m=t[Math.min(t.length-1,Math.floor(Ft()*t.length))],v=Ft()*6.283,_=Math.pow(Ft(),.72)*m[2],w=.35+m[0]*2e-4,y=Math.cos(v)*_,A=Math.sin(v)*_,M=Ft()<.3;Ft()<.5?y=Math.round(y/(M?330:82))*(M?330:82)+(Ft()-.5)*7:A=Math.round(A/(M?330:82))*(M?330:82)+(Ft()-.5)*7;let u=m[0]+y*Math.cos(w)-A*Math.sin(w),x=m[1]+y*Math.sin(w)+A*Math.cos(w),C=x>Nc+900?120:250;Math.abs(u)<C&&(u+=Math.sign(u||1)*(C+20)),a.push(u,3+Ft()*Ft()*34,x);let T=Ft();p.set(T<.62?"#ffab52":T<.86?"#ffe3b8":T<.95?"#cfe0ff":T<.985?"#ff5038":"#54e0b0");let I=(M?2.1:1)*(.6+Ft()*1.6);l.push(p.r*I,p.g*I,p.b*I),c.push(1.1+Ft()*1.4,Ft());let U=o[Math.floor(Ft()*o.length)];h.push(U[0]+(Ft()-.5)*.004,U[1]+(Ft()-.5)*.004,S%2?Ft():-1)}let d=new Ht;d.setAttribute("position",new st(a,3)),d.setAttribute("color",new st(l,3)),d.setAttribute("info",new st(c,2)),d.setAttribute("goal",new st(h,3));let f=Jr("in vec3 goal; uniform float uMorph,uMS,uBurst;  uniform vec3 uMP; uniform vec3 uPtr;",e,`
    if(goal.z>=0.&&uMorph>0.){ float k=clamp(uMorph*1.9-goal.z*.9,0.,1.); k=k*k*(3.-2.*k); vec3 T=uMP+vec3(goal.xy*uMS,(info.y-.5)*3.);
      T.xy+=vec2(sin(uTime*.7+info.y*40.),cos(uTime*.9+info.y*31.))*.16; vec2 a=T.xy-uPtr.xy; float l=length(a); T.xy+=a/max(l,.01)*uPtr.z*exp(-l*l*.012)*9.;
      if(uBurst>0.){ vec2 bd=normalize(goal.xy+vec2(sin(info.y*77.),cos(info.y*53.))*.22+1e-4); float sl=floor(info.y*3.), sp=(.34+sl*.30+fract(info.y*3.)*.11)*uMS; T.xy+=bd*uBurst*sp; T.y-=uBurst*uBurst*uMS*.26; T.z+=sin(info.y*91.)*uBurst*26.; } vec3 A=P; vec3 M=mix(A,T,k); M.y+=sin(k*3.1416)*(120.+info.y*260.); M.x+=sin(k*3.1416)*sin(info.y*50.)*160.; P=M; S=mix(S,.42,k); C=mix(C,vec3(1.,.62,.2)*(1.1+info.y*1.5),k); G=mix(uGain,1.,k); if(uBurst>0.){ float sl=floor(info.y*3.); vec3 hue=sl<.5?vec3(1.,.93,.80):sl<1.5?vec3(1.,.52,.10):vec3(.24,.52,1.); C=mix(C,hue*3.0,min(1.,uBurst*1.6)*k); G*=1.+uBurst*(1.6+sin(uTime*30.+info.y*200.)); S*=1.+uBurst*.5; } }
    G*=.8+.2*sin(uTime*(1.+info.y*3.)+info.y*90.);`),g=new Ki(d,f);return g.frustumCulled=!1,g}var Lh=(i,e,t)=>{let n=new xi,s=i/2,r=e/2;return n.moveTo(-s+t,-r),n.lineTo(s-t,-r),n.absarc(s-t,-r+t,t,-Math.PI/2,0),n.lineTo(s,r-t),n.absarc(s-t,r-t,t,0,Math.PI/2),n.lineTo(-s+t,r),n.absarc(-s+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-s,-r+t),n.absarc(-s+t,-r+t,t,Math.PI,Math.PI*1.5),n};function Fc({w:i,h:e,r:t,tex:n,tex2:s,frost:r,crop:o}){let a=new Rt,l=(_,w,y,A,M,u)=>{let x=Lh(i+_*2,e+_*2,t+_);x.holes.push(new Ni(Lh(i+w*2,e+w*2,Math.max(.05,t+w)).getPoints(24)));let C=new ji(x,{depth:y,bevelEnabled:!0,bevelThickness:u,bevelSize:u,bevelSegments:6,curveSegments:28}),T=new We(C,M);return T.position.z=A,a.add(T),T};l(.44,.1,.16,-.02,new _i({color:"#eceff3",roughness:.5,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.62,emissive:"#fff6ea",emissiveIntensity:.13}),.075),l(.07,0,.06,0,new _i({color:"#141b2b",roughness:.5}),.03);let c=document.createElement("canvas");c.width=256,c.height=Math.round(256*e/i);let h=c.getContext("2d",{willReadFrequently:!1});h.fillStyle="#000",h.fillRect(0,0,c.width,c.height);let p=new Xn(c),d={uA:{value:n},uA2:{value:s||n},uX:{value:0},uFrost:{value:r},uWipe:{value:p},uClear:{value:0},uSz:{value:new ge(i,e)},uRad:{value:t},uSunV:{value:new N},uSunCol:{value:new N(1,1,1)},uSkyC:{value:new N(1,1,1)},uCrop:{value:new zt(...o||[0,0,1,1])},uGainW:{value:1}},f=new We(new tn(i,e),new Zt({glslVersion:_n,uniforms:d,vertexShader:"out vec2 v; out vec3 n,e; void main(){ v=uv; vec4 m=modelViewMatrix*vec4(position,1.); e=-m.xyz; n=normalMatrix*vec3(0.,0.,1.); gl_Position=projectionMatrix*m; }",fragmentShader:`in vec2 v; in vec3 n,e; out vec4 o; uniform sampler2D uA,uA2,uFrost,uWipe; uniform float uX,uClear,uRad,uGainW; uniform vec2 uSz; uniform vec3 uSunV,uSunCol,uSkyC; uniform vec4 uCrop;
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
        col*=mix(.35,1.,smoothstep(0.,.14,ed)); o=vec4(col,1.); }`}));f.position.z=-.02,a.add(f);let g=new We(new Hs(Lh(i+.5,e+.5,t+.25),20),new ln({color:"#0b101c",side:wn}));g.position.z=-.06,a.add(g);let S=null;return{G:a,pane:f,u:d,wipeAt:_=>{let w=_.x*c.width,y=(1-_.y)*c.height,A=30;h.globalCompositeOperation="lighter";let M=S||[w,y],u=Math.max(1,Math.ceil(Math.hypot(w-M[0],y-M[1])/7));for(let x=1;x<=u;x++){let C=M[0]+(w-M[0])*x/u,T=M[1]+(y-M[1])*x/u,I=h.createRadialGradient(C,T,2,C,T,A);I.addColorStop(0,"rgba(255,255,255,.55)"),I.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=I,h.fillRect(C-A,T-A,A*2,A*2)}S=[w,y],p.needsUpdate=!0},regrow:()=>{h.globalCompositeOperation="source-over",h.fillStyle="rgba(0,0,0,.02)",h.fillRect(0,0,c.width,c.height),p.needsUpdate=!0},lift:()=>{S=null}}}function Zp(i=420){let e=[],t=[];for(let o=0;o<i;o++){let a=o%5;e.push(...a===4?[0,.15,-11.7]:[a%2?3.79:-3.79,.15,1.3]),t.push(Ft(),Ft()*2-1,Ft(),a===4?.5:1)}let n=new Ht;n.setAttribute("position",new st(e,3)),n.setAttribute("seed",new st(t,4));let s=new Zt({glslVersion:_n,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uH:{value:900},uV:{value:0},uCol:{value:new N}},vertexShader:"in vec4 seed; uniform float uTime,uH,uV; out float a; void main(){ float t=fract(uTime*(1.1+seed.x*.5)+seed.x*7.); vec3 P=position; P.x+=seed.y*(.35+t*2.6)*seed.w; P.y+=(t*(1.-t*.75)*4.2*(.35+seed.z))*seed.w*uV; P.z+=t*24.*uV*(.6+seed.z*.5); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=min((.35+t*2.6)*seed.w*uH*projectionMatrix[1][1]*.5/max(-m.z,.5),uH*.3); a=smoothstep(0.,.06,t)*(1.-t)*(1.-t)*.30*uV; }",fragmentShader:"in float a; out vec4 o; uniform vec3 uCol; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(uCol,a*smoothstep(1.,.1,r)); }"}),r=new Ki(n,s);return r.frustumCulled=!1,r.renderOrder=5,r}function Jp(){let i=new Rt,e=M=>new ln({roughness:.8,...M}),t=(M,u,x)=>{let C=document.createElement("canvas");C.width=M*16,C.height=u*16;let T=C.getContext("2d");T.fillStyle="#04060c",T.fillRect(0,0,C.width,C.height);let I=x,U=()=>(I=I*16807%2147483647)/2147483647;for(let F=0;F<u;F++)for(let z=0;z<M;z++){let K=U();if(K<.12)continue;let X=.35+K*.65;T.fillStyle=`rgb(${255*X|0},${(206+U()*22)*X|0},${(138+U()*50)*X|0})`,T.fillRect(z*16+1,F*16+2,14,12)}let L=new Xn(C);return L.colorSpace=sn,L.anisotropy=8,L.wrapS=li,L},n=e({color:"#6f7788"}),s=e({color:"#aab1bd",roughness:.5,metalness:.3}),r=e({color:"#252c3a"}),o=[],a=(M,u)=>{let x=new ln({color:"#0a0f1a",roughness:.2,metalness:.1,emissive:"#ffffff",emissiveMap:M});return x.userData.k=u,o.push(x),x},l=(M,u,x,C,T,I,U)=>{let L=new We(new Nn(M,u,x),C);return L.position.set(T,I,U),i.add(L),L},c=a(t(96,5,77),.85),h=a(t(40,3,1234),.85);for(let M of[1,-1]){let u=M*340;l(46,17,360,c,u,8.5,0);let x=new We(new Gt(62,62,384,40,1,!1,-.52,1.04),s);x.rotation.x=Math.PI/2,x.rotation.y=0,x.scale.set(1,1,.42),x.position.set(u,-4.4,0),x.rotation.set(-Math.PI/2,0,0),i.add(x),l(47,1.2,362,r,u,5.7,0),l(47,1,362,r,u,11.4,0);for(let C of[-250,250])l(17,9,190,h,u-M*40,6.5,C),l(19,1,194,s,u-M*40,11.4,C);for(let[C,T]of[[430,70],[520,70],[-430,82]]){l(60,20,T,n,u+M*10,10,C);let I=new We(new Gt(T/2,T/2,60,28,1,!1,Math.PI/2,Math.PI),s);I.rotation.z=Math.PI/2,I.rotation.y=0,I.scale.set(.42,1,1),I.position.set(u+M*10,20,C),i.add(I)}}let p=new We(new Gt(3.3,5.2,52,24),n);p.position.set(-252,26,150),i.add(p);let d=a(t(28,1,9),1.9),f=new We(new Gt(8.6,6.6,6,24,1,!0),d);f.position.set(-252,55,150),i.add(f);let g=new We(new Gt(7,9.2,1.6,24),r);g.position.set(-252,58.8,150),i.add(g);let S=new We(new Gt(6.8,3.6,3.4,24),r);S.position.set(-252,50.4,150),i.add(S);let m=new We(new Gt(.2,.3,11,8),r);m.position.set(-252,65,150),i.add(m);let v=e({color:"#d6dbe3",roughness:.4}),_=["#16233f","#7d2b2b","#2c5a52","#c98a2f"].map(M=>e({color:M,roughness:.5})),w=0;for(let M of[1,-1])for(let u of[-290,-236,-60,0,60,236,290]){let x=new Rt,C=new We(new Os(2,29,6,18),v);C.rotation.x=Math.PI/2,x.add(C);let T=new We(new Nn(33,.4,4),v);T.position.set(0,-.8,1),x.add(T);for(let F of[1,-1]){let z=new We(new Gt(1.1,1,3.6,14),_[w%4]);z.rotation.x=Math.PI/2,z.position.set(F*5.6,-2,-.9),x.add(z)}let I=new xi;I.moveTo(0,0),I.lineTo(5.4,0),I.lineTo(6.6,6.2),I.lineTo(4.4,6.2),I.closePath();let U=new We(new ji(I,{depth:.35,bevelEnabled:!1}),_[w++%4]);U.rotation.y=-Math.PI/2,U.position.set(.17,1.4,9.6),x.add(U);let L=new We(new Nn(12,.25,2.2),v);L.position.set(0,1.1,14.6),x.add(L),x.position.set(M*(Math.abs(u)>100?246:252),4,u),x.rotation.y=M*-Math.PI/2,i.add(x)}let y=[];for(let M of[1,-1])for(let u=-330;u<=330;u+=55){for(let x of[-1.6,0,1.6])y.push([M*262,25,u+x,"#ffe9c4",1.5,15]);l(.35,25,.35,r,M*262,12.5,u)}for(let M of[1,-1])for(let u=-340;u<=340;u+=20)y.push([M*225,.5,u,"#4f7dff",.3,5]);y.push([-252,71,150,"#ff3322",1,16]);let A=oa(y,Jr());return i.add(A),i.traverse(M=>{M.castShadow=!1,M.receiveShadow=!1}),{G:i,lit:o,P:A}}function $p(i){let e=new Nn(1,1,1);e.translate(0,.5,0);let t=new Zt({glslVersion:_n,uniforms:{...i,uK:{value:1}},vertexShader:"out vec3 q; out vec3 n; flat out float id; flat out vec3 sz; void main(){ sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); q=position*sz; n=normal; id=float(gl_InstanceID); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; in vec3 q; in vec3 n; flat in float id; flat in vec3 sz; out vec4 o; uniform float uK,uAmb,uTime; uniform vec3 uHor,uMid,uZen,uSunC; uniform float uSunI; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      void main(){ vec3 base=mix(vec3(.035,.042,.06),vec3(.08,.075,.075),h(vec2(id,3.))); vec3 c=base*(uMid+uHor)*uAmb*.8*(.6+.4*n.y); if(n.y<.5){ float u=abs(n.x)>.5?q.z:q.x; vec2 g=vec2(u/3.4,q.y/3.6), f=fract(g), i=floor(g); float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.3,f.y)*smoothstep(.86,.76,f.y); float r=h(i+id*17.3+n.xz*5.), fl=h(vec2(i.y,id)); float on=step(mix(.50,.72,h(vec2(id,21.))),r*.75+fl*.35); vec2 fw=fwidth(g); float far=clamp(max(fw.x,fw.y)*1.4,0.,1.); vec3 wc=mix(vec3(1.,.70,.36),vec3(.82,.90,1.),step(.78,h(vec2(id,9.)))); float bb=mix(.25,1.,h(vec2(id,5.)))*(abs(n.x)>.5?1.:.55); float hgt=q.y/sz.y; c+=wc*uK*bb*mix(w*on*(.35+r*.9),.075*(.5+.9*smoothstep(.35,.7,h(vec2(floor(q.y/11.),id)))),far); c+=wc*uK*.05*exp(-q.y*.09); c+=vec3(1.,.8,.55)*uK*.5*smoothstep(.975,.99,hgt)*step(.72,h(vec2(id,33.))); } else c+=vec3(1.,.12,.06)*uK*.0; o=vec4(c,1.); }`}),n=330,s=new Us(e,t,n),r=new Nt,o=new hn,a=[],l=0;for(;l<n;){let c=ra[Math.floor(Ft()*ra.length)],h=Math.pow(Ft(),1.4)*c[2]*.55,p=Ft()*6.283,d=c[0]+Math.cos(p)*h,f=c[1]+Math.sin(p)*h;if(Math.abs(d)<470){Ft()<.02&&l++;continue}let g=1-h/(c[2]*.55),S=22+Ft()*46+Math.pow(g,2.2)*Ft()*170,m=18+Ft()*26;o.setFromAxisAngle(new N(0,1,0),.35+c[0]*2e-4),r.compose(new N(d,0,f),o,new N(m,S,16+Ft()*24)),s.setMatrixAt(l++,r),S>95&&a.push([d,S+3,f,"#ff3a28",2.4,9])}return s.frustumCulled=!1,{o:s,tips:a}}function Kp(){let i=new Rt,e=new Zt({glslVersion:_n,transparent:!0,depthWrite:!1,depthTest:!1,side:Kt,uniforms:{uTime:{value:0},uK:{value:0},uCol:{value:new N},uNz:{value:null},uDepth:{value:null}},vertexShader:"out vec2 v; out float dd; uniform float uTime; void main(){ v=uv; float L=uv.x*uv.x*620.; vec4 a=modelMatrix*vec4(0.,0.,L,1.), b=modelMatrix*vec4(0.,0.,L+1.,1.); vec3 dir=normalize(b.xyz-a.xyz), e=normalize(cameraPosition-a.xyz); vec3 s=normalize(cross(dir,e)); float w=.35+pow(uv.x,.9)*8.5; a.xyz+=s*(uv.y-.5)*2.*w; a.y-=uv.x*uv.x*10.; dd=length(cameraPosition-a.xyz); gl_Position=projectionMatrix*viewMatrix*a; }",fragmentShader:"in vec2 v; in float dd; out vec4 o; uniform float uTime,uK; uniform vec3 uCol; uniform sampler2D uNz,uDepth; uniform vec2 uR; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float x=v.x*v.x*620., y=abs(v.y-.5)*2.; float n=texture(uNz,vec2(x*.004-uTime*.02,v.y*.35)).r*.7+texture(uNz,vec2(x*.021-uTime*.09,v.y*.9)).r*.45; float a=smoothstep(1.,.05,y+(n-.5)*.75)*smoothstep(.02,.14,v.x)*pow(1.-v.x,1.3)*.36; a*=smoothstep(8.,46.,dd)*uK; o=vec4(uCol,a); }"});for(let t of[1,-1]){let n=new tn(1,1,90,1);n.translate(.5,.5,0);let s=new We(n,e);s.frustumCulled=!1,s.renderOrder=6,s.position.set(5.75*t,-2.28,3),i.add(s)}return{G:i,m:e}}function jp(){let i=new Rt,e={uTime:{value:0},uDepth:{value:null},uSuck:{value:0},uJet:{value:0},uWave:{value:0},uH:{value:900}},t="uniform sampler2D uDepth; bool hid(){ return gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r; }",n={glslVersion:_n,transparent:!0,depthWrite:!1,depthTest:!1,blending:qs,uniforms:e},s=900,r=[],o=[];for(let m=0;m<s;m++)r.push(0,0,0),o.push(Ft(),Ft(),Ft(),Ft());let a=new Ht;a.setAttribute("position",new st(r,3)),a.setAttribute("seed",new st(o,4));let l=new Ki(a,new Zt({...n,vertexShader:"in vec4 seed; uniform float uTime,uSuck,uH; out float k; void main(){ float t=fract(uTime*(.55+seed.x*.5)+seed.y*9.); float e=t*t; float r=mix(1.6+seed.z*5.2,.25+seed.z*.6,pow(e,.55)); float an=seed.w*6.283+e*7.+uTime*.6; vec3 P=vec3(cos(an)*r,sin(an)*r,mix(-7.5-seed.x*4.,.5,e)); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp((.035+seed.x*.05)*uH*projectionMatrix[1][1]/max(-m.z,.5),1.5,26.); k=smoothstep(0.,.25,t)*smoothstep(1.,.9,t)*uSuck*(.4+seed.z); }",fragmentShader:`in float k; out vec4 o; ${t} void main(){ if(hid()) discard; float r=length(gl_PointCoord-.5)*2.; o=vec4(vec3(1.,.62,.2)*k*3.2*exp(-r*r*5.)*smoothstep(1.,.7,r),1.); }`})),c=new Gt(1,1,1,40,60,!0);c.rotateX(Math.PI/2),c.translate(0,0,.5);let h=(m,v,_,w,y)=>new We(c,new Zt({...n,side:Kt,vertexShader:`out vec3 q,n,e; uniform float uJet,uTime; void main(){ float t=position.z; float w=mix(${m.toFixed(2)},${v.toFixed(2)},pow(t,.8))*(1.+.05*sin(t*40.-uTime*50.)*t); vec3 P=vec3(position.xy*w,3.4+t*${_.toFixed(1)}*uJet); q=vec3(position.xy,t); vec4 m=modelViewMatrix*vec4(P,1.); e=-m.xyz; n=normalMatrix*vec3(position.xy,0.); gl_Position=projectionMatrix*m; }`,fragmentShader:`in vec3 q,n,e; out vec4 o; uniform float uJet,uTime; ${t} void main(){ if(hid()) discard; float f=pow(abs(dot(normalize(n),normalize(e))),${y.toFixed(1)}); float d=.62+.55*pow(.5+.5*cos(q.z*44.-uTime*3.),4.)*exp(-q.z*3.); float fl=.85+.15*sin(uTime*71.+q.z*30.); o=vec4(${w}*f*d*fl*pow(1.-q.z,1.6)*uJet*1.75,1.); }`})),p=h(.74,2.1,19,"mix(vec3(1.6,.80,.26),vec3(1.4,.34,.06),q.z)",1.6),d=h(.4,.75,11,"mix(vec3(1.5,1.9,3.2),vec3(.7,.75,1.6),q.z)",1.2),f=(m,v,_,w)=>{let y=new tn(2,2);y.rotateX(m);let A=new We(y,new Zt({...n,side:Kt,vertexShader:`out vec2 v; uniform float uWave; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*${_.toFixed(1)},1.); }`,fragmentShader:`in vec2 v; out vec4 o; uniform float uWave,uTime; ${t} void main(){ if(uWave<=0.||hid()) discard; float r=length(v), a=atan(v.y,v.x), R=uWave*.97, d=r-R; float w=mix(.012,.05,uWave), e=exp(-d*d/(w*w)); float tail=smoothstep(R-.34,R,r)*step(r,R)*.05; o=vec4(${w}*(e*2.1+tail)*pow(1.-uWave,1.25)*smoothstep(1.,.9,r),1.); }`}));return A.position.y=v,A},g=f(0,0,30,"vec3(1.,.72,.38)"),S=f(-Math.PI/2,-1.75,60,"vec3(.62,.74,1.)*.7");for(let m of[l,p,d,g,S])m.frustumCulled=!1,i.add(m);return{G:i,U:e,wave2:S}}function Qp(i=420){let e=[],t=[];for(let r=0;r<i;r++)e.push(r%2?5.75:-5.75,.35+Ft()*1.2,-5.6),t.push(Ft(),Ft()*2-1,Ft(),r%2?1:-1);let n=new Ht;n.setAttribute("position",new st(e,3)),n.setAttribute("seed",new st(t,4));let s=new Ki(n,new Zt({glslVersion:_n,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uH:{value:900},uV:{value:0},uCol:{value:new N}},vertexShader:"in vec4 seed; uniform float uTime,uH,uV; out float a; void main(){ float t=fract(uTime*(.8+seed.x*.5)+seed.x*7.); vec3 P=position; P.x+=seed.w*t*(2.+seed.z*9.)+seed.y*t*2.; P.y+=t*(1.-t*.6)*(1.5+seed.z*4.6); P.z-=(1.-(1.-t)*(1.-t))*(9.+seed.z*13.); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=min((.5+t*4.2)*uH*projectionMatrix[1][1]*.5/max(-m.z,.5),uH*.34); a=smoothstep(0.,.08,t)*(1.-t)*(1.-t)*.24*uV; }",fragmentShader:"in float a; out vec4 o; uniform vec3 uCol; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(uCol,a*smoothstep(1.,.1,r)); }"}));return s.frustumCulled=!1,s.renderOrder=5,s.visible=!1,s}function em(){let i=new Ht,e=900;i.setAttribute("position",new Gn(new Float32Array(e*3),3).setUsage(_c)),i.setAttribute("k",new Gn(new Float32Array(e),1).setUsage(_c));let t={uDepth:{value:null},uI:{value:0},uP:{value:1}},n=new We(i,new Zt({glslVersion:_n,side:Kt,transparent:!0,depthWrite:!1,depthTest:!1,blending:qs,uniforms:t,vertexShader:"in float k; out float q; void main(){ q=k; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"in float q; out vec4 o; uniform sampler2D uDepth; uniform float uI,uP; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float b=fract(q)*1.02, y=floor(q)/100.; if(y>uP) discard; o=vec4(vec3(.72,.84,1.3)*uI*b*17.,1.); }"}));return n.frustumCulled=!1,n.visible=!1,{o:n,U:t,strike:(r,o,a)=>{let l=[],c=[],h=new N,p=new N,d=new N,f=new N,g=(_,w,y,A,M,u,x,C)=>{let T=[];for(let I=0;I<=y;I++){let U=I/y,L=_.clone().lerp(w,U),F=Math.sin(U*Math.PI)*.7+.3;I&&I<y&&(L.x+=(Math.random()-.5)*A*F,L.z+=(Math.random()-.5)*A*F,L.y+=(Math.random()-.5)*A*.3),T.push(L)}for(let I=0;I<y;I++){let U=T[I],L=T[I+1];p.subVectors(L,U),f.subVectors(a,U),d.crossVectors(p,f).normalize().multiplyScalar(M*(1-I/y*.45));let F=Math.round(S(x,C,I/y)*100)+u;for(let z of[U.clone().add(d),U.clone().sub(d),L.clone().add(d),U.clone().sub(d),L.clone().sub(d),L.clone().add(d)])l.push(z.x,z.y,z.z),c.push(F);if(u>.9&&Math.random()<.3){let z=_.distanceTo(w)*(.12+Math.random()*.22),K=L.clone().add(new N((Math.random()-.5)*z*1.5,-z*(.5+Math.random()*.5),(Math.random()-.5)*z));g(L,K,5,A*.5,M*.45,.38,S(x,C,I/y),Math.min(1,S(x,C,I/y)+.25))}}},S=(_,w,y)=>_+(w-_)*y,m=r.distanceTo(a);g(r,o,16,r.distanceTo(o)*.17,m*.0016,.98,0,1);let v=Math.min(e,c.length);i.attributes.position.array.set(l.slice(0,v*3)),i.attributes.k.array.set(c.slice(0,v)),i.attributes.position.needsUpdate=i.attributes.k.needsUpdate=!0,i.setDrawRange(0,v-v%3)}}}var ns=2.7,tm=i=>(i=Math.min(1,Math.max(0,i)),6.28318530718*i*i*i*(i*(6*i-15)+10)-.16*Math.sin(3.14159265*Math.min(1,i*4)));function nm(){let i=new Rt,e={uT:{value:9},uDir:{value:1},uCol:{value:new N(1,1,1)},uDepth:{value:null}},t=new tn(1,1,300,1);t.translate(.5,.5,0);for(let n of[1,-1]){let s=new We(t,new Zt({glslVersion:_n,transparent:!0,depthWrite:!1,depthTest:!1,side:Kt,uniforms:{...e,uS:{value:n}},vertexShader:`out vec2 v; out float al; uniform float uT,uDir,uS; float A(float t){ t=clamp(t,0.,1.); return 6.28318530718*t*t*t*(t*(6.*t-15.)+10.)-.16*sin(3.14159265*min(1.,t*4.)); }
        vec3 at(float L){ float a=A((uT-L/62.)/${ns.toFixed(1)})*uDir, c=cos(a), s=sin(a); vec2 q=vec2(17.2*uS,1.6); return vec3(q.x*c-q.y*s,q.x*s+q.y*c-L*.012,4.8+L); }
        void main(){ v=uv; float L=uv.x*230.; vec4 a=modelMatrix*vec4(at(L),1.), b=modelMatrix*vec4(at(L+.6),1.); vec3 d=normalize(b.xyz-a.xyz), e=normalize(cameraPosition-a.xyz), n=normalize(cross(d,e)); a.xyz+=n*(uv.y-.5)*(.22+uv.x*2.6); float born=uT-L/62.; al=smoothstep(.05,.35,born)*smoothstep(${ns.toFixed(1)}+.15,${ns.toFixed(1)}-.5,born)*smoothstep(1.,.35,uv.x)*smoothstep(4.6,2.6,uT)*smoothstep(3.,14.,length(cameraPosition-a.xyz)); gl_Position=projectionMatrix*viewMatrix*a; }`,fragmentShader:"in vec2 v; in float al; out vec4 o; uniform vec3 uCol; uniform sampler2D uDepth; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float y=abs(v.y-.5)*2.; float a=exp(-y*y*3.2)*smoothstep(1.,.75,y); o=vec4(uCol*(1.+.5*exp(-y*y*14.)),a*al*.8); }"}));s.frustumCulled=!1,s.renderOrder=7,i.add(s)}return{G:i,U:e}}var Uc=i=>new URL(i,import.meta.url).href,rn=i=>document.querySelector(i),bn=document.documentElement,Ks=new URLSearchParams(location.search),At=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ee=(i,e,t)=>{let n=At((t-i)/(e-i));return n*n*(3-2*n)},It=(i,e,t)=>i+(e-i)*t;function am(i){let e=i.length,t=i[0].length-1,n=(r,o)=>(i[r+1][o]-i[r][o])/(i[r+1][0]-i[r][0]),s=i.map((r,o)=>Array.from({length:t},(a,l)=>{let c=l+1;if(!o||o===e-1)return 0;let h=n(o-1,c),p=n(o,c);return h*p<=0?0:2*h*p/(h+p)}));return r=>{if(r<=i[0][0])return i[0].slice(1);if(r>=i[e-1][0])return i[e-1].slice(1);let o=0;for(;r>i[o+1][0];)o++;let a=i[o+1][0]-i[o][0],l=(r-i[o][0])/a,c=l*l,h=c*l;return Array.from({length:t},(p,d)=>(2*h-3*c+1)*i[o][d+1]+(h-2*c+l)*a*s[o][d]+(3*c-2*h)*i[o+1][d+1]+(h-c)*a*s[o+1][d])}}var zn=4.15,im=am([[0,0,zn,0,0],[.07,6,zn,0,0],[.12,170,zn,0,0],[.17,820,zn,0,0],[.183,1040,zn,1.2,0],[.197,1290,zn+.15,7,0],[.205,1440,zn+3,9.5,0],[.222,1790,44,12,0],[.26,2600,205,13,-3],[.3,3500,420,11,-7],[.345,4700,800,8,-3],[.39,6e3,1e3,2,0],[.66,9600,1040,1,0],[.74,11e3,1030,.5,5],[.8,12100,900,-2.5,2],[.855,13300,520,-2.5,0],[.9,14500,190,1,0],[.935,15450,38,2.6,0],[.952,15960,zn+1,4.2,0],[.965,16330,zn,0,0],[.985,16720,zn,0,0],[1,16790,zn,0,0]]),jy=am([[0,-15.5,-2.3,-36,0,.4,-4,33,.19,-.03],[.06,-19,-2.5,-31,0,.4,-4,33,.17,-.03],[.12,-31,-2.6,-14,0,.8,-1,36,.04,0],[.165,-37,-2.7,7,0,1.2,-3,38,.03,-.13],[.21,-19,-4,33,0,1.5,-4,42,.06,.02],[.26,-14,-1,44,0,3,-14,44,.12,0],[.31,-17,4,40,0,1.5,-8,40,.14,0],[.35,6,9,46,0,1,-8,40,.1,0],[.4,56,20,96,0,0,0,40,-.27,-.25],[.6,86,20,82,0,0,0,38,-.28,-.25],[.672,78,18,88,0,0,0,38,-.12,-.12],[.7,40,13,82,0,.3,-3,38,.02,-.06],[.735,-22,6,56,0,.6,-3,37,.14,-.08],[.765,-31,3,41,0,.6,-2,36,.16,-.09],[.815,-10,15,46,0,-2,-14,44,.16,.1],[.86,7,13,50,0,-6,-34,48,.16,.1],[.905,7,6.5,47,0,-.5,-30,46,.06,-.04],[.945,-15,-.6,36,0,0,-8,42,.06,-.03],[.97,-21,-2.2,33,0,1.6,-10,42,.14,-.08],[1,-15,-2.3,42,0,8.2,-30,46,.25,-.02]]),Qy=[[.385,.485],[.475,.575],[.565,.665]],is=.672,Ms=.5,$r=.7,zi=.07,sm=is/(Ms-zi/2),rm=(1-is)/(1-$r-zi/2),Fh=i=>i<Ms-zi?i*sm:i<Ms?is-sm*(Ms-i)**2/(2*zi):i<$r?is:i<$r+zi?is+rm*(i-$r)**2/(2*zi):1-(1-i)*rm,om=i=>At((i-Ms+zi*.55)/($r-Ms+zi*1.1)),Nh=i=>{let e=0,t=1;for(let n=0;n<40;n++){let s=(e+t)/2;Fh(s)<i?e=s:t=s}return i>is?t:e},e1=matchMedia("(prefers-reduced-motion: reduce)").matches,bi=matchMedia("(pointer: coarse)").matches,Tn=rn("#world"),aa=null;try{aa=Tn.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{}var t1=aa&&aa.getExtension("EXT_color_buffer_float")&&!Ks.has("flat");!t1||e1?bn.classList.add("flat"):n1().catch(i=>{console.error(i),bn.classList.remove("gl"),bn.classList.add("flat")});async function n1(){bn.classList.add("gl");let i=rn("#load"),e=rn("#loadbar"),t=0,n=()=>{e.style.transform=`scaleX(${++t/10})`},s=new Oo,r=(R,V)=>s.loadAsync(Uc(R)).then(W=>(V&&(W.colorSpace=sn),W.anisotropy=8,n(),W)),o=Promise.race([Promise.all([document.fonts.load('500 40px "Bodoni Moda"'),document.fonts.load('400 40px "Bodoni Moda"')]),new Promise(R=>setTimeout(R,2500))]),[a,l,c,h,p,d,f,g,S]=await Promise.all([new Promise((R,V)=>{let W=new Image;W.onload=()=>{n(),R(W)},W.onerror=V,W.src=Uc("noise.webp")}),r("frost.webp"),r("../cruise.webp",1),r("../hero-dawn.webp",1),r("../hero-day.webp",1),r("../hero-dusk.webp",1),r("../hero-night.webp",1),r("../log-panel.webp",1),r("laptop.webp",1),o]);l.wrapS=l.wrapT=li;let m=new wc({canvas:Tn,context:aa,antialias:!1});m.autoClear=!1,m.info.autoReset=!1,m.shadowMap.enabled=!0,m.shadowMap.type=Ws,m.outputColorSpace=Ns;let v=(()=>{let R=document.createElement("canvas");R.width=2048,R.height=1024;let V=R.getContext("2d",{willReadFrequently:!0});V.drawImage(a,0,0);let W=V.getImageData(0,0,2048,1024).data,be=new Uint8Array(128**3),ne=0;for(let Fe=0;Fe<128;Fe++)for(let it=0;it<128;it++){let mt=(((Fe>>4)*128+it)*2048+(Fe&15)*128)*4;for(let Wt=0;Wt<128;Wt++,mt+=4)be[ne++]=W[mt]}let fe=new Pr(be,128,128,128);fe.format=Gr,fe.type=Fn,fe.minFilter=fe.magFilter=pn,fe.wrapS=fe.wrapT=fe.wrapR=li,fe.unpackAlignment=1,fe.needsUpdate=!0;let Ve=new Uint8Array(256*256*4);for(let Fe=0;Fe<256;Fe++)for(let it=0;it<256;it++){let mt=be[(Fe>>1)*128+(it>>1)],Wt=(Fe*256+it)*4;Ve[Wt]=Ve[Wt+1]=Ve[Wt+2]=At((mt-60)*1.7,0,255),Ve[Wt+3]=255}let Ne=new Fs(Ve,256,256);return Ne.wrapS=Ne.wrapT=li,Ne.minFilter=yi,Ne.magFilter=pn,Ne.generateMipmaps=!0,Ne.anisotropy=8,Ne.needsUpdate=!0,{t:fe,t2:Ne}})(),_=()=>new N,w=()=>new Nt,y={uBand:{value:_()},uZen:{value:_()},uMid:{value:_()},uHor:{value:_()},uSunC:{value:_()},uSun:{value:_()},uStars:{value:0},uSunI:{value:1},uAmb:{value:1},uCam:{value:_()},uInvP:{value:w()},uCamW:{value:w()},uNear:{value:.4},uFar:{value:26e3},uBelow:{value:_()},uTime:{value:0}},A={value:1},M=new cs,u=new Rn(36,1,.4,26e3);M.add(u);let x=Dh({...y,uFull:{value:1},uHill:A,uNz:{value:v.t2}});M.add(x);let C=new cs,T=Dh({...y,uFull:{value:0},uHill:{value:0},uNz:{value:v.t2}});C.add(T);let I={...y,uWv:{value:new zt(0,0,0,0)},uGo:{value:0},uRB:{value:Nc},uReflA:{value:1},uLand:{value:0},uRefl:{value:null},uNoise2:{value:v.t2},uCityG:{value:0},uTime2:y.uTime,uRip:{value:Array.from({length:6},()=>new N(0,0,-99))},uRoll:{value:0},uHigh:{value:0},uCityZ:{value:0},uCC:{value:ra.map(R=>new N(...R))},uReflM:{value:w()}},U=Vp(I);M.add(U);let L=Lp(),F=new Rt;F.add(L.G),M.add(F),n();let z={uBand:y.uBand,uZen:y.uZen,uMid:y.uMid,uHor:y.uHor,uSunC:y.uSunC,uSun:y.uSun,uStars:y.uStars,uSunI:y.uSunI,uAmbT:y.uAmb,uShipI:{value:w()},uRT:{value:1},uB:{value:330},uT:{value:760},uCov:{value:.5},uSig:{value:.02},uLO:{value:["#143a6b","#2468b4","#f3a93a"].map(R=>new ut(R))},uLA:{value:["#143a6b","#2468b4","#f3a93a"].map(R=>new ut(R))},uLB:{value:["#143a6b","#2468b4","#f3a93a"].map(R=>new ut(R))},uLF:{value:-40},uLG:{value:0},uCab:{value:99},uFrame:{value:0},uLowG:{value:1},uFlex:{value:0},uHits:{value:Array.from({length:8},()=>new zt(0,0,0,0))},uOff:{value:new ge},uN:{value:v.t}};{let R=new Set;L.G.traverse(V=>{let W=V.material;!W||R.has(W)||!W.isMeshStandardMaterial||W.transparent||(R.add(W),W.metalness>.95?Ih(W,z,.72):W.isMeshPhysicalMaterial&&Ih(W,z,.045))})}L.frameM.uniforms.uHits.value=z.uHits.value,L.touchable.forEach(R=>{R.material=new Dn({side:Kt})});let K=kp(S);M.add(K.G,K.lamps);let X=new Or(16777215,1);X.castShadow=!0,X.shadow.mapSize.set(2048,2048),Object.assign(X.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:120}),X.shadow.bias=-4e-4,X.shadow.normalBias=.05,M.add(X,X.target);let se=new Or(9416959,0);M.add(se,se.target);let Q=L.LT.map(R=>[R[0],R[1],R[2],R[3],[.5,.7,.6,.62][R[4]],[14,60,34,60][R[4]],R[4]]),H=oa(Q,Jr("",{},"float k=info.y,t=fract(uTime*.82); if(k>.5&&k<1.5) G*=(step(t,.05)+step(abs(t-.16),.025)); else if(k>1.5&&k<2.5) G*=smoothstep(.12,.0,abs(fract(uTime*.82+.5)-.5)); else if(k>2.5) G*=uGain>0.?uBeam:0.;"));H.material.uniforms.uBeam={value:1},H.material.uniforms.uFlex=z.uFlex,H.material.vertexShader=H.material.vertexShader.replace("vec4 m=viewMatrix","{ float fx=max(abs(P.x)-2.,0.)/15.; P.y+=uFlex*fx*fx; } vec4 m=viewMatrix").replace("uniform float uH","uniform float uFlex; uniform float uH"),H.material.vertexShader=H.material.vertexShader.replace("uniform float uH","uniform float uBeam; uniform float uH"),L.G.add(H);let Z=oa(qp(),Jr("uniform float uRoll;"+Wp,{uRoll:{value:0},uFront:{value:-1e6},uWv:I.uWv,uWz:{value:0}},"if(info.y>1.) P.z+=mod(uRoll,info.y); "+Xp));M.add(Z);let $=$p(y),he=oa($.tips,Jr("",{},"G*=smoothstep(.35,.1,abs(fract(uTime*.45+P.x*.01)-.5));"));M.add($.o,he);let k=Kp();k.m.uniforms.uNz.value=v.t2;let ee=new cs;ee.add(k.G);let ue=jp();ee.add(ue.G),ue.G.visible=!1;let Te=em();ee.add(Te.o);let de=nm();ee.add(de.G),de.G.visible=!1;let ce=Qp(bi?200:420);M.add(ce);let Qe=new Qi("#ffb35a",0,26,1.5);M.add(Qe);let ye=Jp();M.add(ye.G);let Xe=Zp(bi?220:420);M.add(Xe);let ft=0,re=0,xe=0,pe={uMorph:{value:0},uBurst:{value:0},uMS:{value:40},uMP:{value:_()},uPtr:{value:_()}},De=Yp(bi?18e3:34e3,pe);M.add(De);let Se=null,rt=(()=>{let R=document.createElement("video");R.src=Uc("../cruise.mp4"),R.muted=R.loop=R.playsInline=!0,R.preload="auto";let V=new bo(R);return V.colorSpace=sn,V.generateMipmaps=!0,V.minFilter=yi,R.addEventListener("canplay",()=>{Se=R},{once:!0}),V})(),Ge=[Fc({w:5,h:2.8125,r:.62,tex:c,frost:l}),Fc({w:5,h:2.6,r:.62,tex:h,tex2:p,frost:l}),Fc({w:2.55,h:3.9,r:.95,tex:g,frost:l,crop:[0,.145,1,.855]})],qe=[h,p,d,f];Ge.forEach(R=>{u.add(R.G),R.G.visible=!1});let Ze=ti,Ke=new We(new tn(2,2)),O=new cs,xt=new Vs(-1,1,1,-1,0,1);Ke.frustumCulled=!1,O.add(Ke);let ot=(R,V,W={})=>new Zt({glslVersion:_n,vertexShader:Np,fragmentShader:R,uniforms:V,depthTest:!1,depthWrite:!1,defines:W}),gt=(R,V)=>{Ke.material=R,m.setRenderTarget(V),m.render(O,xt)},ve=(R,V,W={})=>new Bn(Math.max(2,R|0),Math.max(2,V|0),{type:Ze,depthBuffer:!1,...W}),Ot=ot(Fp,{...y,uN:{value:v.t},uDepth:{value:null},uB:{value:330},uT:{value:760},uCov:{value:.6},uSig:{value:.03},uFrame:{value:0},uCity:{value:0},uOff:{value:new ge},uPlane:{value:_()},uSteps:{value:64},uFl:{value:new zt(0,0,0,0)},uRes:{value:new ge}}),at=ot(Up,{...y,uCur:{value:null},uDist:{value:null},uHist:{value:null},uPrevVP:{value:w()},uDOff:{value:new ge},uRes:{value:new ge},uKeep:{value:.9}}),nt=ot(Op,{...y,uScene:{value:null},uDepth:{value:null},uCloud:{value:null},uCRes:{value:new ge},uFog:{value:1e-4}}),P=ot("precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0; void main(){ o=texture(uT0,v); }",{uT0:{value:null}});P.transparent=!0,P.blending=Dl,P.blendSrc=Nl,P.blendDst=Go;let b=new hn,q=new hn,me=new Vn,le=new Vn,Ae=_(),Pe=w(),ae=new ut(1,1,1),oe=ot(Bp,{uT0:{value:null},uE:{value:new ge},uFirst:{value:0}}),Re=ot(zp,{uT0:{value:null},uT1:{value:null},uE:{value:new ge},uMix:{value:.85}}),Ye=ot(Hp,{uT0:{value:null},uBloom:{value:null},uExp:{value:1},uTime:{value:0},uRush:{value:0},uIn:{value:0},uAir:{value:new zt(0,0,0,0)},uAirC:{value:_()},uNz:{value:v.t2},uShade:{value:_()},uRays:{value:_()},uRayC:{value:_()},uRes:{value:new ge}}),D=[[1.75,.5,72,4],[1.35,.42,64,4],[1,.36,54,4],[.85,.3,44,2],[.7,.25,34,0]],te=Ks.has("q")?+Ks.get("q"):bi?2:(navigator.hardwareConcurrency||4)>=8?0:1,G=null,we=0,Le=0,Ue=1;function lt(R,V){let[W,be,ne,fe]=D[te],Ve=typeof R=="number";we=Ve?R:Tn.clientWidth,Le=Ve?V:Tn.clientHeight,Ue=Ve?1:Math.min(devicePixelRatio||1,W)*(we*Le>26e5&&te?.85:1);let Ne=Math.round(we*Ue),Fe=Math.round(Le*Ue);if(m.setPixelRatio(1),m.setSize(Ne,Fe,!1),G){for(let an of[G.s,G.c,G.h0,G.h1,G.m,G.rf,G.rc,...G.d,...G.u])an.dispose();G.s.depthTexture?.dispose(),G.rf.depthTexture?.dispose()}let it=ve(Ne,Fe,{depthBuffer:!0,samples:fe});it.depthTexture=new ui(Ne,Fe,Un),it.depthTexture.minFilter=it.depthTexture.magFilter=jt;let mt=Math.round(Ne*be),Wt=Math.round(Fe*be),An=ve(Ne*.5,Fe*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:yi});G={w:Ne,h:Fe,cw:mt,ch:Wt,s:it,c:ve(mt,Wt,{count:2}),h0:ve(mt,Wt),h1:ve(mt,Wt),m:ve(Ne,Fe),rf:An,rc:ve(Ne*.25,Fe*.25,{count:2}),d:[],u:[],fresh:!0};for(let an=1;an<=6;an++)G.d.push(ve(Ne>>an,Fe>>an)),an<6&&G.u.push(ve(Ne>>an,Fe>>an));An.depthTexture=new ui(An.width,An.height,Un),An.depthTexture.minFilter=An.depthTexture.magFilter=jt,G.steps=ne,z.uRT.value=te<3?1:0,Ot.uniforms.uRes.value.set(mt,Wt),at.uniforms.uRes.value.set(mt,Wt),nt.uniforms.uCRes.value.set(mt,Wt),I.uRefl.value=An.texture;for(let an of[H,Z,De,Xe,ye.P,he,ce])an.material.uniforms.uH.value=Fe;u.aspect=Ne/Fe}lt();let _e=0,yt=innerWidth;addEventListener("resize",()=>{ht?.busy||bi&&innerWidth===yt||(yt=innerWidth,clearTimeout(_e),_e=setTimeout(lt,120))});let et=new Xr(m),Oe=null,Mt=-9,Lt=new Rn,un=new Rp({autoRaf:!1,lerp:.085,wheelMultiplier:.9});un.stop();let Kr=rn("main"),jr=rn("header"),Qr=()=>Math.max(1,Kr.offsetHeight-innerHeight),js=()=>At(scrollY/Qr()),eo=(R,V)=>{un.start(),un.scrollTo(R*Qr(),{duration:V??At(Math.abs(R-js())*17,1.6,8),easing:W=>W<.5?4*W*W*W:1-Math.pow(-2*W+2,3)/2})},Ei=[...document.querySelectorAll("main > section")].map(R=>{let[V,W]=R.dataset.at.split(",").map(Number);return{el:R,a:V,b:W,cab:"cabin"in R.dataset,on:null}}),Ss=R=>R.dataset.s?+R.dataset.s:Nh(+R.dataset.p),bs=[...document.querySelectorAll("#plan button")];bs.forEach(R=>R.addEventListener("click",()=>eo(Ss(R)))),bs.forEach(R=>{let V=Ss(R);V>0&&V<1&&(R.parentNode.style.left=V*100+"%")}),rn("#takeoff").addEventListener("click",()=>eo(Nh(.44),11));let la=rn("#alt"),Qs=rn("#planfill"),Bt={x:0,y:0,sx:0,sy:0,on:0,px:0},Xt=new ko;addEventListener("pointermove",R=>{Bt.x=R.clientX/innerWidth*2-1,Bt.y=1-R.clientY/innerHeight*2,Bt.on=1},{passive:!0}),addEventListener("pointerdown",R=>{Bt.x=R.clientX/innerWidth*2-1,Bt.y=1-R.clientY/innerHeight*2,Bt.on=1,R.pointerType==="touch"&&setTimeout(()=>{Bt.on=0},500)},{passive:!0}),document.addEventListener("pointerleave",()=>{Bt.on=0});let Jt=js(),Be=Fh(Jt),qt=om(Jt),ht=null,ss=-99,Yt=99,ca=1,Hi=0,E=0,B=0,j=new ge,Y=w(),J=0,Ce=0,Me=0,Ie=0,ze=-1,$e=_(),He=_(),_t=_(),je=z.uHits.value.map(R=>({v:R,age:9})),St=I.uRip.value,Qt=_(),Vt=_(),bt=_(),mn=null,Je=0,En=0,Pt=null,wi=-9,gn=null,er=(R,V,W)=>{let be=je[Je++%8];be.v.set(R,V,W,be.v.w*.4),be.age=0},Yn=[["#143a6b","#2468b4","#f3a93a"],["#b23a1e","#e8702c","#c5cbd3"],["#0f4a45","#1f8474","#bfe3d5"]],Zn=[0,0,0,0],Et=0,$t=9,vn=9,Ut=9,nn=!1,Hn=Ot.uniforms.uFl.value,ua=[0,.085,.2,.52],Es=null,Uh=0;function Oh(){if(!($t<1.7)){for(let R=0;R<3;R++)z.uLA.value[R].copy(z.uLB.value[R]);Et=(Et+1)%Yn.length,Yn[Et].forEach((R,V)=>z.uLB.value[V].set(R)),$t=0,Es?.("paint")}}function Bh(R){if(vn<.9)return;let V=u.position.y,W=Ot.uniforms.uB.value,be=Ot.uniforms.uT.value,ne=V<W?(W+90-V)/Math.max(R.y,.05):V>be?(be-70-V)/Math.min(R.y,-.03):900;ne=At(Math.abs(ne),420,3600);let fe=u.position.clone().addScaledVector(R,ne);fe.y=At(fe.y,W+50,be-60),Hn.set(fe.x,fe.y,fe.z,0),vn=0,nn=V<W,nn&&Te.strike(fe,new N(fe.x+(Math.random()-.5)*ne*.22,0,fe.z+(Math.random()-.5)*120),u.position),Es?.("thunder",ne)}let Ti=9,Oc=1,ha=0,ii=9,si=9,zh=0,Hh=0,Bc=0,tr=I.uWv.value;function kh(R){Ti<ns+.4||!ht&&(qt>.001||Math.abs(Be-is)<.012)||(Ti=0,Oc=R>0?1:-1,Bc|=1,Es?.("roll"))}function Gh(){ii<1.9||(ii=0,Bc|=2,Es?.("cabin"))}function Vh(R,V){if(si<.7||R.y>-.002)return;let W=Math.min(260,-u.position.y/R.y);tr.set(u.position.x+R.x*W,u.position.z+R.z*W,0,0),zh=tr.y,Hh=V,si=0,Es?.("wave")}function lm(R){{let W=Ti<ns&&(F.position.y<70||!ht&&qt>0)?5:1;de.U.uT.value=Ti,Ti+=R*W,ha=Ti<ns?tm(Ti/ns)*Oc:0,de.G.visible=Ti<4.6,de.U.uDir.value=Oc}ii<9&&(ii+=R,z.uCab.value=ii<.55?It(20,-20,ii/.55):ii<.8?-20:ii<1.7?It(-20,20,(ii-.8)/.9):99,ii>1.8&&(ii=9)),si<9&&(si+=R,tr.z=1+si*11+si*si*26,tr.y=zh+Zn[0]-Hh,tr.w=Ee(0,.08,si)*(1-Ee(1.9,3.4,si)),si>3.5&&(si=9,tr.w=0)),Z.material.uniforms.uWz.value=Zn[0],$t+=R;{let W=At($t/1.6),be=It(20.5,-21,W*W*(3-2*W));z.uLF.value=$t>1.7?-40:be,z.uLG.value=$t>1.7?0:1-Ee(1.35,1.65,$t),(be<15||$t>1.7)&&L.marks.forEach(ne=>{ne.color.set(Yn[Et][2]),ne.emissive.set(Yn[Et][2])})}vn+=R;let V=0;vn<1.6&&ua.forEach((W,be)=>{vn>W&&(V+=[1,.55,.9,.35][be]*Math.exp(-(vn-W)*[16,20,9,5][be]))}),Hn.w=V*(3.2+3.4*Math.max(0,y.uSunI.value-.9)),Te.o.visible=nn&&V>.015,Te.U.uI.value=V,Te.U.uP.value=At(vn/.05),Uh=V*(nn?.55:.3),Ut+=R,pe.uBurst.value=Ut<3.6?Ut<.55?1-Math.pow(1-Ut/.55,3):1-Ee(1.1,3.5,Ut):0}let cm=R=>{if(pe.uMorph.value<.97)return!1;let V=(-150-u.position.z)/R.z,W=u.position.x+R.x*V-pe.uMP.value.x,be=u.position.y+R.y*V-pe.uMP.value.y;return V>0&&Math.hypot(W,be)<pe.uMS.value*.5},um=()=>{F.updateMatrixWorld(!0);let R=Xt.intersectObjects([...L.engines.map(W=>W.feel),...L.touchable],!1)[0];if(R)return R.object.userData.engine!==void 0?["engine",R.object.userData.engine]:R.object===L.touchable[5]?["tail"]:["hull",L.G.worldToLocal(R.point.clone()).x];let V=Xt.ray.direction;return cm(V)?["mark"]:V.y>.012||u.position.y>700&&V.y<-.03?["sky"]:["ground"]},tt={on:!1,i:0,t:0,k:0,shake:0,over:-1,glow:0,n:0,quit:!1},hm=R=>1+(1.9+1)*Math.pow(R-1,3)+1.9*Math.pow(R-1,2),nr=rn("#enginetip");L.engines.forEach(R=>R.doors.forEach(V=>{V.children[1].visible=!1}));function Wh(R){tt.on||K.G.visible||(Object.assign(tt,{on:!0,i:R,t:0,n:0,quit:!1,s0:Jt}),bn.classList.add("show"),mn?.())}function dm(R){let V=L.engines[tt.i];if(tt.glow+=((tt.over>=0?1:0)-tt.glow)*(1-Math.exp(-R*7)),tt.over>=0&&(L.fans[tt.over].rotation.z+=R*16*tt.glow),!tt.on){tt.k=0,tt.shake=0,ue.G.visible&&(ue.G.visible=!1,Qe.intensity=0);return}!tt.quit&&Math.abs(Jt-tt.s0)>.006&&(tt.quit=!0,bn.classList.remove("show")),tt.t+=R*(tt.quit?tt.t<3.4?6:2:1);let W=tt.t,be=At(W<3.35?hm(At((W-.75)/1.15)):1-Math.pow(At((W-3.35)/.5),3),0,1.2),ne=Ee(0,1.6,W)*(1-Ee(5.1,6.2,W)),fe=At((W-3.92)/1.35);tt.k=Ee(.05,1.15,W)*(1-Ee(4.75,6.1,W)),tt.quit&&(tt.k*=At(1-(Math.abs(Jt-tt.s0)-.006)*45)),tt.shake=ne*.16*(be>.5?.6:1)+(W>3.92?1.5*Math.exp(-(W-3.92)*2.6):0),V.lip.position.z=V.inlet.position.z=-1.75*be,V.F.position.z=.72-.95*be,V.bm.visible=be<.03,V.doors.forEach(Fe=>{Fe.rotation.z=Fe.userData.s*1.28*be,Fe.children[1].visible=be>.01}),ue.wave2.visible=F.position.y<14,V.cowl.position.z=1.75*be,V.cone.position.z=2.1*be,V.core.visible=be>.004,V.stages.forEach(Fe=>{Fe.position.z=Fe.userData.z+Fe.userData.to*be,Fe.rotation.z+=R*Fe.userData.spin*(4+ne*15)}),L.fans[tt.i].rotation.z+=R*ne*24;let Ve=1+.22*Math.sin(W*19)+.12*Math.sin(W*43);V.hot.color.setRGB(3.4*Ve*ne+.3,1.35*Ve*ne+.1,.32*Ve*ne),ue.G.visible=!0,F.updateMatrixWorld(!0),ue.G.position.copy(L.G.localToWorld(He.copy(V.E.position))),ue.G.quaternion.copy(F.quaternion);let Ne=ue.U;if(Ne.uTime.value=Me,Ne.uSuck.value=ne*(1-Ee(3.7,3.95,W)),Ne.uJet.value=Ee(3.9,4.05,W)*(1-Ee(4.7,5.9,W)),Ne.uWave.value=fe>0&&fe<1?1-Math.pow(1-fe,2):0,Qe.position.copy(L.G.localToWorld(He.set(V.E.position.x+V.s*.7,V.E.position.y+.1,V.E.position.z+(W<3.9?2.4:5.2)))),Qe.intensity=be*ne*42*Ve+(W>3.92?260*Math.exp(-(W-3.92)*2.2):0),W>3.92&&tt.n<14){let Fe=Math.floor((W-3.92)/.055);for(;tt.n<Fe&&tt.n<14;){let it=tt.n++,mt=Math.ceil(it/2)*(it%2?1:-1)*2.7;er(V.s*1.9,.35,-4.5+mt),it<4&&St[En++%6].set(F.position.x+V.s*(4+it*2.5),-4+it*4,Me)}}W>6.25&&(tt.on=!1,tt.k=0,bn.classList.remove("show"),V.lip.position.z=V.inlet.position.z=0,V.F.position.z=.72,V.bm.visible=!0,V.core.visible=!1,V.cowl.position.z=V.cone.position.z=0,V.doors.forEach(Fe=>{Fe.rotation.z=0,Fe.children[1].visible=!1}))}addEventListener("click",R=>{if(R.target.closest("a,button,input,label,#after,#laptop")||ht?.moved||(Xt.setFromCamera(He.set(R.clientX/innerWidth*2-1,1-R.clientY/innerHeight*2,.5),u),bn.classList.contains("past")||K.G.visible||tt.on))return;let[V,W]=um();V==="engine"?Wh(W):V==="tail"?Oh():V==="mark"?Ut>3.4&&(Ut=0,Es?.("burst")):V==="sky"&&ze<0?Bh(Xt.ray.direction):V==="hull"?F.position.y>90?kh(W):Gh():V==="ground"&&F.position.y<40&&Vh(Xt.ray.direction,Zn[0])});let ws=!1;function fm(R,V){let W=null,be=Bt.on&&!K.G.visible&&!(ht&&ht.busy)&&ze<0&&!tt.on;if(tt.over=-1,be){Xt.setFromCamera(He.set(Bt.x,Bt.y,.5),u),F.updateMatrixWorld(!0);let Fe=Xt.intersectObjects([...L.engines.map(mt=>mt.feel),...L.touchable],!1)[0];Fe&&Fe.object.userData.engine!==void 0&&(tt.over=Fe.object.userData.engine);let it=tt.over<0?Fe:null;if(tt.over>=0){let mt=L.engines[tt.over].E;L.G.localToWorld(He.set(mt.position.x,mt.position.y-1.5,mt.position.z)).project(u),nr.style.transform=`translate(${((He.x*.5+.5)*Tn.clientWidth).toFixed(0)}px,${((.5-He.y*.5)*Tn.clientHeight).toFixed(0)}px)`}else if(it)if(W=it,L.G.worldToLocal(bt.copy(it.point)),!Pt||bt.distanceTo(Qt)>.85){let mt=je[Je++%8];mt.v.set(bt.x,bt.y,bt.z,mt.age>1.6?0:mt.v.w*.5),mt.age=0,Pt=mt,Qt.copy(bt),gn?.()}else Pt.age=Math.min(Pt.age,.34);else if(V[1]<30&&Xt.ray.direction.y<-.002){let mt=-Xt.ray.origin.y/Xt.ray.direction.y;mt<170&&(bt.copy(Xt.ray.origin).addScaledVector(Xt.ray.direction,mt),bt.distanceTo(Vt)>1.5+mt*.03&&Me-wi>.09&&(St[En++%6].set(bt.x,bt.z,Me),Vt.copy(bt),wi=Me))}}W||(Pt=null);let ne=0;for(let Fe of je){Fe.age+=R;let it=Fe.age<.36?1:0;Fe.v.w+=(it-Fe.v.w)*(1-Math.exp(-R*(it?11:2.6))),Fe.v.w<.002&&(Fe.v.w=0),ne=Math.max(ne,Fe.v.w)}L.frames.forEach(Fe=>{Fe.visible=ne>.004}),Tn.style.cursor=tt.over>=0?"pointer":W?"crosshair":"",rn("#photopad").style.cursor=tt.over>=0?"pointer":"",ws=W&&bt.z>9&&bt.y>2,ws&&(L.G.localToWorld(He.set(0,9.3,17)).project(u),nr.style.transform=`translate(${((He.x*.5+.5)*Tn.clientWidth).toFixed(0)}px,${At((.5-He.y*.5)*Tn.clientHeight-60,76,innerHeight-90).toFixed(0)}px)`,Tn.style.cursor="pointer");let fe=F.position.y>90,Ve=!ws&&tt.over<0&&W&&!(Bc&(fe?1:2))&&(fe||F.position.y<12);W&&!ws&&(Tn.style.cursor="pointer"),Ve&&(L.G.localToWorld(He.set(0,3.2,-2)).project(u),nr.style.transform=`translate(${((He.x*.5+.5)*Tn.clientWidth).toFixed(0)}px,${At((.5-He.y*.5)*Tn.clientHeight-52,76,innerHeight-90).toFixed(0)}px)`);let Ne=ws?"Click to repaint the aircraft":Ve?fe?"Click to roll the aircraft":"Click to wave the cabin lights":"Click to start the engine";(ws||Ve||tt.over>=0)&&nr.firstChild.textContent!==Ne&&(nr.firstChild.textContent=Ne),nr.classList.toggle("on",(tt.over>=0||ws||Ve)&&!bi&&!tt.on),L.engines[0].lip.material.emissive&&L.engines.forEach((Fe,it)=>{Fe.lip.material.emissive.set("#ffae42"),Fe.lip.material.emissiveIntensity=(it===tt.over||tt.on&&it===tt.i,0)})}function ir(R,V){Me+=R;let W=Yt<5?It(7,1,Ee(1.2,4,Yt)):1,be=Be;ht?(Be=ht.p,qt=0):(Jt+=(V-Jt)*(1-Math.exp(-R*7)),Math.abs(V-Jt)<1e-6&&(Jt=V),Be=Fh(Jt),qt=om(Jt)),E=It(E,(Be-be)/Math.max(R,.001),1-Math.exp(-R*6)),Ce=Math.min(1,Ce+R/1.6),y.uTime.value=Me;let ne=Dp(ht?ht.sky:Be),fe=im(Be),Ve=jy(Be+.058*Ee(.3,.8,qt)*(1-Ee(is,.79,Be))),Ne=At((1.25-u.aspect)/.7);y.uZen.value.set(...ne.z),y.uMid.value.set(...ne.m),y.uHor.value.set(...ne.h),y.uBand.value.set(...ne.b),y.uSunC.value.set(...ne.s),y.uSunI.value=ne.i,y.uStars.value=ne.st,y.uAmb.value=ne.am;let Fe=ne.e*Math.PI/180,it=ne.a*Math.PI/180;y.uSun.value.set(Math.sin(it)*Math.cos(Fe),Math.sin(Fe),-Math.cos(it)*Math.cos(Fe)).normalize();let mt=fe[0],Wt=Ee(zn+1,60,fe[1]),An=Wt*(1-Ee(.9,.95,Be));F.position.set(Math.sin(Me*.5)*.35*An,fe[1]+Math.sin(Me*.73)*.3*An,0),F.rotation.set(fe[2]*Math.PI/180+Math.sin(Me*.6)*.004*An,0,(fe[3]+Math.sin(Me*.41)*.9*An)*Math.PI/180,"YXZ"),F.rotation.z+=ha,F.position.y+=ha?Math.sin(Math.PI*At(Ti/ns))*1.7:0,Zn=fe,be<.952&&Be>=.952&&Be<.98&&(ss=Me);let an=Me-ss,_m=an<3?-.4*Math.exp(-an*2.9)*Math.sin(an*6.2):0,ym=-.85*Ee(.112,.124,Be)*(1-Ee(.128,.15,Be));F.position.y+=_m,F.rotation.x+=(ym+(an<3?1.1*Math.exp(-an*2.4)*Math.sin(an*4.6):0))*Math.PI/180;let sd=[[.229,.247,.877,.895],[.236,.254,.884,.902],[.221,.238,.87,.888]].map(ie=>1-Ee(ie[0],ie[1],Be)+Ee(ie[2],ie[3],Be));L.gear.visible=!0;let Mm=Math.sin(F.rotation.x);L.legs.forEach((ie,ct)=>{let dn=sd[ct],Gi=ie.userData;ie.visible=dn>.02,ie.rotation.x=ct===2?(1-dn)*-1.5:0,ie.rotation.z=ct===0?(1-dn)*-1.45:ct===1?(1-dn)*1.45:0;let Pn=F.position.y-zn-Gi.at[1]*Mm;Gi.wheel.position.y=Gi.base-At(Pn,-.34,.36)*(dn>.98?1:dn)}),L.doors.forEach(ie=>{let ct=sd[ie.k],dn=ie.k===2?Math.min(1,ct*4):Math.pow(Math.sin(Math.PI*At(ct,0,1)),.6);ie.g.visible=dn>.02,ie.g.rotation.z=ie.k===2?-ie.s*1.45*dn:-ie.s*1.35*dn});let fa=ht?0:Math.max(.55*(1-Ee(.238,.285,Be)),Ee(.85,.885,Be)),rd=ht?0:Ee(.9525,.9565,Be)*(1-Ee(.978,.987,Be)),od=ie=>z.uFlex.value*Math.pow(Math.max(ie-2,0)/15,2);L.flaps.forEach(ie=>{let ct=ie.userData;ie.visible=fa>.015,ie.rotation.x=fa*.62,ie.position.set(ie.position.x,ct.y-fa*.2+od(ct.x),ct.z+fa*.62)}),L.spoilers.forEach(ie=>{ie.visible=rd>.01,ie.rotation.x=-rd*.92,ie.position.y=ie.userData.y+od(ie.userData.x)});{let ie=ce.material.uniforms,ct=Ee(.955,.959,Be)*(1-Ee(.97,.981,Be));ce.visible=ct>.01&&!ht,ie.uV.value=ct,ie.uTime.value=Me,ie.uCol.value.set(...ne.h).multiplyScalar(.8).addScaledVector(He.set(...ne.m),.7).addScalar(.09)}L.fans.forEach((ie,ct)=>{ie.rotation.z+=R*(3+22*Ee(.08,.16,Be)*(1-Ee(.965,1,Be)*.85))*1});let ad=72*Ee(.1,.155,Be)*(1-Ee(.2,.225,Be));ft+=ad*R;let qc=fe[1]-zn;xe=It(xe,At(ad+At((mt-re)/Math.max(R,.004),0,60),0,90),1-Math.exp(-R*7)),re=mt,I.uRoll.value=Z.material.uniforms.uRoll.value=ft,I.uHigh.value=Math.max(0,qc),L.legs.forEach(ie=>{ie.userData.wheel.rotation.x-=Math.min(xe/ie.userData.r,47)*R});let Yc=xe/72*(1-Ee(0,.5,qc));F.position.y+=(Math.sin(Me*43)*.012+Math.sin(Me*27.3)*.01)*Yc,F.rotation.x+=Math.sin(Me*33)*9e-4*Yc,F.rotation.z+=Math.sin(Me*21.7)*.0012*Yc;{let ie=Xe.material.uniforms;ie.uV.value=At(xe/72)*(1-Ee(.05,1.6,qc))*(1+1.6*Ee(.95,.953,Be)*(1-Ee(.955,.972,Be))),ie.uTime.value=Me,ie.uCol.value.set(...ne.h).multiplyScalar(.75).addScaledVector(He.set(...ne.m),.5).addScalar(.06),Xe.visible=ie.uV.value>.02}if(dm(R),lm(R),Yt<5){if(Yt+=R*ca,Z.material.uniforms.uFront.value=It(1150,-2950,Math.pow(At((Yt-.15)/1.9),1.6)),z.uCab.value=It(-20,20,At((Yt-1.5)/1.1)),Yt>2.75&&bn.classList.contains("boot")){bn.classList.remove("boot");let ie=Ei.find(ct=>ct.on);ie&&qh(ie.el.querySelector("h1,h2"))}Yt>=5&&(Z.material.uniforms.uFront.value=-1e6,z.uCab.value=99)}Bt.sx+=(Bt.x*Bt.on-Bt.sx)*(1-Math.exp(-R*3)),Bt.sy+=(Bt.y*Bt.on-Bt.sy)*(1-Math.exp(-R*3));let ld=1+Ne*.75,cd=Ee(.13,.18,Be)*(1-Ee(.2,.23,Be))+Ee(.945,.953,Be)*(1-Ee(.955,.975,Be)),Zc=Yt<5?Math.pow(1-At(Yt/4.7),3):0;_t.set(Ve[0]*ld-Zc*3,Ve[1]+Zc*9.5,Ve[2]*ld-Zc*26),_t.applyAxisAngle($e.set(0,1,0),-Bt.sx*.07+Math.sin(Me*.13)*.012),_t.y+=Bt.sy*-1.1*(_t.y>0?1:.25);let Sm=Math.max(1.05,fe[1]+_t.y);u.position.set(_t.x+Math.sin(Me*31)*.035*cd,Sm+Math.sin(Me*37)*.05*cd,_t.z),$e.set(Ve[3],fe[1]+Ve[4]+Ne*(Ve[4]>5?-2:0),Ve[5]),u.up.set(0,1,0),u.lookAt($e),u.fov=Ve[6]+Ne*8;let Jc=It(Ve[7],0,Ne),$c=It(Ve[8],Ve[8]*.5+.13,Ne);u.setViewOffset(G.w,G.h,-Jc*G.w,$c*G.h,G.w,G.h),u.updateProjectionMatrix(),u.updateMatrixWorld(!0);let pa=qt>0&&qt<1;if(Hi=0,K.G.visible=pa,K.light(pa?Ee(.02,.3,qt)*(1-Ee(.72,.98,qt)):0),pa){b.copy(u.quaternion),me.setFromQuaternion(b,"YXZ"),q.setFromEuler(le.set(0,me.y,0)),K.G.position.copy(u.position).add(Ae.set(0,0,7.6).applyQuaternion(q)),K.G.quaternion.copy(q),K.lamps.position.copy(K.G.position),K.lamps.quaternion.copy(q);let ie=kn=>kn*kn*kn*(kn*(kn*6-15)+10),ct=ie(At(qt/.42))*(1-ie(At((qt-.7)/.3)));Hi=ct;let dn=Gp(40,u.aspect),Gi=Ee(.3,1,ct),Pn=It(-7.6,-2.4,Ee(.08,.56,ct)),As=Ee(0,.3,ct),Ai=q.clone().invert().multiply(b).slerp(dn.q,Gi);Ae.set(0,0,Pn).lerp(dn.pos,Ee(.32,1,ct)),Ae.z+=7.6,u.position.add(Ae.applyQuaternion(q)),u.quaternion.copy(q).multiply(Ai),u.fov=It(u.fov,40,ct);let Rs=It(Jc*(1-As),Ne>.5?0:.145,Ee(.35,1,ct)),lr=It($c*(1-As),Ne>.5?.13:.02,Ee(.35,1,ct));u.setViewOffset(G.w,G.h,-Rs*G.w,lr*G.h,G.w,G.h),u.updateProjectionMatrix(),K.win.color.setRGB(...ne.h).lerp(ae,.35)}if(ht){let ie=ht;ie.yaw+=(ie.ty-ie.yaw)*(1-Math.exp(-R*9)),ie.pit+=(ie.tp-ie.pit)*(1-Math.exp(-R*9)),ie.dist+=(ie.td-ie.dist)*(1-Math.exp(-R*7)),u.clearViewOffset(),u.fov=38;let ct=ie.dist*(1+At((1.2-u.aspect)/.7)*.9);u.position.set(Math.sin(ie.yaw)*Math.cos(ie.pit)*ct,Math.max(.9,fe[1]+Math.sin(ie.pit)*ct),-Math.cos(ie.yaw)*Math.cos(ie.pit)*ct),u.lookAt(0,fe[1]+.4,-1),u.updateProjectionMatrix()}if(tt.k>5e-4){let ie=tt.i?-1:1,ct=1+Ne*.95,dn=b.copy(u.quaternion),Gi=u.fov;F.updateMatrixWorld(!0);let Pn=L.G.localToWorld(new N(5.75*ie+ie*(5.6+tt.t*.25)*ct,-.95,-5.1-(7.2-tt.t*.35)*ct)),As=L.G.localToWorld(new N(5.75*ie,-2.05,-2.9));Pn.y=Math.max(1.1,Pn.y);let Ai=u.position.clone();u.position.copy(Pn),u.lookAt(As);let Rs=u.quaternion.clone();if(u.position.lerpVectors(Ai,Pn,tt.k),Ai.z>F.position.z){let kn=Math.sin(tt.k*Math.PI);u.position.x+=ie*9*kn,u.position.y=Math.max(1.1,u.position.y-1.5*kn)}u.quaternion.copy(dn).slerp(Rs,tt.k);let lr=tt.shake*.09;u.position.x+=Math.sin(Me*61)*lr,u.position.y+=Math.sin(Me*73)*lr,u.fov=It(Gi,40,tt.k),u.view?.enabled&&u.setViewOffset(G.w,G.h,u.view.offsetX*(1-tt.k),u.view.offsetY*(1-tt.k)+Ne*.1*G.h*tt.k,G.w,G.h),u.updateProjectionMatrix()}if(u.updateMatrixWorld(!0),window.__cam){let ie=window.__cam;u.clearViewOffset(),u.fov=ie[6]||30,u.position.set(ie[0],fe[1]+ie[1],ie[2]),u.lookAt(ie[3],fe[1]+ie[4],ie[5]),u.updateProjectionMatrix(),u.updateMatrixWorld(!0)}y.uCam.value.copy(u.position),y.uInvP.value.copy(u.projectionMatrixInverse),y.uCamW.value.copy(u.matrixWorld),x.position.copy(u.position),fm(R,fe);let bm=Ee(-.5,3,ne.e)*(ne.st>.9?.5:1);X.position.copy(F.position).addScaledVector(y.uSun.value,60),X.target.position.copy(F.position),X.color.setRGB(...ne.s),X.intensity=ne.i*1.25*bm,y.uAmb.value+=Uh,se.position.copy(u.position).add(He.set(-10,26,0)),se.target.position.copy(F.position);{let ie=1-Ee(.18,.26,Be);se.color.set(ie>.01?"#ffe6cc":"#9db8ff"),se.intensity=Math.max(ie*1.15,ne.st*1.7*Ee(.78,.86,Be))}let Em=Ee(500,820,fe[1])*(1-Ee(.76,.84,Be));if(y.uBelow.value.set(...ne.h).lerp(He.set(...ne.m),.3).multiplyScalar(It(.12,.62,Em)),Math.abs(Be-Mt)>.008){let ie=Oe;Oe=et.fromScene(C,0,.1,100),M.environment=Oe.texture,ie?.dispose(),Mt=Be}M.environmentIntensity=ne.am*1.05,F.updateMatrixWorld(!0),z.uShipI.value.copy(F.matrixWorld).invert();let wm=Math.max(ne.st,.25);L.M.body.emissiveIntensity=It(0,1.7,Ee(.02,.5,ne.st))*(Yt<5?It(6,1,Ee(1.2,4,Yt)):1),H.material.uniforms.uGain.value=It(.35,1,wm)*(Yt<5?(Yt<2.15?0:Yt<2.24?1.8:Yt<2.33?.1:It(1.9,1,At((Yt-2.33)*1.6)))*It(3.2,1,Ee(1.2,4,Yt)):1),H.material.uniforms.uBeam.value=1-Ee(.27,.33,Be)+Ee(.85,.875,Be),H.material.uniforms.uTime.value=De.material.uniforms.uTime.value=Me;let ro=fe[1]<760||Be>.78;U.visible=ro,U.position.set(u.position.x,0,u.position.z),I.uGo.value=mt,Z.position.z=mt,Z.visible=ro,A.value=1-Ee(110,430,fe[1]);{ye.G.visible=ro&&(Be<.3||Be>.86),ye.G.position.z=mt+(Be<.5?330:-17130);let ie=Math.max(.12,Ee(0,.5,ne.st));ye.lit.forEach(ct=>{ct.emissiveIntensity=ct.userData.k*ie*(Yt<5?(Yt<.8?0:Yt<.88?.7:Yt<.97?.15:1)*W*.8:1)}),ye.P.material.uniforms.uGain.value=ie}Z.material.uniforms.uGain.value=It(.25,1.1,Ee(0,.6,ne.st))*W,I.uLand.value=(1-Ee(6,26,fe[1]))*It(.2,1,ne.st);let or=Be<.5,ud=or?11400:0,Ts=ht?fe[1]<700?Math.max(.12,ne.st):0:or?.55*(1-Ee(.3,.36,Be)):Ee(.77,.84,Be);I.uCityG.value=Ts,I.uCityZ.value=ud,De.visible=Ts>.01;let Kc=Ee(.963,.998,Be);pe.uMorph.value=Kc;let Tm=It(1,.62,Ne);pe.uMS.value=54*Tm,pe.uMP.value.set(It(12,0,Ne),It(47,62,Ne),-150-mt),De.position.z=$.o.position.z=he.position.z=mt+ud,$.o.visible=Ts>(or?.3:.01),$.o.scale.y=or?.36:1,he.visible=!or&&Ts>.01,$.o.material.uniforms.uK.value=Math.max(.12,ne.st)*(or?.9:1.25)*Math.min(1,Ts*2),he.material.uniforms.uGain.value=Ts,he.material.uniforms.uTime.value=Me;{let ie=k.m.uniforms;ie.uK.value=Ee(830,985,fe[1])*(1-.55*ne.st),k.G.visible=ie.uK.value>.01,ie.uTime.value=Me,ie.uCol.value.set(...ne.h).multiplyScalar(1.05).addScaledVector(He.set(...ne.s),Math.min(ne.i,3)*.42).addScaledVector(He.set(...ne.m),.22)}z.uFlex.value=It(-.24,.66,Ee(.15,.2,Be)*(1-Ee(.951,.963,Be)))+.3*Ee(.192,.204,Be)*(1-Ee(.206,.235,Be))-(Me-ss<3?.34*Math.exp(-(Me-ss)*2.6)*Math.sin((Me-ss)*8.5):0)+Math.sin(Me*1.3)*.03*Wt+Math.sin(Me*37)*.012*At(xe/72)*(1-Wt),De.material.uniforms.uGain.value=Ts*5;let hd=Ee(.33,.4,Be)*(1-Ee(.74,.8,Be));if(Ye.uniforms.uShade.value.set((1-Ne)*Math.max(.48,hd*.86),0,Ne*Math.max(.5,hd*.9)),Kc>.5){Xt.setFromCamera(He.set(Bt.x,Bt.y,.5),u);let ie=(-150-Xt.ray.origin.z)/Xt.ray.direction.z;pe.uPtr.value.set(Xt.ray.origin.x+Xt.ray.direction.x*ie,Xt.ray.origin.y+Xt.ray.direction.y*ie,Bt.on*Ee(.9,1,Kc))}else pe.uPtr.value.z=0;B+=R*It(4,42,Wt);let xn=Ot.uniforms;xn.uOff.value.set(900,-mt-B);let ma=Ee(.3,.4,Be)*(1-Ee(.79,.87,Be));xn.uCov.value=It(It(.5,.41,Ee(.8,.9,Be)),.74,ma)-Ee(.95,1,Be)*.1,xn.uB.value=It(330,430,ma),xn.uT.value=It(760,985,ma),xn.uSig.value=It(.022,.032,ma),xn.uPlane.value.copy(F.position),xn.uCity.value=Ee(.78,.85,Be)*.22,xn.uFrame.value=J++%64;for(let ie of["uB","uT","uCov","uSig","uFrame"])z[ie].value=xn[ie].value;z.uOff.value.copy(xn.uOff.value),z.uLowG.value=ro?1:0,nt.uniforms.uFog.value=It(75e-6,6e-5,Ee(.8,.9,Be));let di=-1,ga=Math.tan(u.fov*Math.PI/360),va=ga*u.aspect;if(Ge.forEach((ie,ct)=>{let[dn,Gi]=Qy[ct],Pn=(Be-dn)/(Gi-dn),As=Pn>0&&Pn<1&&!ht;if(ie.G.visible=As,!As)return;di=ct;let Ai=1-Math.pow(1-At(Pn/.36),3),Rs=Math.pow(At((Pn-.68)/.32),2.6),lr=(Pn-.36)*.5,kn=ct===2,xa=Ne>.5?(kn?4.5:6.2)/(va*2*.92):Math.max((kn?5.6:4.1)/(ga*2*.8),(kn?3.4:5.9)/(va*2*.5)),jc=-(xa+(1-Ai)*150-Rs*(xa+2)-lr*.5),Am=Ne>.5?0:va*xa*(kn?.42:.405),Rm=Ne>.5?ga*xa*(kn?.3:.34):0;ie.G.position.set(Am+Rs*4.6+(1-Ai)*16-Jc*2*va*-jc,Rm-(1-Ai)*9+Math.sin(Me*.8+ct)*.035-$c*2*ga*-jc,jc),ie.G.rotation.set(-Bt.sy*.1+Math.sin(Me*.5+ct)*.012,(Ne>.5?0:-.24)-(1-Ai)*.7+Bt.sx*.16+Math.sin(Me*.43+ct*2)*.016-Rs*.5,(1-Ai)*.22),ie.u.uClear.value=Ee(.2,.5,Pn)*(bi?1.3:[.98,.98,1.12][ct]);let Cm=u.matrixWorldInverse;if(ie.u.uSunV.value.copy(y.uSun.value).transformDirection(Cm),ie.u.uSunCol.value.set(...ne.s).multiplyScalar(ne.i*.4),ie.u.uSkyC.value.set(...ne.m).multiplyScalar(.5).addScaledVector(He.set(...ne.h),.55).multiplyScalar(ne.am),ie.u.uGainW.value=1.06/ne.x,ct===1){let fd=At((Pn-.3)/.42)*2.999,Qc=Math.floor(fd);ie.u.uA.value=qe[Qc],ie.u.uA2.value=qe[Qc+1],ie.u.uX.value=Ee(.25,.75,fd-Qc)}}),di!==ze){ze=di;let ie=rt.image;di===0?ie.play().catch(()=>{}):ie.pause()}if(di===0&&Se&&Se.readyState>2&&!Se.paused&&(Ge[0].u.uA.value=rt),di>=0&&Bt.on&&!bi){Xt.setFromCamera(He.set(Bt.x,Bt.y,.5),u);let ie=Xt.intersectObject(Ge[di].pane)[0];ie?Ge[di].wipeAt(ie.uv):Ge[di].lift()}(Ie+=R)>.12&&(Ie=0,di>=0&&Ge[di].regrow()),m.info.reset();let dd=ro?1-Ee(20,90,fe[1]):0;if(I.uReflA.value=dd,dd>.01){Lt.copy(u,!1),Lt.position.set(u.position.x,-u.position.y,u.position.z),Lt.up.set(0,-1,0);let ie=u.getWorldDirection(He);$e.copy(Lt.position).add(_t.set(ie.x,-ie.y,ie.z)),Lt.up.set(0,1,0),Lt.lookAt($e),Lt.updateMatrixWorld(!0),Lt.projectionMatrix.copy(u.projectionMatrix),Lt.projectionMatrixInverse.copy(u.projectionMatrixInverse),I.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Lt.projectionMatrix).multiply(Lt.matrixWorldInverse),U.visible=!1,x.position.copy(Lt.position),m.setRenderTarget(G.rf),m.clear(),m.render(M,Lt),U.visible=!0,Pe.copy(y.uCamW.value),y.uCam.value.copy(Lt.position),y.uCamW.value.copy(Lt.matrixWorld),xn.uDepth.value=G.rf.depthTexture,xn.uSteps.value=26,xn.uRes.value.set(G.rc.width,G.rc.height),gt(Ot,G.rc),P.uniforms.uT0.value=G.rc.textures[0],gt(P,G.rf),y.uCam.value.copy(u.position),y.uCamW.value.copy(Pe),x.position.copy(u.position),m.shadowMap.autoUpdate=!1}m.setRenderTarget(G.s),m.clear(),m.render(M,u),m.shadowMap.autoUpdate=!0,xn.uDepth.value=G.s.depthTexture,xn.uSteps.value=G.steps,xn.uRes.value.set(G.cw,G.ch),gt(Ot,G.c);let ar=at.uniforms;ar.uCur.value=G.c.textures[0],ar.uDist.value=G.c.textures[1],ar.uHist.value=G.h0.texture,ar.uDOff.value.set(xn.uOff.value.x-j.x,xn.uOff.value.y-j.y),ar.uPrevVP.value.copy(Y),ar.uKeep.value=G.fresh?0:.9,G.fresh=!1,gt(at,G.h1),[G.h0,G.h1]=[G.h1,G.h0],j.copy(xn.uOff.value),Y.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),nt.uniforms.uScene.value=G.s.texture,nt.uniforms.uDepth.value=G.s.depthTexture,nt.uniforms.uCloud.value=G.h0.texture,gt(nt,G.m),ue.U.uDepth.value=G.s.depthTexture,ue.U.uH.value=G.h,Te.U.uDepth.value=G.s.depthTexture,(ue.G.visible||k.G.visible||Te.o.visible||de.G.visible)&&(k.G.position.copy(F.position),k.G.rotation.set(0,0,F.rotation.z-ha),de.G.position.copy(F.position),de.U.uDepth.value=G.s.depthTexture,de.U.uCol.value.copy(k.m.uniforms.uCol.value).multiplyScalar(1.15),k.m.uniforms.uDepth.value=G.s.depthTexture,m.setRenderTarget(G.m),m.render(ee,u));let ki=G.m;G.d.forEach((ie,ct)=>{oe.uniforms.uT0.value=ki.texture,oe.uniforms.uE.value.set(1/ki.width,1/ki.height),oe.uniforms.uFirst.value=ct?0:1,gt(oe,ie),ki=ie});for(let ie=4;ie>=0;ie--)Re.uniforms.uT0.value=ki.texture,Re.uniforms.uT1.value=G.d[ie].texture,Re.uniforms.uE.value.set(1/ki.width,1/ki.height),gt(Re,G.u[ie]),ki=G.u[ie];let $n=Ye.uniforms;$n.uT0.value=G.m.texture,$n.uBloom.value=ki.texture,$n.uExp.value=ne.x,$n.uTime.value=Me,$n.uRush.value=At(Math.abs(E)*.3,0,.022),$n.uIn.value=Ee(0,1,Ce)*(Yt<5?It(.1,1,Ee(1.2,4,Yt)):1),$n.uRes.value.set(G.w,G.h);{let ie=fe[1],ct=K.G.visible||ht?0:1,dn=Ee(300,420,ie)*(1-Ee(800,990,ie))*ct;$n.uAir.value.set(dn*.85,Math.max(Ee(430,640,ie)*(1-Ee(.355,.425,Be))*Ee(.25,.3,Be),Ee(.812,.835,Be)*(1-Ee(.86,.885,Be)))*ct,Math.exp(-Math.pow((ie-655)/55,2))*.42*ct,0),$n.uAirC.value.set(...ne.h).multiplyScalar(.42).addScaledVector(He.set(...ne.m),.42).addScaledVector(He.set(...ne.s),Math.min(ne.i,3)*.1)}{$e.copy(y.uSun.value).multiplyScalar(9e3).add(u.position).project(u);let ie=u.getWorldDirection(He).dot(y.uSun.value),ct=Math.max(Math.abs($e.x),Math.abs($e.y));$n.uRays.value.set($e.x*.5+.5,$e.y*.5+.5,ie>.05&&ne.st<.9?.17*(1-Ee(1,1.9,ct))*It(1,.35,Hi):0),$n.uRayC.value.set(...ne.s)}ht?$n.uShade.value.set(0,0,0):pa&&$n.uShade.value.multiplyScalar(It(1,Ne>.5?.72:.62,Hi)),gt(Ye,null)}let zc=rn("#laptop"),pm=[[-1,1],[1,-1]].map(R=>new N(R[0]*cn.w/2,R[1]*cn.h/2,0)),hi=null,Hc=!1;function mm(){if(!hi&&qt>.02&&qt<1&&!Ks.has("test")&&(hi=document.createElement("iframe"),hi.title="Deskliner, the real app",hi.src=Uc("../live/laptop.html?v=2"),hi.addEventListener("load",()=>{setTimeout(()=>{Hc=!0},900),hi.contentWindow.addEventListener("wheel",R=>{R.preventDefault(),Tn.dispatchEvent(new WheelEvent("wheel",{deltaY:R.deltaY,deltaMode:R.deltaMode,cancelable:!0,bubbles:!0}))},{passive:!1})}),zc.prepend(hi)),hi&&Math.abs(Jt-.6)>.16&&(hi.remove(),hi=null,Hc=!1),zc.classList.toggle("on",Hc&&qt>.425&&qt<.695&&!ht),qt>.3&&qt<.85){let[R,V]=pm.map(ne=>ne.clone().applyMatrix4(K.scr.matrixWorld).project(u)),W=Tn.clientWidth,be=Tn.clientHeight;zc.style.transform=`translate(${((R.x*.5+.5)*W).toFixed(1)}px,${((.5-R.y*.5)*be).toFixed(1)}px) scale(${((V.x-R.x)*.5*W/1280).toFixed(5)})`}}rn("#startform").addEventListener("submit",R=>{R.preventDefault();let V=rn("#task").value.trim()||"Finish chapter 4";rn("#task").blur(),hi?.contentWindow.takeoff?.(V),rn("#startnote").textContent="You are off, sped up for this test. In the app it takes exactly your focus time."});let Xh="ABCDEFGHJKLMNOPRSTUVYZ";document.querySelectorAll("main h1, main h2").forEach(R=>{R.setAttribute("aria-label",R.innerHTML.replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"").replace(/&nbsp;|\s+/g," ").replace(/&rsquo;/g,"\u2019").trim());let V=document.createTreeWalker(R,NodeFilter.SHOW_TEXT),W=[];for(;V.nextNode();)W.push(V.currentNode);for(let Ve of W){let Ne=document.createDocumentFragment();Ve.textContent.split(/(\s+)/).forEach(Fe=>{if(!Fe.trim()){Fe&&Ne.append(" ");return}let it=document.createElement("span");it.className="fw",it.setAttribute("aria-hidden","true");for(let mt of Fe){let Wt=document.createElement("i");Wt.textContent=Wt.dataset.c=mt,it.append(Wt)}Ne.append(it)}),Ve.replaceWith(Ne)}let be=parseFloat(getComputedStyle(R).fontSize),ne=[...R.querySelectorAll("i")],fe=ne.map(Ve=>Ve.getBoundingClientRect().width/be);ne.forEach((Ve,Ne)=>{Ve.style.width=fe[Ne].toFixed(4)+"em"}),R._c=ne});function qh(R){if(!R?._c)return;let V=R._id=(R._id||0)+1;R._c.forEach((W,be)=>{let ne=3+be*7%3;W.classList.add("off");let fe=()=>{R._id===V&&(W.classList.remove("off","fp"),W.offsetWidth,W.classList.add("fp"),ne-- >0?(W.textContent=W.dataset.c.toUpperCase()===W.dataset.c?Xh[Math.random()*22|0]:Xh[Math.random()*22|0].toLowerCase(),setTimeout(fe,62)):W.textContent=W.dataset.c)};setTimeout(fe,30+be*26)})}function kc(){for(let W of Ei){let be=W.cab?qt:Be,ne=!ht&&(W.cab?qt>W.a&&qt<W.b:(qt<=.02||qt>=.98)&&Be>=W.a&&Be<=W.b),fe=W.cab?.07:.016;if(ne!==W.on&&(W.el.classList.toggle("on",ne),W.on=ne,ne&&!bn.classList.contains("boot")&&qh(W.el.querySelector("h1,h2"))),ne){let Ve=W.a<=0?1:Ee(W.a,W.a+fe,be),Ne=W.b>=1?1:1-Ee(W.b-fe,W.b,be);W.el.style.opacity=Math.min(Ve,Ne).toFixed(3),W.el.style.setProperty("--y",((1-Ve)*46-(1-Ne)*46).toFixed(1)+"px")}}let R=Math.round(At((im(Be)[1]-zn)/1036,0,1)*3400)*10;la.textContent=R<30?"On the ground":R.toLocaleString("en-US")+" ft",Qs.style.transform=`scaleX(${Jt.toFixed(4)})`;let V=0;bs.forEach((W,be)=>{Jt>=Ss(W)-.035&&(V=be)}),mm(),bs.forEach((W,be)=>{be===V?W.setAttribute("aria-current","step"):W.removeAttribute("aria-current")})}ir(.016,Jt);{let R=[];M.traverse(W=>{W.visible||R.push(W)}),u.traverse(W=>{!W.visible&&!R.includes(W)&&R.push(W)});let V=[];R.forEach(W=>{W.visible=!0}),M.traverse(W=>{W.frustumCulled&&(V.push(W),W.frustumCulled=!1)}),await m.compileAsync(M,u),m.setRenderTarget(G.s),m.render(M,u),k.G.visible=ue.G.visible=de.G.visible=!0,await m.compileAsync(ee,u),m.setRenderTarget(G.m),m.render(ee,u),ue.G.visible=!1,R.forEach(W=>{W.visible=!1}),V.forEach(W=>{W.frustumCulled=!0}),G.fresh=!0,Ce=0}if(n(),Ks.has("test")){window.__w={async at(R,V=3){Be=R<0?is:R,E=0,Jt=R<0?Ms-zi*.55-($r-Ms+zi*1.1)*R:Nh(R),Ce=1,G.fresh=!0;{let W=Jt;for(let be=0;be<V;be++)ir(be?.016:.001,W)}return kc(),aa.finish(),m.info.render.triangles},set lv(R){te=R,lt()},photo(R){ht=R&&{p:.45,sky:.45,yaw:0,pit:.1,dist:42,...R,ty:R.yaw??0,tp:R.pit??.1,td:R.dist??42}},setT(R){Me=R},get cam(){return u},get sp(){return Jt},engine(R){Wh(R)},en:tt,boot(R){Yt=R},touch(){ss=Me},repaint:Oh,barrel:kh,cabinWave:Gh,wave(R,V){Xt.setFromCamera(new N(R,V,.5),u),Vh(Xt.ray.direction,Zn[0])},get fx(){return{li:Et,bt:Ut,rt:Ti,ct:ii,wt:si,en:tt.on,fl:Hn.w}},spot(R){let V=R==="mark"?new N(pe.uMP.value.x,pe.uMP.value.y,-150):new ci().setFromObject(L.touchable[5]).getCenter(new N);return V.project(u),[(V.x+1)/2*innerWidth,(1-V.y)/2*innerHeight]},burst(){Ut=0},bolt(R,V){Xt.setFromCamera(new N(R,V,.5),u),Bh(Xt.ray.direction)},step(R,V){Jt=R,ir(V??.016,R)},get p(){return Be},W:Ge,ptr:Bt},i.classList.add("gone"),un.start();return}let to=rn("#photo"),Yh={runway:0,climb:.29,clouds:.5,city:.872},no=rn("#photonote"),Zh=null,Jh=R=>{ht.p=Yh[R.dataset.place],G.fresh=!0,to.querySelectorAll("[data-place]").forEach(V=>V.setAttribute("aria-pressed",V===R))};function gm(R){Zh=R.currentTarget,ht={p:Yh.clouds,sky:.735,yaw:2.7,pit:.12,dist:48,ty:2.25,tp:.1,td:40,busy:!1},rn("#sky3").value=73.5,no.textContent="";let V=to.querySelector("[data-place=clouds]");Jh(V),bn.classList.add("photo"),to.hidden=!1,un.stop(),V.focus({preventScroll:!0})}function $h(){ht=null,G.fresh=!0,bn.classList.remove("photo"),to.hidden=!0,un.start(),setTimeout(()=>Zh?.focus({preventScroll:!0}),120)}document.querySelectorAll(".photo-open").forEach(R=>R.addEventListener("click",gm)),rn("#photoX").addEventListener("click",$h),to.querySelectorAll("[data-place]").forEach(R=>R.addEventListener("click",()=>Jh(R))),rn("#sky3").addEventListener("input",R=>{ht.sky=R.target.value/100});let sr=rn("#photopad"),rr=new Map,io=0,Gc=()=>{ht.tp=At(ht.tp,-.32,1.25),ht.td=At(ht.td,22,95)},Kh=R=>{rr.delete(R.pointerId),io=0};sr.addEventListener("pointerdown",R=>{sr.setPointerCapture(R.pointerId),rr.set(R.pointerId,[R.clientX,R.clientY]),io=0,ht.moved=!1,ht.x0=R.clientX,ht.y0=R.clientY}),sr.addEventListener("pointerup",Kh),sr.addEventListener("pointercancel",Kh),sr.addEventListener("pointermove",R=>{let V=rr.get(R.pointerId);if(!(!V||!ht)){if(Math.hypot(R.clientX-ht.x0,R.clientY-ht.y0)>6&&(ht.moved=!0),rr.set(R.pointerId,[R.clientX,R.clientY]),rr.size>1){let[W,be]=[...rr.values()],ne=Math.hypot(W[0]-be[0],W[1]-be[1]);io&&(ht.td*=io/ne),io=ne}else ht.ty+=(R.clientX-V[0])*.0052,ht.tp+=(R.clientY-V[1])*.004;Gc()}}),sr.addEventListener("wheel",R=>{R.preventDefault(),ht&&(ht.td*=1+At(R.deltaY,-120,120)*.0012,Gc())},{passive:!1}),addEventListener("keydown",R=>{if(!ht||ht.busy)return;if(R.key==="Escape")return $h();if(R.target.id==="sky3")return;let V={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[R.key];V&&(R.preventDefault(),ht.ty+=V[0],ht.tp+=V[1],Gc())});let vm="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z";async function jh(R,V,W){if(ht.busy)return;ht.busy=!0,no.textContent="Taking your photo",await new Promise(it=>setTimeout(it,50)),lt(R,V),G.fresh=!0;for(let it=0;it<26;it++)ir(.012,0);let be=document.createElement("canvas");be.width=R,be.height=V;let ne=be.getContext("2d");ne.drawImage(Tn,0,0,R,V);let fe=Math.min(R,V)*.034;ne.fillStyle="#f3a93a",ne.save(),ne.translate(fe*1.5,V-fe*2.5),ne.scale(fe/24,fe/24),ne.fill(new Path2D(vm)),ne.restore(),ne.fillStyle="rgba(255,255,255,.94)",ne.font=`400 ${fe*.95}px "Bodoni Moda", serif`,ne.textBaseline="middle",ne.fillText("Deskliner",fe*2.75,V-fe*1.98),lt(),G.fresh=!0,ht.busy=!1;let Ve=await new Promise(it=>be.toBlob(it,"image/jpeg",.94)),Ne=new File([Ve],W,{type:"image/jpeg"});if(bi&&navigator.canShare?.({files:[Ne]}))try{await navigator.share({files:[Ne]}),no.textContent="Shared.";return}catch(it){if(it.name==="AbortError"){no.textContent="";return}}let Fe=document.createElement("a");Fe.href=URL.createObjectURL(Ve),Fe.download=W,Fe.click(),setTimeout(()=>URL.revokeObjectURL(Fe.href),8e3),no.textContent="Saved in your downloads."}rn("#shotwide").addEventListener("click",()=>jh(bi?1920:2560,bi?1080:1440,"deskliner-wallpaper.jpg")),rn("#shottall").addEventListener("click",()=>jh(1170,2532,"deskliner-phone.jpg"));let Ct=null,da={c:0,p:0},Jn=(R,V,W,be)=>{let ne=Ct.a.createOscillator(),fe=Ct.a.createGain(),Ve=Ct.a.currentTime+V;ne.frequency.value=R,fe.gain.setValueAtTime(0,Ve),fe.gain.linearRampToValueAtTime(be,Ve+.02),fe.gain.exponentialRampToValueAtTime(8e-4,Ve+W),ne.connect(fe).connect(Ct.out),ne.start(Ve),ne.stop(Ve+W)},xm=()=>{let R=Ct.a.createBufferSource(),V=Ct.a.createBiquadFilter(),W=Ct.a.createGain(),be=Ct.a.currentTime;R.buffer=Ct.b,V.type="bandpass",V.frequency.setValueAtTime(2300,be),V.frequency.exponentialRampToValueAtTime(900,be+.4),V.Q.value=5,W.gain.setValueAtTime(2.6,be),W.gain.exponentialRampToValueAtTime(.001,be+.5),R.connect(V).connect(W).connect(Ct.out),R.start(be,1,.6)},Vc=rn("#sound");Vc.addEventListener("click",()=>{if(!Ct){let R=new AudioContext,V=R.createBuffer(1,R.sampleRate*4,R.sampleRate),W=V.getChannelData(0),be=0;for(let Fe=0;Fe<W.length;Fe++)be=be*.97+(Math.random()*2-1)*.03,W[Fe]=be*6;let ne=(Fe,it,mt)=>{let Wt=R.createBufferSource();Wt.buffer=V,Wt.loop=!0;let An=R.createBiquadFilter();An.type=Fe,An.frequency.value=it;let an=R.createGain();return an.gain.value=mt,Wt.connect(An).connect(an),Wt.start(0,Math.random()*3),{F:An,G:an}},fe=R.createGain();fe.gain.value=0,fe.connect(R.destination);let Ve=ne("lowpass",160,.5),Ne=ne("bandpass",700,.1);Ve.G.connect(fe),Ne.G.connect(fe),Ct={a:R,b:V,out:fe,eng:Ve,wind:Ne,on:!1}}Ct.on=!Ct.on,Ct.a.resume(),Ct.out.gain.setTargetAtTime(Ct.on?.5:0,Ct.a.currentTime,.4),Vc.setAttribute("aria-pressed",Ct.on),Vc.textContent=Ct.on?"Sound on":"Sound off"}),Tn.addEventListener("webglcontextlost",R=>{R.preventDefault(),m.setAnimationLoop(null),bn.classList.remove("gl"),bn.classList.add("flat")}),Es=(R,V)=>{if(!Ct?.on)return;let W=Ct.a,be=W.currentTime;if(R==="thunder"){let ne=Math.min(1.6,V/1500),fe=W.createBufferSource(),Ve=W.createBiquadFilter(),Ne=W.createGain();fe.buffer=Ct.b,Ve.type="lowpass",Ve.frequency.setValueAtTime(900,be+ne),Ve.frequency.exponentialRampToValueAtTime(70,be+ne+2.6),Ne.gain.setValueAtTime(0,be),Ne.gain.setValueAtTime(2.6,be+ne),Ne.gain.linearRampToValueAtTime(1.2,be+ne+.3),Ne.gain.linearRampToValueAtTime(1.9,be+ne+.55),Ne.gain.exponentialRampToValueAtTime(.002,be+ne+3),fe.connect(Ve).connect(Ne).connect(Ct.out),fe.start(be+ne,0,3.2)}else if(R==="roll"||R==="wave"){let ne=W.createBufferSource(),fe=W.createBiquadFilter(),Ve=W.createGain(),Ne=R==="roll"?2.7:1.9;ne.buffer=Ct.b,fe.type="bandpass",fe.Q.value=.8,fe.frequency.setValueAtTime(220,be),fe.frequency.exponentialRampToValueAtTime(R==="roll"?1500:2600,be+Ne*.5),fe.frequency.exponentialRampToValueAtTime(180,be+Ne),Ve.gain.setValueAtTime(.001,be),Ve.gain.linearRampToValueAtTime(1.5,be+Ne*.45),Ve.gain.exponentialRampToValueAtTime(.002,be+Ne),ne.connect(fe).connect(Ve).connect(Ct.out),ne.start(be,0,Ne+.1),R==="wave"&&[392,587,784].forEach((Fe,it)=>Jn(Fe,it*.09,1.1,.05))}else if(R==="cabin")for(let ne=0;ne<9;ne++)Jn(520+ne*70,.8+ne*.1,.16,.04);else if(R==="paint")[523,659,784,1047,1319].forEach((ne,fe)=>Jn(ne,fe*.24,.5,.06));else for(let ne=0;ne<16;ne++)Jn(700+Math.random()*2600,.05+Math.random()*1.1,.12,.05);R==="burst"&&Jn(60,0,.7,.9)},mn=()=>{if(!Ct?.on)return;let R=Ct.a,V=R.currentTime,W=R.createOscillator(),be=R.createOscillator(),ne=R.createGain(),fe=R.createBiquadFilter();W.type="sawtooth",be.type="triangle";for(let[it,mt]of[[W,1],[be,2.01]])it.frequency.setValueAtTime(48*mt,V),it.frequency.exponentialRampToValueAtTime(410*mt,V+3.3),it.frequency.exponentialRampToValueAtTime(520*mt,V+3.9),it.frequency.exponentialRampToValueAtTime(70*mt,V+6),it.connect(fe),it.start(V),it.stop(V+6.2);fe.type="lowpass",fe.frequency.setValueAtTime(260,V),fe.frequency.exponentialRampToValueAtTime(2600,V+3.6),fe.frequency.exponentialRampToValueAtTime(200,V+6),ne.gain.setValueAtTime(1e-4,V),ne.gain.exponentialRampToValueAtTime(.13,V+1.2),ne.gain.linearRampToValueAtTime(.2,V+3.8),ne.gain.exponentialRampToValueAtTime(5e-4,V+6.1),fe.connect(ne).connect(Ct.out),Jn(150,.78,.25,.3),Jn(210,1.5,.2,.2),Jn(120,3.82,.2,.5);let Ve=R.createBufferSource(),Ne=R.createBiquadFilter(),Fe=R.createGain();Ve.buffer=Ct.b,Ne.type="lowpass",Ne.frequency.setValueAtTime(2400,V+3.92),Ne.frequency.exponentialRampToValueAtTime(110,V+6),Fe.gain.setValueAtTime(0,V),Fe.gain.setValueAtTime(3.4,V+3.92),Fe.gain.exponentialRampToValueAtTime(.002,V+6.1),Ve.connect(Ne).connect(Fe).connect(Ct.out),Ve.start(V+3.9,.5,2.4),Jn(44,3.92,1.5,1.6)};{let R=0;gn=()=>{Ct?.on&&Jn([392,440,523,587,659][R++%5]*2,0,.22,.035)}}if(window.__lenis=un,Jt<.004&&!Ks.has("nointro")){Yt=0,bn.classList.add("boot");for(let R of["wheel","keydown","pointerdown","touchstart"])addEventListener(R,()=>{ca=6},{once:!0,passive:!0})}ir(.016,Jt),kc(),await new Promise(R=>setTimeout(R,60)),i.classList.add("gone"),un.start();let Qh="",ed=performance.now(),Wc=0,td=0,nd=0,so=0,id=te,Xc=!1;rt.image.load(),m.setAnimationLoop(R=>{let V=R-ed;ed=R;let W=At(V/1e3,.001,.05);if(un.raf(R),ht?.busy)return;let be=qt,ne=Be;jr.classList.toggle("solid",scrollY>Kr.offsetHeight-90);{let fe=(1-Ee(0,innerHeight*.42,scrollY-Qr())).toFixed(3);fe!==Qh&&(Qh=fe,bn.style.setProperty("--out",fe),bn.classList.toggle("past",fe<.02))}if(ir(W,js()),kc(),da.c=be,da.p=ne,Ct?.on){da.c<.3&&qt>=.3&&qt<.6&&(Jn(784,0,1.5,.2),Jn(622,.42,1.8,.18)),da.p<.952&&Be>=.952&&Be<.97&&(xm(),Jn(52,.02,.7,.8));let fe=Ct.a.currentTime,Ve=Ee(.07,.16,Be)*(1-Ee(.93,1,Be)*.7);Ct.eng.F.frequency.setTargetAtTime(110+Ve*260+Math.abs(E)*700,fe,.3),Ct.eng.G.gain.setTargetAtTime(.25+Ve*.5,fe,.3),Ct.wind.G.gain.setTargetAtTime((Ee(.16,.3,Be)*.22+Math.min(.3,Math.abs(E)*2))*(1-Hi*.7),fe,.3),Ct.eng.F.frequency.setTargetAtTime((110+Ve*260+Math.abs(E)*700)*(1-Hi*.45),fe,.3)}if(nd++>50&&V<250&&!document.hidden&&(Wc+=V,++td===45)){let fe=Wc/45;if(Wc=td=0,Ks.has("q")||Xc)return;so&&fe>so*.88?(te=id,lt(),Xc=!0):fe>22&&te<D.length-1?(so||(id=te),so=fe,te++,lt(),nd=0):so=0,bn.dataset.level=te+(Xc?" kept":"")}})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
