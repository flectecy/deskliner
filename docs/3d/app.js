var Bd=0,Lu=1,zd=2;var Hs=1,Hd=2,Pr=3,fs=0,Sn=1,Jt=2,ks=0,Ir=1,Gs=2,Du=3,Nu=4,Tl=5;var Vs=100,kd=101,Gd=102,Vd=103,Wd=104,Xd=200,Al=201,qd=202,Yd=203,Fu=204,Fo=205,Zd=206,Jd=207,$d=208,Kd=209,jd=210,Qd=211,ef=212,tf=213,nf=214,Xa=0,qa=1,Ya=2,gr=3,Za=4,Ja=5,$a=6,Ka=7,Uu=0,sf=1,rf=2,Di=0,Ou=1,Bu=2,zu=3,Hu=4,ku=5,Gu=6,Vu=7;var Wu=300,Qi=301,ps=302,Uo=303,Oo=304,ri=1e3,Ri=1001,ja=1002,Zt=1003,Rl=1004;var Xu=1005;var pn=1006,of=1007;var _i=1008;var Nn=1009,qu=1010,Yu=1011,Lr=1012,Cl=1013,yi=1014,Fn=1015,ei=1016,Pl=1017,Il=1018,Ws=1020,Zu=35902,Ju=35899,$u=1021,Ku=1022,Mi=1023,Pi=1026,Ni=1027,Dr=1028,Ll=1029,ms=1030,Dl=1031;var Nl=1033,Bo=33776,zo=33777,Ho=33778,ko=33779,Fl=35840,Ul=35841,Ol=35842,Bl=35843,zl=36196,Hl=37492,kl=37496,Gl=37488,Vl=37489,Go=37490,Wl=37491,Xl=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,$l=37813,Kl=37814,jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,Vo=36285,uc=36286;var lo=2300,Qa=2301,Ga=2302,xu=2303,_u=2400,yu=2401,Mu=2402;var af=3200;var hc=0,lf=1,es="",tn="srgb",Ps="srgb-linear",co="linear",Ht="srgb";var Va=7680;var cf=519,uf=512,hf=513,df=514,ju=515,ff=516,pf=517,Qu=518,eh=519,mf=35044,dc=35048;var bn="300 es",ii=2e3,vr=2001;function fm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pm.Float16Array=Float16Array);function mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=xr("canvas");return i.style.display="block",i}var Qh={},_r=null;function th(...i){let e="THREE."+i.shift();_r?_r("log",e,...i):console.log(e,...i)}function vf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function mt(...i){i=vf(i);let e="THREE."+i.shift();if(_r)_r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=vf(i);let e="THREE."+i.shift();if(_r)_r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function si(...i){let e=i.join(" ");e in Qh||(Qh[e]=!0,mt(...i))}function xf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _f={[Xa]:Xa,[Ya]:$a,[Za]:Za,[gr]:Ja,[qa]:qa,[$a]:Ya,[Ka]:Ka,[Ja]:gr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xc=Math.PI/180,el=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function gm(i,e){return(i%e+e)%e}function qc(i,e,t){return(1-t)*i+t*e}function fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],S=r[o+3];if(p!==S||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+p*S;m<0&&(d=-d,f=-f,g=-g,S=-S,m=-m);let v=1-a;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);v=Math.sin(v*_)/E,a=Math.sin(a*_)/E,l=l*v+d*a,c=c*v+f*a,h=h*v+g*a,p=p*v+S*a}else{l=l*v+d*a,c=c*v+f*a,h=h*v+g*a,p=p*v+S*a;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*p+l*f-c*d,e[t+1]=l*g+h*d+c*p-a*f,e[t+2]=c*g+h*f+a*d-l*p,e[t+3]=h*g-a*p-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"YZX":this._x=d*h*p+c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p-d*f*g;break;case"XZY":this._x=d*h*p-c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p+d*f*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new N,ed=new hn,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],f=n[5],g=n[8],S=s[0],m=s[3],v=s[6],_=s[1],E=s[4],y=s[7],A=s[2],M=s[5],u=s[8];return r[0]=o*S+a*_+l*A,r[3]=o*m+a*E+l*M,r[6]=o*v+a*y+l*u,r[1]=c*S+h*_+p*A,r[4]=c*m+h*E+p*M,r[7]=c*v+h*y+p*u,r[2]=d*S+f*_+g*A,r[5]=d*m+f*E+g*M,r[8]=d*v+f*y+g*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*p+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=p*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new xt,td=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ht&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:co,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Ct=_m();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=xr("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jc(s[o].image)):r.push(Jc(s[o]))}else r=Jc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var Mm=0,$c=new N,Tn=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=pn,o=_i,a=Mi,l=Nn,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Nr(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Wu;Tn.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],g=l[9],S=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,A=(v+1)/2,M=(h+d)/4,u=(p+S)/4,x=(g+m)/4;return E>y&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=u/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=u/r,s=x/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(p-S)*(p-S)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(p-S)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mr=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,p,d,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,p,d,f,g,S,m)}set(e,t,n,s,r,o,a,l,c,h,p,d,f,g,S,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=p,v[14]=d,v[3]=f,v[7]=g,v[11]=S,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*p,g=a*h,S=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+g*c,t[5]=d-S*c,t[9]=-a*l,t[2]=S-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,g=c*h,S=c*p;t[0]=d+S*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=S+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,g=c*h,S=c*p;t[0]=d-S*a,t[4]=-o*p,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=S-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*p,g=a*h,S=a*p;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+S,t[1]=l*p,t[5]=S*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=S-d*p,t[8]=g*p+f,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*p+g,t[10]=d-S*p}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+S,t[5]=o*h,t[9]=f*p-g,t[2]=g*p-f,t[6]=a*h,t[10]=S*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,bm)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),is.crossVectors(n,$n),is.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),is.crossVectors(n,$n)),is.normalize(),da.crossVectors($n,is),s[0]=is.x,s[4]=da.x,s[8]=$n.x,s[1]=is.y,s[5]=da.y,s[9]=$n.y,s[2]=is.z,s[6]=da.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],f=n[13],g=n[2],S=n[6],m=n[10],v=n[14],_=n[3],E=n[7],y=n[11],A=n[15],M=s[0],u=s[4],x=s[8],R=s[12],T=s[1],I=s[5],F=s[9],L=s[13],O=s[2],H=s[6],K=s[10],V=s[14],ie=s[3],Q=s[7],k=s[11],J=s[15];return r[0]=o*M+a*T+l*O+c*ie,r[4]=o*u+a*I+l*H+c*Q,r[8]=o*x+a*F+l*K+c*k,r[12]=o*R+a*L+l*V+c*J,r[1]=h*M+p*T+d*O+f*ie,r[5]=h*u+p*I+d*H+f*Q,r[9]=h*x+p*F+d*K+f*k,r[13]=h*R+p*L+d*V+f*J,r[2]=g*M+S*T+m*O+v*ie,r[6]=g*u+S*I+m*H+v*Q,r[10]=g*x+S*F+m*K+v*k,r[14]=g*R+S*L+m*V+v*J,r[3]=_*M+E*T+y*O+A*ie,r[7]=_*u+E*I+y*H+A*Q,r[11]=_*x+E*F+y*K+A*k,r[15]=_*R+E*L+y*V+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],f=e[14],g=e[3],S=e[7],m=e[11],v=e[15],_=l*f-c*d,E=a*f-c*p,y=a*d-l*p,A=o*f-c*h,M=o*d-l*h,u=o*p-a*h;return t*(S*_-m*E+v*y)-n*(g*_-m*A+v*M)+s*(g*E-S*A+v*u)-r*(g*y-S*M+m*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],f=e[11],g=e[12],S=e[13],m=e[14],v=e[15],_=t*a-n*o,E=t*l-s*o,y=t*c-r*o,A=n*l-s*a,M=n*c-r*a,u=s*c-r*l,x=h*S-p*g,R=h*m-d*g,T=h*v-f*g,I=p*m-d*S,F=p*v-f*S,L=d*v-f*m,O=_*L-E*F+y*I+A*T-M*R+u*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(a*L-l*F+c*I)*H,e[1]=(s*F-n*L-r*I)*H,e[2]=(S*u-m*M+v*A)*H,e[3]=(d*M-p*u-f*A)*H,e[4]=(l*T-o*L-c*R)*H,e[5]=(t*L-s*T+r*R)*H,e[6]=(m*y-g*u-v*E)*H,e[7]=(h*u-d*y+f*E)*H,e[8]=(o*F-a*T+c*x)*H,e[9]=(n*T-t*F-r*x)*H,e[10]=(g*M-S*y+v*_)*H,e[11]=(p*y-h*M-f*_)*H,e[12]=(a*R-o*I-l*x)*H,e[13]=(t*I-n*R+s*x)*H,e[14]=(S*E-g*A-m*_)*H,e[15]=(h*A-p*E+d*_)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,p=a+a,d=r*c,f=r*h,g=r*p,S=o*h,m=o*p,v=a*p,_=l*c,E=l*h,y=l*p,A=n.x,M=n.y,u=n.z;return s[0]=(1-(S+v))*A,s[1]=(f+y)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+v))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(g+E)*u,s[9]=(m-_)*u,s[10]=(1-(d+S))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,p=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=p,di.elements[9]*=p,di.elements[10]*=p,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===vr)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===ii)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===vr)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new N,di=new Pt,Sm=new N(0,0,0),bm=new N(1,1,1),is=new N,da=new N,$n=new N,id=new Pt,sd=new hn,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sd.setFromEuler(this),this.setFromQuaternion(sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,rd=new N,nr=new hn,Gi=new Pt,fa=new N,Qr=new N,wm=new N,Tm=new hn,od=new N(1,0,0),ad=new N(0,1,0),ld=new N(0,0,1),cd={type:"added"},Am={type:"removed"},ir={type:"childadded",child:null},Kc={type:"childremoved",child:null},jc=!0,Qc=!0,qn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Xn,n=new hn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new xt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Qr,fa,this.up):Gi.lookAt(fa,Qr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Gi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cd),ir.child=e,this.dispatchEvent(ir),ir.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cd),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=e}};qn.DEFAULT_UP=new N(0,1,0);var Tt=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),v=this._getHandJoint(c,S);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ws={h:0,s:0,l:0};function eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=gm(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eu(o,r,e+1/3),this.g=eu(o,r,e),this.b=eu(o,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Ct.workingToColorSpace(In.copy(this),e),Math.round(Et(In.r*255,0,255))*65536+Math.round(Et(In.g*255,0,255))*256+Math.round(Et(In.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=tn){Ct.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(ws),fi.s===0&&(fi.h=ws.h),ws.s===0&&(ws.h=fi.h);let n=qc(fi.h,ws.h,t),s=qc(fi.s,ws.s,t),r=qc(fi.l,ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ct;ct.NAMES=yf;var as=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new N,Vi=new N,tu=new N,Wi=new N,sr=new N,rr=new N,ud=new N,nu=new N,iu=new N,su=new N,ru=new Ut,ou=new Ut,au=new Ut,ho=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),Vi.subVectors(n,t),tu.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Vi),l=pi.dot(tu),c=Vi.dot(Vi),h=Vi.dot(tu),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,n),au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),Vi.subVectors(e,t),pi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),nu.subVectors(e,n);let l=sr.dot(nu),c=rr.dot(nu);if(l<=0&&c<=0)return t.copy(n);iu.subVectors(e,s);let h=sr.dot(iu),p=rr.dot(iu);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(sr,o);su.subVectors(e,r);let f=sr.dot(su),g=rr.dot(su);if(g>=0&&f<=g)return t.copy(r);let S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(rr,a);let m=h*g-f*p;if(m<=0&&p-h>=0&&f-g>=0)return ud.subVectors(r,s),a=(p-h)/(p-h+(f-g)),t.copy(s).addScaledVector(ud,a);let v=1/(m+S+d);return o=S*v,a=d*v,t.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),ma.subVectors(this.max,eo),or.subVectors(e.a,eo),ar.subVectors(e.b,eo),lr.subVectors(e.c,eo),!lu(Cm,or,ar,lr,ma)))return!1;ss.subVectors(ar,or),rs.subVectors(lr,ar),Ts.subVectors(or,lr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ts.z,Ts.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ts.z,0,-Ts.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ts.y,Ts.x,0];return lu(t,or,ar,lr,ma)?(ga.crossVectors(ss,rs),t=[ga.x,ga.y,ga.z],lu(t,or,ar,lr,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new N,new N,new N,new N,new N,new N,new N,new N],mi=new N,pa=new oi,or=new N,ar=new N,lr=new N,ss=new N,rs=new N,Ts=new N,eo=new N,ma=new N,ga=new N,As=new N,Cm=[1,0,0,0,1,0,0,0,1];function lu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fn=new N,va=new fe,Pm=0,Wn=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mf,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.array)}};var fo=class extends Wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends Wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Im=new oi,to=new N,cu=new N,Zi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Im.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(cu)),this.expandByPoint(to.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lm=0,ni=new Pt,uu=new qn,cr=new N,Kn=new oi,no=new oi,Ti=new N,xa=new N,_a=new N,Ot=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?po:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(xa.addVectors(this.boundingBox.min,Kn.min),_a.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(xa.addVectors(Kn.min,no.min),_a.addVectors(Kn.max,no.max),Kn.expandByPoint(xa),Kn.expandByPoint(_a)):(Kn.expandByPoint(no.min),Kn.expandByPoint(no.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ti));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ti.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(e,c),Ti.add(cr)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;let h=new N,p=new N,d=new N,f=new fe,g=new fe,S=new fe,m=new N,v=new N;function _(R,T,I){c[R]=c[T]=c[I]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,T),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,T),S.fromBufferAttribute(r,I),p.sub(h),d.sub(h),g.sub(f),S.sub(f);let F=1/(g.x*S.y-S.x*g.y);isFinite(F)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(F),v.copy(d).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(F),a[R].add(m),a[T].add(m),a[I].add(m),l[R].add(v),l[T].add(v),l[I].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,T=E.length;R<T;++R){let I=E[R],F=I.start,L=I.count;for(let O=F,H=Math.min(e.count,F+L);O<H;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new N,A=new N,M=new N,u=new N;function x(R){M.fromBufferAttribute(s,R),u.copy(M);let T=a[R];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(u.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(u,y).normalize()),A.crossVectors(u,T);let F=A.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,F)}for(let R=0,T=n.count;R<T;++R)c[R]&&x(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,p=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),S=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*h;for(let v=0;v<h;v++)d[g++]=c[f++]}return new Wn(d,h,p)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hu=new N,Dm=new N,Nm=new xt,gi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hu.subVectors(n,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nm.getNormalMatrix(e),s=this.coplanarPoint(hu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fm=0,Ji=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Ir,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Fo,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new N,du=new N,ya=new N,Ma=new N,Er=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){du.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(du);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-o*o),p,d,f,g;if(h>0)if(p=o*l-a,d=o*a-l,g=r*h,p>=0)if(d>=-g)if(d<=g){let S=1/h;p*=S,d*=S,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(du).addScaledVector(ya,d),f}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,S=t.y-o.y,m=t.z-o.z,v=n.x-o.x,_=n.y-o.y,E=n.z-o.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(h),u,x,R,T,I,F,L,O,H,K,V,ie;if(y>=A&&y>=M?(R=l,F=p,H=g,ie=v,l>=0?(u=c,x=h,T=d,I=f,L=S,O=m,K=_,V=E):(u=h,x=c,T=f,I=d,L=m,O=S,K=E,V=_)):A>=M?(R=c,F=d,H=S,ie=_,c>=0?(u=h,x=l,T=f,I=p,L=m,O=g,K=E,V=v):(u=l,x=h,T=p,I=f,L=g,O=m,K=v,V=E)):(R=h,F=f,H=m,ie=E,h>=0?(u=l,x=c,T=p,I=d,L=g,O=S,K=v,V=_):(u=c,x=l,T=d,I=p,L=S,O=g,K=_,V=v)),R===0)return null;let Q=u/R,k=x/R,J=1/R,$=T-Q*F,he=I-k*F,G=L-Q*H,ee=O-k*H,ce=K-Q*ie,we=V-k*ie,me=ce*ee-we*G,le=$*we-he*ce,Je=G*he-ee*$;if(s){if(me<0||le<0||Je<0)return null}else if((me<0||le<0||Je<0)&&(me>0||le>0||Je>0))return null;let Me=me+le+Je;if(Me===0)return null;let We=J*(me*F+le*H+Je*ie);return(Me>0?We<0:We>0)?null:this.at(We/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hd=new Pt,Rs=new Er,Sa=new Zi,dd=new N,ba=new N,Ea=new N,wa=new N,fd=new N,pd=new N,md=new N,Ta=new fe,Aa=new fe,Ra=new fe,fu=new Ut,Ca=new Ut,gd=new N,Pa=new N,Ge=class extends qn{constructor(e=new Ot,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ca.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(fu.fromBufferAttribute(o[c],t),a?Ca.addScaledVector(fu,p):Ca.addScaledVector(fu.sub(n),p))}n.add(Ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Sa.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Sa,dd)===null||Rs.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(hd.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(hd),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],v=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=E;y<A;y+=3){let M=a.getX(y),u=a.getX(y+1),x=a.getX(y+2);s=Ia(this,v,e,n,c,h,p,M,u,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let m=g,v=S;m<v;m+=3){let _=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);s=Ia(this,o,e,n,c,h,p,_,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],v=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=E;y<A;y+=3){let M=y,u=y+1,x=y+2;s=Ia(this,v,e,n,c,h,p,M,u,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=g,v=S;m<v;m+=3){let _=m,E=m+1,y=m+2;s=Ia(this,o,e,n,c,h,p,_,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Um(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===fs,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:i}}function Ia(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ba),i.getVertexAttribute("position",l,Ea),i.getVertexAttribute("position",c,wa);let h=Um(i,e,t,n,ba,Ea,wa,gd);if(h){let p=new N;ho.getBarycoord(gd,ba,Ea,wa,p),s&&(i.getVertexAttribute("uv",a,Ta),i.getVertexAttribute("uv",l,Aa),i.getVertexAttribute("uv",c,Ra),h.uv=new fe().addScaledVector(Ta,p.x).addScaledVector(Aa,p.y).addScaledVector(Ra,p.z)),r&&(i.getVertexAttribute("uv1",a,Ta),i.getVertexAttribute("uv1",l,Aa),i.getVertexAttribute("uv1",c,Ra),h.uv1=new fe().addScaledVector(Ta,p.x).addScaledVector(Aa,p.y).addScaledVector(Ra,p.z)),o&&(i.getVertexAttribute("normal",a,fd),i.getVertexAttribute("normal",l,pd),i.getVertexAttribute("normal",c,md),h.normal=new N().addScaledVector(fd,p.x).addScaledVector(pd,p.y).addScaledVector(md,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};ho.getNormal(ba,Ea,wa,d.normal),h.face=d,h.barycoord=p}return h}var Is=class extends Tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Zt,h=Zt,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mo=class extends Wn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Pt,vd=new Pt,La=[],xd=new oi,Om=new Pt,io=new Ge,so=new Zi,Ls=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),xd.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),so.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),vd.multiplyMatrices(n,ur),io.matrixWorld=vd,io.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,Dr,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new Zi,Bm=new fe(.5,.5),Da=new N,ls=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],f=r[7],g=r[8],S=r[9],m=r[10],v=r[11],_=r[12],E=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,v-g,A-_).normalize(),s[1].setComponents(c+o,f+h,v+g,A+_).normalize(),s[2].setComponents(c+a,f+p,v+S,A+E).normalize(),s[3].setComponents(c-a,f-p,v-S,A-E).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,v-m,A-y).normalize();else if(s[4].setComponents(c-l,f-d,v-m,A-y).normalize(),t===ii)s[5].setComponents(c+l,f+d,v+m,A+y).normalize();else if(t===vr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Bm.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new Pt,il=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sl=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yd=new Pt,Su=new Er,Na=new Zi,Fa=new N,$i=class extends qn{constructor(e=new Ot,t=new sl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;yd.copy(s).invert(),Su.copy(e.ray).applyMatrix4(yd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,S=f;g<S;g++){let m=c.getX(g);Fa.fromBufferAttribute(p,m),Md(Fa,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let g=d,S=f;g<S;g++)Fa.fromBufferAttribute(p,g),Md(Fa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Md(i,e,t,n,s,r,o){let a=Su.distanceSqToPoint(i);if(a<t){let l=new N;Su.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var go=class extends Tn{constructor(e,t,n,s,r=pn,o=pn,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function p(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var vo=class extends Tn{constructor(e=[],t=Qi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends Tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends Tn{constructor(e,t,n=yi,s,r,o,a=Zt,l=Zt,c,h=Pi,p=1){if(h!==Pi&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xo=class extends ai{constructor(e,t=yi,n=Qi,s,r,o=Zt,a=Zt,l,c=Pi){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_o=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dn=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(p,2));function g(S,m,v,_,E,y,A,M,u,x,R){let T=y/u,I=A/x,F=y/2,L=A/2,O=M/2,H=u+1,K=x+1,V=0,ie=0,Q=new N;for(let k=0;k<K;k++){let J=k*I-L;for(let $=0;$<H;$++){let he=$*T-F;Q[S]=he*_,Q[m]=J*E,Q[v]=O,c.push(Q.x,Q.y,Q.z),Q[S]=0,Q[m]=0,Q[v]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),p.push($/u),p.push(1-k/x),V+=1}}for(let k=0;k<x;k++)for(let J=0;J<u;J++){let $=d+J+H*k,he=d+J+H*(k+1),G=d+(J+1)+H*(k+1),ee=d+(J+1)+H*k;l.push($,he,ee),l.push(he,G,ee),ie+=6}a.addGroup(f,ie,R),f+=ie,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ds=class i extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,p=Math.PI/2*e,d=t,f=2*p+d,g=n*2+r,S=s+1,m=new N,v=new N;for(let _=0;_<=g;_++){let E=0,y=0,A=0,M=0;if(_<=n){let R=_/n,T=R*Math.PI/2;y=-h-e*Math.cos(T),A=e*Math.sin(T),M=-e*Math.cos(T),E=R*p}else if(_<=n+r){let R=(_-n)/r;y=-h+R*t,A=e,M=0,E=p+R*d}else{let R=(_-n-r)/n,T=R*Math.PI/2;y=h+e*Math.sin(T),A=e*Math.cos(T),M=e*Math.sin(T),E=p+d+R*p}let u=Math.max(0,Math.min(1,E/f)),x=0;_===0?x=-.5/s:_===g&&(x=.5/s);for(let R=0;R<=s;R++){let T=R/s,I=T*Math.PI*2,F=Math.sin(I),L=Math.cos(I);v.x=-A*L,v.y=y,v.z=A*F,a.push(v.x,v.y,v.z),m.set(-A*L,M,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+x,u)}if(_>0){let R=(_-1)*S;for(let T=0;T<s;T++){let I=R+T,F=R+T+1,L=_*S+T,O=_*S+T+1;o.push(I,F,L),o.push(F,O,L)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},cs=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let f=n+p/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],g=0,S=[],m=n/2,v=0;_(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function _(){let y=new N,A=new N,M=0,u=(t-e)/n;for(let x=0;x<=r;x++){let R=[],T=x/r,I=T*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,O=L*l+a,H=Math.sin(O),K=Math.cos(O);A.x=I*H,A.y=-T*n+m,A.z=I*K,p.push(A.x,A.y,A.z),y.set(H,u,K).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-T),R.push(g++)}S.push(R)}for(let x=0;x<s;x++)for(let R=0;R<r;R++){let T=S[R][x],I=S[R+1][x],F=S[R+1][x+1],L=S[R][x+1];(e>0||R!==0)&&(h.push(T,I,L),M+=3),(t>0||R!==r-1)&&(h.push(I,F,L),M+=3)}c.addGroup(v,M,0),v+=M}function E(y){let A=g,M=new fe,u=new N,x=0,R=y===!0?e:t,T=y===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;let I=g;for(let F=0;F<=s;F++){let O=F/s*l+a,H=Math.cos(O),K=Math.sin(O);u.x=R*K,u.y=m*T,u.z=R*H,p.push(u.x,u.y,u.z),d.push(0,T,0),M.x=H*.5+.5,M.y=K*.5*T+.5,f.push(M.x,M.y),g++}for(let F=0;F<s;F++){let L=A+F,O=I+F;y===!0?h.push(O,O+1,L):h.push(O+1,O,L),x+=3}c.addGroup(v,x,y===!0?1:2),v+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yo=class i extends kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let E=new N,y=new N,A=new N;for(let M=0;M<t.length;M+=3)f(t[M+0],E),f(t[M+1],y),f(t[M+2],A),l(E,y,A,_)}function l(_,E,y,A){let M=A+1,u=[];for(let x=0;x<=M;x++){u[x]=[];let R=_.clone().lerp(y,x/M),T=E.clone().lerp(y,x/M),I=M-x;for(let F=0;F<=I;F++)F===0&&x===M?u[x][F]=R:u[x][F]=R.clone().lerp(T,F/I)}for(let x=0;x<M;x++)for(let R=0;R<2*(M-x)-1;R++){let T=Math.floor(R/2);R%2===0?(d(u[x][T+1]),d(u[x+1][T]),d(u[x][T])):(d(u[x][T+1]),d(u[x+1][T+1]),d(u[x+1][T]))}}function c(_){let E=new N;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(_),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let _=new N;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let y=m(_)/2/Math.PI+.5,A=v(_)/Math.PI+.5;o.push(y,1-A)}g(),p()}function p(){for(let _=0;_<o.length;_+=6){let E=o[_+0],y=o[_+2],A=o[_+4],M=Math.max(E,y,A),u=Math.min(E,y,A);M>.9&&u<.1&&(E<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,E){let y=_*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){let _=new N,E=new N,y=new N,A=new N,M=new fe,u=new fe,x=new fe;for(let R=0,T=0;R<r.length;R+=9,T+=6){_.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(o[T+0],o[T+1]),u.set(o[T+2],o[T+3]),x.set(o[T+4],o[T+5]),A.copy(_).add(E).add(y).divideScalar(3);let I=m(A);S(M,T+0,_,I),S(u,T+2,E,I),S(x,T+4,y,I)}}function S(_,E,y,A){A<0&&_.x===1&&(o[E]=_.x-1),y.x===0&&y.z===0&&(o[E]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function v(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+p)+(l-a)/p;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Sd=new N,bd=new N,pu=new ih,mu=new ih,gu=new ih,al=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),c=bd);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),pu.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,g,S,m),mu.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,g,S,m),gu.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),mu.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),gu.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(pu.calc(l),mu.calc(l),gu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function zm(i,e){let t=1-i;return t*t*e}function Hm(i,e){return 2*(1-i)*i*e}function km(i,e){return i*i*e}function oo(i,e,t,n){return zm(i,e)+Hm(i,t)+km(i,n)}function Gm(i,e){let t=1-i;return t*t*t*e}function Vm(i,e){let t=1-i;return 3*t*t*i*e}function Wm(i,e){return 3*(1-i)*i*i*e}function Xm(i,e){return i*i*i*e}function ao(i,e,t,n,s){return Gm(i,e)+Vm(i,t)+Wm(i,n)+Xm(i,s)}var Mo=class extends jn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends jn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y),ao(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends jn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends jn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends jn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y),oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Ed(a,l.x,c.x,h.x,p.x),Ed(a,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},bu=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:al,CubicBezierCurve:Mo,CubicBezierCurve3:ll,EllipseCurve:wr,LineCurve:So,LineCurve3:cl,QuadraticBezierCurve:bo,QuadraticBezierCurve3:ul,SplineCurve:Eo}),hl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new bu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Li=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new So(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Mo(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Eo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new wr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vi=class extends Li{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Li().fromJSON(s))}return this}};function qm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Km(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,p=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>p&&(p=g)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return wo(r,o,t,a,l,c,0),o}function Mf(i,e,t,n,s){let r;if(s===l0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=wd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=wd(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(Ao(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Tr(t,t.next)||rn(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&n0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zm(i,n,s,r):Ym(i)){e.push(l.i,i.i,c.i),Ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Jm(Ns(i),e),wo(i,e,t,n,s,r,2)):o===2&&$m(i,e,t,n,s,r):wo(Ns(i),e,t,n,s,r,1);break}}}function Ym(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=p&&g.y<=f&&ro(s,a,r,l,o,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,p,d),S=Math.max(a,l,c),m=Math.max(h,p,d),v=Eu(f,g,e,t,n),_=Eu(S,m,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=v&&y&&y.z<=_;){if(E.x>=f&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&ro(a,h,l,p,c,d,E.x,E.y)&&rn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ro(a,h,l,p,c,d,y.x,y.y)&&rn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=v;){if(E.x>=f&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&ro(a,h,l,p,c,d,E.x,E.y)&&rn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ro(a,h,l,p,c,d,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Tr(n,s)&&bf(n,t,t.next,s)&&To(n,s)&&To(s,n)&&(e.push(n.i,t.i,s.i),Ao(t),Ao(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function $m(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r0(o,a)){let l=Ef(o,a);o=Ns(o,o.next),l=Ns(l,l.next),wo(o,e,t,n,s,r,0),wo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Km(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Mf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s0(c))}s.sort(jm);for(let r=0;r<s.length;r++)t=Qm(s[r],t);return t}function jm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qm(i,e){let t=e0(i,e);if(!t)return e;let n=Ef(t,i);return Ns(n,n.next),Ns(t,t.next)}function e0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,t))return t;do{if(Tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);To(t,i)&&(p<h||p===h&&(t.x>o.x||t.x===o.x&&t0(o,t)))&&(o=t,h=p)}t=t.next}while(t!==a);return o}function t0(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function n0(i,e,t,n){let s=i;do s.z===0&&(s.z=Eu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i0(s)}function i0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Eu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function s0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ro(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Sf(i,e,t,n,s,r,o,a)}function r0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!o0(i,e)&&(To(i,e)&&To(e,i)&&a0(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||Tr(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Tr(i,e){return i.x===e.x&&i.y===e.y}function bf(i,e,t,n){let s=Oa(rn(i,e,t)),r=Oa(rn(i,e,n)),o=Oa(rn(t,n,i)),a=Oa(rn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ua(i,t,e)||r===0&&Ua(i,n,e)||o===0&&Ua(t,i,n)||a===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function o0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function a0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ef(i,e){let t=wu(i.i,i.x,i.y),n=wu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wd(i,e,t,n){let s=wu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tu=class{static triangulate(e,t,n=2){return qm(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Td(e),Ad(n,e);let o=e.length;t.forEach(Td);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ad(n,t[l]);let a=Tu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ad(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ki=class i extends Ot{constructor(e=new vi([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:c0,E,y=!1,A,M,u,x;if(v){E=v.getSpacedPoints(h),y=!0,d=!1;let ne=v.isCatmullRomCurve3?v.closed:!1;A=v.computeFrenetFrames(h,ne),M=new N,u=new N,x=new N}d||(m=0,f=0,g=0,S=0);let R=a.extractPoints(c),T=R.shape,I=R.holes;!Ci.isClockWise(T)&&(T=T.reverse());for(let ne=0,de=I.length;ne<de;ne++){let _e=I[ne];Ci.isClockWise(_e)&&(I[ne]=_e.reverse())}function L(ne){let _e=10000000000000001e-36,Ue=ne[0];for(let Se=1;Se<=ne.length;Se++){let et=Se%ne.length,$e=ne[et],Xe=$e.x-Ue.x,Ve=$e.y-Ue.y,Ke=Xe*Xe+Ve*Ve,U=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(Ue.x),Math.abs(Ue.y)),ht=_e*U*U;if(Ke<=ht){ne.splice(et,1),Se--;continue}Ue=$e}}L(T),I.forEach(L);let O=I.length,H=T;for(let ne=0;ne<O;ne++){let de=I[ne];T=T.concat(de)}function K(ne,de,_e){return de||ft("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,_e)}let V=T.length;function ie(ne,de,_e){let Ue,Se,et,$e=ne.x-de.x,Xe=ne.y-de.y,Ve=_e.x-ne.x,Ke=_e.y-ne.y,U=$e*$e+Xe*Xe,ht=$e*Ke-Xe*Ve;if(Math.abs(ht)>Number.EPSILON){let it=Math.sqrt(U),gt=Math.sqrt(Ve*Ve+Ke*Ke),ge=de.x-Xe/it,Gt=de.y+$e/it,tt=_e.x-Ke/gt,st=_e.y+Ve/gt,C=((tt-ge)*Ke-(st-Gt)*Ve)/($e*Ke-Xe*Ve);Ue=ge+$e*C-ne.x,Se=Gt+Xe*C-ne.y;let b=Ue*Ue+Se*Se;if(b<=2)return new fe(Ue,Se);et=Math.sqrt(b/2)}else{let it=!1;$e>Number.EPSILON?Ve>Number.EPSILON&&(it=!0):$e<-Number.EPSILON?Ve<-Number.EPSILON&&(it=!0):Math.sign(Xe)===Math.sign(Ke)&&(it=!0),it?(Ue=-Xe,Se=$e,et=Math.sqrt(U)):(Ue=$e,Se=Xe,et=Math.sqrt(U/2))}return new fe(Ue/et,Se/et)}let Q=[];for(let ne=0,de=H.length,_e=de-1,Ue=ne+1;ne<de;ne++,_e++,Ue++)_e===de&&(_e=0),Ue===de&&(Ue=0),Q[ne]=ie(H[ne],H[_e],H[Ue]);let k=[],J,$=Q.concat();for(let ne=0,de=O;ne<de;ne++){let _e=I[ne];J=[];for(let Ue=0,Se=_e.length,et=Se-1,$e=Ue+1;Ue<Se;Ue++,et++,$e++)et===Se&&(et=0),$e===Se&&($e=0),J[Ue]=ie(_e[Ue],_e[et],_e[$e]);k.push(J),$=$.concat(J)}let he;if(m===0)he=Ci.triangulateShape(H,I);else{let ne=[],de=[];for(let _e=0;_e<m;_e++){let Ue=_e/m,Se=f*Math.cos(Ue*Math.PI/2),et=g*Math.sin(Ue*Math.PI/2)+S;for(let $e=0,Xe=H.length;$e<Xe;$e++){let Ve=K(H[$e],Q[$e],et);le(Ve.x,Ve.y,-Se),Ue===0&&ne.push(Ve)}for(let $e=0,Xe=O;$e<Xe;$e++){let Ve=I[$e];J=k[$e];let Ke=[];for(let U=0,ht=Ve.length;U<ht;U++){let it=K(Ve[U],J[U],et);le(it.x,it.y,-Se),Ue===0&&Ke.push(it)}Ue===0&&de.push(Ke)}}he=Ci.triangulateShape(ne,de)}let G=he.length,ee=g+S;for(let ne=0;ne<V;ne++){let de=d?K(T[ne],$[ne],ee):T[ne];y?(u.copy(A.normals[0]).multiplyScalar(de.x),M.copy(A.binormals[0]).multiplyScalar(de.y),x.copy(E[0]).add(u).add(M),le(x.x,x.y,x.z)):le(de.x,de.y,0)}for(let ne=1;ne<=h;ne++)for(let de=0;de<V;de++){let _e=d?K(T[de],$[de],ee):T[de];y?(u.copy(A.normals[ne]).multiplyScalar(_e.x),M.copy(A.binormals[ne]).multiplyScalar(_e.y),x.copy(E[ne]).add(u).add(M),le(x.x,x.y,x.z)):le(_e.x,_e.y,p/h*ne)}for(let ne=m-1;ne>=0;ne--){let de=ne/m,_e=f*Math.cos(de*Math.PI/2),Ue=g*Math.sin(de*Math.PI/2)+S;for(let Se=0,et=H.length;Se<et;Se++){let $e=K(H[Se],Q[Se],Ue);le($e.x,$e.y,p+_e)}for(let Se=0,et=I.length;Se<et;Se++){let $e=I[Se];J=k[Se];for(let Xe=0,Ve=$e.length;Xe<Ve;Xe++){let Ke=K($e[Xe],J[Xe],Ue);y?le(Ke.x,Ke.y+E[h-1].y,E[h-1].x+_e):le(Ke.x,Ke.y,p+_e)}}}ce(),we();function ce(){let ne=s.length/3;if(d){let de=0,_e=V*de;for(let Ue=0;Ue<G;Ue++){let Se=he[Ue];Je(Se[2]+_e,Se[1]+_e,Se[0]+_e)}de=h+m*2,_e=V*de;for(let Ue=0;Ue<G;Ue++){let Se=he[Ue];Je(Se[0]+_e,Se[1]+_e,Se[2]+_e)}}else{for(let de=0;de<G;de++){let _e=he[de];Je(_e[2],_e[1],_e[0])}for(let de=0;de<G;de++){let _e=he[de];Je(_e[0]+V*h,_e[1]+V*h,_e[2]+V*h)}}n.addGroup(ne,s.length/3-ne,0)}function we(){let ne=s.length/3,de=0;me(H,de),de+=H.length;for(let _e=0,Ue=I.length;_e<Ue;_e++){let Se=I[_e];me(Se,de),de+=Se.length}n.addGroup(ne,s.length/3-ne,1)}function me(ne,de){let _e=ne.length;for(;--_e>=0;){let Ue=_e,Se=_e-1;Se<0&&(Se=ne.length-1);for(let et=0,$e=h+m*2;et<$e;et++){let Xe=V*et,Ve=V*(et+1),Ke=de+Ue+Xe,U=de+Se+Xe,ht=de+Se+Ve,it=de+Ue+Ve;Me(Ke,U,ht,it)}}}function le(ne,de,_e){l.push(ne),l.push(de),l.push(_e)}function Je(ne,de,_e){We(ne),We(de),We(_e);let Ue=s.length/3,Se=_.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);pt(Se[0]),pt(Se[1]),pt(Se[2])}function Me(ne,de,_e,Ue){We(ne),We(de),We(Ue),We(de),We(_e),We(Ue);let Se=s.length/3,et=_.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);pt(et[0]),pt(et[1]),pt(et[3]),pt(et[1]),pt(et[2]),pt(et[3])}function We(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function pt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return u0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bu[s.type]().fromJSON(s)),new i(n,e.options)}},c0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],v=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-p),new fe(d,1-g),new fe(S,1-v)]:[new fe(a,1-l),new fe(h,1-p),new fe(f,1-g),new fe(m,1-v)]}};function u0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ro=class i extends rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fs=class i extends Ot{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,p=new N,d=new fe,f=new N,g=new N,S=new N,m=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,f.x=v*1,f.y=-m,f.z=v*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,f.x=v*1,f.y=-m,f.z=v*0,g.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(g)}for(let _=0;_<=t;_++){let E=n+_*h*s,y=Math.sin(E),A=Math.cos(E);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*y,p.y=e[M].y,p.z=e[M].x*A,o.push(p.x,p.y,p.z),d.x=_/t,d.y=M/(e.length-1),a.push(d.x,d.y);let u=l[3*M+0]*y,x=l[3*M+1],R=l[3*M+0]*A;c.push(u,x,R)}}for(let _=0;_<t;_++)for(let E=0;E<e.length-1;E++){let y=E+_*e.length,A=y,M=y+e.length,u=y+e.length+1,x=y+1;r.push(A,M,x),r.push(u,x,M)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var nn=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=e/a,d=t/l,f=[],g=[],S=[],m=[];for(let v=0;v<h;v++){let _=v*d-o;for(let E=0;E<c;E++){let y=E*p-r;g.push(y,-_,0),S.push(0,0,1),m.push(E/a),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<a;_++){let E=_+c*v,y=_+c*(v+1),A=_+1+c*(v+1),M=_+1+c*v;f.push(E,y,M),f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(S,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Us=class i extends Ot{constructor(e=new vi([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function c(h){let p=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Ci.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,v=g.length;m<v;m++){let _=g[m];Ci.isClockWise(_)===!0&&(g[m]=_.reverse())}let S=Ci.triangulateShape(f,g);for(let m=0,v=g.length;m<v;m++){let _=g[m];f=f.concat(_)}for(let m=0,v=f.length;m<v;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,v=S.length;m<v;m++){let _=S[m],E=_[0]+p,y=_[1]+p,A=_[2]+p;n.push(E,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return h0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function h0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Os=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new N,d=new N,f=[],g=[],S=[],m=[];for(let v=0;v<=n;v++){let _=[],E=v/n,y=o+E*a,A=e*Math.cos(y),M=Math.sqrt(e*e-A*A),u=0;v===0&&o===0?u=.5/t:v===n&&l===Math.PI&&(u=-.5/t);for(let x=0;x<=t;x++){let R=x/t,T=s+R*r;p.x=-M*Math.cos(T),p.y=A,p.z=M*Math.sin(T),g.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),m.push(R+u,1-E),_.push(c++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let E=h[v][_+1],y=h[v][_],A=h[v+1][_],M=h[v+1][_+1];(v!==0||o>0)&&f.push(E,y,M),(v!==n-1||l<Math.PI)&&f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(S,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bs=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new N,f=new N,g=new N;for(let S=0;S<=n;S++){let m=o+S/n*a;for(let v=0;v<=s;v++){let _=v/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),p.push(v/s),p.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let v=(s+1)*S+m-1,_=(s+1)*(S-1)+m-1,E=(s+1)*(S-1)+m,y=(s+1)*S+m;l.push(v,_,y),l.push(_,E,y)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rd(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function Rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function d0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var wf={clone:Xs,merge:Un},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=d0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends an{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fl=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yu:r=e,a=2*t-n;break;case Mu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:o=e,l=2*n-t;break;case Mu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),S=g*g,m=S*g,v=-d*m+2*d*S-d*g,_=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*S+.5*g,y=f*m-f*S;for(let A=0;A!==a;++A)r[A]=v*o[h+A]+_*o[c+A]+E*o[l+A]+y*o[p+A];return r}},gl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},vl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends us{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-t)/(s-t),S=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let S=o[c+g],m=o[l+g],v=f*d+g*2,_=p[v],E=p[v+1],y=e*d+g*2,A=h[y],M=h[y+1],u=g0(n,t,_,A,s);r[g]=Tf(u,S,E,M,m)}return r}};function Tf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function m0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function g0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Tf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=m0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ba(e.settings)&&(n.settings={inTangents:hr(e.settings.inTangents,Array),outTangents:hr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ba(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ba(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&mm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,d=p-n,f=p+n;for(let g=0;g!==n;++g){let S=t[p+g];if(S!==t[d+g]||S!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Qa;var hs=class extends Qn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=lo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var yl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="number";var Ml=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Qn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=lo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Sl.prototype.ValueTypeName="vector";var Wa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Id(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Id(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Id(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new bl,Ar=class{constructor(e){this.manager=e!==void 0?e:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=new WeakMap,El=class extends Ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=dr.get(o);p===void 0&&(p=[],dr.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=xr("img");function l(){h(),t&&t(this);let p=dr.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onLoad&&f.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function c(p){h(),s&&s(p),Wa.remove(`image:${e}`);let d=dr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(p)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Po=class extends Ar{constructor(e){super(e)}load(e,t,n,s){let r=new Tn,o=new El(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Io=class extends qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var vu=new Pt,Ld=new N,Dd=new N,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ld),Dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new N,Ha=new hn,Ai=new N,Do=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Ha,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(za,Ha,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new N,Nd=new fe,Fd=new fe,wn=class extends Do{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=el*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Nd,Fd),t.subVectors(Fd,Nd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Au=class extends Lo{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},ji=class extends Io{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends Do{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends Lo{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fr=-90,pr=1,Cr=class extends qn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new wn(fr,pr,e,t);r.layers=this.layers,this.add(r);let o=new wn(fr,pr,e,t);o.layers=this.layers,this.add(o);let a=new wn(fr,pr,e,t);a.layers=this.layers,this.add(a);let l=new wn(fr,pr,e,t);l.layers=this.layers,this.add(l);let c=new wn(fr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wl=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",v0=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",x0="[^"+rh.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",oh),y0=/(WCOD+)?/.source.replace("WCOD",x0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),b0=new RegExp("^"+_0+y0+M0+S0+"$"),E0=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],Cu=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=Cu;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var Ud=new Pt,No=class{constructor(e,t,n=0,s=1/0){this.ray=new Er(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ud.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ud),this}intersectObject(e,t=!0,n=[]){return Pu(e,this,n,t),n.sort(Od),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pu(e[s],this,n,t);return n.sort(Od),n}};function Od(i,e){return i.distance-e.distance}function Pu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Pu(r[o],e,t,!0)}}var Iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ah(i,e,t,n){let s=w0(n);switch(t){case $u:return i*e;case Dr:return i*e/s.components*s.byteLength;case Ll:return i*e/s.components*s.byteLength;case ms:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case Ku:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case Nl:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ho:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Bl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Ol:return Math.max(i,8)*Math.max(e,8)/2;case zl:case Hl:case Gl:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case Go:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vo:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(i){switch(i){case Nn:case qu:return{byteLength:1,components:1};case Lr:case Yu:case ei:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case yi:case Cl:case Fn:return{byteLength:4,components:1};case Zu:case Ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function A0(i){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,p),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let S=d[f],m=d[g];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,S=d.length;g<S;g++){let m=d[g];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ANISOTROPY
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,wg=`uniform sampler2D dfgLUT;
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
}`,Tg=`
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rv=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform float backgroundBlurriness;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Kv=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,ex=`#define TOON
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
}`,tx=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:I0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:N0,aomap_pars_fragment:F0,batching_pars_vertex:U0,batching_vertex:O0,begin_vertex:B0,beginnormal_vertex:z0,bsdfs:H0,iridescence_fragment:k0,bumpmap_pars_fragment:G0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:q0,color_fragment:Y0,color_pars_fragment:Z0,color_pars_vertex:J0,color_vertex:$0,common:K0,defaultnormal_vertex:j0,displacementmap_pars_vertex:Q0,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:og,envmap_pars_fragment:ag,envmap_pars_vertex:lg,envmap_physical_pars_fragment:_g,envmap_vertex:cg,fog_vertex:ug,fog_pars_vertex:hg,fog_fragment:dg,fog_pars_fragment:fg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:vg,lights_pars_begin:xg,lights_toon_fragment:yg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:bg,lights_physical_fragment:Eg,lights_physical_pars_fragment:wg,lights_fragment_begin:Tg,lights_fragment_maps:Ag,lights_fragment_end:Rg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:Ng,map_pars_fragment:Fg,map_particle_fragment:Ug,map_particle_pars_fragment:Og,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:kg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:qg,normal_pars_fragment:Yg,normal_pars_vertex:Zg,normal_vertex:Jg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:ev,opaque_fragment:tv,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:ov,roughnessmap_fragment:av,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:uv,shadowmap_vertex:hv,shadowmask_pars_fragment:dv,skinbase_vertex:fv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:vv,specularmap_pars_fragment:xv,tonemapping_fragment:_v,tonemapping_pars_fragment:yv,transmission_fragment:Mv,transmission_pars_fragment:Sv,uv_pars_fragment:bv,uv_pars_vertex:Ev,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Av,background_frag:Rv,backgroundCube_vert:Cv,backgroundCube_frag:Pv,cube_vert:Iv,cube_frag:Lv,depth_vert:Dv,depth_frag:Nv,distance_vert:Fv,distance_frag:Uv,equirect_vert:Ov,equirect_frag:Bv,linedashed_vert:zv,linedashed_frag:Hv,meshbasic_vert:kv,meshbasic_frag:Gv,meshlambert_vert:Vv,meshlambert_frag:Wv,meshmatcap_vert:Xv,meshmatcap_frag:qv,meshnormal_vert:Yv,meshnormal_frag:Zv,meshphong_vert:Jv,meshphong_frag:$v,meshphysical_vert:Kv,meshphysical_frag:jv,meshtoon_vert:Qv,meshtoon_frag:ex,points_vert:tx,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ox},qo=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ks});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===_i&&(t.minFilter=pn),new Cr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Ge(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qi||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vc(i,e,t){return new qo(i,{minFilter:_i,generateMipmaps:e,type:ei,colorSpace:Ps,depthBuffer:t})}function Or(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Sn,blending:ks,depthTest:!1,depthWrite:!1})}function Rf(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ax=256,Pf=256,lx=512,uh=class{constructor(e){this._cubeMapGenerator=new gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fc(6/r),16),ax),a=Math.min(2*o,Pf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=vc(o,!1,!1),n.texture.minFilter=pn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cx());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qi||e.mapping===ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fc(s),Pf),lx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cx(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ke={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Ui={basic:{uniforms:Un([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Un([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Un([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Un([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Un([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ct(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Un([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Un([ke.points,ke.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Un([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Un([ke.common,ke.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Un([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Un([ke.sprite,ke.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Un([ke.common,ke.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Un([ke.lights,ke.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Ui.physical={uniforms:Un([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var pc={r:0,b:0,g:0},ux=new Pt,$f=new xt;$f.set(-1,0,0,0,1,0,0,0,1);function hx(i,e,t,n,s,r){let o=new ct(0),a=s===!0?0:1,l,c,h=null,p=0,d=null,f=new WeakMap,g=null;function S(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let u=M.mapping;(u===Qi||u===ps||u===Uo||u===Oo)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(A):M=e.get(M)}return M}function m(A){let M=A.background,u=f.get(A);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},f.set(A,u));let x=A.backgroundBlurriness;if(u.texture!==M||u.version!==M.pmremVersion||u.blurriness!==x){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new uh(i)),u.renderTarget=g.fromTexture(M,x,u.renderTarget),u.texture!==M&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),M.addEventListener("dispose",u.onTextureDispose),u.texture=M),u.version=M.pmremVersion,u.blurriness=x}return u.renderTarget.texture}function v(A){let M=!1,u=S(A);u===null?E(o,a):u&&u.isColor&&(E(u,1),M=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,M){let u=S(M);u&&u.isCubeTexture?(c===void 0&&(c=new Ge(new Dn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Xs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(M.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($f),c.material.toneMapped=Ct.getTransfer(u.colorSpace)!==Ht,(h!==u||p!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,p=u.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new Ge(new nn(2,2),new Yt({name:"BackgroundMaterial",uniforms:Xs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(u.colorSpace)!==Ht,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||p!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,p=u.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,M){A.getRGB(pc,sh(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:v,addToRenderList:_,dispose:y}}function dx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,F,L,O,H){let K=!1,V=p(I,O,L,F);r!==V&&(r=V,c(r.object)),K=f(I,O,L,H),K&&g(I,O,L,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(I,F,L,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function p(I,F,L,O){let H=O.wireframe===!0,K=n[F.id];K===void 0&&(K={},n[F.id]=K);let V=I.isInstancedMesh===!0?I.id:0,ie=K[V];ie===void 0&&(ie={},K[V]=ie);let Q=ie[L.id];Q===void 0&&(Q={},ie[L.id]=Q);let k=Q[H];return k===void 0&&(k=d(l()),Q[H]=k),k}function d(I){let F=[],L=[],O=[];for(let H=0;H<t;H++)F[H]=0,L[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,F,L,O){let H=r.attributes,K=F.attributes,V=0,ie=L.getAttributes();for(let Q in ie)if(ie[Q].location>=0){let J=H[Q],$=K[Q];if($===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(I,F,L,O){let H={},K=F.attributes,V=0,ie=L.getAttributes();for(let Q in ie)if(ie[Q].location>=0){let J=K[Q];J===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let $={};$.attribute=J,J&&J.data&&($.data=J.data),H[Q]=$,V++}r.attributes=H,r.attributesNum=V,r.index=O}function S(){let I=r.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function m(I){v(I,0)}function v(I,F){let L=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;L[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),H[I]!==F&&(i.vertexAttribDivisor(I,F),H[I]=F)}function _(){let I=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==I[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function E(I,F,L,O,H,K,V){V===!0?i.vertexAttribIPointer(I,F,L,H,K):i.vertexAttribPointer(I,F,L,O,H,K)}function y(I,F,L,O){S();let H=O.attributes,K=L.getAttributes(),V=F.defaultAttributeValues;for(let ie in K){let Q=K[ie];if(Q.location>=0){let k=H[ie];if(k===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){let J=k.normalized,$=k.itemSize,he=e.get(k);if(he===void 0)continue;let G=he.buffer,ee=he.type,ce=he.bytesPerElement,we=ee===i.INT||ee===i.UNSIGNED_INT||k.gpuType===Cl;if(k.isInterleavedBufferAttribute){let me=k.data,le=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Je=k.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Me=0;Me<Q.locationSize;Me++)v(Q.location+Me,me.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Me=0;Me<Q.locationSize;Me++)m(Q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Me=0;Me<Q.locationSize;Me++)E(Q.location+Me,$/Q.locationSize,ee,J,le*ce,(Je+$/Q.locationSize*Me)*ce,we)}else{if(k.isInstancedBufferAttribute){for(let me=0;me<Q.locationSize;me++)v(Q.location+me,k.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let me=0;me<Q.locationSize;me++)m(Q.location+me);i.bindBuffer(i.ARRAY_BUFFER,G);for(let me=0;me<Q.locationSize;me++)E(Q.location+me,$/Q.locationSize,ee,J,$*ce,$/Q.locationSize*me*ce,we)}}else if(V!==void 0){let J=V[ie];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(Q.location,J);break;case 3:i.vertexAttrib3fv(Q.location,J);break;case 4:i.vertexAttrib4fv(Q.location,J);break;default:i.vertexAttrib1fv(Q.location,J)}}}}_()}function A(){R();for(let I in n){let F=n[I];for(let L in F){let O=F[L];for(let H in O){let K=O[H];for(let V in K)h(K[V].object),delete K[V];delete O[H]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let L in F){let O=F[L];for(let H in O){let K=O[H];for(let V in K)h(K[V].object),delete K[V];delete O[H]}}delete n[I.id]}function u(I){for(let F in n){let L=n[F];for(let O in L){let H=L[O];if(H[I.id]===void 0)continue;let K=H[I.id];for(let V in K)h(K[V].object),delete K[V];delete H[I.id]}}}function x(I){for(let F in n){let L=n[F],O=I.isInstancedMesh===!0?I.id:0,H=L[O];if(H!==void 0){for(let K in H){let V=H[K];for(let ie in V)h(V[ie].object),delete V[ie];delete H[K]}delete L[O],Object.keys(L).length===0&&delete n[F]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:u,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function fx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function px(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(u){return!(u!==Mi&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(u){let x=u===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Nn&&u!==Fn&&!x&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(mt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:M}}function mx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gi,a=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let g=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,v=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,E=_*4,y=v.clippingState||null;l.value=y,y=h(g,d,E,f);for(let A=0;A!==E;++A)y[A]=t[A];v.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,f,g){let S=p!==null?p.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let v=f+S*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<v)&&(m=new Float32Array(v));for(let E=0,y=f;E!==S;++E,y+=4)o.copy(p[E]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var If=256,gx=3,vx=20,Kf=256,jf=16,xx=3,_x=new N,yx=new ct,Ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=_x}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(yx));let m=new Cr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(If,fc(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===ps?this._setSize(e.image.length===0?If:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vc(e,!1,!1),n=Math.log2(e)-gx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mx(),this._integrationMaterial=Sx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-xx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Kf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Mx(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function Sx(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function bx(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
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
	`)}function Ex(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Uo||f===Oo)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new qo(g.height);return S.fromEquirectangularTexture(i,d),e.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Uo||f===Oo,S=f===Qi||f===ps;if(g||S){let m=t.get(d),v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Ur(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||S&&_&&l(_)?(n===null&&(n=new Ur(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Uo?d.mapping=Qi:f===Oo&&(d.mapping=ps),d}function l(d){let f=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function wx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function Tx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function p(g){let S=g.index,m=g.attributes.position,v=0;if(m===void 0)return;let _=S!==null?S.count:m.count-1,E=m.count>=65535?po:fo,y=new E(Math.ceil(_/3)*6,1),A=y.array;if(S!==null){let u=S.array;v=S.version;for(let x=0,R=0;x<_;x+=3){let T=u[x+0],I=u[x+1],F=u[x+2];A[R++]=T,A[R++]=I,A[R++]=I,A[R++]=F,A[R++]=F,A[R++]=T}}else{v=m.version;for(let u=0,x=0;u<_;u+=3){let R=u+0,T=u+1,I=u+2;A[x++]=R,A[x++]=T,A[x++]=T,A[x++]=I,A[x++]=I,A[x++]=R}}y.version=v;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function d(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&p(g)}else p(g);return r.get(g)}function f(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ax(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,p*o,f),t.update(d,n,f))}function h(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let S=0;for(let m=0;m<f;m++)S+=d[m];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,e,t){let n=new WeakMap,s=new Ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let R=function(){u.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),S===!0&&(E=3);let y=a.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*A*4*p),u=new uo(M,y,A,p);u.type=Fn,u.needsUpdate=!0;let x=E*4;for(let T=0;T<p;T++){let I=m[T],F=v[T],L=_[T],O=y*A*4*T;for(let H=0;H<I.count;H++){let K=H*x;f===!0&&(s.fromBufferAttribute(I,H),M[O+K+0]=s.x,M[O+K+1]=s.y,M[O+K+2]=s.z,M[O+K+3]=0),g===!0&&(s.fromBufferAttribute(F,H),M[O+K+4]=s.x,M[O+K+5]=s.y,M[O+K+6]=s.z,M[O+K+7]=0),S===!0&&(s.fromBufferAttribute(L,H),M[O+K+8]=s.x,M[O+K+9]=s.y,M[O+K+10]=s.z,M[O+K+11]=L.itemSize===4?s.w:1)}}d={count:p,texture:u,size:new fe(y,A)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Px(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ix={[Ou]:"LINEAR_TONE_MAPPING",[Bu]:"REINHARD_TONE_MAPPING",[zu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function Lx(i,e,t,n,s,r){let o=new zn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ot;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let p=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(h,p),f=new zs(-1,1,1,-1,0,1),g=null,S=null,m=!1,v,_=null,E=[],y=!1,A=performance.now();this.setSize=function(M,u){o.setSize(M,u),a!==null&&a.setSize(M,u),l!==null&&l.setSize(M,u);for(let x=0;x<E.length;x++){let R=E[x];R.setSize&&R.setSize(M,u)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let u=o.width,x=o.height;E.length>0&&a===null&&(a=new zn(u,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new zn(u,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new ai(u,x),r===!0&&(c.format=Ni,c.type=Ws)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(u,x),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,u){if(m||M.toneMapping===Di&&E.length===0)return!1;if(_=u,u!==null){let x=u.width,R=u.height;(o.width!==x||o.height!==R)&&this.setSize(x,R)}return y===!1&&M.setRenderTarget(o),v=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=v,m=!0;let u=performance.now(),x=(u-A)/1e3;A=u;let R=o,T=a;for(let I=0;I<E.length;I++){let F=E[I];F.enabled!==!1&&(F.render(M,T,R,x),F.needsSwap!==!1&&(R=T,T=T===a?l:a))}if(g!==M.outputColorSpace||S!==M.toneMapping){g=M.outputColorSpace,S=M.toneMapping,p.defines={},Ct.getTransfer(g)===Ht&&(p.defines.SRGB_TRANSFER="");let I=Ix[S];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Qf=new Tn,ep=new ai(1,1),tp=new xo(1),np=new uo,ip=new Mr,sp=new vo,Lf=[],Df=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Uf=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),xn(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),xn(t,n)}}function zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),xn(t,n)}}function Hx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function yc(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(ep):r=Qf,t.setTexture2D(e||r,s)}function Jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ip,s)}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(tp):r=sp,t.setTextureCube(e||r,s)}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||np,s)}function jx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Fx;case 35666:return Ux;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return Hx;case 35667:case 35671:return kx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Kx}}function Qx(i,e){i.uniform1fv(this.addr,e)}function e_(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function t_(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function n_(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function i_(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s_(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r_(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o_(i,e){i.uniform1iv(this.addr,e)}function a_(i,e){i.uniform2iv(this.addr,e)}function l_(i,e){i.uniform3iv(this.addr,e)}function c_(i,e){i.uniform4iv(this.addr,e)}function u_(i,e){i.uniform1uiv(this.addr,e)}function h_(i,e){i.uniform2uiv(this.addr,e)}function d_(i,e){i.uniform3uiv(this.addr,e)}function f_(i,e){i.uniform4uiv(this.addr,e)}function p_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(ep):o=Qf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function m_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ip,r[o])}function g_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc(tp):o=sp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function v_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||np,r[o])}function x_(i){switch(i){case 5126:return Qx;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return u_;case 36294:return h_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return v_}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jx(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Of(i,e){i.seq.push(e),i.map[e.id]=e}function __(i,e,t){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(t,c===void 0?new hh(a,i,e):new dh(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new fh(a),Of(t,p)),t=p}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);__(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var y_=37297,M_=0;function S_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var zf=new xt;function b_(i){Ct._getMatrix(zf,Ct.workingColorSpace,i);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+S_(i.getShaderSource(e),a)}else return r}function E_(i,e){let t=b_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[Ou]:"Linear",[Bu]:"Reinhard",[zu]:"Cineon",[Hu]:"ACESFilmic",[Gu]:"AgX",[Vu]:"Neutral",[ku]:"Custom"};function T_(i,e){let t=w_[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new N;function A_(){Ct.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function C_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xo(i){return i!==""}function kf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(I_,L_)}function L_(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(D_,N_)}function N_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var F_={[Hs]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function U_(i){return F_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var O_={[ps]:"ENVMAP_MODE_REFRACTION"};function B_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":O_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z_={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[sf]:"ENVMAP_BLENDING_MIX",[rf]:"ENVMAP_BLENDING_ADD"};function H_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":z_[i.combine]||"ENVMAP_BLENDING_NONE"}function k_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=U_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=B_(t),p=H_(t),d=R_(t),f=C_(r),g=s.createProgram(),S,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xo).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(S=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?wt.tonemapping_pars_fragment:"",t.toneMapping!==Di?T_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),A_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=ph(o),o=kf(o,t),o=Gf(o,t),a=ph(a),a=kf(a,t),a=Gf(a,t),o=Vf(o),a=Vf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===bn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+S+o,E=v+m+a,y=Bf(s,s.VERTEX_SHADER,_),A=Bf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",O=I.trim(),H=F.trim(),K=L.trim(),V=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let Q=Hf(s,y,"vertex"),k=Hf(s,A,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+Q+`
`+k)}else O!==""?mt("WebGLProgram: Program Info Log:",O):(H===""||K==="")&&(ie=!1);ie&&(T.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:S},fragmentShader:{log:K,prefix:m}})}s.deleteShader(y),s.deleteShader(A),u=new Fr(s,g),x=P_(s,g)}let u;this.getUniforms=function(){return u===void 0&&M(this),u};let x;this.getAttributes=function(){return x===void 0&&M(this),x};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,y_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var G_=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gh(e),t.set(e,n)),n}},gh=class{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}};function V_(i){return i===ms||i===Go||i===Vo}function W_(i,e,t,n,s,r){let o=new Sr,a=new mh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(u){return l.add(u),u===0?"uv":`uv${u}`}function g(u,x,R,T,I,F){let L=T.fog,O=I.geometry,H=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?T.environment:null,K=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,V=e.get(u.envMap||H,K),ie=d[u.type],Q=n.precision;u.precision!==null&&(Q=n.getMaxPrecision(u.precision),Q!==u.precision&&mt("WebGLProgram.getParameters:",u.precision,"not supported, using",Q,"instead."));let k=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=k!==void 0?k.length:0,$=0;O.morphAttributes.position!==void 0&&($=1),O.morphAttributes.normal!==void 0&&($=2),O.morphAttributes.color!==void 0&&($=3);let he,G,ee,ce;if(ie){let Oe=Ui[ie];he=Oe.vertexShader,G=Oe.fragmentShader}else{he=u.vertexShader,G=u.fragmentShader;let Oe=a.getVertexShaderStage(u),at=a.getFragmentShaderStage(u);a.update(u,Oe,at),ee=Oe.id,ce=at.id}let we=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),le=I.isInstancedMesh===!0,Je=I.isBatchedMesh===!0,Me=!!u.map,We=!!u.matcap,pt=!!V,ne=pt&&V.isPMREMTexture===!0,de=!!u.aoMap,_e=!!u.lightMap,Ue=!!u.bumpMap&&u.wireframe===!1,Se=!!u.normalMap,et=!!u.displacementMap,$e=!!u.emissiveMap,Xe=!!u.metalnessMap,Ve=!!u.roughnessMap,Ke=u.anisotropy>0,U=u.clearcoat>0,ht=u.diffuseRoughness>0,it=u.dispersion>0,gt=u.retroreflectivity>0,ge=u.iridescence>0,Gt=u.sheen>0,tt=u.transmission>0,st=Ke&&!!u.anisotropyMap,C=U&&!!u.clearcoatMap,b=U&&!!u.clearcoatNormalMap,q=U&&!!u.clearcoatRoughnessMap,pe=ht&&!!u.diffuseRoughnessMap,ae=ge&&!!u.iridescenceMap,Ae=ge&&!!u.iridescenceThicknessMap,Le=Gt&&!!u.sheenColorMap,se=Gt&&!!u.sheenRoughnessMap,oe=!!u.specularMap,Re=!!u.specularColorMap,qe=!!u.specularIntensityMap,D=tt&&!!u.transmissionMap,B=tt&&!!u.thicknessMap,ve=!!u.gradientMap,Ee=!!u.alphaMap,De=u.alphaTest>0,Pe=!!u.alphaHash,ut=!!u.extensions,xe=Di;u.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(xe=i.toneMapping);let _t=ne?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,je={shaderID:ie,shaderType:u.type,shaderName:u.name,vertexShader:he,fragmentShader:G,defines:u.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:Q,batching:Je,batchingColor:Je&&I._colorsTexture!==null,instancing:le,instancingColor:le&&I.instanceColor!==null,instancingMorph:le&&I.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Me,matcap:We,envMap:pt,envMapMode:pt&&V.mapping,envMapPMREM:ne,envMapMaxLod:ne?_t.length-1:null,envMapSize:ne?_t[0].width:null,aoMap:de,lightMap:_e,bumpMap:Ue,normalMap:Se,displacementMap:et,emissiveMap:$e,normalMapObjectSpace:Se&&u.normalMapType===lf,normalMapTangentSpace:Se&&u.normalMapType===hc,packedNormalMap:Se&&u.normalMapType===hc&&V_(u.normalMap.format),metalnessMap:Xe,roughnessMap:Ve,anisotropy:Ke,anisotropyMap:st,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:ht,diffuseRoughnessMap:pe,dispersion:it,retroreflection:gt,iridescence:ge,iridescenceMap:ae,iridescenceThicknessMap:Ae,sheen:Gt,sheenColorMap:Le,sheenRoughnessMap:se,specularMap:oe,specularColorMap:Re,specularIntensityMap:qe,transmission:tt,transmissionMap:D,thicknessMap:B,gradientMap:ve,opaque:u.transparent===!1&&u.blending===Ir&&u.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Pe,combine:u.combine,mapUv:Me&&f(u.map.channel),aoMapUv:de&&f(u.aoMap.channel),lightMapUv:_e&&f(u.lightMap.channel),bumpMapUv:Ue&&f(u.bumpMap.channel),normalMapUv:Se&&f(u.normalMap.channel),displacementMapUv:et&&f(u.displacementMap.channel),emissiveMapUv:$e&&f(u.emissiveMap.channel),metalnessMapUv:Xe&&f(u.metalnessMap.channel),roughnessMapUv:Ve&&f(u.roughnessMap.channel),anisotropyMapUv:st&&f(u.anisotropyMap.channel),clearcoatMapUv:C&&f(u.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(u.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(u.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(u.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(u.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(u.sheenRoughnessMap.channel),specularMapUv:oe&&f(u.specularMap.channel),specularColorMapUv:Re&&f(u.specularColorMap.channel),specularIntensityMapUv:qe&&f(u.specularIntensityMap.channel),transmissionMapUv:D&&f(u.transmissionMap.channel),thicknessMapUv:B&&f(u.thicknessMap.channel),alphaMapUv:Ee&&f(u.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||Ke),vertexNormals:!!O.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Me||Ee),fog:!!L,useFog:u.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||O.attributes.normal===void 0&&Se===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:$,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Me&&u.map.isVideoTexture===!0&&Ct.getTransfer(u.map.colorSpace)===Ht,decodeVideoTextureEmissive:$e&&u.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(u.emissiveMap.colorSpace)===Ht,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Jt,flipSided:u.side===Sn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:ut&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&u.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function S(u){let x=[];if(u.shaderID?x.push(u.shaderID):(x.push(u.customVertexShaderID),x.push(u.customFragmentShaderID)),u.defines!==void 0)for(let R in u.defines)x.push(R),x.push(u.defines[R]);return u.isRawShaderMaterial===!1&&(m(x,u),v(x,u)),x.push(u.customProgramCacheKey),x.join()}function m(u,x){u.push(x.precision),u.push(x.outputColorSpace),u.push(x.envMapMode),u.push(x.envMapPMREM),u.push(x.envMapMaxLod),u.push(x.envMapSize),u.push(x.mapUv),u.push(x.alphaMapUv),u.push(x.lightMapUv),u.push(x.aoMapUv),u.push(x.bumpMapUv),u.push(x.normalMapUv),u.push(x.displacementMapUv),u.push(x.emissiveMapUv),u.push(x.metalnessMapUv),u.push(x.roughnessMapUv),u.push(x.anisotropyMapUv),u.push(x.clearcoatMapUv),u.push(x.clearcoatNormalMapUv),u.push(x.clearcoatRoughnessMapUv),u.push(x.diffuseRoughnessMapUv),u.push(x.iridescenceMapUv),u.push(x.iridescenceThicknessMapUv),u.push(x.sheenColorMapUv),u.push(x.sheenRoughnessMapUv),u.push(x.specularMapUv),u.push(x.specularColorMapUv),u.push(x.specularIntensityMapUv),u.push(x.transmissionMapUv),u.push(x.thicknessMapUv),u.push(x.combine),u.push(x.fogExp2),u.push(x.sizeAttenuation),u.push(x.morphTargetsCount),u.push(x.numSunLights),u.push(x.numDirLights),u.push(x.numPointLights),u.push(x.numSpotLights),u.push(x.numSpotLightMaps),u.push(x.numHemiLights),u.push(x.numRectAreaLights),u.push(x.numSunLightShadows),u.push(x.numDirLightShadows),u.push(x.numPointLightShadows),u.push(x.numSpotLightShadows),u.push(x.numSpotLightShadowsWithMaps),u.push(x.numLightProbeGrids),u.push(x.shadowMapType),u.push(x.toneMapping),u.push(x.numClippingPlanes),u.push(x.numClipIntersection),u.push(x.depthPacking)}function v(u,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),u.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),u.push(o.mask)}function _(u){let x=d[u.type],R;if(x){let T=Ui[x];R=wf.clone(T.uniforms)}else R=u.uniforms;return R}function E(u,x){let R=h.get(x);return R!==void 0?++R.usedTimes:(R=new k_(i,x,u,s),c.push(R),h.set(x,R)),R}function y(u){if(--u.usedTimes===0){let x=c.indexOf(u);c[x]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function A(u){a.remove(u)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:_,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function X_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,S,m,v){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:v},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=S,_.renderOrder=d.renderOrder,_.z=m,_.group=v),e++,_}function l(d,f,g,S,m,v,_){_.reversedDepth===!0&&(m=-m);let E=a(d,f,g,S,m,v);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,f,g,S,m,v){let _=a(d,f,g,S,m,v);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||q_),n.length>1&&n.sort(f||Xf),s.length>1&&s.sort(f||Xf)}function p(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Y_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qf,i.set(n,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ct};break;case"SpotLight":t={position:new N,direction:new N,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function J_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $_=0;function K_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j_(i){let e=new Z_,t=J_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Pt,o=new Pt;function a(c){let h=0,p=0,d=0,f=0,g=0,S=0,m=0,v=0,_=0,E=0,y=0,A=0,M=0,u=0,x=0,R=0;c.sort(K_);for(let I=0,F=c.length;I<F;I++){let L=c[I],O=L.color,H=L.intensity,K=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ms?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*H,p+=O.g*H,d+=O.b*H;else if(L.isSunLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,k=t.get(L);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=V;let J=Q.getViewportCount();for(let $=0;$<J;$++)n.sunShadowMatrix[S+$]=Q.getMatrix($),n.sunShadowCascade[S+$]=Q._cascadeData[$];S+=J,g++}n.sun[f]=ie,f++}else if(L.isDirectionalLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,k=t.get(L);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=ie,m++}else if(L.isSpotLight){let ie=e.get(L);ie.position.setFromMatrixPosition(L.matrixWorld),ie.color.copy(O).multiplyScalar(H),ie.distance=K,ie.coneCos=Math.cos(L.angle),ie.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ie.decay=L.decay,n.spot[_]=ie;let Q=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,Q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=Q.matrix,L.castShadow){let k=t.get(L);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=V,u++}_++}else if(L.isRectAreaLight){let ie=e.get(L);ie.color.copy(O).multiplyScalar(H),ie.halfWidth.set(L.width*.5,0,0),ie.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=ie,E++}else if(L.isPointLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),ie.distance=L.distance,ie.decay=L.decay,L.castShadow){let Q=L.shadow,k=t.get(L);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,k.shadowCameraNear=Q.camera.near,k.shadowCameraFar=Q.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=V,n.pointShadowMatrix[v]=L.shadow.matrix,M++}n.point[v]=ie,v++}else if(L.isHemisphereLight){let ie=e.get(L);ie.skyColor.copy(L.color).multiplyScalar(H),ie.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[y]=ie,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==v||T.spotLength!==_||T.rectAreaLength!==E||T.hemiLength!==y||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==M||T.numSpotShadows!==u||T.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=E,n.point.length=v,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+x-R,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=m,T.pointLength=v,T.spotLength=_,T.rectAreaLength=E,T.hemiLength=y,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=M,T.numSpotShadows=u,T.numSpotMaps=x,n.version=$_++)}function l(c,h){let p=0,d=0,f=0,g=0,S=0,m=0,v=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let y=c[_];if(y.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(v),p++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),d++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),g++}else if(y.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(v),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(v),m++}}}return{setup:a,setupView:l,state:n}}function Yf(i){let e=new j_(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Q_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yf(i),e.set(s,[a])):r>=o.length?(a=new Yf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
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
}`,ny=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],iy=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Zf=new Pt,Wo=new N,ch=new N;function sy(i,e,t){let n=new ls,s=new fe,r=new fe,o=new Ut,a=new fl,l=new pl,c={},h=t.maxTextureSize,p={[fs]:Sn,[Sn]:fs,[Jt]:Jt},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:ey,fragmentShader:ty}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let v=this.type;this.render=function(M,u,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Hd&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ks),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=v!==this.type;L&&u.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=M.length;O<H;O++){let K=M[O],V=K.shadow;if(V===void 0){mt("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();s.multiply(ie),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Pr){if(K.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zn(s.x,s.y,{format:ms,type:ei,minFilter:pn,magFilter:pn,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new ai(s.x,s.y,Fn),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=Pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt}else K.isPointLight?(V.map=new qo(s.x),V.map.depthTexture=new xo(s.x,yi)):(V.map=new zn(s.x,s.y),V.map.depthTexture=new ai(s.x,s.y,yi)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=Pi,this.type===Hs?(V.map.depthTexture.compareFunction=Q?Qu:ju,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let k=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,x);let J=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:x.layers;for(let $=0;$<k;$++){let he=V.getCamera($);if(K.isPointLight){let G=V.camera,ee=V.matrix,ce=K.distance||G.far;ce!==G.far&&(G.far=ce,G.updateProjectionMatrix()),Wo.setFromMatrixPosition(K.matrixWorld),G.position.copy(Wo),ch.copy(G.position),ch.add(ny[$]),G.up.copy(iy[$]),G.lookAt(ch),G.updateMatrixWorld(),ee.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Zf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Zf,G.coordinateSystem,G.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,$),i.clear();else{$===0&&(i.setRenderTarget(V.map),i.clear());let G=V.getViewport($);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),F.viewport(o)}n=V.getFrustum($),y(u,x,he,K,J,this.type)}V.isPointLightShadow!==!0&&this.type===Pr&&_(V,x),V.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,I)};function _(M,u){let x=e.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new zn(s.x,s.y,{format:ms,type:ei}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(u,null,x,d,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(u,null,x,f,S,null)}function E(M,u,x,R){let T=null,I=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)T=I;else if(T=x.isPointLight===!0?l:a,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let F=T.uuid,L=u.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let H=O[L];H===void 0&&(H=T.clone(),O[L]=H,u.addEventListener("dispose",A)),T=H}if(T.visible=u.visible,T.wireframe=u.wireframe,R===Pr?T.side=u.shadowSide!==null?u.shadowSide:u.side:T.side=u.shadowSide!==null?u.shadowSide:p[u.side],T.alphaMap=u.alphaMap,T.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,T.map=u.map,T.clipShadows=u.clipShadows,T.clippingPlanes=u.clippingPlanes,T.clipIntersection=u.clipIntersection,T.displacementMap=u.displacementMap,T.displacementScale=u.displacementScale,T.displacementBias=u.displacementBias,T.wireframeLinewidth=u.wireframeLinewidth,T.linewidth=u.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=x}return T}function y(M,u,x,R,T,I){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Pr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let O=e.update(M),H=M.material;if(Array.isArray(H)){let K=O.groups;for(let V=0,ie=K.length;V<ie;V++){let Q=K[V],k=H[Q.materialIndex];if(k&&k.visible){let J=E(M,k,R,I);M.onBeforeShadow(i,M,u,x,O,J,Q),i.renderBufferDirect(x,null,O,J,M,Q),M.onAfterShadow(i,M,u,x,O,J,Q)}}}else if(H.visible){let K=E(M,H,R,I);M.onBeforeShadow(i,M,u,x,O,K,null),i.renderBufferDirect(x,null,O,K,M,null),M.onAfterShadow(i,M,u,x,O,K,null)}}let L=M.children;for(let O=0,H=L.length;O<H;O++)y(L[O],u,x,R,T,I)}function A(M){M.target.removeEventListener("dispose",A);for(let x in c){let R=c[x],T=M.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function ry(i,e){function t(){let D=!1,B=new Ut,ve=null,Ee=new Ut(0,0,0,0);return{setMask:function(De){ve!==De&&!D&&(i.colorMask(De,De,De,De),ve=De)},setLocked:function(De){D=De},setClear:function(De,Pe,ut,xe,_t){_t===!0&&(De*=xe,Pe*=xe,ut*=xe),B.set(De,Pe,ut,xe),Ee.equals(B)===!1&&(i.clearColor(De,Pe,ut,xe),Ee.copy(B))},reset:function(){D=!1,ve=null,Ee.set(-1,0,0,0)}}}function n(){let D=!1,B=!1,ve=null,Ee=null,De=null;return{setReversed:function(Pe){if(B!==Pe){let ut=e.get("EXT_clip_control");Pe?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),B=Pe;let xe=De;De=null,this.setClear(xe)}},getReversed:function(){return B},setTest:function(Pe){Pe?me(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Pe){ve!==Pe&&!D&&(i.depthMask(Pe),ve=Pe)},setFunc:function(Pe){if(B&&(Pe=_f[Pe]),Ee!==Pe){switch(Pe){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Pe}},setLocked:function(Pe){D=Pe},setClear:function(Pe){De!==Pe&&(De=Pe,B&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){D=!1,ve=null,Ee=null,De=null,B=!1}}}function s(){let D=!1,B=null,ve=null,Ee=null,De=null,Pe=null,ut=null,xe=null,_t=null;return{setTest:function(je){D||(je?me(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(je){B!==je&&!D&&(i.stencilMask(je),B=je)},setFunc:function(je,Oe,at){(ve!==je||Ee!==Oe||De!==at)&&(i.stencilFunc(je,Oe,at),ve=je,Ee=Oe,De=at)},setOp:function(je,Oe,at){(Pe!==je||ut!==Oe||xe!==at)&&(i.stencilOp(je,Oe,at),Pe=je,ut=Oe,xe=at)},setLocked:function(je){D=je},setClear:function(je){_t!==je&&(i.clearStencil(je),_t=je)},reset:function(){D=!1,B=null,ve=null,Ee=null,De=null,Pe=null,ut=null,xe=null,_t=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},p={},d={},f=new WeakMap,g=[],S=null,m=!1,v=null,_=null,E=null,y=null,A=null,M=null,u=null,x=new ct(0,0,0),R=0,T=!1,I=null,F=null,L=null,O=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ie=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=ie>=1):Q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=ie>=2);let k=null,J={},$=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),G=new Ut().fromArray($),ee=new Ut().fromArray(he);function ce(D,B,ve,Ee){let De=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(D,Pe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<ve;ut++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(B+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Pe}let we={};we[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(gr),Se(!1),et(Lu),me(i.CULL_FACE),_e(ks);function me(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function le(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Je(D,B){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===B&&d[i.READ_FRAMEBUFFER]===B?!1:(i.bindFramebuffer(i.FRAMEBUFFER,B),d[i.DRAW_FRAMEBUFFER]=B,d[i.READ_FRAMEBUFFER]=B,!0):d[D]===B?!1:(i.bindFramebuffer(D,B),d[D]=B,!0)}function Me(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function We(D,B){let ve=g,Ee=!1;if(D){ve=f.get(B),ve===void 0&&(ve=[],f.set(B,ve));let De=D.textures;if(ve.length!==De.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,ut=De.length;Pe<ut;Pe++)ve[Pe]=i.COLOR_ATTACHMENT0+Pe;ve.length=De.length,Ee=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ve)}function pt(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let ne={[Vs]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};ne[Vd]=i.MIN,ne[Wd]=i.MAX;let de={[Xd]:i.ZERO,[Al]:i.ONE,[qd]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[nf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(D,B,ve,Ee,De,Pe,ut,xe,_t,je){if(D===ks){m===!0&&(le(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),D!==Tl){if(D!==v||je!==T){if((_!==Vs||A!==Vs)&&(i.blendEquation(i.FUNC_ADD),_=Vs,A=Vs),je)switch(D){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Du:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",D);break}E=null,y=null,M=null,u=null,x.set(0,0,0),R=0,v=D,T=je}return}De=De||B,Pe=Pe||ve,ut=ut||Ee,(B!==_||De!==A)&&(i.blendEquationSeparate(ne[B],ne[De]),_=B,A=De),(ve!==E||Ee!==y||Pe!==M||ut!==u)&&(i.blendFuncSeparate(de[ve],de[Ee],de[Pe],de[ut]),E=ve,y=Ee,M=Pe,u=ut),(xe.equals(x)===!1||_t!==R)&&(i.blendColor(xe.r,xe.g,xe.b,_t),x.copy(xe),R=_t),v=D,T=!1}function Ue(D,B){D.side===Jt?le(i.CULL_FACE):me(i.CULL_FACE);let ve=D.side===Sn;B&&(ve=!ve),Se(ve),D.blending===Ir&&D.transparent===!1?_e(ks):_e(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ee=D.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function et(D){D!==Bd?(me(i.CULL_FACE),D!==F&&(D===Lu?i.cullFace(i.BACK):D===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),F=D}function $e(D){D!==L&&(V&&i.lineWidth(D),L=D)}function Xe(D,B,ve){D?(me(i.POLYGON_OFFSET_FILL),(O!==B||H!==ve)&&(O=B,H=ve,o.getReversed()&&(B=-B,ve=-ve),i.polygonOffset(B,ve))):le(i.POLYGON_OFFSET_FILL)}function Ve(D){D?me(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function Ke(D){D===void 0&&(D=i.TEXTURE0+K-1),k!==D&&(i.activeTexture(D),k=D)}function U(D,B,ve){ve===void 0&&(k===null?ve=i.TEXTURE0+K-1:ve=k);let Ee=J[ve];Ee===void 0&&(Ee={type:void 0,texture:void 0},J[ve]=Ee),(Ee.type!==D||Ee.texture!==B)&&(k!==ve&&(i.activeTexture(ve),k=ve),i.bindTexture(D,B||we[D]),Ee.type=D,Ee.texture=B)}function ht(){let D=J[k];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function ge(){try{i.texSubImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function pe(){try{i.texImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function ae(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function Ae(D,B){p[D]!==B&&(i.pixelStorei(D,B),p[D]=B)}function Le(D){G.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),G.copy(D))}function se(D){ee.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ee.copy(D))}function oe(D,B){let ve=c.get(B);ve===void 0&&(ve=new WeakMap,c.set(B,ve));let Ee=ve.get(D);Ee===void 0&&(Ee=i.getUniformBlockIndex(B,D.name),i.uniformBlockBinding(B,Ee,Ee),ve.set(D,Ee))}function Re(D,B,ve){let De=c.get(B).get(D);l[De]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ve),l[De]=ve)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},k=null,J={},d={},l={},f=new WeakMap,g=[],S=null,m=!1,v=null,_=null,E=null,y=null,A=null,M=null,u=null,x=new ct(0,0,0),R=0,T=!1,I=null,F=null,L=null,O=null,H=null,G.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:le,bindFramebuffer:Je,getBoundFramebuffer:Me,drawBuffers:We,useProgram:pt,setBlending:_e,setMaterial:Ue,setFlipSided:Se,setCullFace:et,setLineWidth:$e,setPolygonOffset:Xe,setScissorTest:Ve,activeTexture:Ke,bindTexture:U,unbindTexture:ht,compressedTexImage2D:it,compressedTexImage3D:gt,texImage2D:q,texImage3D:pe,pixelStorei:Ae,getParameter:ae,updateUBOMapping:oe,uniformBlockBinding:Re,texStorage2D:C,texStorage3D:b,texSubImage2D:ge,texSubImage3D:Gt,compressedTexSubImage2D:tt,compressedTexSubImage3D:st,scissor:Le,viewport:se,reset:qe}}function oy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,p=new Set,d,f=new WeakMap,g=new Set,S=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,b){return m?new OffscreenCanvas(C,b):xr("canvas")}function _(C,b,q){let pe=1,ae=st(C);if((ae.width>q||ae.height>q)&&(pe=q/Math.max(ae.width,ae.height)),pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ae=Math.floor(pe*ae.width),Le=Math.floor(pe*ae.height);d===void 0&&(d=v(Ae,Le));let se=b?v(Ae,Le):d;return se.width=Ae,se.height=Le,se.getContext("2d").drawImage(C,0,0,Ae,Le),mt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ae+"x"+Le+")."),se}else return"data"in C&&mt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function E(C){return C.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,q,pe,ae,Ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Le;pe&&(Le=e.get("EXT_texture_norm16"),Le||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=b;if(b===i.RED&&(q===i.FLOAT&&(se=i.R32F),q===i.HALF_FLOAT&&(se=i.R16F),q===i.UNSIGNED_BYTE&&(se=i.R8),q===i.UNSIGNED_SHORT&&Le&&(se=Le.R16_EXT),q===i.SHORT&&Le&&(se=Le.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.R8UI),q===i.UNSIGNED_SHORT&&(se=i.R16UI),q===i.UNSIGNED_INT&&(se=i.R32UI),q===i.BYTE&&(se=i.R8I),q===i.SHORT&&(se=i.R16I),q===i.INT&&(se=i.R32I)),b===i.RG&&(q===i.FLOAT&&(se=i.RG32F),q===i.HALF_FLOAT&&(se=i.RG16F),q===i.UNSIGNED_BYTE&&(se=i.RG8),q===i.UNSIGNED_SHORT&&Le&&(se=Le.RG16_EXT),q===i.SHORT&&Le&&(se=Le.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RG8UI),q===i.UNSIGNED_SHORT&&(se=i.RG16UI),q===i.UNSIGNED_INT&&(se=i.RG32UI),q===i.BYTE&&(se=i.RG8I),q===i.SHORT&&(se=i.RG16I),q===i.INT&&(se=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGB8UI),q===i.UNSIGNED_SHORT&&(se=i.RGB16UI),q===i.UNSIGNED_INT&&(se=i.RGB32UI),q===i.BYTE&&(se=i.RGB8I),q===i.SHORT&&(se=i.RGB16I),q===i.INT&&(se=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),q===i.UNSIGNED_INT&&(se=i.RGBA32UI),q===i.BYTE&&(se=i.RGBA8I),q===i.SHORT&&(se=i.RGBA16I),q===i.INT&&(se=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Le&&(se=Le.RGB16_EXT),q===i.SHORT&&Le&&(se=Le.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),b===i.RGBA){let oe=Ae?co:Ct.getTransfer(ae);q===i.FLOAT&&(se=i.RGBA32F),q===i.HALF_FLOAT&&(se=i.RGBA16F),q===i.UNSIGNED_BYTE&&(se=oe===Ht?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Le&&(se=Le.RGBA16_EXT),q===i.SHORT&&Le&&(se=Le.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function u(C,b){let q;return C?b===null||b===yi||b===Ws?q=i.DEPTH24_STENCIL8:b===Fn?q=i.DEPTH32F_STENCIL8:b===Lr&&(q=i.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===Ws?q=i.DEPTH_COMPONENT24:b===Fn?q=i.DEPTH_COMPONENT32F:b===Lr&&(q=i.DEPTH_COMPONENT16),q}function x(C,b){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Zt&&C.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),S.register(C,b,b)}function T(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function I(C){L(C.target)}function F(C){O(C.target)}function L(C){C.removeEventListener("dispose",I),T(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function O(C){C.removeEventListener("dispose",F),T(C),ie(C)}function H(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):L(b))}g.clear(),p.clear()}function K(C){let b=n.get(C);if(b.__webglInit===void 0)return;let q=C.source,pe=f.get(q);if(pe){let ae=pe[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&V(C),Object.keys(pe).length===0&&f.delete(q)}n.remove(C)}function V(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let q=C.source,pe=f.get(q);delete pe[b.__cacheKey],o.memory.textures--}function ie(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&L(q),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let Ae=0;Ae<b.__webglFramebuffer[ae].length;Ae++)i.deleteFramebuffer(b.__webglFramebuffer[ae][Ae]);else i.deleteFramebuffer(b.__webglFramebuffer[ae]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[ae]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)b.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ae]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let pe=C.textures;for(let ae=0,Ae=pe.length;ae<Ae;ae++){let Le=n.get(pe[ae]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(pe[ae])}n.remove(C)}let Q=0;function k(){Q=0}function J(){return Q}function $(C){Q=C}function he(){let C=Q;return C>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,C}function G(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ee(C,b){let q=n.get(C);if(C.isVideoTexture&&Gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let pe=C.image;if(pe===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(q,C,b);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function ce(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){_e(q,C,b);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function we(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){_e(q,C,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function me(C,b){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Ue(q,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let le={[ri]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Je={[Zt]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[Xu]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[of]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Me={[uf]:i.NEVER,[eh]:i.ALWAYS,[hf]:i.LESS,[ju]:i.LEQUAL,[df]:i.EQUAL,[Qu]:i.GEQUAL,[ff]:i.GREATER,[pf]:i.NOTEQUAL};function We(C,b){let q=b.magFilter,pe=b.minFilter;if(b.type===Fn&&b.format!==Pi&&b.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((q!==Zt||pe!==Zt&&pe!==Rl)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Zt,pe=pe!==Zt&&pe!==pn&&b.mipmaps.length>0?Rl:Zt),i.texParameteri(C,i.TEXTURE_WRAP_S,le[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,le[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,le[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Je[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Je[pe]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Xu&&b.minFilter!==_i||b.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function pt(C,b){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),R(b));let pe=b.source,ae=f.get(pe);ae===void 0&&(ae={},f.set(pe,ae));let Ae=G(b);if(Ae!==C.__cacheKey){ae[Ae]===void 0&&(ae[Ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ae[Ae].usedTimes++;let Le=ae[C.__cacheKey];Le!==void 0&&(ae[C.__cacheKey].usedTimes--,Le.usedTimes===0&&V(b)),C.__cacheKey=Ae,C.__webglTexture=ae[Ae].texture}return q}function ne(C,b,q){return Math.floor(Math.floor(C/q)/b)}function de(C,b,q,pe){let Ae=C.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,pe,b.data);else{Ae.sort((qe,D)=>qe.start-D.start);let Le=0;for(let qe=1;qe<Ae.length;qe++){let D=Ae[Le],B=Ae[qe],ve=D.start+D.count,Ee=ne(B.start,b.width,4),De=ne(D.start,b.width,4);B.start<=ve+1&&Ee===De&&ne(B.start+B.count-1,b.width,4)===Ee?D.count=Math.max(D.count,B.start+B.count-D.start):(++Le,Ae[Le]=B)}Ae.length=Le+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let qe=0,D=Ae.length;qe<D;qe++){let B=Ae[qe],ve=Math.floor(B.start/4),Ee=Math.ceil(B.count/4),De=ve%b.width,Pe=Math.floor(ve/b.width),ut=Ee,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,De,Pe,ut,xe,q,pe,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function _e(C,b,q){let pe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pe=i.TEXTURE_3D);let ae=pt(C,b),Ae=b.source;t.bindTexture(pe,C.__webglTexture,i.TEXTURE0+q);let Le=n.get(Ae);if(Ae.version!==Le.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let xe=Ct.getPrimaries(Ct.workingColorSpace),_t=b.colorSpace===es?null:Ct.getPrimaries(b.colorSpace),je=b.colorSpace===es||xe===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let oe=_(b.image,!1,s.maxTextureSize);oe=tt(b,oe);let Re=r.convert(b.format,b.colorSpace),qe=r.convert(b.type),D=M(b.internalFormat,Re,qe,b.normalized,b.colorSpace,b.isVideoTexture);We(pe,b);let B,ve=b.mipmaps,Ee=b.isVideoTexture!==!0,De=Le.__version===void 0||ae===!0,Pe=Ae.dataReady,ut=x(b,oe);if(b.isDepthTexture)D=u(b.format===Ni,b.type),De&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,D,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,D,oe.width,oe.height,0,Re,qe,null));else if(b.isDataTexture)if(ve.length>0){Ee&&De&&t.texStorage2D(i.TEXTURE_2D,ut,D,ve[0].width,ve[0].height);for(let xe=0,_t=ve.length;xe<_t;xe++)B=ve[xe],Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,B.width,B.height,Re,qe,B.data):t.texImage2D(i.TEXTURE_2D,xe,D,B.width,B.height,0,Re,qe,B.data);b.generateMipmaps=!1}else Ee?(De&&t.texStorage2D(i.TEXTURE_2D,ut,D,oe.width,oe.height),Pe&&de(b,oe,Re,qe)):t.texImage2D(i.TEXTURE_2D,0,D,oe.width,oe.height,0,Re,qe,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ee&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,D,ve[0].width,ve[0].height,oe.depth);for(let xe=0,_t=ve.length;xe<_t;xe++)if(B=ve[xe],b.format!==Mi)if(Re!==null)if(Ee){if(Pe)if(b.layerUpdates.size>0){let je=ah(B.width,B.height,b.format,b.type);for(let Oe of b.layerUpdates){let at=B.data.subarray(Oe*je/B.data.BYTES_PER_ELEMENT,(Oe+1)*je/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Oe,B.width,B.height,1,Re,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,B.width,B.height,oe.depth,Re,B.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,D,B.width,B.height,oe.depth,0,B.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,B.width,B.height,oe.depth,Re,qe,B.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,D,B.width,B.height,oe.depth,0,Re,qe,B.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ee&&De&&t.texStorage2D(i.TEXTURE_2D,ut,D,ve[0].width,ve[0].height);for(let xe=0,_t=ve.length;xe<_t;xe++)B=ve[xe],b.format!==Mi?Re!==null?Ee?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,B.width,B.height,Re,B.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,D,B.width,B.height,0,B.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,B.width,B.height,Re,qe,B.data):t.texImage2D(i.TEXTURE_2D,xe,D,B.width,B.height,0,Re,qe,B.data)}else if(b.isDataArrayTexture)if(Ee){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,D,oe.width,oe.height,oe.depth),Pe)if(b.layerUpdates.size>0){let xe=ah(oe.width,oe.height,b.format,b.type);for(let _t of b.layerUpdates){let je=oe.data.subarray(_t*xe/oe.data.BYTES_PER_ELEMENT,(_t+1)*xe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,oe.width,oe.height,1,Re,qe,je)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Re,qe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,oe.width,oe.height,oe.depth,0,Re,qe,oe.data);else if(b.isData3DTexture)Ee?(De&&t.texStorage3D(i.TEXTURE_3D,ut,D,oe.width,oe.height,oe.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Re,qe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,D,oe.width,oe.height,oe.depth,0,Re,qe,oe.data);else if(b.isFramebufferTexture){if(De)if(Ee)t.texStorage2D(i.TEXTURE_2D,ut,D,oe.width,oe.height);else{let xe=oe.width,_t=oe.height;for(let je=0;je<ut;je++)t.texImage2D(i.TEXTURE_2D,je,D,xe,_t,0,Re,qe,null),xe>>=1,_t>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==xe){xe.appendChild(oe),p.add(b),xe.onpaint=at=>{let Bt=at.changedElements;for(let Gn of p)Bt.includes(Gn.image)&&(Gn.needsUpdate=!0)},xe.requestPaint();return}let _t;try{_t=xe.getElementImageDefaultSize(oe)}catch(at){if(at.name!=="InvalidStateError")throw at;xe.requestPaint();return}let je=Math.ceil(_t.width),Oe=Math.ceil(_t.height);if(je===0||Oe===0)return;(De||C.__width!==je||C.__height!==Oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,je,Oe,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=je,C.__height=Oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:je,height:Oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Ee&&De){let xe=st(ve[0]);t.texStorage2D(i.TEXTURE_2D,ut,D,xe.width,xe.height)}for(let xe=0,_t=ve.length;xe<_t;xe++)B=ve[xe],Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re,qe,B):t.texImage2D(i.TEXTURE_2D,xe,D,Re,qe,B);b.generateMipmaps=!1}else if(Ee){if(De){let xe=st(oe);t.texStorage2D(i.TEXTURE_2D,ut,D,xe.width,xe.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,qe,oe)}else t.texImage2D(i.TEXTURE_2D,0,D,Re,qe,oe);E(b)&&b.mipmapsAutoUpdate===!0&&y(pe),Le.__version=Ae.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ue(C,b,q){if(b.image.length!==6)return;let pe=pt(C,b),ae=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let Ae=n.get(ae);if(ae.version!==Ae.__version||pe===!0){t.activeTexture(i.TEXTURE0+q);let Le=Ct.getPrimaries(Ct.workingColorSpace),se=b.colorSpace===es?null:Ct.getPrimaries(b.colorSpace),oe=b.colorSpace===es||Le===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,qe=b.image[0]&&b.image[0].isDataTexture,D=[];for(let Oe=0;Oe<6;Oe++)!Re&&!qe?D[Oe]=_(b.image[Oe],!0,s.maxCubemapSize):D[Oe]=qe?b.image[Oe].image:b.image[Oe],D[Oe]=tt(b,D[Oe]);let B=D[0],ve=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),De=M(b.internalFormat,ve,Ee,b.normalized,b.colorSpace),Pe=b.isVideoTexture!==!0,ut=Ae.__version===void 0||pe===!0,xe=ae.dataReady,_t=x(b,B);We(i.TEXTURE_CUBE_MAP,b);let je;if(b.isDepthTexture){if(De=u(b.format===Ni,b.type),ut)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,B.width,B.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,De,B.width,B.height,0,ve,Ee,null)}else if(Re){Pe&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,De,B.width,B.height);for(let Oe=0;Oe<6;Oe++){je=D[Oe].mipmaps;for(let at=0;at<je.length;at++){let Bt=je[at];b.format!==Mi?ve!==null?Pe?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at,0,0,Bt.width,Bt.height,ve,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at,De,Bt.width,Bt.height,0,Bt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at,0,0,Bt.width,Bt.height,ve,Ee,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at,De,Bt.width,Bt.height,0,ve,Ee,Bt.data)}}}else{if(je=b.mipmaps,Pe&&ut){je.length>0&&_t++;let Oe=st(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,De,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(qe){Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,D[Oe].width,D[Oe].height,ve,Ee,D[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,De,D[Oe].width,D[Oe].height,0,ve,Ee,D[Oe].data);for(let at=0;at<je.length;at++){let Gn=je[at].image[Oe].image;Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at+1,0,0,Gn.width,Gn.height,ve,Ee,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at+1,De,Gn.width,Gn.height,0,ve,Ee,Gn.data)}}else{Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ve,Ee,D[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,De,ve,Ee,D[Oe]);for(let at=0;at<je.length;at++){let Bt=je[at];Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at+1,0,0,ve,Ee,Bt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,at+1,De,ve,Ee,Bt.image[Oe])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ae.__version=ae.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Se(C,b,q,pe,ae,Ae){let Le=r.convert(q.format,q.colorSpace),se=r.convert(q.type),oe=M(q.internalFormat,Le,se,q.normalized,q.colorSpace),Re=n.get(b),qe=n.get(q);if(qe.__renderTarget=b,!Re.__hasExternalTextures){let D=Math.max(1,b.width>>Ae),B=Math.max(1,b.height>>Ae);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ae,oe,D,B,b.depth,0,Le,se,null):t.texImage2D(ae,Ae,oe,D,B,0,Le,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ge(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ae,qe.__webglTexture,0,gt(b)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ae,qe.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(C,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let pe=b.depthTexture,ae=pe&&pe.isDepthTexture?pe.type:null,Ae=u(b.stencilBuffer,ae),Le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),Ae,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),Ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{let pe=b.textures;for(let ae=0;ae<pe.length;ae++){let Ae=pe[ae],Le=r.convert(Ae.format,Ae.colorSpace),se=r.convert(Ae.type),oe=M(Ae.internalFormat,Le,se,Ae.normalized,Ae.colorSpace);ge(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),oe,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,oe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(C,b,q){let pe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(b.depthTexture);ae.__renderTarget=b;let Ae=pe?b.depthTexture.image[0]:b.depthTexture.image;(!ae.__webglTexture||Ae.width!==b.width||Ae.height!==b.height)&&(Ae.width=b.width,Ae.height=b.height,b.depthTexture.needsUpdate=!0),pe?me(b.depthTexture,0):ee(b.depthTexture,0);let Le=ae.__webglTexture,se=gt(b),oe=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Re=b.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Pi)ge(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,oe,Le,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Re,oe,Le,0);else if(b.depthTexture.format===Ni)ge(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,oe,Le,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Re,oe,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(C){let b=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let pe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pe){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pe.removeEventListener("dispose",ae)};pe.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=pe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let pe=0;pe<6;pe++)$e(b.__webglFramebuffer[pe],C,pe);else C.texture.mipmaps.length>0?$e(b.__webglFramebuffer[0],C,0):$e(b.__webglFramebuffer,C,0);else if(q){b.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[pe]),b.__webglDepthbuffer[pe]===void 0)b.__webglDepthbuffer[pe]=i.createRenderbuffer(),et(b.__webglDepthbuffer[pe],C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),et(b.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,b,q){let pe=n.get(C);b!==void 0&&Se(pe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Xe(C)}function Ke(C){let b=C.texture,q=n.get(C),pe=n.get(b);C.addEventListener("dispose",F),R(C);let ae=C.textures,Ae=C.isWebGLCubeRenderTarget===!0,Le=ae.length>1;if(Le||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=b.version,o.memory.textures++),Ae){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(b.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let oe=0;oe<b.mipmaps.length;oe++)q.__webglFramebuffer[se][oe]=i.createFramebuffer()}else q.__webglFramebuffer[se]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<b.mipmaps.length;se++)q.__webglFramebuffer[se]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Le)for(let se=0,oe=ae.length;se<oe;se++){let Re=n.get(ae[se]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ge(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<ae.length;se++){let oe=ae[se];q.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[se]);let Re=r.convert(oe.format,oe.colorSpace),qe=r.convert(oe.type),D=M(oe.internalFormat,Re,qe,oe.normalized,oe.colorSpace,C.isXRRenderTarget===!0),B=gt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,B,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,q.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),et(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),We(i.TEXTURE_CUBE_MAP,b);for(let se=0;se<6;se++)if(b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)Se(q.__webglFramebuffer[se][oe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else Se(q.__webglFramebuffer[se],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let se=0,oe=ae.length;se<oe;se++){let Re=ae[se],qe=n.get(Re),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,qe.__webglTexture),We(D,Re),Se(q.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+se,D,0),E(Re)&&y(D)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,pe.__webglTexture),We(se,b),b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)Se(q.__webglFramebuffer[oe],C,b,i.COLOR_ATTACHMENT0,se,oe);else Se(q.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,se,0);E(b)?y(se):b.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Xe(C)}function U(C){let b=C.textures;for(let q=0,pe=b.length;q<pe;q++){let ae=b[q];if(E(ae)&&ae.mipmapsAutoUpdate===!0){let Ae=A(C),Le=n.get(ae).__webglTexture;t.bindTexture(Ae,Le),y(Ae),t.unbindTexture()}}}let ht=[];function it(C){if(C.samples>0){if(ge(C)===!1){let b=C.textures,q=C.width,pe=C.height,ae=i.COLOR_BUFFER_BIT,Ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),se=b.length>1;if(se)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let qe=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,q,pe,0,0,q,pe,ae,i.NEAREST),l===!0&&(ht.length=0,ht.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ht.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let qe=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function gt(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function tt(C,b){let q=C.colorSpace,pe=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Ps&&q!==es&&(Ct.getTransfer(q)===Ht?(pe!==Mi||ae!==Nn)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",q)),b}function st(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=k,this.getTextureUnits=J,this.setTextureUnits=$,this.setTexture2D=ee,this.setTexture2DArray=ce,this.setTexture3D=we,this.setTextureCube=me,this.rebindTextures=Ve,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ge,this.dispose=H}function ay(i,e){function t(n,s=es){let r,o=Ct.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Yu)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===$u)return i.ALPHA;if(n===Ku)return i.RGB;if(n===Mi)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Dr)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Ho||n===ko)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ul||n===Ol||n===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Hl||n===kl||n===Gl||n===Vl||n===Go||n===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Hl)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===Vo||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:ly,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,g=null,S=typeof XRWebGLBinding<"u",m=new vh,v={},_=t.getContextAttributes(),E=null,y=null,A=[],M=[],u=new fe,x=null,R=null,T=new wn;T.viewport=new Ut;let I=new wn;I.viewport=new Ut;let F=[T,I],L=new wl,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=A[G];return ee===void 0&&(ee=new br,A[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=A[G];return ee===void 0&&(ee=new br,A[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=A[G];return ee===void 0&&(ee=new br,A[G]=ee),ee.getHandSpace()};function K(G){let ee=M.indexOf(G.inputSource);if(ee===-1)return;let ce=A[ee];ce!==void 0&&(ce.update(G.inputSource,G.frame,c||o),ce.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ie);for(let G=0;G<A.length;G++){let ee=M[G];ee!==null&&(M[G]=null,A[G].disconnect(ee))}O=null,H=null,m.reset();for(let G in v)delete v[G];if(e.setRenderTarget(E),f=null,d=null,p=null,s=null,y=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(u.width,u.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(u),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,we=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?Ni:Pi,we=_.stencil?Ws:yi);let le={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:Mi,type:Nn,depthTexture:new ai(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(G){for(let ee=0;ee<G.removed.length;ee++){let ce=G.removed[ee],we=M.indexOf(ce);we>=0&&(M[we]=null,A[we].disconnect(ce))}for(let ee=0;ee<G.added.length;ee++){let ce=G.added[ee],we=M.indexOf(ce);if(we===-1){for(let le=0;le<A.length;le++)if(le>=M.length){M.push(ce),we=le;break}else if(M[le]===null){M[le]=ce,we=le;break}if(we===-1)break}let me=A[we];me&&me.connect(ce)}}function Q(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ee=G.near,ce=G.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),L.near=I.near=T.near=ee,L.far=I.far=T.far=ce,(O!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,H=L.far),L.layers.mask=G.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let we=G.parent,me=L.cameras;Q(L,we);for(let le=0;le<me.length;le++)Q(me[le],we);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),k(G,L,we)};function k(G,ee,ce){ce===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(ce.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=el*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(G){return v[G]};let J=null;function $(G,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let we=!1;ce.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let Me=0;Me<ce.length;Me++){let We=ce[Me],pt=null;if(f!==null)pt=f.getViewport(We);else{let de=p.getViewSubImage(d,We);pt=de.viewport,Me===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let ne=F[Me];ne===void 0&&(ne=new wn,ne.layers.enable(Me),ne.viewport=new Ut,F[Me]=ne),ne.matrix.fromArray(We.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(We.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(pt.x,pt.y,pt.width,pt.height),Me===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(ne)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let Me=p.getDepthInformation(ce[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(me&&me.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let Me=0;Me<ce.length;Me++){let We=ce[Me].camera;if(We){let pt=v[We];pt||(pt=new _o,v[We]=pt);let ne=p.getCameraImage(We);pt.sourceTexture=ne}}}}for(let ce=0;ce<A.length;ce++){let we=M[ce],me=A[ce];we!==null&&me!==void 0&&me.update(we,ee,c||o)}J&&J(G,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let he=new Jf;he.setAnimationLoop($),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}},uy=new Pt,rp=new xt;rp.set(-1,0,0,0,1,0,0,0,1);function hy(i,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,sh(i)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,_,E,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),p(m,v)):v.isMeshPhongMaterial?(r(m,v),h(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),d(m,v),v.isMeshPhysicalMaterial&&f(m,v,y)):v.isMeshMatcapMaterial?(r(m,v),g(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),S(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(o(m,v),v.isLineDashedMaterial&&a(m,v)):v.isPointsMaterial?l(m,v,_,E):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===Sn&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===Sn&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let _=e.get(v),E=_.envMap,y=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rp),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function o(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function a(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,_,E){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*_,m.scale.value=E*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function p(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function d(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function f(m,v,_){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Sn&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,v){v.matcap&&(m.matcap.value=v.matcap)}function S(m,v){let _=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dy(i,e,t,n){let s={},r={};function o(_,E){let y=E.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,E){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let E=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(_){let E=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,u=y.length;M<u;M++){let x=y[M];if(Array.isArray(x))for(let R=0,T=x.length;R<T;R++)h(x[R],M,R,A);else h(x,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,E,y,A){if(d(_,E,y,A)===!0){let M=_.__offset,u=_.value;if(Array.isArray(u)){let x=0;for(let R=0;R<u.length;R++){let T=u[R],I=S(T,!0);p(T,_.__data,x),x+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function p(_,E,y){typeof _=="number"||typeof _=="boolean"?E[y]=_:_.isMatrix3?(E[y]=_.elements[0],E[y+1]=_.elements[1],E[y+2]=_.elements[2],E[y+3]=0,E[y+4]=_.elements[3],E[y+5]=_.elements[4],E[y+6]=_.elements[5],E[y+7]=0,E[y+8]=_.elements[6],E[y+9]=_.elements[7],E[y+10]=_.elements[8],E[y+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-y),y):_.toArray(E,y)}function d(_,E,y,A){let M=_.value,u=E+"_"+y;if(Array.isArray(M)){A[u]===void 0&&(A[u]=[]);let x=A[u],R=!1;for(let T=0;T<M.length;T++)f(M[T],x,T)===!0&&(R=!0);return R}return f(M,A,u)}function f(_,E,y){if(E[y]===void 0)return typeof _=="number"||typeof _=="boolean"?E[y]=_:ArrayBuffer.isView(_)?E[y]=_.slice():E[y]=_.clone(),!0;{let A=E[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let E=_.uniforms,y=0,A=16;for(let u=0,x=E.length;u<x;u++){let R=Array.isArray(E[u])?E[u]:[E[u]];for(let T=0,I=R.length;T<I;T++){let F=R[T],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(E[u])||Array.isArray(F.value),H=y;for(let V=0,ie=L.length;V<ie;V++){let Q=L[V],k=S(Q,O),J=y%A,$=J%k.boundary,he=J+$;y+=$,he!==0&&A-he<k.storage&&(y+=A-he),V===0&&(H=y),y+=k.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((y-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let M=y%A;return M>0&&(y+=A-M),_.__size=y,_.__cache={},this}function S(_,E){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let E=_.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function v(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:v}}var fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function py(){return Fi===null&&(Fi=new Is(fy,16,16,ms,ei),Fi.name="DFG_LUT",Fi.minFilter=pn,Fi.magFilter=pn,Fi.wrapS=Ri,Fi.wrapT=Ri,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var xc=class{constructor(e={}){let{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Nn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=f,m=new Set([Nl,Dl,Ll]),v=new Set([Nn,yi,Lr,Ws,Pl,Il]),_=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,u=[],x=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,F=null,L=null,O=null,H=null;this._outputColorSpace=tn;let K=0,V=0,ie=null,Q=-1,k=null,J=new Ut,$=new Ut,he=null,G=new ct(0),ee=0,ce=t.width,we=t.height,me=1,le=null,Je=null,Me=new Ut(0,0,ce,we),We=new Ut(0,0,ce,we),pt=!1,ne=new ls,de=new il,_e=!1,Ue=!1,Se=new Pt,et=new N,$e=new Ut,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Ke(){return ie===null?me:1}let U=n;function ht(w,z){return t.getContext(w,z)}let it,gt,ge,Gt,tt,st,C,b,q,pe,ae,Ae,Le,se,oe,Re,qe,D,B,ve,Ee,De,Pe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),U===null){let z="webgl2";if(U=ht(z,w),U===null)throw ht(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(w){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ft("WebGLRenderer: "+w.message),w}function ut(){it=new wx(U),it.init(),Ee=new ay(U,it),gt=new px(U,it,e,Ee),ge=new ry(U,it),gt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),L=U.createFramebuffer(),O=U.createFramebuffer(),H=U.createFramebuffer(),Gt=new Rx(U),tt=new X_,st=new oy(U,it,ge,tt,gt,Ee,Gt),C=new Ex(T),b=new A0(U),De=new dx(U,b),q=new Tx(U,b,Gt,De),pe=new Px(U,q,b,De,Gt),D=new Cx(U,gt,st),oe=new mx(tt),ae=new W_(T,C,it,gt,De,oe),Ae=new hy(T,tt),Le=new Y_,se=new Q_(it),qe=new hx(T,C,ge,pe,g,l),Re=new sy(T,pe,gt),Pe=new dy(U,Gt,gt,ge),B=new fx(U,it,Gt),ve=new Ax(U,it,Gt),Gt.programs=ae.programs,T.capabilities=gt,T.extensions=it,T.properties=tt,T.renderLists=Le,T.shadowMap=Re,T.state=ge,T.info=Gt}S!==Nn&&(R=new Lx(S,t.width,t.height,a,s,r));let xe=new xh(T,U);this.xr=xe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(w){w===void 0||w===me||(me=w,this.setSize(ce,we,!1))},this.getSize=function(w){return w.set(ce,we)},this.setSize=function(w,z,j=!0){if(xe.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=w,we=z,t.width=Math.floor(w*me),t.height=Math.floor(z*me),j===!0&&(t.style.width=w+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(ce*me,we*me).floor()},this.setDrawingBufferSize=function(w,z,j){ce=w,we=z,me=j,t.width=Math.floor(w*j),t.height=Math.floor(z*j),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(S===Nn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Me)},this.setViewport=function(w,z,j,Y){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,z,j,Y),ge.viewport(J.copy(Me).multiplyScalar(Ke()).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,z,j,Y){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,z,j,Y),ge.scissor($.copy(We).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(w){ge.setScissorTest(pt=w)},this.setOpaqueSort=function(w){le=w},this.setTransparentSort=function(w){Je=w},this.getClearColor=function(w){return w.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,j=!0){let Y=0;if(w){let Z=!1;if(ie!==null){let ue=ie.texture.format;Z=m.has(ue)}if(Z){let ue=ie.texture.type,Ye=v.has(ue),Ce=qe.getClearColor(),Ie=qe.getClearAlpha(),ze=Ce.r,ot=Ce.g,St=Ce.b;Ye?(_[0]=ze,_[1]=ot,_[2]=St,_[3]=Ie,U.clearBufferuiv(U.COLOR,0,_)):(E[0]=ze,E[1]=ot,E[2]=St,E[3]=Ie,U.clearBufferiv(U.COLOR,0,E))}else Y|=U.COLOR_BUFFER_BIT}z&&(Y|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),R!==null&&R.dispose(),qe.dispose(),Le.dispose(),se.dispose(),st.dispose(),tt.dispose(),C.dispose(),pe.dispose(),q.dispose(),De.dispose(),Pe.dispose(),ae.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Vr),xe.removeEventListener("sessionend",Wr),li.stop()};function _t(w){w.preventDefault(),th("WebGLRenderer: Context Lost."),I=!0}function je(){th("WebGLRenderer: Context Restored."),I=!1;let w=Gt.autoReset,z=Re.enabled,j=Re.autoUpdate,Y=Re.needsUpdate,Z=Re.type;ut(),Gt.autoReset=w,Re.enabled=z,Re.autoUpdate=j,Re.needsUpdate=Y,Re.type=Z}function Oe(w){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function at(w){let z=w.target;z.removeEventListener("dispose",at),Bt(z)}function Bt(w){Gn(w),tt.remove(w)}function Gn(w){let z=tt.get(w).programs;z!==void 0&&(z.forEach(function(j){ae.releaseProgram(j)}),(w.isShaderMaterial||w.isNodeMaterial)&&ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,j,Y,Z,ue){z===null&&(z=Xe);let Ye=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ce=Xt(w,z,j,Y,Z);ge.setMaterial(Y,Ye);let Ie=j.index,ze=1;if(Y.wireframe===!0){if(Ie=q.getWireframeAttribute(j),Ie===void 0)return;ze=2}let ot=j.drawRange,St=j.attributes.position,Qe=ot.start*ze,yt=(ot.start+ot.count)*ze;ue!==null&&(Qe=Math.max(Qe,ue.start*ze),yt=Math.min(yt,(ue.start+ue.count)*ze)),Ie!==null?(Qe=Math.max(Qe,0),yt=Math.min(yt,Ie.count)):St!=null&&(Qe=Math.max(Qe,0),yt=Math.min(yt,St.count));let jt=yt-Qe;if(jt<0||jt===1/0)return;De.setup(Z,Y,Ce,j,Ie);let bt,zt=B;if(Ie!==null&&(bt=b.get(Ie),zt=ve,zt.setIndex(bt)),Z.isMesh)Y.wireframe===!0?(ge.setLineWidth(Y.wireframeLinewidth*Ke()),zt.setMode(U.LINES)):zt.setMode(U.TRIANGLES);else if(Z.isLine){let mn=Y.linewidth;mn===void 0&&(mn=1),ge.setLineWidth(mn*Ke()),Z.isLineSegments?zt.setMode(U.LINES):Z.isLineLoop?zt.setMode(U.LINE_LOOP):zt.setMode(U.LINE_STRIP)}else Z.isPoints?zt.setMode(U.POINTS):Z.isSprite&&zt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(it.get("WEBGL_multi_draw"))zt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let mn=Z._multiDrawStarts,Ze=Z._multiDrawCounts,cn=Z._multiDrawCount,Nt=Ie?b.get(Ie).bytesPerElement:1,Ei=tt.get(Y).currentProgram.getUniforms();for(let Mn=0;Mn<cn;Mn++)Ei.setValue(U,"_gl_DrawID",Mn),zt.render(mn[Mn]/Nt,Ze[Mn])}else if(Z.isInstancedMesh)zt.renderInstances(Qe,jt,Z.count);else if(j.isInstancedBufferGeometry){let mn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ze=Math.min(j.instanceCount,mn);zt.renderInstances(Qe,jt,Ze)}else zt.render(Qe,jt)};function ta(w,z,j,Y){F!==null&&w.isNodeMaterial&&F.setObject(Y,w),_e===!0&&oe.setState(w,j,!1),w.transparent===!0&&w.side===Jt&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,Fe(w,z,Y),w.side=fs,w.needsUpdate=!0,Fe(w,z,Y),w.side=Jt):Fe(w,z,Y)}this.compile=function(w,z,j=null){j===null&&(j=w),F!==null&&F.renderStart(w,z,j),M=se.get(j),M.init(z),x.push(M),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),w!==j&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Ue=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,Ue),_e===!0&&oe.setGlobalState(this.clippingPlanes,z),F!==null&&Re.render(M.state.shadowsArray,j,z);let Y=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ue=Z.material;if(ue)if(Array.isArray(ue))for(let Ye=0;Ye<ue.length;Ye++){let Ce=ue[Ye];ta(Ce,j,z,Z),Y.add(Ce)}else ta(ue,j,z,Z),Y.add(ue)}),M=x.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(w,z,j=null){let Y=this.compile(w,z,j);return new Promise(Z=>{function ue(){if(Y.forEach(function(Ye){let Ie=tt.get(Ye).currentProgram;(Ie===void 0||Ie.isReady())&&Y.delete(Ye)}),Y.size===0){Z(w);return}setTimeout(ue,10)}it.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ms=null;function Gr(w){Ms&&Ms(w)}function Vr(){li.stop()}function Wr(){li.start()}let li=new Jf;li.setAnimationLoop(Gr),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(w){Ms=w,xe.setAnimationLoop(w),w===null?li.stop():li.start()},xe.addEventListener("sessionstart",Vr),xe.addEventListener("sessionend",Wr),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,z);let j=xe.enabled===!0&&xe.isPresenting===!0,Y=R!==null&&(ie===null||j)&&R.begin(T,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(z),z=xe.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,z,ie),M=se.get(w,x.length),M.init(z),M.state.textureUnits=st.getTextureUnits(),x.push(M),Se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?de.setFromArrayCamera(z):ne.setFromProjectionMatrix(Se,ii,z.reversedDepth),Ue=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,Ue),A=Le.get(w,u.length),A.init(),u.push(A),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Ye=T.xr.getDepthSensingMesh();Ye!==null&&ts(Ye,z,-1/0,T.sortObjects)}ts(w,z,0,T.sortObjects),A.finish(),F!==null&&F.updateLights(M.state.lightsArray),T.sortObjects===!0&&A.sort(le,Je),Ve=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ve&&qe.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),_e===!0&&oe.beginShadows();let Z=M.state.shadowsArray;if(Re.render(Z,w,z),_e===!0&&oe.endShadows(),(Y&&R.hasRenderPass())===!1){let Ye=A.opaque,Ce=A.transmissive;if(M.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(Ce.length>0)for(let ze=0,ot=Ie.length;ze<ot;ze++){let St=Ie[ze];ia(Ye,Ce,w,St)}Ve&&qe.render(w);for(let ze=0,ot=Ie.length;ze<ot;ze++){let St=Ie[ze];na(A,w,St,St.viewport)}}else Ce.length>0&&ia(Ye,Ce,w,z),Ve&&qe.render(w),na(A,w,z)}ie!==null&&V===0&&(st.updateMultisampleRenderTarget(ie),st.updateRenderTargetMipmap(ie)),Y&&R.end(T),w.isScene===!0&&w.onAfterRender(T,w,z),De.resetDefaultState(),Q=-1,k=null,x.pop(),x.length>0?(M=x[x.length-1],st.setTextureUnits(M.state.textureUnits),_e===!0&&oe.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,u.pop(),u.length>0?A=u[u.length-1]:A=null,F!==null&&F.renderEnd()};function ts(w,z,j,Y){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ye=z.isArrayCamera?de:ne;if(!w.frustumCulled||w.intersectsFrustum(Ye)){Y&&$e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Se);let Ce=pe.update(w),Ie=w.material;Ie.visible&&A.push(w,Ce,Ie,j,$e.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Ye=z.isArrayCamera?de:ne;if(!w.frustumCulled||w.intersectsFrustum(Ye)){let Ce=pe.update(w),Ie=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$e.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),$e.copy(Ce.boundingSphere.center)),$e.applyMatrix4(w.matrixWorld).applyMatrix4(Se)),Array.isArray(Ie)){let ze=Ce.groups;for(let ot=0,St=ze.length;ot<St;ot++){let Qe=ze[ot],yt=Ie[Qe.materialIndex];yt&&yt.visible&&A.push(w,Ce,yt,j,$e.z,Qe,z)}}else Ie.visible&&A.push(w,Ce,Ie,j,$e.z,null,z)}}}let ue=w.children;for(let Ye=0,Ce=ue.length;Ye<Ce;Ye++)ts(ue[Ye],z,j,Y)}function na(w,z,j,Y){let{opaque:Z,transmissive:ue,transparent:Ye}=w;M.setupLightsView(j),_e===!0&&oe.setGlobalState(T.clippingPlanes,j),Y&&ge.viewport(J.copy(Y)),Z.length>0&&Lt(Z,z,j),ue.length>0&&Lt(ue,z,j),Ye.length>0&&Lt(Ye,z,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ia(w,z,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Qe=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new zn(1,1,{generateMipmaps:!0,type:Qe?ei:Nn,minFilter:_i,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let ue=M.state.transmissionRenderTarget[Y.id],Ye=Y.viewport||J;ue.setSize(Ye.z*T.transmissionResolutionScale,Ye.w*T.transmissionResolutionScale);let Ce=T.getRenderTarget(),Ie=T.getActiveCubeFace(),ze=T.getActiveMipmapLevel();T.setRenderTarget(ue),T.getClearColor(G),ee=T.getClearAlpha(),ee<1&&T.setClearColor(16777215,.5),T.clear(),Ve&&qe.render(j);let ot=T.toneMapping;T.toneMapping=Di;let St=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),_e===!0&&oe.setGlobalState(T.clippingPlanes,Y),Lt(w,j,Y),st.updateMultisampleRenderTarget(ue),st.updateRenderTargetMipmap(ue),it.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let yt=0,jt=z.length;yt<jt;yt++){let bt=z[yt],{object:zt,geometry:mn,material:Ze,group:cn}=bt;if(Ze.side===Jt&&zt.layers.test(Y.layers)){let Nt=Ze.side;Ze.side=Sn,Ze.needsUpdate=!0,$t(zt,j,Y,mn,Ze,cn),Ze.side=Nt,Ze.needsUpdate=!0,Qe=!0}}Qe===!0&&(st.updateMultisampleRenderTarget(ue),st.updateRenderTargetMipmap(ue))}T.setRenderTarget(Ce,Ie,ze),T.setClearColor(G,ee),St!==void 0&&(Y.viewport=St),T.toneMapping=ot}function Lt(w,z,j){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,ue=w.length;Z<ue;Z++){let Ye=w[Z],{object:Ce,geometry:Ie,group:ze}=Ye,ot=Ye.material;ot.allowOverride===!0&&Y!==null&&(ot=Y),Ce.layers.test(j.layers)&&$t(Ce,z,j,Ie,ot,ze)}}function $t(w,z,j,Y,Z,ue){F!==null&&Z.isNodeMaterial&&F.setObject(w,Z),w.onBeforeRender(T,z,j,Y,Z,ue),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(T,z,j,Y,w,ue),Z.transparent===!0&&Z.side===Jt&&Z.forceSinglePass===!1?(Z.side=Sn,Z.needsUpdate=!0,T.renderBufferDirect(j,z,Y,Z,w,ue),Z.side=fs,Z.needsUpdate=!0,T.renderBufferDirect(j,z,Y,Z,w,ue),Z.side=Jt):T.renderBufferDirect(j,z,Y,Z,w,ue),w.onAfterRender(T,z,j,Y,Z,ue)}function en(w){let z=0;for(let j of w)j.texture!==null&&z++;return z}function Fe(w,z,j){z.isScene!==!0&&(z=Xe);let Y=tt.get(w),Z=M.state.lights,ue=M.state.shadowsArray,Ye=Z.state.version,Ce=ae.getParameters(w,Z.state,ue,z,j,M.state.lightProbeGridArray),Ie=ae.getProgramCacheKey(Ce),ze=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=C.get(w.envMap||Y.environment,ot),Y.envMapRotation=Y.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",at),ze=new Map,Y.programs=ze,Y.programVariants=new Map);let St=ze.get(Ie);if(St!==void 0){if(Y.currentProgram===St&&Y.lightsStateVersion===Ye)return Bi(w,Ce),St}else Ce.uniforms=ae.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,j,Ce),w.onBeforeCompile(Ce,T),St=ae.acquireProgram(Ce,Ie),ze.set(Ie,St),Y.uniforms=Ce.uniforms;let Qe=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qe.clippingPlanes=oe.uniform),Bi(w,Ce),Y.needsLights=ns(w),Y.lightsStateVersion=Ye,Y.needsLights&&(Qe.ambientLightColor.value=Z.state.ambient,Qe.sunLights.value=Z.state.sun,Qe.sunLightShadows.value=Z.state.sunShadow,Qe.directionalLights.value=Z.state.directional,Qe.directionalLightShadows.value=Z.state.directionalShadow,Qe.spotLights.value=Z.state.spot,Qe.spotLightShadows.value=Z.state.spotShadow,Qe.rectAreaLights.value=Z.state.rectArea,Qe.ltc_1.value=Z.state.rectAreaLTC1,Qe.ltc_2.value=Z.state.rectAreaLTC2,Qe.pointLights.value=Z.state.point,Qe.pointLightShadows.value=Z.state.pointShadow,Qe.hemisphereLights.value=Z.state.hemi,Qe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Qe.sunShadowCascade.value=Z.state.sunShadowCascade,Qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Qe.spotLightMatrix.value=Z.state.spotLightMatrix,Qe.spotLightMap.value=Z.state.spotLightMap,Qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=en(M.state.lightProbeGridArray),Y.currentProgram=St,Y.uniformsList=null,St}function Kt(w,z,j,Y,Z){let ue=tt.get(w),Ye=ue.currentProgram.id+","+Y+","+Z,Ce=ue.programVariants.get(Ye);return Ce===void 0?(Ce=Fe(w,z,j),ue.programVariants.set(Ye,Ce)):(ue.currentProgram=Ce,ue.uniformsList=null,ue.outputColorSpace=Y,ue.toneMapping=Z),Ce}function dt(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Bi(w,z){let j=tt.get(w);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Xt(w,z,j,Y,Z){z.isScene!==!0&&(z=Xe),st.resetTextureUnits();let ue=z.fog,Ye=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Ce=ie===null?T.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ct.workingColorSpace,Ie=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ze=C.get(Y.envMap||Ye,Ie),ot=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,St=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Qe=!!j.morphAttributes.position,yt=!!j.morphAttributes.normal,jt=!!j.morphAttributes.color,bt=Di;Y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(bt=T.toneMapping);let zt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,mn=zt!==void 0?zt.length:0,Ze=tt.get(Y),cn=M.state.lights;if(_e===!0&&(Ue===!0||w!==k)){let Vt=w===k&&Y.id===Q;oe.setState(Y,w,Vt)}let Nt=!1,Ei=!1;Y.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==cn.state.version||Z.isBatchedMesh&&Ze.batching===!1||!Z.isBatchedMesh&&Ze.batching===!0||Z.isBatchedMesh&&Ze.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ze.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ze.instancing===!1||!Z.isInstancedMesh&&Ze.instancing===!0||Z.isSkinnedMesh&&Ze.skinning===!1||!Z.isSkinnedMesh&&Ze.skinning===!0||Z.isInstancedMesh&&Ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ze.instancingMorph===!1&&Z.morphTexture!==null||Ze.envMap!==ze||Y.fog===!0&&Ze.fog!==ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==oe.numPlanes||Ze.numIntersection!==oe.numIntersection)||Ze.vertexAlphas!==ot||Ze.vertexTangents!==St||Ze.morphTargets!==Qe||Ze.morphNormals!==yt||Ze.morphColors!==jt||Ze.morphTargetsCount!==mn||Ze.numLightProbeGrids!==en(M.state.lightProbeGridArray)?Nt=!0:(Ze.outputColorSpace!==Ce||Ze.toneMapping!==bt)&&(Ei=!0):(Nt=!0,Ze.__version=Y.version);let Mn=Ze.currentProgram;(Nt===!0||Ei===!0)&&(Mn=Ei===!0?Kt(Y,z,Z,Ce,bt):Fe(Y,z,Z),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,Mn,Ze));let zi=!1,On=!1,An=!1,Mt=Mn.getUniforms(),qt=Ze.uniforms;if(ge.useProgram(Mn.program)&&(zi=!0,On=!0,An=!0),Y.id!==Q&&(Q=Y.id,On=!0),zi||k!==w){ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Mt.setValue(U,"projectionMatrix",w.projectionMatrix),Mt.setValue(U,"viewMatrix",w.matrixWorldInverse);let un=Mt.map.cameraPosition;un!==void 0&&un.setValue(U,et.setFromMatrixPosition(w.matrixWorld)),gt.logarithmicDepthBuffer&&Mt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Mt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),k!==w&&(k=w,On=!0,An=!0)}if(Ze.needsLights&&(cn.state.sunShadowMap.length>0&&Mt.setValue(U,"sunShadowMap",cn.state.sunShadowMap,st),cn.state.directionalShadowMap.length>0&&Mt.setValue(U,"directionalShadowMap",cn.state.directionalShadowMap,st),cn.state.spotShadowMap.length>0&&Mt.setValue(U,"spotShadowMap",cn.state.spotShadowMap,st),cn.state.pointShadowMap.length>0&&Mt.setValue(U,"pointShadowMap",cn.state.pointShadowMap,st)),Z.isSkinnedMesh){Mt.setOptional(U,Z,"bindMatrix"),Mt.setOptional(U,Z,"bindMatrixInverse");let Vt=Z.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Mt.setValue(U,"boneTexture",Vt.boneTexture,st))}Z.isBatchedMesh&&(Mt.setOptional(U,Z,"batchingTexture"),Mt.setValue(U,"batchingTexture",Z._matricesTexture,st),Mt.setOptional(U,Z,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",Z._indirectTexture,st),Mt.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(U,"batchingColorTexture",Z._colorsTexture,st));let Rn=j.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&D.update(Z,j,Mn),(On||Ze.receiveShadow!==Z.receiveShadow)&&(Ze.receiveShadow=Z.receiveShadow,Mt.setValue(U,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(qt.envMapIntensity.value=z.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=py()),On){if(Mt.setValue(U,"toneMappingExposure",T.toneMappingExposure),Ze.needsLights&&sa(qt,An),ue&&Y.fog===!0&&Ae.refreshFogUniforms(qt,ue),Ae.refreshMaterialUniforms(qt,Y,me,we,M.state.transmissionRenderTarget[w.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Vt=y,un=0;for(let Bn of M.state.lightProbeGridArray)Bn.texture!==null&&(Vt.textures[un]=Bn.texture,Vt.min[un]=Bn.boundingBox.min,Vt.max[un]=Bn.boundingBox.max,Vt.resolution[un]=Bn.resolution,Vt.intensity[un]=Bn.intensity,un++);for(let Bn in Vt)Vt[Bn].length=un;qt.probesSH.value=Vt.textures,qt.probesMin.value=Vt.min,qt.probesMax.value=Vt.max,qt.probesResolution.value=Vt.resolution,qt.probesIntensity.value=Vt.intensity}Fr.upload(U,dt(Ze),qt,st)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fr.upload(U,dt(Ze),qt,st),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Mt.setValue(U,"center",Z.center),Mt.setValue(U,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(U,"normalMatrix",Z.normalMatrix),Mt.setValue(U,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Vt=Y.uniformsGroups;for(let un=0,Bn=Vt.length;un<Bn;un++){let Xr=Vt[un];Pe.update(Xr,Mn),Pe.bind(Xr,Mn)}}return Mn}function sa(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function ns(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,z,j){let Y=tt.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),tt.get(w.texture).__webglTexture=z,tt.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let j=tt.get(w);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,j=0){ie=w,K=z,V=j;let Y=null,Z=!1,ue=!1;if(w){let Ce=tt.get(w);if(Ce.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,Ce.__webglFramebuffer),J.copy(w.viewport),$.copy(w.scissor),he=w.scissorTest,ge.viewport(J),ge.scissor($),ge.setScissorTest(he),Q=-1;return}else if(Ce.__webglFramebuffer===void 0)st.setupRenderTarget(w);else if(Ce.__hasExternalTextures)st.rebindTextures(w,tt.get(w.texture).__webglTexture,tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(Ce.__boundDepthTexture!==ot){if(ot!==null&&tt.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(w)}}let Ie=w.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ue=!0);let ze=tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[z])?Y=ze[z][j]:Y=ze[z],Z=!0):w.samples>0&&st.useMultisampledRTT(w)===!1?Y=tt.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?Y=ze[j]:Y=ze,J.copy(w.viewport),$.copy(w.scissor),he=w.scissorTest}else J.copy(Me).multiplyScalar(me).round(),$.copy(We).multiplyScalar(me).round(),he=pt;if(j!==0&&(Y=L),ge.bindFramebuffer(U.FRAMEBUFFER,Y)&&ge.drawBuffers(w,Y),ge.viewport(J),ge.scissor($),ge.setScissorTest(he),Z){let Ce=tt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ce.__webglTexture,j)}else if(ue){let Ce=z;for(let Ie=0;Ie<w.textures.length;Ie++){let ze=tt.get(w.textures[Ie]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ie,ze.__webglTexture,j,Ce)}}else if(w!==null&&j!==0){let Ce=tt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,j)}Q=-1};function bi(w){let z=tt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=gt.textureFormatReadable(w.format),z.__typeReadable=gt.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,j,Y,Z,ue,Ye,Ce=0){if(!(w&&w.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ie=Ie[Ye]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let ze=ge.getBoundFramebuffer(U.READ_FRAMEBUFFER);ge.bindFramebuffer(U.READ_FRAMEBUFFER,Ie);try{let ot=w.textures[Ce],St=ot.format,Qe=ot.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let yt=bi(ot);if(yt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-Y&&j>=0&&j<=w.height-Z&&U.readPixels(z,j,Y,Z,Ee.convert(St),Ee.convert(Qe),ue)}finally{ge.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,z,j,Y,Z,ue,Ye,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ie=Ie[Ye]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(z>=0&&z<=w.width-Y&&j>=0&&j<=w.height-Z){let ze=ge.getBoundFramebuffer(U.READ_FRAMEBUFFER);ge.bindFramebuffer(U.READ_FRAMEBUFFER,Ie);let ot=w.textures[Ce],St=ot.format,Qe=ot.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let yt=bi(ot);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,ue.byteLength,U.STREAM_READ),U.readPixels(z,j,Y,Z,Ee.convert(St),Ee.convert(Qe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xf(U,bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ue),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(jt),U.deleteSync(bt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,j=0){let Y=Math.pow(2,-j),Z=Math.floor(w.image.width*Y),ue=Math.floor(w.image.height*Y),Ye=z!==null?z.x:0,Ce=z!==null?z.y:0;st.setTexture2D(w,0),ge.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Ye,Ce,Z,ue),ge.unbindTexture()},this.copyTextureToTexture=function(w,z,j=null,Y=null,Z=0,ue=0){let Ye,Ce,Ie,ze,ot,St,Qe,yt,jt,bt=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(j!==null)Ye=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Ie=j.isBox3?j.max.z-j.min.z:1,ze=j.min.x,ot=j.min.y,St=j.isBox3?j.min.z:0;else{let Mt=Math.pow(2,-Z);Ye=Math.floor(w.width*Mt),Ce=Math.floor(w.height*Mt),w.isDataArrayTexture?Ie=bt.depth:w.isData3DTexture?Ie=Math.floor(bt.depth*Mt):Ie=1,ze=0,ot=0,St=0}Y!==null?(Qe=Y.x,yt=Y.y,jt=Y.z):(Qe=0,yt=0,jt=0);let zt=Ee.convert(z.format),mn=Ee.convert(z.type),Ze;z.isData3DTexture?(st.setTexture3D(z,0),Ze=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(st.setTexture2DArray(z,0),Ze=U.TEXTURE_2D_ARRAY):(st.setTexture2D(z,0),Ze=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let cn=ge.getParameter(U.UNPACK_ROW_LENGTH),Nt=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),Ei=ge.getParameter(U.UNPACK_SKIP_PIXELS),Mn=ge.getParameter(U.UNPACK_SKIP_ROWS),zi=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,bt.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),ge.pixelStorei(U.UNPACK_SKIP_ROWS,ot),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let On=w.isDataArrayTexture||w.isData3DTexture,An=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let Mt=tt.get(w),qt=tt.get(z),Rn=tt.get(Mt.__renderTarget),Vt=tt.get(qt.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let un=0;un<Ie;un++)On&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.get(w).__webglTexture,Z,St+un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.get(z).__webglTexture,ue,jt+un)),U.blitFramebuffer(ze,ot,ze+Ye,ot+Ce,Qe,yt,Qe+Ye,yt+Ce,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||tt.has(w)){let Mt=tt.get(w),qt=tt.get(z);ge.bindFramebuffer(U.READ_FRAMEBUFFER,O),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Rn=0;Rn<Ie;Rn++)On?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.__webglTexture,Z,St+Rn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,Z),An?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,ue,jt+Rn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qt.__webglTexture,ue),Z!==0?U.blitFramebuffer(ze,ot,ze+Ye,ot+Ce,Qe,yt,Qe+Ye,yt+Ce,U.COLOR_BUFFER_BIT,U.NEAREST):An?U.copyTexSubImage3D(Ze,ue,Qe,yt,jt+Rn,ze,ot,Ye,Ce):U.copyTexSubImage2D(Ze,ue,Qe,yt,ze,ot,Ye,Ce);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else An?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ze,ue,Qe,yt,jt,Ye,Ce,Ie,zt,mn,bt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ze,ue,Qe,yt,jt,bt.width,bt.height,Ie,zt,bt.data):U.texSubImage3D(Ze,ue,Qe,yt,jt,Ye,Ce,Ie,zt,mn,bt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ue,Qe,yt,Ye,Ce,zt,mn,bt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ue,Qe,yt,bt.width,bt.height,zt,bt.data):U.texSubImage2D(U.TEXTURE_2D,ue,Qe,yt,Ye,Ce,zt,mn,bt);ge.pixelStorei(U.UNPACK_ROW_LENGTH,cn),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ei),ge.pixelStorei(U.UNPACK_SKIP_ROWS,Mn),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,zi),ue===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Ze),ge.unbindTexture()},this.initRenderTarget=function(w){tt.get(w).__webglFramebuffer===void 0&&st.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?st.setTextureCube(w,0):w.isData3DTexture?st.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?st.setTexture2DArray(w,0):st.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){K=0,V=0,ie=null,ge.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var op="1.3.32";function hp(i,e,t){return Math.max(i,Math.min(e,t))}function my(i,e,t){return(1-t)*i+t*e}function gy(i,e,t,n){return my(i,e,1-Math.exp(-t*n))}function ap(i,e){return(i%e+e)%e}var vy=.05,xy=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=hp(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=gy(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<vy&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function _y(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}var yy=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){this.wrapper=i,this.content=e,t&&(this.debouncedResize=_y(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},dp=class{events={};emit(i,...e){let t=this.events[i]||[];for(let n=0,s=t.length;n<s;n++)t[n]?.(...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},lp=40,My=.875,Sy=new Set(["button","checkbox","image","reset","submit"]);function by(i,e){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&Sy.has(i.type)?e===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function Ey({key:i,shiftKey:e},t,n,s){if(e&&i!==" ")return;let r=t*My;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:lp};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:lp,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:e?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var wy=100/6,gs={passive:!1};function cp(i,e){return i===1?wy:i===2?e:1}var Ty=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new dp;constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,gs),this.element.addEventListener("touchstart",this.onTouchStart,gs),this.element.addEventListener("touchmove",this.onTouchMove,gs),this.element.addEventListener("touchend",this.onTouchEnd,gs)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,gs),this.element.removeEventListener("touchstart",this.onTouchStart,gs),this.element.removeEventListener("touchmove",this.onTouchMove,gs),this.element.removeEventListener("touchend",this.onTouchEnd,gs)}onTouchStart=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:e}=i,{deltaX:t,deltaY:n}=i,s=cp(e,this.window.width),r=cp(e,this.window.height);t*=s,n*=r,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},up=i=>Math.min(1,1.001-2**(-10*i)),Zo=new WeakMap,fp=class pp{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new xy;emitter=new dp;dimensions;virtualScroll;static get(e){return Zo.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:p=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:S=1,autoResize:m=!0,prevent:v,virtualScroll:_,overscroll:E=!0,autoRaf:y=!1,anchors:A=!1,autoToggle:M=!1,allowNestedScroll:u=!1,__experimental__naiveDimensions:x=!1,naiveDimensions:R=x,stopInertiaOnNavigate:T=!1,respectReducedMotion:I=!0,smoothKeyboard:F=!1}={}){window.lenisVersion=op,window.lenis||(window.lenis={}),window.lenis.version=op,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=up:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:p,gestureOrientation:f,orientation:d,touchMultiplier:g,wheelMultiplier:S,autoResize:m,prevent:v,virtualScroll:_,overscroll:E,autoRaf:y,anchors:A,autoToggle:M,allowNestedScroll:u,naiveDimensions:R,stopInertiaOnNavigate:T,respectReducedMotion:I,smoothKeyboard:F},this.dimensions=new yy(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Ty(n,{touchMultiplier:g,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Zo.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Zo.get(this.rootElement)===this&&Zo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(by(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let r=n;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=Ey(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?ap(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,p=this.options.allowNestedScroll==="smooth";if(c||h&&!p)return;let d=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=t.slice(0,t.indexOf(this.rootElement)),g=this.options.prevent,S=M=>typeof g=="function"&&g?.(M)||M.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||o&&M.hasAttribute?.("data-lenis-prevent-touch")||a&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),m=f.find(M=>M instanceof HTMLElement&&(S(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:n,deltaY:s})));if(m){p&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(M=>M instanceof HTMLElement&&S(M))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(h)return;let v=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,_=!v&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!_){r.cancelable&&r.preventDefault();return}if(!v){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let E=s;this.options.gestureOrientation==="both"?E=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(E=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:s)>0||this.animatedScroll===this.limit&&(this._adopter?E:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let y=o&&this.options.syncTouch,A=o&&r.type==="touchend";A&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...y?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:p=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!p)return;let f=e,g=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let S=null;if(typeof f=="string"?(S=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),S||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(S=f),S){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?A.left:A.top}let m=S.getBoundingClientRect(),v=getComputedStyle(S),_=this.isHorizontal?Number.parseFloat(v.scrollMarginLeft):Number.parseFloat(v.scrollMarginTop),E=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);f=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(_)?0:_)-(Number.isNaN(y)?0:y)}}if(typeof f=="number"){if(f+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let S=f-this.animatedScroll;S>this.limit/2?f-=this.limit:S<-this.limit/2&&(f+=this.limit)}}else f=hp(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=up:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(S,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),r&&(this.targetScroll=S),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Zo.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),s=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new pp({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,h,p,d,f,g,S;if(s-(r.time??0)>2e3){r.time=Date.now();let u=window.getComputedStyle(e);if(r.computedStyle=u,o=["auto","overlay","scroll"].includes(u.overflowX),a=["auto","overlay","scroll"].includes(u.overflowY),h=["auto"].includes(u.overscrollBehaviorX),p=["auto"].includes(u.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,f=e.scrollHeight,g=e.clientWidth,S=e.clientHeight,l=d>g,c=f>S,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=g,r.clientHeight=S,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=p}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,g=r.clientWidth,S=r.clientHeight,h=r.hasOverscrollBehaviorX,p=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",v,_,E,y,A,M;if(m==="horizontal")v=Math.round(e.scrollLeft),_=d-g,E=t,y=o,A=l,M=h;else if(m==="vertical")v=Math.round(e.scrollTop),_=f-S,E=n,y=a,A=c,M=p;else return!1;return!M&&(v>=_||v<=0)?!0:(E>0?v<_:v>0)&&y&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?ap(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var Jo="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z",Ec="#143a6b",mp="#2468b4",Sc="#f3a93a",Ay="#eef1f5",vs=[[-18.9,.001,.001,-.56],[-18.86,.21,.195,-.555],[-18.74,.42,.375,-.545],[-18.45,.72,.625,-.535],[-17.95,1.05,.885,-.515],[-17.45,1.3,1.08,-.48],[-17.15,1.42,1.215,-.425],[-16.7,1.56,1.42,-.32],[-16.2,1.69,1.615,-.215],[-15.6,1.8,1.79,-.12],[-14.8,1.89,1.945,-.045],[-13.8,1.955,2.04,-.01],[-12.5,1.975,2.07,0],[-10,1.975,2.07,0],[7,1.975,2.07,0],[9,1.94,1.98,.08],[11.5,1.72,1.7,.33],[14,1.35,1.32,.67],[16.2,.92,.92,1],[17.8,.55,.57,1.24],[18.6,.3,.32,1.36],[18.9,.08,.1,1.4]],ti=(i,e,t)=>i+(e-i)*t;function Zn(i,e){let t=0;for(;t<vs.length-2&&i>vs[t+1][0];)t++;let n=vs[Math.max(0,t-1)],s=vs[t],r=vs[t+1],o=vs[Math.min(vs.length-1,t+2)],a=r[0]-s[0],l=Math.min(1,Math.max(0,(i-s[0])/a)),c=(S,m)=>m[0]===S[0]?0:(m[e]-S[e])/(m[0]-S[0]),h=(S,m)=>S*m<=0?0:2*S*m/(S+m),p=t?h(c(n,s),c(s,r)):c(s,r)*1.6,d=t<vs.length-2?h(c(s,r),c(r,o)):c(s,r),f=l*l,g=f*l;return(2*g-3*f+1)*s[e]+(g-2*f+l)*a*p+(-2*g+3*f)*r[e]+(g-f)*a*d}var bc=-18.9,wc=37.8;function _h(i,e,t){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<=e;l++)n.push(...t(a/i,l/e)),s.push(a/i,l/e);for(let a=0;a<i;a++)for(let l=0;l<e;l++){let c=a*(e+1)+l,h=c+e+1;r.push(c,h,c+1,h,h+1,c+1)}let o=new Ot;return o.setAttribute("position",new rt(n,3)),o.setAttribute("uv",new rt(s,2)),o.setIndex(r),o.computeVertexNormals(),o.userData={nu:i,nv:e},o}function gp(i,e,t){let n=i.attributes.normal;for(let s=0;s<=e;s++){let r=s*(t+1),o=r+t,a=[0,1,2].map(c=>n.array[r*3+c]+n.array[o*3+c]),l=Math.hypot(...a)||1;for(let c of[r,o])for(let h=0;h<3;h++)n.array[c*3+h]=a[h]/l}return i}function Ry(){let t=o=>o<.3?bc+9*Math.pow(o/.3,1.9):bc+9+(wc-9)*(o-.3)/.7,n=_h(170,72,(o,a)=>{let l=t(o),c=a*Math.PI*2,h=Math.sin(c),p=-Math.cos(c);return[h*Zn(l,1),p*Zn(l,2)+Zn(l,3),l]}),s=n.attributes.uv;for(let o=0;o<=170;o++)for(let a=0;a<=72;a++)s.setX(o*73+a,(t(o/170)-bc)/wc);let r=n.index.array;for(let o=0;o<r.length;o+=3){let a=r[o];r[o]=r[o+1],r[o+1]=a}return n.computeVertexNormals(),gp(n,170,72)}function zr(i,e=14){let t=[],s=p=>5*(.2969*Math.sqrt(p)-.126*p-.3516*p*p+.2843*p**3-.1036*p**4),r=p=>.03*Math.sin(Math.PI*Math.pow(p,.8));for(let p=0;p<=18;p++){let d=(1+Math.cos(Math.PI*p/18))/2;t.push([d,1,s(d),r(d)])}for(let p=1;p<=18;p++){let d=(1-Math.cos(Math.PI*p/18))/2;t.push([d,-1,s(d),r(d)])}let o=i.length-1,a=o*e,l=t.length-1,c=p=>{let d=p*o,f=Math.min(o-1,Math.floor(d)),g=d-f,S=i[f],m=i[f+1];return{p:S.p.map((v,_)=>ti(v,m.p[_],g)),c:ti(S.c,m.c,g),t:ti(S.t,m.t,g),a:ti(S.a||0,m.a||0,g),w:ti(S.w||0,m.w||0,g)}},h=_h(a,l,(p,d)=>{let f=c(p),g=t[Math.round(d*l)],S=(g[1]*g[2]*f.t+g[3]*(f.a>45?0:1))*f.c-(g[0]-.3)*f.c*Math.sin((f.w||0)*Math.PI/180),m=f.a*Math.PI/180;return[f.p[0]-Math.sin(m)*S,f.p[1]+Math.cos(m)*S,f.p[2]+g[0]*f.c]});return gp(h,a,l)}var Mc=i=>{let e=i.clone();e.scale(-1,1,1);let t=e.index.array;for(let n=0;n<t.length;n+=3){let s=t[n];t[n]=t[n+1],t[n+1]=s}return e.computeVertexNormals(),e};function Cy(){let t=document.createElement("canvas"),n=document.createElement("canvas");t.width=4096,t.height=2048,n.width=4096/2,n.height=2048/2;let s=document.createElement("canvas");s.width=4096/2,s.height=2048/2;let r=s.getContext("2d");r.fillStyle="#585858",r.fillRect(0,0,4096/2,2048/2);let o=t.getContext("2d"),a=n.getContext("2d"),l=f=>(f-bc)/wc*4096,c=f=>(1-f)*2048;o.fillStyle=Ay,o.fillRect(0,0,4096,2048),a.fillStyle="#000",a.fillRect(0,0,4096,2048);for(let f of[1,-1]){let g=x=>c(f>0?x:1-x),S=(x,R)=>{o.fillStyle=R,o.beginPath(),o.moveTo(l(-18.2),g(0)),o.bezierCurveTo(l(-17.6),g(.09+x),l(-16.2),g(.125+x),l(-13),g(.13+x)),o.bezierCurveTo(l(-9),g(.134+x),l(-2),g(.13+x),l(5),g(.155+x)),o.bezierCurveTo(l(9),g(.185+x),l(11.5),g(.3+x),l(14.2),g(.5)),o.lineTo(l(19),g(.5)),o.lineTo(l(19),g(0)),o.closePath(),o.fill()};S(.022,Sc),S(.006,Ec),o.strokeStyle="rgba(20,30,50,.10)",o.lineWidth=2;for(let x=-15;x<17;x+=2.9)o.beginPath(),o.moveTo(l(x),g(0)),o.lineTo(l(x),g(.5)),o.stroke();o.strokeStyle="rgba(20,30,50,.55)",o.lineWidth=3;for(let x of[-13.4,12.6])o.beginPath(),o.roundRect(l(x),Math.min(g(.19),g(.355)),88,Math.abs(g(.355)-g(.19)),18),o.stroke();for(let x of[-1.9,-.7])o.beginPath(),o.roundRect(l(x),Math.min(g(.235),g(.33)),56,Math.abs(g(.33)-g(.235)),14),o.stroke();let m=0;for(let x=-11.7;x<10.3;x+=.533,m++){let R=l(x),T=g(.293),I=23,F=56;o.fillStyle="#c9ced8",o.beginPath(),o.roundRect(R-I/2-4,T-F/2-5,I+8,F+10,15),o.fill(),o.fillStyle="#0a101c",o.beginPath(),o.roundRect(R-I/2,T-F/2,I,F,11),o.fill();let L=Math.sin(m*12.9898+f*4.1)*43758.5453%1,O=Math.abs(L);O>.16&&(a.fillStyle=`rgba(255,${196+O*30|0},${120+O*50|0},${.45+O*.55})`,a.beginPath(),a.roundRect((R-I/2)/2,(T-F/2)/2,I/2,F/2,5),a.fill())}o.fillStyle="#070b14";let v=(x,R)=>{for(let T=-18.6;T<-13;T+=.02)if(-Math.cos(x*Math.PI*2)*Zn(T,2)+Zn(T,3)>=R)return T;return-13},_=(x,R)=>[l(x),g(.5-Math.acos(Math.min(1,(R-Zn(x,3))/Zn(x,2)))/(Math.PI*2))],E=[[],[],[]],y=16;for(let x=0;x<=y;x++){let R=ti(.4945,.372,x/y);E[0].push([l(v(R,ti(.66,.6,x/y))),g(R)])}for(let x=y;x>=0;x--){let R=ti(.4945,.417,x/y);E[0].push([l(v(R,ti(1.27,1.17,x/y))),g(R)])}let A=(x,R)=>R.forEach((T,I)=>{let F=R[(I+1)%R.length];for(let L=0;L<10;L++)x.push(_(ti(T[0],F[0],L/10),ti(T[1],F[1],L/10)))});A(E[1],[[-16.72,.59],[-15.92,.54],[-15.63,1.09],[-16.03,1.16]]),A(E[2],[[-15.79,.53],[-15.22,.51],[-15.04,.68],[-15.2,.99],[-15.5,1.08]]);for(let x of E){let R=(T,I)=>{T.beginPath(),x.forEach(F=>T.lineTo(F[0]*I,F[1]*I)),T.closePath()};o.lineJoin="round",R(o,1),o.strokeStyle="#a9b0bc",o.lineWidth=22,o.stroke(),o.strokeStyle="#4a5160",o.lineWidth=14,o.stroke(),o.strokeStyle=o.fillStyle="#070b14",o.lineWidth=9,o.stroke(),o.fill(),R(r,.5),r.fillStyle=r.strokeStyle="#0a0a0a",r.lineWidth=3,r.stroke(),r.fill(),R(a,.5),a.fillStyle="rgba(255,190,120,.10)",a.fill()}let M=-17.62,u=l(M);o.fillStyle="rgba(214,208,196,.20)",o.fillRect(0,0,u,2048),o.strokeStyle="rgba(30,38,54,.34)",o.lineWidth=2,o.beginPath(),o.moveTo(u,0),o.lineTo(u,2048),o.stroke(),o.strokeStyle="rgba(60,66,80,.28)",o.lineWidth=2;for(let x of[.12,.22,.33,.43])o.beginPath(),o.moveTo(l(-18.55),g(x)),o.lineTo(u,g(x)),o.stroke();o.strokeStyle="rgba(25,34,52,.30)",o.lineWidth=2;for(let[x,R,T,I]of[[-16.9,.17,74,60],[-15.9,.15,96,66],[-15.2,.235,60,44],[-14.4,.15,70,60],[-16.35,.27,40,40]])o.beginPath(),o.roundRect(l(x),g(R)-I/2,T,I,9),o.stroke();o.fillStyle="rgba(190,60,48,.85)",o.fillRect(l(-16.62),g(.238)-2,26,4),o.fillStyle="#0a101c",o.beginPath(),o.roundRect(l(-13.4)+34,g(.31)-24,20,48,9),o.fill(),o.fillStyle="rgba(40,48,64,.6)",o.fillRect(l(-13.4)+12,g(.262)-5,26,10),o.fillStyle="rgba(150,158,172,.9)",o.fillRect(l(-13.4)-4,g(.19)-5,96,10);for(let x=0;x<46;x++){let R=Math.sin(x*91.7+f)*.5+.5,T=Math.sin(x*37.3+f*2)*.5+.5;o.fillStyle=`rgba(70,66,58,${.012+T*.022})`,o.fillRect(l(-16+R*30),g(.17+T*.2),160+T*420,3+R*7)}o.save(),o.translate(l(f>0?-3.4:-11.4),g(.352)),o.textAlign="left",o.scale(-f,f),o.fillStyle=Ec,o.font='500 138px "Bodoni Moda", serif',o.textBaseline="middle",o.scale(1,.82*4096/wc/(2048/12.7)*0+1.45),o.fillText("Deskliner",0,0),o.restore()}let h=new Yn(t),p=new Yn(n);h.colorSpace=p.colorSpace=tn,h.anisotropy=16,p.anisotropy=8;let d=new Yn(s);return d.anisotropy=8,{map:h,em:p,rm:d}}function Py(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle=Ec,e.fillRect(0,0,1024,1024);for(let n of[0,1]){e.save(),n&&(e.translate(0,1024),e.scale(1,-1));let s=e.createLinearGradient(0,0,0,330);s.addColorStop(0,mp),s.addColorStop(.75,mp),s.addColorStop(1,"#1b4f8e"),e.fillStyle=s,e.beginPath(),e.moveTo(330,0),e.bezierCurveTo(560,90,800,190,1024,330),e.lineTo(1024,0),e.closePath(),e.fill(),e.restore()}let t=new Yn(i);return t.colorSpace=tn,t}function Iy(i,e,t){let{nv:n}=i.userData,s=i.attributes.position,r=i.attributes.normal,o=i.attributes.uv,a=i.index.array,l=new Map,c={p:[],n:[],t:[],id:[]},h=[],p=[];for(let m=0;m<a.length;m+=3){let v=Math.floor(m/6),_=Math.floor(v/n),E=v%n,y=Math.floor(_/e),A=Math.floor((E+(y%2?t>>1:0))/t),M=y*1e3+A;p[M]??=[0,0,0,0,0,0,0];for(let u=0;u<3;u++){let x=a[m+u],R=M*1e6+x,T=l.get(R);if(T===void 0){T=c.id.length,l.set(R,T),c.id.push(M);let I=p[M];for(let F=0;F<3;F++){let L=s.array[x*3+F],O=r.array[x*3+F];c.p.push(L),c.n.push(O),I[F]+=L,I[F+3]+=O}I[6]++,c.t.push(o.array[x*2],o.array[x*2+1])}h.push(T)}}let d=[],f=[];for(let m of c.id){let v=p[m],_=Math.hypot(v[3],v[4],v[5])||1;d.push(v[0]/v[6],v[1]/v[6],v[2]/v[6],2),f.push(v[3]/_,v[4]/_,v[5]/_)}let g=new Ot,S=(m,v)=>new rt(m,v);return g.setAttribute("position",S(c.p,3)),g.setAttribute("normal",S(c.n,3)),g.setAttribute("uv",S(c.t,2)),g.setAttribute("aC",S(d,4)),g.setAttribute("aN",S(f,3)),g.setIndex(h),g}function vp(){let i=new Tt,{map:e,em:t,rm:n}=Cy(),s=k=>new xi({roughness:.34,metalness:0,clearcoat:.7,clearcoatRoughness:.12,...k}),r={body:s({map:e,roughness:1,roughnessMap:n,emissiveMap:t,emissive:16777215,emissiveIntensity:0}),white:s({color:"#dfe4ea"}),wing:s({color:"#aeb7c4",roughness:.42,clearcoat:.3}),navy:s({color:Ec}),gold:s({color:Sc,roughness:.3}),lip:new an({color:"#d5dbe4",metalness:1,roughness:.16}),dark:new an({color:"#10141c",metalness:.5,roughness:.5}),fan:new an({color:"#59616e",metalness:.9,roughness:.32,side:Jt}),tyre:new an({color:"#0c0d10",roughness:.9})},o=(k,J,$=i)=>{let he=new Ge(k,J);return he.castShadow=he.receiveShadow=!0,$.add(he),he},a=[],l=[],c=new Yt({glslVersion:bn,side:Jt,uniforms:{uHits:{value:null},uGlow:{value:1}},vertexShader:"out vec3 q; void main(){ q=position-normal*.10; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }",fragmentShader:"in vec3 q; out vec4 o; uniform vec4 uHits[8]; uniform float uGlow; float ln(float x,float w){ float f=abs(fract(x)-.5), e=fwidth(x)*1.2; return smoothstep(.5-w-e,.5-w+e,f); } void main(){ float a=0.; for(int i=0;i<8;i++) a=max(a,uHits[i].w*smoothstep(4.6,.2,distance(q,uHits[i].xyz))); float an=atan(q.x,q.y); float r=length(q.xy)<2.4&&abs(q.x)<2.3?max(ln(q.z*1.9,.10),ln(an*4.8,.05)):max(ln(q.x*1.25,.09),ln(q.z*1.1-q.x*.4,.05)); r=max(r,ln(q.z*.475,.05)*.0); vec3 c=vec3(.012,.016,.03)+vec3(1.,.60,.18)*(r*2.6+.10)*a*a*uGlow; o=vec4(c,1.); }"}),h=(k,J,$,he)=>{let G=o(Iy(k,$,he),J);G.frustumCulled=!1;let ee=new Ge(k,c);ee.visible=!1,i.add(ee),l.push(ee);let ce=new Ot,{nu:we,nv:me}=k.userData,le=[];ce.setAttribute("position",k.attributes.position);for(let Me=0;Me<we;Me+=6)for(let We=0;We<me;We+=4){let pt=Math.min(we,Me+6),ne=Math.min(me,We+4),de=Me*(me+1)+We,_e=pt*(me+1)+We,Ue=pt*(me+1)+ne,Se=Me*(me+1)+ne;le.push(de,_e,Se,_e,Ue,Se)}ce.setIndex(le);let Je=new Ge(ce,c);return Je.visible=!1,i.add(Je),a.push(Je),G};h(Ry(),r.body,5,6);let p=(k,J,$=0)=>{let he=J*Math.PI*2;return new N(Math.sin(he)*(Zn(k,1)+$),-Math.cos(he)*(Zn(k,2)+$)+Zn(k,3),k)},d=(k,J,$,he)=>{let G=J.clone().sub(k),ee=new kt($,$,G.length(),10);return ee.applyQuaternion(new hn().setFromUnitVectors(new N(0,1,0),G.clone().normalize())),ee.translate(...k.clone().add(J).multiplyScalar(.5).toArray()),o(ee,he)};for(let k of[1,-1]){let J=he=>k>0?he:1-he;for(let[he,G]of[[-16.75,.235],[-16.45,.205]]){let ee=p(he,J(G)),ce=p(he,J(G),.13);d(ee,ce,.022,r.lip),d(ce,ce.clone().add(new N(0,0,-.26)),.018,r.lip)}let $=p(-15.7,J(.225),.02);d($,p(-15.62,J(.225),.16),.02,r.dark);{let he=(ee,ce)=>{for(let we=-18.6;we<-13;we+=.02)if(-Math.cos(ee*Math.PI*2)*Zn(we,2)+Zn(we,3)>=ce)return we;return-13},G=(ee,ce,we)=>p(he(ee,ce),J(ee),we);d(G(.486,.6,.02),G(.462,.735,.03),.014,r.dark),d(G(.484,.715,.028),G(.405,.69,.028),.012,r.dark)}}for(let[k,J,$,he]of[[-9.5,1,.34,.5],[3.2,1,.3,.45],[-11.2,-1,.3,.42]]){let G=new kt(.02,.05,$,4);G.scale(.55,1,he/.1),G.translate(0,J*(Zn(k,2)+$/2-.03)+Zn(k,3),k),J<0&&G.rotateZ(0),o(G,r.white)}{let k=new Os(1,24,12);k.scale(.5,.3,1.5),k.translate(0,2,5.2),o(k,r.white)}let f=Math.tan(5.1*Math.PI/180),g=[{p:[0,-1.15,-5.6],c:8.2,t:.15,w:3},{p:[1.9,-1.1,-4.7],c:7.3,t:.145,w:3},{p:[6.4,-1.1+4.5*f,-2.35],c:4.15,t:.12,w:1.5},{p:[16.2,-1.1+14.3*f,2.9],c:1.75,t:.11,w:-.5},{p:[16.75,.3,3.25],c:1.55,t:.1,a:35},{p:[17.05,.85,3.6],c:1.3,t:.09,a:68},{p:[17.3,2.5,4.75],c:.55,t:.09,a:80}],S=zr(g),m=Mc(S);h(S,r.wing,7,6),h(m,r.wing,7,6);let v=zr(g.slice(4).map(k=>({...k,t:k.t*1.08})));o(v,r.navy),o(Mc(v),r.navy);let _=new Os(1,40,24);_.scale(1.95,.95,6.1),_.translate(0,-1.55,-.9),o(_,r.navy);for(let k of[1,-1])for(let[J,$,he,G]of[[4.4,-1.18,1.6,1.7],[8,-.86,2.1,1.35],[11.3,-.56,3.1,1.05]]){let ee=new Os(1,14,10);ee.scale(.15,.2,G),ee.translate(J*k,$,he),o(ee,r.wing)}let E=zr([{p:[.3,1.35,13.4],c:3.5,t:.1},{p:[6.2,1.95,17],c:1.35,t:.09}]);h(E,r.wing,5,6),h(Mc(E),r.wing,5,6);let y=[{p:[0,1.5,9.4],c:7.6,t:.085,a:90},{p:[0,2.3,11.2],c:6,t:.09,a:90},{p:[0,8.1,15.75],c:2.25,t:.085,a:90}];r.fin=s({map:Py()}),h(zr(y),r.fin,6,6);let A=[],M=document.createElement("canvas");M.width=M.height=512;let u=M.getContext("2d");u.scale(512/24,512/24),u.fillStyle="#ffffff",u.fill(new Path2D(Jo));let x=new Yn(M);x.colorSpace=tn,x.anisotropy=8;for(let k of[1,-1]){let J=new Ge(new nn(3.3,3.3),new xi({color:Sc,map:x,transparent:!0,depthWrite:!1,envMapIntensity:.6,roughness:.3,clearcoat:.7,polygonOffset:!0,polygonOffsetFactor:-2,emissive:Sc,emissiveMap:x,emissiveIntensity:.06}));if(k<0){let $=J.geometry.attributes.uv;for(let he=0;he<$.count;he++)$.setX(he,1-$.getX(he))}J.position.set(.235*k,4.75,15.35),J.rotation.y=k*Math.PI/2,J.rotation.order="YXZ",k<0&&(J.scale.x=1),J.rotation.x=0,J.rotation.z=0,k<0&&(J.scale.x=1),i.add(J),J.userData.mark=k,A.push(J.material)}let R=[],T=[];for(let k of[1,-1]){let J=new Tt;J.position.set(5.75*k,-2.28,-5.1),i.add(J);let $=(Xe,Ve,Ke=56,U=0,ht=Math.PI*2)=>{let it=new Fs(Xe.map(ge=>new fe(ge[1],ge[0])),Ke,U,ht);it.rotateX(Math.PI/2);let gt=Ve.clone();return gt.side=Jt,o(it,gt,J)},he=$([[-.02,1],[-.1,1.06],[-.07,1.13],[.1,1.19],[.3,1.235]],r.lip),G=[0,1].map(Xe=>{let Ve=new Tt;Ve.position.y=1.2,J.add(Ve);for(let[Ke,U]of[[[[.3,1.235],[.8,1.29],[1.6,1.3],[2.5,1.2],[3.2,1.04],[3.3,.98]],r.navy],[[[3.3,.98],[3.2,.95],[2.4,1.12],[1.5,1.2],[.6,1.18],[.3,1.2]],r.dark]]){let ht=$(Ke,U,34,Xe*Math.PI,Math.PI);J.remove(ht),ht.position.y=-1.2,Ve.add(ht)}return Ve.userData.s=Xe?-1:1,Ve}),ee=$([[.95,.99],[.5,.985],[.15,.97],[-.02,1]].reverse(),r.dark);ee.material.side=Jt;let ce=$([[2.4,.84],[3.2,.72],[3.9,.56],[4.15,.5]],r.lip),we=$([[3.6,.34],[4.3,.26],[4.9,.02]],r.dark),me=new cs(.99,40);me.translate(0,0,0);let le=o(me,r.dark,J);le.position.z=.98,le.rotation.y=Math.PI,le.material=r.dark.clone(),le.material.side=Jt;let Je=new Tt;Je.position.z=.72,J.add(Je),R.push(Je);for(let Xe=0;Xe<22;Xe++){let Ve=_h(6,2,(Ke,U)=>{let ht=.26+Ke*.7,it=(U-.5)*ti(.2,.3,Ke)+Ke*.28,gt=ti(.1,.34,Ke);return[Math.cos(it)*ht,Math.sin(it)*ht,(U-.5)*-gt]});Ve.rotateZ(Xe/22*Math.PI*2),o(Ve,r.fan,Je).castShadow=!1}let Me=new yo(.29,.52,32);Me.rotateX(-Math.PI/2),Me.translate(0,0,-.2),o(Me,r.dark,Je);let We=new Bs(.15,.02,6,20,2.4);We.translate(0,0,-.22),o(We,r.white,Je);let pt=new Tt;pt.visible=!1,J.add(pt);let ne=new an({color:"#aeb8c8",metalness:.95,roughness:.28}),de=new an({color:"#e0a24a",metalness:1,roughness:.3}),_e=new Ln({color:new ct(3.4,1.35,.32)}),Ue=[],Se=(Xe,Ve,Ke,U,ht,it,gt)=>{let ge=new Tt;ge.position.z=Xe,ge.userData={z:Xe,to:it,spin:gt},pt.add(ge);let Gt=new kt(Ve*.52,Ve*.52,ht,36);Gt.rotateX(Math.PI/2),ge.add(new Ge(Gt,ne));let tt=new Bs(Ve,.022,8,60);ge.add(new Ge(tt,de));let st=new Ls(new Dn(Ve*.5,.022,ht*.9),U,Ke),C=new Pt,b=new hn,q=new hn;for(let pe=0;pe<Ke;pe++){let ae=pe/Ke*Math.PI*2;b.setFromAxisAngle(new N(0,0,1),ae),q.setFromAxisAngle(new N(1,0,0),.55),C.compose(new N(Math.cos(ae)*Ve*.75,Math.sin(ae)*Ve*.75,0),b.multiply(q),new N(1,1,1)),st.setMatrixAt(pe,C)}return st.frustumCulled=!1,ge.add(st),Ue.push(ge),ge};Se(1.15,.84,34,ne,.13,-.55,1),Se(1.38,.78,38,ne,.12,-.32,-1),Se(1.58,.72,42,de,.11,-.12,1),Se(1.76,.66,44,ne,.1,.06,-1),Se(1.92,.6,46,de,.09,.22,1);{let Xe=new Tt;Xe.position.z=2.25,Xe.userData={z:2.25,to:.52,spin:0},pt.add(Xe),Ue.push(Xe);let Ve=new kt(.44,.44,.5,40,1,!0);Ve.rotateX(Math.PI/2),Xe.add(new Ge(Ve,_e));for(let Ke of[-.26,.26]){let U=new Bs(.6,.045,10,60);U.translate(0,0,Ke),Xe.add(new Ge(U,de))}for(let Ke=0;Ke<14;Ke++){let U=Ke/14*Math.PI*2,ht=new Ds(.062,.36,4,10);ht.rotateX(Math.PI/2),ht.translate(Math.cos(U)*.57,Math.sin(U)*.57,0),Xe.add(new Ge(ht,Ke%2?ne:de))}}Se(2.62,.62,40,de,.11,1,1),Se(2.82,.66,36,ne,.11,1.24,-1),Se(3.02,.7,32,de,.11,1.48,1);{let Xe=new kt(.13,.13,5.4,20);Xe.rotateX(Math.PI/2),Xe.translate(0,0,2.3),pt.add(new Ge(Xe,ne))}let et=new Ge(new kt(1.45,1.35,5.2,18).rotateX(Math.PI/2).translate(0,0,2.2),new Ln);et.visible=!1,et.userData.engine=T.length,J.add(et),T.push({E:J,s:k,lip:he,inlet:ee,doors:G,cowl:ce,cone:we,bm:le,F:Je,core:pt,stages:Ue,hot:_e,feel:et});let $e=zr([{p:[5.75*k,-1.35,-4.4],c:4.6,t:.07,a:90},{p:[5.75*k,-.72,-2.6],c:3.6,t:.07,a:90}],4);o($e,r.navy)}let I=new Tt;i.add(I);let F=(k,J,$,he,G)=>{let ee=new Tt;ee.position.set(k,G,J);let ce=new kt(.11,.11,G+4.15-$,14);ce.translate(0,-(G+4.15-$)/2,0),o(ce,r.lip,ee);let we=new Tt;we.position.y=-(G+4.15-$),ee.add(we),ee.userData.wheel=we,ee.userData.base=we.position.y,ee.userData.at=[k,J];{let me=new kt(.078,.078,1.1,14);me.translate(0,.55,0),o(me,r.lip,we).userData.still=1}ee.userData.r=$;for(let me of[1,-1]){let le=new kt($,$,he,30);le.rotateZ(Math.PI/2),le.translate(me*(.2+he/2),0,0),o(le,r.tyre,we);let Je=new kt($*.5,$*.5,he+.03,20);Je.rotateZ(Math.PI/2),Je.translate(me*(.2+he/2),0,0),o(Je,r.lip,we);for(let Me=0;Me<5;Me++){let We=new kt($*.1,$*.1,he+.06,8);We.rotateZ(Math.PI/2),We.translate(me*(.2+he/2),Math.cos(Me*1.2566)*$*.31,Math.sin(Me*1.2566)*$*.31),o(We,r.dark,we)}}return I.add(ee),ee},L=[F(3.79,.9,.58,.42,-1.2),F(-3.79,.9,.58,.42,-1.2),F(0,-12.1,.38,.24,-1.9)],O=k=>k<6.4?2.6-(k-1.9)*.178:1.8+(k-6.4)*.29,H=k=>-1.1+(k-1.9)*f,K=[],V=[],ie=[];for(let k of[1,-1]){for(let[J,$,he,G]of[[2.35,6.2,1.55,1.2],[6.75,12.3,1.15,.82]]){let ee=(J+$)/2,ce=O(ee)-.85,we=zr([{p:[J,H(J)-.03,O(J)-he*.72],c:he,t:.13},{p:[$,H($)-.03,O($)-G*.72],c:G,t:.13}],6),me=k>0?we:Mc(we);me.translate(-ee*k,-H(ee),-ce);let le=new Tt;le.position.set(ee*k,H(ee),ce),o(me,r.wing,le),le.userData={x:ee,y:H(ee),z:ce},i.add(le),K.push(le)}for(let J of[5.1,7.6,9.4,11.2]){let $=new Tt,he=new Dn(1.6,.035,.82);he.translate(0,0,.41);let G=H(J)+.2-(J-5)*.012,ee=O(J)-1.85+(J-5)*.06;$.position.set(J*k,G,ee),o(he,r.white,$),$.userData={x:J,y:G},$.visible=!1,i.add($),V.push($)}}for(let k of[1,-1]){let J=new Tt,$=new Dn(.4,.035,2.1);$.translate(-k*.2,0,0),J.position.set(k*.42,-1.93,-12.3),o($,r.white,J),i.add(J),ie.push({g:J,s:k,k:2});let he=new Tt,G=new Dn(1.5,.05,1.7);G.translate(k*.75,0,0),he.position.set(k*.3,-2.32,.9),o(G,r.navy,he),i.add(he),ie.push({g:he,s:k,k:k>0?0:1})}return{G:i,M:r,fans:R,gear:I,legs:L,LT:[[17.1,.6,3.5,3604346,0],[-17.1,.6,3.5,16726832,0],[17.35,2.5,5.2,16777215,1],[-17.35,2.5,5.2,16777215,1],[0,1.45,18.95,16777215,0],[0,2.15,-1,16724770,2],[0,-2.5,-.5,16724770,2],[2.2,-1.25,-5.2,16773848,3],[-2.2,-1.25,-5.2,16773848,3],[0,-2.35,-12.3,16773848,3]],touchable:a,frames:l,frameM:c,engines:T,marks:A,flaps:K,spoilers:V,doors:ie}}var $o=i=>{let e=new ct(i);return[e.r,e.g,e.b]},Tc=[[0,"#10203c","#33486a","#7d7f90","#d9a27c","#ffb98a",1,1.6,200,.32,.62,1.16],[.12,"#14294b","#3d5679","#8f8f9c","#e2ae86","#ffbd8e",1.35,2.6,198,.16,.7,1.1],[.24,"#1d4478","#5578a4","#b3b0b6","#f0c49c","#ffc79a",2.2,6,190,.02,.86,1.03],[.33,"#1d4f98","#5b8cc4","#cdc6c6","#f8d8b0","#ffd2a4",3.4,12,38,0,1,1],[.45,"#1459b8","#4c96e0","#a6d0f2","#dfeef8","#fff0d8",4.2,32,30,0,1.15,.94],[.58,"#1c55aa","#5a94d8","#c6d0e8","#f6dcba","#ffe0b0",3.9,21,44,0,1.05,.96],[.68,"#274896","#7a7abe","#e6909e","#ffb67c","#ffb066",3.3,8,40,0,.86,1],[.75,"#1b2668","#5a4490","#d45c82","#ff8c4e","#ff8a45",2.2,2.6,36,.2,.62,1.12],[.777,"#121c50","#3a357a","#a04878","#de6e50","#ff8048",.8,1.2,35,.5,.6,1.2],[.8,"#0a1336","#1f275e","#503468","#824a62","#ff7a40",.28,.4,34,.7,.55,1.3],[.86,"#060d28","#0e1b48","#1b2756","#2c3764","#9fb4e6",.34,20,-14,1,.34,1.4],[1,"#050a1e","#0c1740","#18234e","#28325c","#9fb4e6",.3,21,-11,1,.33,1.45]].map(i=>({p:i[0],z:$o(i[1]),m:$o(i[2]),b:$o(i[3]),h:$o(i[4]),s:$o(i[5]),i:i[6],e:i[7],a:i[8],st:i[9],am:i[10],x:i[11]})),Ly=(i,e,t)=>Array.isArray(i)?i.map((n,s)=>n+(e[s]-n)*t):i+(e-i)*t;function xp(i){let e=0;for(;e<Tc.length-2&&i>Tc[e+1].p;)e++;let t=Tc[e],n=Tc[e+1],s=Math.min(1,Math.max(0,(i-t.p)/(n.p-t.p)));s=s*s*(3-2*s);let r={};for(let o in t)r[o]=Ly(t[o],n[o],s);return r}var xs=`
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
  return c; }`;var yh=`float N(vec3 p){ return clamp((texture(uN,p).r-.27)*2.05,0.,1.); }
float dens(vec3 p,bool fine){
  float h=(p.y-uB)/(uT-uB); if(h<=0.||h>=1.) return 0.;
  vec3 q=vec3(p.x+uOff.x,p.y,p.z+uOff.y);
  float big=N(q*vec3(.00021,.0003,.00021)+.37), b=N(q*vec3(.00085,.00115,.00085));
  float top=mix(.42,1.,smoothstep(.25,.8,big)), pr=smoothstep(0.,.1,h)*smoothstep(top,top*.45,h);
  float d=b*.62+big*.38; d=(d-(1.-uCov*pr))/max(uCov*pr,.001); if(d<=0.) return 0.;
  if(fine){ float e=N(q*.0043+vec3(0.,uFrame*0.,0.)),f=N(q*.0161); d-=((1.-e)*.34+(1.-f)*.13)*(1.-d*.7); }
  return clamp(d*2.2,0.,1.); }
`,_p="out vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Mh=`
uniform mat4 uInvP,uCamW; uniform vec3 uCam; uniform float uNear,uFar;
vec3 dirAt(vec2 v){ vec4 q=uInvP*vec4(v*2.-1.,1.,1.); return normalize((uCamW*vec4(q.xyz/q.w,0.)).xyz); }
float viewZ(float d){ return (uNear*uFar)/(uFar-d*(uFar-uNear)); }
float cosv(vec2 v){ vec4 q=uInvP*vec4(v*2.-1.,1.,1.); return -normalize(q.xyz/q.w).z; }
`,yp=`precision highp float; precision highp sampler3D;
in vec2 v; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler3D uN; uniform sampler2D uDepth; uniform float uB,uT,uCov,uSig,uFrame,uAmb,uCity; uniform vec2 uOff; uniform vec3 uPlane; uniform int uSteps; uniform vec4 uFl; uniform vec2 uRes;
${xs}${Mh}
${yh}float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(12.566*k*sqrt(k)); }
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
  o0=vec4(col*al,al); o1=vec4(dist); }`,Mp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uCur,uDist,uHist; uniform mat4 uPrevVP; uniform vec2 uDOff,uRes; uniform float uKeep;
${Mh}
void main(){ vec4 c=vec4(0.); float dist=texture(uDist,v).r; vec2 e=1./uRes; vec4 lo=vec4(1e3),hi=vec4(-1e3); float dm=dist;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){ vec4 q=texture(uCur,v+vec2(x,y)*e); lo=min(lo,q); hi=max(hi,q); c+=q*(x==0?2.:1.)*(y==0?2.:1.)/16.; dm=min(dm,texture(uDist,v+vec2(x,y)*e).r); }
  vec3 w=uCam+dirAt(v)*dm; w.xz+=uDOff; vec4 q=uPrevVP*vec4(w,1.); vec2 u=q.xy/q.w*.5+.5;
  float k=(q.w<=0.||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))?0.:uKeep;
  vec4 m=(hi-lo)*.35; vec4 h=clamp(texture(uHist,u),lo-m,hi+m); o=mix(c,h,k); }`,Sp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uScene,uDepth,uCloud; uniform vec2 uCRes; uniform float uFog;
${xs}${Mh}
void main(){ vec3 c=texture(uScene,v).rgb; float z=texture(uDepth,v).r, lz=viewZ(z);
  if(z<1.){ float ds=lz/cosv(v); vec3 d=dirAt(v); c=mix(c,skyc(vec3(d.x,abs(d.y)*.3+.004,d.z),0.),(1.-exp(-pow(ds*uFog,1.25)))); }
  vec2 g=v*uCRes-.5,f=fract(g),b=(floor(g)+.5)/uCRes; vec4 s=vec4(0.); float ws=0.;
  for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1),u=b+k/uCRes; float w=mix(1.-f.x,f.x,k.x)*mix(1.-f.y,f.y,k.y)+1e-4; float q=viewZ(texture(uDepth,u).r); w/=1e-3+min(abs(q-lz)/max(lz,1.),1.); s+=texture(uCloud,u)*w; ws+=w; }
  s/=ws; o=vec4(c*(1.-s.a)+s.rgb,1.); }`,bp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0; uniform vec2 uE; uniform float uFirst;
vec3 S(vec2 d){ vec3 c=min(texture(uT0,v+d*uE).rgb,vec3(40.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-1.05)/max(l,1e-4); c/=1.+l*.04; } return c; }
void main(){ o=vec4(S(vec2(0.))*.25+(S(vec2(-1.,-1.))+S(vec2(1.,-1.))+S(vec2(-1.,1.))+S(vec2(1.,1.)))*.125+(S(vec2(-2.,0.))+S(vec2(2.,0.))+S(vec2(0.,2.))+S(vec2(0.,-2.)))*.0625,1.); }`,Ep=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0,uT1; uniform vec2 uE; uniform float uMix;
void main(){ vec3 s=texture(uT0,v).rgb*4.; for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; s+=texture(uT0,v+k*uE).rgb; } for(int i=0;i<4;i++){ vec2 k=i<2?vec2(float(i)*2.-1.,0.):vec2(0.,float(i)*2.-5.); s+=texture(uT0,v+k*uE).rgb*2.; } o=vec4(texture(uT1,v).rgb+s/16.*uMix,1.); }`,wp=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0,uBloom; uniform float uExp,uTime,uRush,uIn; uniform vec4 uAir; uniform vec3 uAirC; uniform sampler2D uNz; uniform vec3 uShade,uRays; uniform vec3 uRayC; uniform vec2 uRes;
vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04; c-=of; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float d=.24,n=1.-d*d/(p+d-.76); c*=n/p; float g=1.-1./(.15*(p-n)+1.); return mix(c,vec3(n),g); }
vec3 h33(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); a+=dot(a,a.yxz+33.33); return fract((a.xxy+a.yzz)*a.zyx); }
vec3 drop(vec2 u,float n,float amt){ vec2 g=u*n+vec2(0.,uTime*.012*n), id=floor(g); vec3 r=h33(id+n); float life=fract(uTime*(.10+r.z*.16)+r.x*7.); vec2 c=.5+(r.xy-.5)*.5; c.y-=life*life*.24; vec2 d=(fract(g)-c)*vec2(1.,.82); float rad=.05+.20*r.z*r.z, on=step(1.-amt*.5,r.y)*smoothstep(1.,.8,life)*smoothstep(0.,.05,life); float m=smoothstep(rad,rad*.72,length(d))*on; return vec3(-d/rad*m,m); }
void main(){ vec2 q=v-.5; float r=dot(q,q); vec2 k=q*r*uRush, v0=v; float as=uRes.x/max(uRes.y,1.), dm=0.; vec3 d3=vec3(0.); if(uAir.y>.01){ d3=drop(v*vec2(as,1.),6.,uAir.y*.8)+drop(v*vec2(as,1.)+3.7,13.,uAir.y*.55)*.7; v0+=d3.xy*vec2(.05,.07); dm=min(d3.z,1.); } vec3 c=vec3(texture(uT0,v0+k).r,texture(uT0,v0).g,texture(uT0,v0-k).b); c*=1.-dm*.09; c+=uAirC*dm*.35*smoothstep(.2,.9,d3.y);
  if(uAir.x+uAir.z>.003){ vec2 w=q*vec2(as,1.); float l=length(w), a=atan(w.y,w.x)/6.28318; float n=textureLod(uNz,vec2(a*2.,log(l+.02)*.22-uTime*.55),0.).r*.62+textureLod(uNz,vec2(a*5.+.3,log(l+.02)*.5-uTime*1.15),0.).r*.38; float ws=smoothstep(.40,.86,n)*smoothstep(.02,.42,l)*uAir.x; c=mix(c,uAirC,clamp(ws*.85+uAir.z,0.,.94)); }
  c+=texture(uBloom,v).rgb*.11; if(uRays.z>.001){ vec2 st=(uRays.xy-v)/22.; vec2 p=v+st*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float a=0.,w=1.; for(int i=0;i<22;i++){ vec3 q=texture(uBloom,p).rgb; a+=min(max(q.r,max(q.g,q.b)),3.)*w; w*=.94; p+=st; } c+=uRayC*a/22.*uRays.z; } c*=uExp*uIn; c*=1.-r*.62; float sd=max(smoothstep(.62,0.,v.x)*uShade.x,max(smoothstep(.45,1.,v.x)*uShade.y,smoothstep(.60,.30,v.y)*uShade.z)); c*=mix(vec3(1.),vec3(.10,.17,.33),sd); c=neutral(c); c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
  float n=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453)-.5; o=vec4(c+n*.016,1.); }`;var Dy=`
precision highp sampler3D;
uniform mat4 uShipI; uniform vec3 uLA[3],uLB[3],uLO[3]; uniform float uLF,uLG,uCab; uniform float uRT,uB,uT,uCov,uSig,uLowG,uFrame,uAmbT; uniform vec2 uOff; uniform sampler3D uN;
${xs}${yh}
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
`;function Sh(i,e,t){i.envMapIntensity=t>.5?0:i.envMapIntensity??1,"clearcoat"in i&&t<.5&&(i.clearcoat=0),i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Dy).replace("#include <color_fragment>",`#include <color_fragment>
    vec3 lvP=(uShipI*vec4(cameraPosition-transpose(mat3(viewMatrix))*vViewPosition,1.)).xyz; float lvE=0.;
    { vec3 d0=diffuseColor.rgb; float m0=1.-smoothstep(.022,.085,distance(d0,uLO[0])), m1=1.-smoothstep(.10,.22,distance(d0,uLO[1])), m2=1.-smoothstep(.14,.40,distance(d0,uLO[2])); m0*=smoothstep(.055,.10,d0.b); m1*=1.-m0; float zf=uLF+sin(lvP.y*2.6+lvP.x*1.7)*.35+sin(lvP.y*7.1)*.12, k=smoothstep(zf-.10,zf+.10,lvP.z); vec3 a=d0+(uLA[0]-uLO[0])*m0+(uLA[1]-uLO[1])*m1+(uLA[2]-uLO[2])*m2, b=d0+(uLB[0]-uLO[0])*m0+(uLB[1]-uLO[1])*m1+(uLB[2]-uLO[2])*m2; diffuseColor.rgb=max(mix(a,b,k),0.); float e=lvP.z-zf; lvE=(exp(-e*e*14.)*2.6+exp(-max(e,0.)*1.1)*step(0.,e)*.35)*uLG; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    totalEmissiveRadiance*=smoothstep(uCab+.3,uCab-.3,lvP.z); totalEmissiveRadiance+=mix(uLB[2],vec3(1.,.9,.75),.35)*lvE;`).replace("#include <opaque_fragment>",`
    if(uRT>.5){ mat3 Vt=transpose(mat3(viewMatrix)); vec3 Nw=normalize(Vt*normal),Pw=cameraPosition-Vt*vViewPosition,Vw=normalize(cameraPosition-Pw); float nv=max(dot(Nw,Vw),0.); vec3 Rw=reflect(-Vw,Nw); float f0v=${t>.5?t.toFixed(3):`mix(.13,${t.toFixed(3)},smoothstep(.06,.2,roughnessFactor))`}; float F=f0v+(1.-f0v)*pow(1.-nv,5.)*.92; vec3 tr=traceW(Pw,Rw,Nw); float sp=max(dot(Rw,uSun),0.); tr+=uSunC*min(uSunI,3.)*(pow(sp,900.)*5.+pow(sp,90.)*.25); outgoingLight=mix(outgoingLight,tr${t>.5?"*vec3(.93,.95,1.)":""},F); }
    #include <opaque_fragment>`)};let n=i.onBeforeCompile;return i.onBeforeCompile=s=>{n(s),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uFlex; uniform vec4 uHits[8]; attribute vec4 aC; attribute vec3 aN; float gA=0.,gR=0.; vec3 gX=vec3(0.,1.,0.);
vec3 turn(vec3 v){ float a=gA*(gR-.5)*1.5, c=cos(a), s=sin(a); return v*c+cross(gX,v)*s+gX*dot(gX,v)*(1.-c); }`).replace("#include <beginnormal_vertex>",`if(aC.w>1.5){ for(int i=0;i<8;i++) gA=max(gA,uHits[i].w*smoothstep(3.3,.25,distance(aC.xyz,uHits[i].xyz))); gR=fract(sin(dot(aC.xyz,vec3(12.9,78.2,37.7)))*4375.85); gX=normalize(cross(aN,vec3(.31,.27,.91))+1e-4); }
#include <beginnormal_vertex>
objectNormal=turn(objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
if(gA>0.){ transformed=aC.xyz+turn(position-aC.xyz)*(1.-.14*gA)+aN*gA*(.35+gR*.95); }
{ float fx=max(abs(position.x)-2.,0.)/15.; if(position.z<9.) transformed.y+=uFlex*fx*fx; }`)},i.customProgramCacheKey=()=>"traced"+t,i}var Ko=(i,e,t,n=vi,s=0,r=0)=>{let o=new n,a=i/2,l=e/2;return o.moveTo(s-a+t,r-l),o.lineTo(s+a-t,r-l),o.absarc(s+a-t,r-l+t,t,-Math.PI/2,0),o.lineTo(s+a,r+l-t),o.absarc(s+a-t,r+l-t,t,0,Math.PI/2),o.lineTo(s-a+t,r+l),o.absarc(s-a+t,r+l-t,t,Math.PI/2,Math.PI),o.lineTo(s-a,r-l+t),o.absarc(s-a+t,r-l+t,t,Math.PI,Math.PI*1.5),o},_n=(i,e,t,n,s,r,o=5)=>{let a=new Ki(Ko(i-s*2,e-s*2,Math.max(.001,n-s)),{depth:Math.max(.001,t-s*2),bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:o,curveSegments:18});return a.translate(0,0,-Math.max(.001,t-s*2)/2),new Ge(a,r)},ln={c:new N(4.1,-1.72,-.6),yaw:-.34,tilt:-.12,w:5.6,h:3.5},qs=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Yn(n);return s.colorSpace=tn,s.anisotropy=8,s};function Ny(i,e){let t=new Tt,n=new an({color:"#59616f",metalness:.92,roughness:.36,envMapIntensity:1.15}),s=new an({color:"#d3d9e4",metalness:1,roughness:.2}),r=new xi({color:"#04060a",roughness:.12,clearcoat:1,clearcoatRoughness:.04}),o=e({color:"#0d1016",roughness:.58}),a=e({color:"#262c37",roughness:.7});t.position.copy(ln.c),t.rotation.set(0,ln.yaw,0,"YXZ");let l=new Tt;l.rotation.x=ln.tilt,t.add(l);let c=ln.w+.2,h=ln.h+.3,p=-.05,d=_n(c,h,.1,.2,.045,n,8);d.position.set(0,p,-.055),l.add(d);let f=_n(c+.012,h+.012,.022,.205,.01,s,4);f.position.set(0,p,-.004),l.add(f);let g=_n(c-.035,h-.035,.016,.185,.007,r,4);g.position.set(0,p,.006),l.add(g);let S=new Ge(new nn(ln.w,ln.h),new Ln({map:i}));S.position.z=.018,l.add(S);let m=new Ge(new cs(.022,16),new an({color:"#1b2740",roughness:.1,metalness:.4}));m.position.set(0,ln.h/2+.05,.02),l.add(m);let v=new Ge(new nn(.62,.1),new Ln({transparent:!0,depthWrite:!1,map:qs(372,60,($,he,G)=>{$.fillStyle="#7f8899",$.font='400 46px "Bodoni Moda", serif',$.textAlign="center",$.textBaseline="middle",$.fillText("Deskliner",he/2,G/2+3)})}));v.position.set(0,-ln.h/2-.1,.02),l.add(v);let _=-ln.h/2-.32,E=new Ge(new kt(.075,.075,c*.78,24),n);E.rotation.z=Math.PI/2,E.position.set(0,_+.07,.02),t.add(E);let y=3.75,A=new Tt;A.position.set(0,_,y/2+.06),A.rotation.x=-Math.PI/2,t.add(A);let M=_n(c,y,.17,.22,.06,n,8);M.position.z=-.085,A.add(M);let u=_n(c+.01,y+.01,.02,.225,.009,s,3);u.position.z=-.03,A.add(u);let x=_n(c-.62,1.86,.012,.09,.004,a,2);x.position.set(0,.66,0),A.add(x);let R=(c-.74)/14.6,T=[["esc","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","del:1.6"],["`","1","2","3","4","5","6","7","8","9","0","-","=","back:1.6"],["tab:1.5","Q","W","E","R","T","Y","U","I","O","P","[","]","\\:1.1"],["caps:1.8","A","S","D","F","G","H","J","K","L",";","'","enter:1.8"],["shift:2.3","Z","X","C","V","B","N","M",",",".","/","shift:2.3"],["ctrl:1.2","fn","win","alt:1.2"," :5.4","alt:1.2","ctrl","<","^",">:1.6"]],I=340,F=c-.62,L=1.86,O=[],H=[.2,.315,.315,.315,.315,.315],K=L/2-.06;T.forEach(($,he)=>{let G=H[he],ee=-14.6*R/2;$.forEach(ce=>{let[we,me]=ce.length>1&&ce.includes(":")?[ce.slice(0,ce.lastIndexOf(":")),+ce.slice(ce.lastIndexOf(":")+1)]:[ce,1],le=me*R;O.push([ee+le/2,K-G/2,le-.035,G-.035,we]),ee+=le}),K-=G});let V=new Tt;V.position.set(0,.66,0),A.add(V);for(let[$,he,G,ee]of O){let ce=_n(G,ee,.045,.035,.012,o,2);ce.position.set($,he,.022),V.add(ce)}let ie=new Ge(new nn(F,L),new Ln({transparent:!0,depthWrite:!1,opacity:.92,map:qs(Math.round(F*I),Math.round(L*I),($,he,G)=>{$.fillStyle="#dfe7f5",$.textAlign="center",$.textBaseline="middle";for(let[ee,ce,we,me,le]of O)$.font=`500 ${le.length>1?25:40}px Geist, sans-serif`,$.fillText(le==="win"?"\u229E":le,(ee+F/2)*I,(L/2-ce)*I)})}));ie.position.set(0,.66,.0475),A.add(ie);let Q=_n(2.16,1.26,.012,.1,.005,s,3);Q.position.set(0,-1.06,-.002),A.add(Q);let k=_n(2.14,1.24,.014,.095,.005,new an({color:"#4c5462",metalness:.55,roughness:.3}),3);k.position.set(0,-1.06,0),A.add(k);let J=qs(64,512,($,he,G)=>{$.fillStyle="#0a0d13";for(let ee=0;ee<8;ee++)for(let ce=0;ce<64;ce++)$.beginPath(),$.arc(4+ee*8,4+ce*8,2.1,0,7),$.fill()});for(let $ of[1,-1]){let he=new Ge(new nn(.2,1.7),new Ln({map:J,transparent:!0,depthWrite:!1}));he.position.set($*(c/2-.17),.66,.003),A.add(he)}return{L:t,scr:S}}function Tp(i){let e=new Tt,t=le=>new an({roughness:.8,envMapIntensity:.55,...le}),n=qs(8,256,(le,Je,Me)=>{let We=le.createLinearGradient(0,0,0,Me);We.addColorStop(0,"#b9bfca"),We.addColorStop(.3,"#ffffff"),We.addColorStop(.72,"#f2f3f6"),We.addColorStop(1,"#8b93a4"),le.fillStyle=We,le.fillRect(0,0,Je,Me)}),s=t({color:"#d9dce2",map:n}),r=t({color:"#f1f3f6",roughness:.5}),o=t({color:"#7f899b"}),a=qs(256,256,(le,Je,Me)=>{le.fillStyle="#ffffff",le.fillRect(0,0,Je,Me);for(let We=0;We<9e3;We++)le.fillStyle=`rgba(0,0,0,${Math.random()*.16})`,le.fillRect(Math.random()*Je,Math.random()*Me,2,1)});a.wrapS=a.wrapT=ri,a.repeat.set(.5,.5);let l=t({color:"#1a2947",roughness:.95,map:a}),c=t({color:"#d89a3c",roughness:.6}),h=t({color:"#cdd2da",roughness:.42}),p=-6,d=3,f=4.3,g=1.32,S=[-10.6,-5.3,0,5.3,10.6,15.9],m=new vi;m.moveTo(-16,-3.4),m.lineTo(22,-3.4),m.lineTo(22,5.2),m.lineTo(-16,5.2),m.closePath();for(let le of S)m.holes.push(Ko(d,f,g,Li,le,0));let v=new Ki(m,{depth:.3,bevelEnabled:!1,curveSegments:24});{let le=v.attributes.uv,Je=v.attributes.position;for(let Me=0;Me<le.count;Me++)le.setXY(Me,.5,(Je.getY(Me)+3.4)/8.6)}let _=new Ge(v,s);_.position.z=p-.3,e.add(_);for(let le of S){let Je=[[0,.62,0],[.1,.52,.1],[.16,.38,.13],[.12,.2,.1],[-.02,.04,0],[-.2,-.06,-.02],[-.34,-.1,0]],Me=72,We=[],pt=[],ne=Ko(d,f,g).getSpacedPoints(Me).slice(0,Me);Je.forEach(([Ve,Ke])=>{for(let U=0;U<Me;U++){let ht=ne[U],it=ne[(U+1)%Me],gt=ne[(U+Me-1)%Me],ge=new fe(it.x-gt.x,it.y-gt.y).normalize();We.push(ht.x+ge.y*Ke,ht.y-ge.x*Ke,Ve)}});for(let Ve=0;Ve<Je.length-1;Ve++)for(let Ke=0;Ke<Me;Ke++){let U=Ve*Me+Ke,ht=Ve*Me+(Ke+1)%Me;pt.push(U,U+Me,ht,ht,U+Me,ht+Me)}let de=new Ot;de.setAttribute("position",new rt(We,3)),de.setIndex(pt),de.computeVertexNormals();let _e=new Ge(de,r);_e.material.side=Jt,_e.position.set(le,0,p),e.add(_e);let Ue=Ko(d-.2,f-.2,g-.1);Ue.holes.push(Ko(d-.32,f-.32,g-.16,Li));let Se=new Ge(new Us(Ue,24),t({color:"#2a3140"}));Se.position.set(le,0,p-.33),e.add(Se);let et=le===5.3?.35:le===10.6?1.6:.12,$e=_n(d-.1,et+.5,.05,.1,.02,r);$e.position.set(le,f/2-et/2+.2,p-.27),e.add($e);let Xe=_n(.7,.1,.1,.05,.03,r);Xe.position.set(le,f/2-et,p-.2),e.add(Xe)}for(let le of[-7.95,-2.65,2.65,7.95,13.25]){let Je=new Ge(new nn(.03,8.6),t({color:"#9aa1ae"}));Je.position.set(le,.9,p+.004),e.add(Je)}let E=new Ge(new nn(38,8),o);E.position.set(3,-7.4,p),e.add(E);let y=_n(38,.34,.5,.16,.1,r);y.position.set(3,-3.45,p+.15),e.add(y);let A=new Ge(new kt(6,6,38,24,1,!0,Math.PI/2,Math.PI/2),t({color:"#c4c9d3",side:Jt}));A.rotation.z=Math.PI/2,A.position.set(3,5.2,p+6),e.add(A);let M=new Ge(new nn(38,.3),new Ln({color:new ct(1.5,1.05,.62)}));M.position.set(3,5.3,p+.1),e.add(M);let u=new Tt;u.position.set(10.6,-2.6,-.2),u.rotation.y=-Math.PI/2+.12;let x=_n(5.6,9.6,1.1,.9,.42,l,10);x.rotation.x=-.13,u.add(x);let R=_n(4.6,2,1.3,.8,.5,l,10);R.position.set(0,4.7,-.35),u.add(R);let T=_n(3.6,1.5,.1,.16,.04,t({color:"#eef0f3",roughness:.9}));T.position.set(0,4.75,.36),u.add(T);let I=new Ge(new nn(.8,.8),new an({transparent:!0,depthWrite:!1,map:qs(256,256,le=>{le.scale(256/24,256/24),le.fillStyle="#d89a3c",le.fill(new Path2D(Jo))})}));I.position.set(0,4.75,.42),u.add(I);let F=_n(5,.06,1.2,.03,.02,c);F.position.set(0,3.2,.1),u.add(F);let L=_n(4.6,2.4,.3,.3,.12,t({color:"#22335a",map:a,roughness:.95}));L.position.set(0,-2.9,.9),u.add(L),e.add(u);let O=_n(9.6,5.6,.24,.55,.1,h,8);O.rotation.x=-Math.PI/2,O.rotation.z=-.05,O.position.set(5,-4.03,-.2),e.add(O);let H=_n(9.1,5.1,.02,.4,.008,t({color:"#b8bec9",roughness:.5}));H.rotation.copy(O.rotation),H.position.set(5,-3.905,-.2),e.add(H);let{L:K,scr:V}=Ny(i,t);e.add(K);let ie=new Ge(new nn(8.2,6),new Ln({transparent:!0,depthWrite:!1,map:qs(256,188,(le,Je,Me)=>{le.filter="blur(16px)",le.fillStyle="rgba(8,10,20,.8)",le.fillRect(46,40,Je-92,Me-80)})}));ie.rotation.set(-Math.PI/2,0,ln.yaw,"YXZ"),ie.rotation.set(-Math.PI/2,0,ln.yaw),ie.position.set(ln.c.x-.62,-3.885,ln.c.z+1.85),e.add(ie);let Q=[[.3,0],[.33,.02],[.4,.7],[.44,1],[.455,1.02],[.44,1.035],[.42,1]].map(le=>new fe(...le)),k=new Ge(new Fs(Q,40),r);k.position.set(8.5,-3.9,1.1),e.add(k);let J=new Ge(new cs(.41,32),t({color:"#2a160c",roughness:.15}));J.rotation.x=-Math.PI/2,J.position.set(8.5,-3,1.1),e.add(J);let $=new Ge(new kt(.415,.372,.34,40,1,!0),l);$.position.set(8.5,-3.38,1.1),e.add($);let he=new ji("#ffd9a8",60,40,1.7);he.position.set(2,6.5,5);let G=new ji("#a8c8ff",6,7,1.6);G.position.set(3.75,-2.2,1);let ee=new ji("#dfe9ff",26,16,1.6);ee.position.set(1,.5,-4.2);let ce=new Tt;ce.add(he,G,ee);let we=ce.children.map(le=>le.intensity),me=le=>ce.children.forEach((Je,Me)=>{Je.intensity=we[Me]*le});return me(0),e.visible=!1,{G:e,scr:V,win:ee,lamps:ce,light:me}}function Ap(i,e){let t=Math.tan(i*Math.PI/360),n=e<1,s=Math.max(ln.h/(2*t)/.56,ln.w/(2*t*e)/(n?.9:.5)),r=new Xn(ln.tilt,ln.yaw,0,"YXZ"),o=new N(0,0,1).applyEuler(r);return{pos:ln.c.clone().addScaledVector(o,s),q:new hn().setFromEuler(r)}}var Ac=-15600,It=(()=>{let i=91;return()=>(i=i*16807%2147483647)/2147483647})();function Eh(i){let e=new Yt({glslVersion:bn,uniforms:i,side:Sn,depthWrite:!1,depthTest:!1,vertexShader:"out vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position*100.,1.)).xyww; }",fragmentShader:`in vec3 d; out vec4 o; uniform float uFull,uTime,uHill; uniform vec3 uBelow; uniform sampler2D uNz; ${xs} void main(){ vec3 n=normalize(d); vec3 c=skyc(n,uFull);
      if(uFull>.5&&n.y>.015){ vec2 u=n.xz/(n.y+.09); float a=texture(uNz,u*vec2(.055,.016)+uTime*.00025).r, b=texture(uNz,u*vec2(.21,.045)-uTime*.0002).r, f=texture(uNz,u*vec2(.9,.13)).r; float ci=smoothstep(.44,.95,a*.62+b*.34+f*.12); float s=max(dot(n,uSun),0.); vec3 lit=mix(uBand,uHor,.55)*1.05+uSunC*min(uSunI,3.)*(.05+.42*pow(s,6.)); c=mix(c,lit,ci*.62*smoothstep(.015,.16,n.y)*(1.-.75*uStars)); }
      if(uFull>.5&&n.y<.09&&uHill>.01){ float az=atan(n.x,-n.z), hy=n.y/max(length(n.xz),.01); vec3 hz=mix(uHor,uBand,.35)*.62+uMid*.10;
        for(int i=0;i<3;i++){ float f=float(i); vec2 q=vec2(az*(1.27+f*.32)+f*.37,.13+f*.21); float r=texture(uNz,q).r*.62+texture(uNz,q*3.7).r*.24+texture(uNz,q*13.).r*.09+texture(uNz,q*41.).r*.03; float top=(.052-f*.0135)*smoothstep(.16,.86,r)*uHill*(1.+.25*sin(az*2.+1.3+f))-.0006; float e=.0011; float in1=smoothstep(top+e,top-e,hy); float sn=max(dot(n,uSun),0.); vec3 cc=mix(hz,mix(uZen,vec3(.006,.009,.018),.58),.34+f*.27)+uSunC*min(uSunI,3.)*pow(sn,14.)*.07*(1.-f*.3); c=mix(c,cc,in1*smoothstep(.02,.35,uHill)); } }
      if(uFull>.5&&uStars>.5){ float md=dot(n,uSun), ang=acos(clamp(md,-1.,1.)); float R=.021; vec3 rr=normalize(cross(uSun,vec3(0.,1.,0.))), uu=cross(rr,uSun); vec2 mp=vec2(dot(n,rr),dot(n,uu))/R; float cr=texture(uNz,mp*.16+.3).r*.6+texture(uNz,mp*.5+.1).r*.4; float disc=smoothstep(1.02,.97,length(mp))*step(0.,md); vec3 mc=vec3(1.,.96,.88)*(.62+.75*smoothstep(.25,.75,cr))*(.55+.45*sqrt(max(1.-dot(mp,mp),0.)))*1.5; float k=smoothstep(.55,.95,uStars); c+=vec3(.55,.62,.85)*(exp(-ang*22.)*.34+exp(-ang*5.)*.07)*k; c=mix(c,mc,disc*k); }
      if(uFull<.5) c=mix(c,uBelow,smoothstep(.02,-.25,n.y)); o=vec4(c,1.); }`}),t=new Ge(new Ro(1,5),e);return t.frustumCulled=!1,t.renderOrder=-10,t}function Rp(i){let e=new Yt({glslVersion:bn,uniforms:i,vertexShader:"out vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp float; in vec3 w; out vec4 o; uniform float uGo,uRB,uAmb,uReflA,uLand,uTime; uniform float uCityG,uCityZ; uniform vec3 uCC[15]; uniform sampler2D uRefl,uNoise2; uniform mat4 uReflM; uniform vec3 uCam; ${xs}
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
      o=vec4(c,1.); }`}),t=new Ge(new nn(4e4,4e4),e);return t.rotation.x=-Math.PI/2,t}function Hr(i="",e={},t=""){return new Yt({glslVersion:bn,transparent:!0,depthWrite:!1,blending:Gs,uniforms:{uH:{value:900},uGain:{value:1},uTime:{value:0},...e},vertexShader:`in vec3 color; in vec2 info; out vec3 c; uniform float uH,uGain,uTime; ${i} void main(){ vec3 P=position; vec3 C=color; float S=info.x,G=uGain; ${t} vec4 m=viewMatrix*modelMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; float d=max(-m.z,.1); float s=S*uH*projectionMatrix[1][1]*.5/d*2.; float kk=clamp(s/2.2,.06,1.); gl_PointSize=clamp(max(s,2.2),0.,uH*.09); c=C*G*kk*exp(-d*.00011); }`,fragmentShader:"in vec3 c; out vec4 o; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=exp(-r*r*16.)+.05*exp(-r*r*2.6); a*=smoothstep(1.,.7,r); o=vec4(c*a,1.); }"})}function Qo(i,e){let t=new Ot,n=[],s=[],r=[],o=new ct;for(let l of i)n.push(l[0],l[1],l[2]),o.set(l[3]),s.push(o.r*l[5],o.g*l[5],o.b*l[5]),r.push(l[4],l[6]||0);t.setAttribute("position",new rt(n,3)),t.setAttribute("color",new rt(s,3)),t.setAttribute("info",new rt(r,2));let a=new $i(t,e);return a.frustumCulled=!1,a}var Cp="uniform float uFront;",Pp="G*=step(uFront,P.z)*(1.+5.*exp(-max(P.z-uFront,0.)*.012)); ";function Ip(){let i=[],e="#ffe2b0",t="#5a86ff";for(let n of[60,Ac]){for(let s=0;s<=2800;s+=40){for(let r of[-31.5,31.5])i.push([r,.35,n-s,s>2200?"#ffb347":e,.42,9,n>0&&s>100?40:0]);s>60&&s%40===0&&i.push([0,.08,n-s-20,"#fff4e0",.2,5,n>0?40:0])}for(let s=-30;s<=30;s+=3)i.push([s,.3,n+3,"#38ff8a",.36,7]),i.push([s,.3,n-2820,"#ff3a2c",.36,7]);for(let s=30;s<900;s+=20)for(let r of[9,11,13])s%20===10&&n<0&&i.push([r,.1,n-s,e,.2,5],[-r,.1,n-s,e,.2,5]);for(let s=40;s<=860;s+=30){for(let r=-4;r<=4;r+=2)i.push([r,.6,n+s+(n>0?130:0),"#fff1d6",.45,10]);if(s===310)for(let r=-26;r<=26;r+=2.6)i.push([r,.6,n+s+(n>0?130:0),"#fff1d6",.45,10])}for(let s=0;s<4;s++)i.push([-46-s*5,.7,n-330,s<2?"#ffffff":"#ff4030",.5,14]);for(let s=0;s<2700;s+=50)for(let r of[-150,-178])i.push([r,.3,n-s,t,.3,5,n>0?50:0])}return i}var jo=[[-2600,-13800,1500],[2300,-15100,1700],[-1500,-17600,1300],[900,-19e3,1900],[4300,-13e3,1300],[-4300,-16200,1500],[3600,-18200,1500],[-900,-11900,900],[1300,-11200,800],[-760,-14250,560],[820,-13700,640],[-700,-12900,620],[640,-12300,600],[-900,-15080,520],[980,-14900,520]];function Lp(i,e){let t=jo,n=document.createElement("canvas");n.width=n.height=480;let s=n.getContext("2d",{willReadFrequently:!0});s.scale(20,20),s.fill(new Path2D(Jo));let r=s.getImageData(0,0,480,480).data,o=[];for(let S=0;S<480;S+=2)for(let m=0;m<480;m+=2)r[(S*480+m)*4+3]>128&&o.push([m/480-.5,.5-S/480]);let a=[],l=[],c=[],h=[],p=new ct;for(let S=0;S<i;S++){let m=t[Math.min(t.length-1,Math.floor(It()*t.length))],v=It()*6.283,_=Math.pow(It(),.72)*m[2],E=.35+m[0]*2e-4,y=Math.cos(v)*_,A=Math.sin(v)*_,M=It()<.3;It()<.5?y=Math.round(y/(M?330:82))*(M?330:82)+(It()-.5)*7:A=Math.round(A/(M?330:82))*(M?330:82)+(It()-.5)*7;let u=m[0]+y*Math.cos(E)-A*Math.sin(E),x=m[1]+y*Math.sin(E)+A*Math.cos(E),R=x>Ac+900?120:250;Math.abs(u)<R&&(u+=Math.sign(u||1)*(R+20)),a.push(u,3+It()*It()*34,x);let T=It();p.set(T<.62?"#ffab52":T<.86?"#ffe3b8":T<.95?"#cfe0ff":T<.985?"#ff5038":"#54e0b0");let I=(M?2.1:1)*(.6+It()*1.6);l.push(p.r*I,p.g*I,p.b*I),c.push(1.1+It()*1.4,It());let F=o[Math.floor(It()*o.length)];h.push(F[0]+(It()-.5)*.004,F[1]+(It()-.5)*.004,S%2?It():-1)}let d=new Ot;d.setAttribute("position",new rt(a,3)),d.setAttribute("color",new rt(l,3)),d.setAttribute("info",new rt(c,2)),d.setAttribute("goal",new rt(h,3));let f=Hr("in vec3 goal; uniform float uMorph,uMS,uBurst;  uniform vec3 uMP; uniform vec3 uPtr;",e,`
    if(goal.z>=0.&&uMorph>0.){ float k=clamp(uMorph*1.9-goal.z*.9,0.,1.); k=k*k*(3.-2.*k); vec3 T=uMP+vec3(goal.xy*uMS,(info.y-.5)*3.);
      T.xy+=vec2(sin(uTime*.7+info.y*40.),cos(uTime*.9+info.y*31.))*.16; vec2 a=T.xy-uPtr.xy; float l=length(a); T.xy+=a/max(l,.01)*uPtr.z*exp(-l*l*.012)*9.;
      if(uBurst>0.){ vec2 bd=normalize(goal.xy+vec2(sin(info.y*77.),cos(info.y*53.))*.22+1e-4); float sl=floor(info.y*3.), sp=(.34+sl*.30+fract(info.y*3.)*.11)*uMS; T.xy+=bd*uBurst*sp; T.y-=uBurst*uBurst*uMS*.26; T.z+=sin(info.y*91.)*uBurst*26.; } vec3 A=P; vec3 M=mix(A,T,k); M.y+=sin(k*3.1416)*(120.+info.y*260.); M.x+=sin(k*3.1416)*sin(info.y*50.)*160.; P=M; S=mix(S,.42,k); C=mix(C,vec3(1.,.62,.2)*(1.1+info.y*1.5),k); G=mix(uGain,1.,k); if(uBurst>0.){ float sl=floor(info.y*3.); vec3 hue=sl<.5?vec3(1.,.93,.80):sl<1.5?vec3(1.,.52,.10):vec3(.24,.52,1.); C=mix(C,hue*3.0,min(1.,uBurst*1.6)*k); G*=1.+uBurst*(1.6+sin(uTime*30.+info.y*200.)); S*=1.+uBurst*.5; } }
    G*=.8+.2*sin(uTime*(1.+info.y*3.)+info.y*90.);`),g=new $i(d,f);return g.frustumCulled=!1,g}var bh=(i,e,t)=>{let n=new vi,s=i/2,r=e/2;return n.moveTo(-s+t,-r),n.lineTo(s-t,-r),n.absarc(s-t,-r+t,t,-Math.PI/2,0),n.lineTo(s,r-t),n.absarc(s-t,r-t,t,0,Math.PI/2),n.lineTo(-s+t,r),n.absarc(-s+t,r-t,t,Math.PI/2,Math.PI),n.lineTo(-s,-r+t),n.absarc(-s+t,-r+t,t,Math.PI,Math.PI*1.5),n};function Rc({w:i,h:e,r:t,tex:n,tex2:s,frost:r,crop:o}){let a=new Tt,l=(_,E,y,A,M,u)=>{let x=bh(i+_*2,e+_*2,t+_);x.holes.push(new Li(bh(i+E*2,e+E*2,Math.max(.05,t+E)).getPoints(24)));let R=new Ki(x,{depth:y,bevelEnabled:!0,bevelThickness:u,bevelSize:u,bevelSegments:6,curveSegments:28}),T=new Ge(R,M);return T.position.z=A,a.add(T),T};l(.44,.1,.16,-.02,new xi({color:"#eceff3",roughness:.5,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.62,emissive:"#fff6ea",emissiveIntensity:.13}),.075),l(.07,0,.06,0,new xi({color:"#141b2b",roughness:.5}),.03);let c=document.createElement("canvas");c.width=256,c.height=Math.round(256*e/i);let h=c.getContext("2d",{willReadFrequently:!1});h.fillStyle="#000",h.fillRect(0,0,c.width,c.height);let p=new Yn(c),d={uA:{value:n},uA2:{value:s||n},uX:{value:0},uFrost:{value:r},uWipe:{value:p},uClear:{value:0},uSz:{value:new fe(i,e)},uRad:{value:t},uSunV:{value:new N},uSunCol:{value:new N(1,1,1)},uSkyC:{value:new N(1,1,1)},uCrop:{value:new Ut(...o||[0,0,1,1])},uGainW:{value:1}},f=new Ge(new nn(i,e),new Yt({glslVersion:bn,uniforms:d,vertexShader:"out vec2 v; out vec3 n,e; void main(){ v=uv; vec4 m=modelViewMatrix*vec4(position,1.); e=-m.xyz; n=normalMatrix*vec3(0.,0.,1.); gl_Position=projectionMatrix*m; }",fragmentShader:`in vec2 v; in vec3 n,e; out vec4 o; uniform sampler2D uA,uA2,uFrost,uWipe; uniform float uX,uClear,uRad,uGainW; uniform vec2 uSz; uniform vec3 uSunV,uSunCol,uSkyC; uniform vec4 uCrop;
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
        col*=mix(.35,1.,smoothstep(0.,.14,ed)); o=vec4(col,1.); }`}));f.position.z=-.02,a.add(f);let g=new Ge(new Us(bh(i+.5,e+.5,t+.25),20),new an({color:"#0b101c",side:Sn}));g.position.z=-.06,a.add(g);let S=null;return{G:a,pane:f,u:d,wipeAt:_=>{let E=_.x*c.width,y=(1-_.y)*c.height,A=30;h.globalCompositeOperation="lighter";let M=S||[E,y],u=Math.max(1,Math.ceil(Math.hypot(E-M[0],y-M[1])/7));for(let x=1;x<=u;x++){let R=M[0]+(E-M[0])*x/u,T=M[1]+(y-M[1])*x/u,I=h.createRadialGradient(R,T,2,R,T,A);I.addColorStop(0,"rgba(255,255,255,.55)"),I.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=I,h.fillRect(R-A,T-A,A*2,A*2)}S=[E,y],p.needsUpdate=!0},regrow:()=>{h.globalCompositeOperation="source-over",h.fillStyle="rgba(0,0,0,.02)",h.fillRect(0,0,c.width,c.height),p.needsUpdate=!0},lift:()=>{S=null}}}function Dp(i=420){let e=[],t=[];for(let o=0;o<i;o++){let a=o%5;e.push(...a===4?[0,.15,-11.7]:[a%2?3.79:-3.79,.15,1.3]),t.push(It(),It()*2-1,It(),a===4?.5:1)}let n=new Ot;n.setAttribute("position",new rt(e,3)),n.setAttribute("seed",new rt(t,4));let s=new Yt({glslVersion:bn,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uH:{value:900},uV:{value:0},uCol:{value:new N}},vertexShader:"in vec4 seed; uniform float uTime,uH,uV; out float a; void main(){ float t=fract(uTime*(1.1+seed.x*.5)+seed.x*7.); vec3 P=position; P.x+=seed.y*(.35+t*2.6)*seed.w; P.y+=(t*(1.-t*.75)*4.2*(.35+seed.z))*seed.w*uV; P.z+=t*24.*uV*(.6+seed.z*.5); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=min((.35+t*2.6)*seed.w*uH*projectionMatrix[1][1]*.5/max(-m.z,.5),uH*.3); a=smoothstep(0.,.06,t)*(1.-t)*(1.-t)*.30*uV; }",fragmentShader:"in float a; out vec4 o; uniform vec3 uCol; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(uCol,a*smoothstep(1.,.1,r)); }"}),r=new $i(n,s);return r.frustumCulled=!1,r.renderOrder=5,r}function Np(){let i=new Tt,e=M=>new an({roughness:.8,...M}),t=(M,u,x)=>{let R=document.createElement("canvas");R.width=M*16,R.height=u*16;let T=R.getContext("2d");T.fillStyle="#04060c",T.fillRect(0,0,R.width,R.height);let I=x,F=()=>(I=I*16807%2147483647)/2147483647;for(let O=0;O<u;O++)for(let H=0;H<M;H++){let K=F();if(K<.12)continue;let V=.35+K*.65;T.fillStyle=`rgb(${255*V|0},${(206+F()*22)*V|0},${(138+F()*50)*V|0})`,T.fillRect(H*16+1,O*16+2,14,12)}let L=new Yn(R);return L.colorSpace=tn,L.anisotropy=8,L.wrapS=ri,L},n=e({color:"#6f7788"}),s=e({color:"#aab1bd",roughness:.5,metalness:.3}),r=e({color:"#252c3a"}),o=[],a=(M,u)=>{let x=new an({color:"#0a0f1a",roughness:.2,metalness:.1,emissive:"#ffffff",emissiveMap:M});return x.userData.k=u,o.push(x),x},l=(M,u,x,R,T,I,F)=>{let L=new Ge(new Dn(M,u,x),R);return L.position.set(T,I,F),i.add(L),L},c=a(t(96,5,77),.85),h=a(t(40,3,1234),.85);for(let M of[1,-1]){let u=M*340;l(46,17,360,c,u,8.5,0);let x=new Ge(new kt(62,62,384,40,1,!1,-.52,1.04),s);x.rotation.x=Math.PI/2,x.rotation.y=0,x.scale.set(1,1,.42),x.position.set(u,-4.4,0),x.rotation.set(-Math.PI/2,0,0),i.add(x),l(47,1.2,362,r,u,5.7,0),l(47,1,362,r,u,11.4,0);for(let R of[-250,250])l(17,9,190,h,u-M*40,6.5,R),l(19,1,194,s,u-M*40,11.4,R);for(let[R,T]of[[430,70],[520,70],[-430,82]]){l(60,20,T,n,u+M*10,10,R);let I=new Ge(new kt(T/2,T/2,60,28,1,!1,Math.PI/2,Math.PI),s);I.rotation.z=Math.PI/2,I.rotation.y=0,I.scale.set(.42,1,1),I.position.set(u+M*10,20,R),i.add(I)}}let p=new Ge(new kt(3.3,5.2,52,24),n);p.position.set(-252,26,150),i.add(p);let d=a(t(28,1,9),1.9),f=new Ge(new kt(8.6,6.6,6,24,1,!0),d);f.position.set(-252,55,150),i.add(f);let g=new Ge(new kt(7,9.2,1.6,24),r);g.position.set(-252,58.8,150),i.add(g);let S=new Ge(new kt(6.8,3.6,3.4,24),r);S.position.set(-252,50.4,150),i.add(S);let m=new Ge(new kt(.2,.3,11,8),r);m.position.set(-252,65,150),i.add(m);let v=e({color:"#d6dbe3",roughness:.4}),_=["#16233f","#7d2b2b","#2c5a52","#c98a2f"].map(M=>e({color:M,roughness:.5})),E=0;for(let M of[1,-1])for(let u of[-290,-236,-60,0,60,236,290]){let x=new Tt,R=new Ge(new Ds(2,29,6,18),v);R.rotation.x=Math.PI/2,x.add(R);let T=new Ge(new Dn(33,.4,4),v);T.position.set(0,-.8,1),x.add(T);for(let O of[1,-1]){let H=new Ge(new kt(1.1,1,3.6,14),_[E%4]);H.rotation.x=Math.PI/2,H.position.set(O*5.6,-2,-.9),x.add(H)}let I=new vi;I.moveTo(0,0),I.lineTo(5.4,0),I.lineTo(6.6,6.2),I.lineTo(4.4,6.2),I.closePath();let F=new Ge(new Ki(I,{depth:.35,bevelEnabled:!1}),_[E++%4]);F.rotation.y=-Math.PI/2,F.position.set(.17,1.4,9.6),x.add(F);let L=new Ge(new Dn(12,.25,2.2),v);L.position.set(0,1.1,14.6),x.add(L),x.position.set(M*(Math.abs(u)>100?246:252),4,u),x.rotation.y=M*-Math.PI/2,i.add(x)}let y=[];for(let M of[1,-1])for(let u=-330;u<=330;u+=55){for(let x of[-1.6,0,1.6])y.push([M*262,25,u+x,"#ffe9c4",1.5,15]);l(.35,25,.35,r,M*262,12.5,u)}for(let M of[1,-1])for(let u=-340;u<=340;u+=20)y.push([M*225,.5,u,"#4f7dff",.3,5]);y.push([-252,71,150,"#ff3322",1,16]);let A=Qo(y,Hr());return i.add(A),i.traverse(M=>{M.castShadow=!1,M.receiveShadow=!1}),{G:i,lit:o,P:A}}function Fp(i){let e=new Dn(1,1,1);e.translate(0,.5,0);let t=new Yt({glslVersion:bn,uniforms:{...i,uK:{value:1}},vertexShader:"out vec3 q; out vec3 n; flat out float id; flat out vec3 sz; void main(){ sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); q=position*sz; n=normal; id=float(gl_InstanceID); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; in vec3 q; in vec3 n; flat in float id; flat in vec3 sz; out vec4 o; uniform float uK,uAmb,uTime; uniform vec3 uHor,uMid,uZen,uSunC; uniform float uSunI; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      void main(){ vec3 base=mix(vec3(.035,.042,.06),vec3(.08,.075,.075),h(vec2(id,3.))); vec3 c=base*(uMid+uHor)*uAmb*.8*(.6+.4*n.y); if(n.y<.5){ float u=abs(n.x)>.5?q.z:q.x; vec2 g=vec2(u/3.4,q.y/3.6), f=fract(g), i=floor(g); float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.3,f.y)*smoothstep(.86,.76,f.y); float r=h(i+id*17.3+n.xz*5.), fl=h(vec2(i.y,id)); float on=step(mix(.50,.72,h(vec2(id,21.))),r*.75+fl*.35); vec2 fw=fwidth(g); float far=clamp(max(fw.x,fw.y)*1.4,0.,1.); vec3 wc=mix(vec3(1.,.70,.36),vec3(.82,.90,1.),step(.78,h(vec2(id,9.)))); float bb=mix(.25,1.,h(vec2(id,5.)))*(abs(n.x)>.5?1.:.55); float hgt=q.y/sz.y; c+=wc*uK*bb*mix(w*on*(.35+r*.9),.075*(.5+.9*smoothstep(.35,.7,h(vec2(floor(q.y/11.),id)))),far); c+=wc*uK*.05*exp(-q.y*.09); c+=vec3(1.,.8,.55)*uK*.5*smoothstep(.975,.99,hgt)*step(.72,h(vec2(id,33.))); } else c+=vec3(1.,.12,.06)*uK*.0; o=vec4(c,1.); }`}),n=330,s=new Ls(e,t,n),r=new Pt,o=new hn,a=[],l=0;for(;l<n;){let c=jo[Math.floor(It()*jo.length)],h=Math.pow(It(),1.4)*c[2]*.55,p=It()*6.283,d=c[0]+Math.cos(p)*h,f=c[1]+Math.sin(p)*h;if(Math.abs(d)<470){It()<.02&&l++;continue}let g=1-h/(c[2]*.55),S=22+It()*46+Math.pow(g,2.2)*It()*170,m=18+It()*26;o.setFromAxisAngle(new N(0,1,0),.35+c[0]*2e-4),r.compose(new N(d,0,f),o,new N(m,S,16+It()*24)),s.setMatrixAt(l++,r),S>95&&a.push([d,S+3,f,"#ff3a28",2.4,9])}return s.frustumCulled=!1,{o:s,tips:a}}function Up(){let i=new Tt,e=new Yt({glslVersion:bn,transparent:!0,depthWrite:!1,depthTest:!1,side:Jt,uniforms:{uTime:{value:0},uK:{value:0},uCol:{value:new N},uNz:{value:null},uDepth:{value:null}},vertexShader:"out vec2 v; out float dd; uniform float uTime; void main(){ v=uv; float L=uv.x*uv.x*620.; vec4 a=modelMatrix*vec4(0.,0.,L,1.), b=modelMatrix*vec4(0.,0.,L+1.,1.); vec3 dir=normalize(b.xyz-a.xyz), e=normalize(cameraPosition-a.xyz); vec3 s=normalize(cross(dir,e)); float w=.35+pow(uv.x,.9)*8.5; a.xyz+=s*(uv.y-.5)*2.*w; a.y-=uv.x*uv.x*10.; dd=length(cameraPosition-a.xyz); gl_Position=projectionMatrix*viewMatrix*a; }",fragmentShader:"in vec2 v; in float dd; out vec4 o; uniform float uTime,uK; uniform vec3 uCol; uniform sampler2D uNz,uDepth; uniform vec2 uR; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float x=v.x*v.x*620., y=abs(v.y-.5)*2.; float n=texture(uNz,vec2(x*.004-uTime*.02,v.y*.35)).r*.7+texture(uNz,vec2(x*.021-uTime*.09,v.y*.9)).r*.45; float a=smoothstep(1.,.05,y+(n-.5)*.75)*smoothstep(.02,.14,v.x)*pow(1.-v.x,1.3)*.36; a*=smoothstep(8.,46.,dd)*uK; o=vec4(uCol,a); }"});for(let t of[1,-1]){let n=new nn(1,1,90,1);n.translate(.5,.5,0);let s=new Ge(n,e);s.frustumCulled=!1,s.renderOrder=6,s.position.set(5.75*t,-2.28,3),i.add(s)}return{G:i,m:e}}function Op(){let i=new Tt,e={uTime:{value:0},uDepth:{value:null},uSuck:{value:0},uJet:{value:0},uWave:{value:0},uH:{value:900}},t="uniform sampler2D uDepth; bool hid(){ return gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r; }",n={glslVersion:bn,transparent:!0,depthWrite:!1,depthTest:!1,blending:Gs,uniforms:e},s=900,r=[],o=[];for(let m=0;m<s;m++)r.push(0,0,0),o.push(It(),It(),It(),It());let a=new Ot;a.setAttribute("position",new rt(r,3)),a.setAttribute("seed",new rt(o,4));let l=new $i(a,new Yt({...n,vertexShader:"in vec4 seed; uniform float uTime,uSuck,uH; out float k; void main(){ float t=fract(uTime*(.55+seed.x*.5)+seed.y*9.); float e=t*t; float r=mix(1.6+seed.z*5.2,.25+seed.z*.6,pow(e,.55)); float an=seed.w*6.283+e*7.+uTime*.6; vec3 P=vec3(cos(an)*r,sin(an)*r,mix(-7.5-seed.x*4.,.5,e)); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp((.035+seed.x*.05)*uH*projectionMatrix[1][1]/max(-m.z,.5),1.5,26.); k=smoothstep(0.,.25,t)*smoothstep(1.,.9,t)*uSuck*(.4+seed.z); }",fragmentShader:`in float k; out vec4 o; ${t} void main(){ if(hid()) discard; float r=length(gl_PointCoord-.5)*2.; o=vec4(vec3(1.,.62,.2)*k*3.2*exp(-r*r*5.)*smoothstep(1.,.7,r),1.); }`})),c=new kt(1,1,1,40,60,!0);c.rotateX(Math.PI/2),c.translate(0,0,.5);let h=(m,v,_,E,y)=>new Ge(c,new Yt({...n,side:Jt,vertexShader:`out vec3 q,n,e; uniform float uJet,uTime; void main(){ float t=position.z; float w=mix(${m.toFixed(2)},${v.toFixed(2)},pow(t,.8))*(1.+.05*sin(t*40.-uTime*50.)*t); vec3 P=vec3(position.xy*w,3.4+t*${_.toFixed(1)}*uJet); q=vec3(position.xy,t); vec4 m=modelViewMatrix*vec4(P,1.); e=-m.xyz; n=normalMatrix*vec3(position.xy,0.); gl_Position=projectionMatrix*m; }`,fragmentShader:`in vec3 q,n,e; out vec4 o; uniform float uJet,uTime; ${t} void main(){ if(hid()) discard; float f=pow(abs(dot(normalize(n),normalize(e))),${y.toFixed(1)}); float d=.62+.55*pow(.5+.5*cos(q.z*44.-uTime*3.),4.)*exp(-q.z*3.); float fl=.85+.15*sin(uTime*71.+q.z*30.); o=vec4(${E}*f*d*fl*pow(1.-q.z,1.6)*uJet*1.75,1.); }`})),p=h(.74,2.1,19,"mix(vec3(1.6,.80,.26),vec3(1.4,.34,.06),q.z)",1.6),d=h(.4,.75,11,"mix(vec3(1.5,1.9,3.2),vec3(.7,.75,1.6),q.z)",1.2),f=(m,v,_,E)=>{let y=new nn(2,2);y.rotateX(m);let A=new Ge(y,new Yt({...n,side:Jt,vertexShader:`out vec2 v; uniform float uWave; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*${_.toFixed(1)},1.); }`,fragmentShader:`in vec2 v; out vec4 o; uniform float uWave,uTime; ${t} void main(){ if(uWave<=0.||hid()) discard; float r=length(v), a=atan(v.y,v.x), R=uWave*.97, d=r-R; float w=mix(.012,.05,uWave), e=exp(-d*d/(w*w)); float tail=smoothstep(R-.34,R,r)*step(r,R)*.05; o=vec4(${E}*(e*2.1+tail)*pow(1.-uWave,1.25)*smoothstep(1.,.9,r),1.); }`}));return A.position.y=v,A},g=f(0,0,30,"vec3(1.,.72,.38)"),S=f(-Math.PI/2,-1.75,60,"vec3(.62,.74,1.)*.7");for(let m of[l,p,d,g,S])m.frustumCulled=!1,i.add(m);return{G:i,U:e,wave2:S}}function Bp(i=420){let e=[],t=[];for(let r=0;r<i;r++)e.push(r%2?5.75:-5.75,.35+It()*1.2,-5.6),t.push(It(),It()*2-1,It(),r%2?1:-1);let n=new Ot;n.setAttribute("position",new rt(e,3)),n.setAttribute("seed",new rt(t,4));let s=new $i(n,new Yt({glslVersion:bn,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uH:{value:900},uV:{value:0},uCol:{value:new N}},vertexShader:"in vec4 seed; uniform float uTime,uH,uV; out float a; void main(){ float t=fract(uTime*(.8+seed.x*.5)+seed.x*7.); vec3 P=position; P.x+=seed.w*t*(2.+seed.z*9.)+seed.y*t*2.; P.y+=t*(1.-t*.6)*(1.5+seed.z*4.6); P.z-=(1.-(1.-t)*(1.-t))*(9.+seed.z*13.); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=min((.5+t*4.2)*uH*projectionMatrix[1][1]*.5/max(-m.z,.5),uH*.34); a=smoothstep(0.,.08,t)*(1.-t)*(1.-t)*.24*uV; }",fragmentShader:"in float a; out vec4 o; uniform vec3 uCol; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(uCol,a*smoothstep(1.,.1,r)); }"}));return s.frustumCulled=!1,s.renderOrder=5,s.visible=!1,s}function zp(){let i=new Ot,e=900;i.setAttribute("position",new Wn(new Float32Array(e*3),3).setUsage(dc)),i.setAttribute("k",new Wn(new Float32Array(e),1).setUsage(dc));let t={uDepth:{value:null},uI:{value:0},uP:{value:1}},n=new Ge(i,new Yt({glslVersion:bn,side:Jt,transparent:!0,depthWrite:!1,depthTest:!1,blending:Gs,uniforms:t,vertexShader:"in float k; out float q; void main(){ q=k; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"in float q; out vec4 o; uniform sampler2D uDepth; uniform float uI,uP; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float b=fract(q)*1.02, y=floor(q)/100.; if(y>uP) discard; o=vec4(vec3(.72,.84,1.3)*uI*b*17.,1.); }"}));return n.frustumCulled=!1,n.visible=!1,{o:n,U:t,strike:(r,o,a)=>{let l=[],c=[],h=new N,p=new N,d=new N,f=new N,g=(_,E,y,A,M,u,x,R)=>{let T=[];for(let I=0;I<=y;I++){let F=I/y,L=_.clone().lerp(E,F),O=Math.sin(F*Math.PI)*.7+.3;I&&I<y&&(L.x+=(Math.random()-.5)*A*O,L.z+=(Math.random()-.5)*A*O,L.y+=(Math.random()-.5)*A*.3),T.push(L)}for(let I=0;I<y;I++){let F=T[I],L=T[I+1];p.subVectors(L,F),f.subVectors(a,F),d.crossVectors(p,f).normalize().multiplyScalar(M*(1-I/y*.45));let O=Math.round(S(x,R,I/y)*100)+u;for(let H of[F.clone().add(d),F.clone().sub(d),L.clone().add(d),F.clone().sub(d),L.clone().sub(d),L.clone().add(d)])l.push(H.x,H.y,H.z),c.push(O);if(u>.9&&Math.random()<.3){let H=_.distanceTo(E)*(.12+Math.random()*.22),K=L.clone().add(new N((Math.random()-.5)*H*1.5,-H*(.5+Math.random()*.5),(Math.random()-.5)*H));g(L,K,5,A*.5,M*.45,.38,S(x,R,I/y),Math.min(1,S(x,R,I/y)+.25))}}},S=(_,E,y)=>_+(E-_)*y,m=r.distanceTo(a);g(r,o,16,r.distanceTo(o)*.17,m*.0016,.98,0,1);let v=Math.min(e,c.length);i.attributes.position.array.set(l.slice(0,v*3)),i.attributes.k.array.set(c.slice(0,v)),i.attributes.position.needsUpdate=i.attributes.k.needsUpdate=!0,i.setDrawRange(0,v-v%3)}}}var Cc=i=>new URL(i,import.meta.url).href,sn=i=>document.querySelector(i),yn=document.documentElement,Ys=new URLSearchParams(location.search),At=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),be=(i,e,t)=>{let n=At((t-i)/(e-i));return n*n*(3-2*n)},Dt=(i,e,t)=>i+(e-i)*t;function Wp(i){let e=i.length,t=i[0].length-1,n=(r,o)=>(i[r+1][o]-i[r][o])/(i[r+1][0]-i[r][0]),s=i.map((r,o)=>Array.from({length:t},(a,l)=>{let c=l+1;if(!o||o===e-1)return 0;let h=n(o-1,c),p=n(o,c);return h*p<=0?0:2*h*p/(h+p)}));return r=>{if(r<=i[0][0])return i[0].slice(1);if(r>=i[e-1][0])return i[e-1].slice(1);let o=0;for(;r>i[o+1][0];)o++;let a=i[o+1][0]-i[o][0],l=(r-i[o][0])/a,c=l*l,h=c*l;return Array.from({length:t},(p,d)=>(2*h-3*c+1)*i[o][d+1]+(h-2*c+l)*a*s[o][d]+(3*c-2*h)*i[o+1][d+1]+(h-c)*a*s[o+1][d])}}var kn=4.15,Hp=Wp([[0,0,kn,0,0],[.07,6,kn,0,0],[.12,170,kn,0,0],[.17,820,kn,0,0],[.183,1040,kn,1.2,0],[.197,1290,kn+.15,7,0],[.205,1440,kn+3,9.5,0],[.222,1790,44,12,0],[.26,2600,205,13,-3],[.3,3500,420,11,-7],[.345,4700,800,8,-3],[.39,6e3,1e3,2,0],[.66,9600,1040,1,0],[.74,11e3,1030,.5,5],[.8,12100,900,-2.5,2],[.855,13300,520,-2.5,0],[.9,14500,190,1,0],[.935,15450,38,2.6,0],[.952,15960,kn+1,4.2,0],[.965,16330,kn,0,0],[.985,16720,kn,0,0],[1,16790,kn,0,0]]),Fy=Wp([[0,-15.5,-2.3,-36,0,.4,-4,33,.19,-.03],[.06,-19,-2.5,-31,0,.4,-4,33,.17,-.03],[.12,-31,-2.6,-14,0,.8,-1,36,.04,0],[.165,-37,-2.7,7,0,1.2,-3,38,.03,-.13],[.21,-19,-4,33,0,1.5,-4,42,.06,.02],[.26,-14,-1,44,0,3,-14,44,.12,0],[.31,-17,4,40,0,1.5,-8,40,.14,0],[.35,6,9,46,0,1,-8,40,.1,0],[.4,56,20,96,0,0,0,40,-.27,-.25],[.6,86,20,82,0,0,0,38,-.28,-.25],[.672,78,18,88,0,0,0,38,-.12,-.12],[.7,40,13,82,0,.3,-3,38,.02,-.06],[.735,-22,6,56,0,.6,-3,37,.14,-.08],[.765,-31,3,41,0,.6,-2,36,.16,-.09],[.815,-10,15,46,0,-2,-14,44,.16,.1],[.86,7,13,50,0,-6,-34,48,.16,.1],[.905,7,6.5,47,0,-.5,-30,46,.06,-.04],[.945,-15,-.6,36,0,0,-8,42,.06,-.03],[.97,-21,-2.2,33,0,1.6,-10,42,.14,-.08],[1,-15,-2.3,42,0,8.2,-30,46,.25,-.02]]),Uy=[[.385,.485],[.475,.575],[.565,.665]],_s=.672,ys=.5,kr=.7,Oi=.07,kp=_s/(ys-Oi/2),Gp=(1-_s)/(1-kr-Oi/2),Th=i=>i<ys-Oi?i*kp:i<ys?_s-kp*(ys-i)**2/(2*Oi):i<kr?_s:i<kr+Oi?_s+Gp*(i-kr)**2/(2*Oi):1-(1-i)*Gp,Vp=i=>At((i-ys+Oi*.55)/(kr-ys+Oi*1.1)),wh=i=>{let e=0,t=1;for(let n=0;n<40;n++){let s=(e+t)/2;Th(s)<i?e=s:t=s}return i>_s?t:e},Oy=matchMedia("(prefers-reduced-motion: reduce)").matches,Si=matchMedia("(pointer: coarse)").matches,Hn=sn("#world"),ea=null;try{ea=Hn.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{}var By=ea&&ea.getExtension("EXT_color_buffer_float")&&!Ys.has("flat");!By||Oy?yn.classList.add("flat"):zy().catch(i=>{console.error(i),yn.classList.remove("gl"),yn.classList.add("flat")});async function zy(){yn.classList.add("gl");let i=sn("#load"),e=sn("#loadbar"),t=0,n=()=>{e.style.transform=`scaleX(${++t/10})`},s=new Po,r=(P,W)=>s.loadAsync(Cc(P)).then(X=>(W&&(X.colorSpace=tn),X.anisotropy=8,n(),X)),o=Promise.race([Promise.all([document.fonts.load('500 40px "Bodoni Moda"'),document.fonts.load('400 40px "Bodoni Moda"')]),new Promise(P=>setTimeout(P,2500))]),[a,l,c,h,p,d,f,g,S]=await Promise.all([new Promise((P,W)=>{let X=new Image;X.onload=()=>{n(),P(X)},X.onerror=W,X.src=Cc("noise.webp")}),r("frost.webp"),r("../cruise.webp",1),r("../hero-dawn.webp",1),r("../hero-day.webp",1),r("../hero-dusk.webp",1),r("../hero-night.webp",1),r("../log-panel.webp",1),r("laptop.webp",1),o]);l.wrapS=l.wrapT=ri;let m=new xc({canvas:Hn,context:ea,antialias:!1});m.autoClear=!1,m.info.autoReset=!1,m.shadowMap.enabled=!0,m.shadowMap.type=Hs,m.outputColorSpace=Ps;let v=(()=>{let P=document.createElement("canvas");P.width=2048,P.height=1024;let W=P.getContext("2d",{willReadFrequently:!0});W.drawImage(a,0,0);let X=W.getImageData(0,0,2048,1024).data,Te=new Uint8Array(128**3),re=0;for(let He=0;He<128;He++)for(let vt=0;vt<128;vt++){let Ft=(((He>>4)*128+vt)*2048+(He&15)*128)*4;for(let Wt=0;Wt<128;Wt++,Ft+=4)Te[re++]=X[Ft]}let ye=new Mr(Te,128,128,128);ye.format=Dr,ye.type=Nn,ye.minFilter=ye.magFilter=pn,ye.wrapS=ye.wrapT=ye.wrapR=ri,ye.unpackAlignment=1,ye.needsUpdate=!0;let Be=new Uint8Array(256*256*4);for(let He=0;He<256;He++)for(let vt=0;vt<256;vt++){let Ft=Te[(He>>1)*128+(vt>>1)],Wt=(He*256+vt)*4;Be[Wt]=Be[Wt+1]=Be[Wt+2]=At((Ft-60)*1.7,0,255),Be[Wt+3]=255}let Ne=new Is(Be,256,256);return Ne.wrapS=Ne.wrapT=ri,Ne.minFilter=_i,Ne.magFilter=pn,Ne.generateMipmaps=!0,Ne.anisotropy=8,Ne.needsUpdate=!0,{t:ye,t2:Ne}})(),_=()=>new N,E=()=>new Pt,y={uBand:{value:_()},uZen:{value:_()},uMid:{value:_()},uHor:{value:_()},uSunC:{value:_()},uSun:{value:_()},uStars:{value:0},uSunI:{value:1},uAmb:{value:1},uCam:{value:_()},uInvP:{value:E()},uCamW:{value:E()},uNear:{value:.4},uFar:{value:26e3},uBelow:{value:_()},uTime:{value:0}},A={value:1},M=new as,u=new wn(36,1,.4,26e3);M.add(u);let x=Eh({...y,uFull:{value:1},uHill:A,uNz:{value:v.t2}});M.add(x);let R=new as,T=Eh({...y,uFull:{value:0},uHill:{value:0},uNz:{value:v.t2}});R.add(T);let I={...y,uGo:{value:0},uRB:{value:Ac},uReflA:{value:1},uLand:{value:0},uRefl:{value:null},uNoise2:{value:v.t2},uCityG:{value:0},uTime2:y.uTime,uRip:{value:Array.from({length:6},()=>new N(0,0,-99))},uRoll:{value:0},uHigh:{value:0},uCityZ:{value:0},uCC:{value:jo.map(P=>new N(...P))},uReflM:{value:E()}},F=Rp(I);M.add(F);let L=vp(),O=new Tt;O.add(L.G),M.add(O),n();let H={uBand:y.uBand,uZen:y.uZen,uMid:y.uMid,uHor:y.uHor,uSunC:y.uSunC,uSun:y.uSun,uStars:y.uStars,uSunI:y.uSunI,uAmbT:y.uAmb,uShipI:{value:E()},uRT:{value:1},uB:{value:330},uT:{value:760},uCov:{value:.5},uSig:{value:.02},uLO:{value:["#143a6b","#2468b4","#f3a93a"].map(P=>new ct(P))},uLA:{value:["#143a6b","#2468b4","#f3a93a"].map(P=>new ct(P))},uLB:{value:["#143a6b","#2468b4","#f3a93a"].map(P=>new ct(P))},uLF:{value:-40},uLG:{value:0},uCab:{value:99},uFrame:{value:0},uLowG:{value:1},uFlex:{value:0},uHits:{value:Array.from({length:8},()=>new Ut(0,0,0,0))},uOff:{value:new fe},uN:{value:v.t}};{let P=new Set;L.G.traverse(W=>{let X=W.material;!X||P.has(X)||!X.isMeshStandardMaterial||X.transparent||(P.add(X),X.metalness>.95?Sh(X,H,.72):X.isMeshPhysicalMaterial&&Sh(X,H,.045))})}L.frameM.uniforms.uHits.value=H.uHits.value,L.touchable.forEach(P=>{P.material=new Ln({side:Jt})});let K=Tp(S);M.add(K.G,K.lamps);let V=new Rr(16777215,1);V.castShadow=!0,V.shadow.mapSize.set(2048,2048),Object.assign(V.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:120}),V.shadow.bias=-4e-4,V.shadow.normalBias=.05,M.add(V,V.target);let ie=new Rr(9416959,0);M.add(ie,ie.target);let Q=L.LT.map(P=>[P[0],P[1],P[2],P[3],[.5,.7,.6,.62][P[4]],[14,60,34,60][P[4]],P[4]]),k=Qo(Q,Hr("",{},"float k=info.y,t=fract(uTime*.82); if(k>.5&&k<1.5) G*=(step(t,.05)+step(abs(t-.16),.025)); else if(k>1.5&&k<2.5) G*=smoothstep(.12,.0,abs(fract(uTime*.82+.5)-.5)); else if(k>2.5) G*=uGain>0.?uBeam:0.;"));k.material.uniforms.uBeam={value:1},k.material.uniforms.uFlex=H.uFlex,k.material.vertexShader=k.material.vertexShader.replace("vec4 m=viewMatrix","{ float fx=max(abs(P.x)-2.,0.)/15.; P.y+=uFlex*fx*fx; } vec4 m=viewMatrix").replace("uniform float uH","uniform float uFlex; uniform float uH"),k.material.vertexShader=k.material.vertexShader.replace("uniform float uH","uniform float uBeam; uniform float uH"),L.G.add(k);let J=Qo(Ip(),Hr("uniform float uRoll;"+Cp,{uRoll:{value:0},uFront:{value:-1e6}},"if(info.y>1.) P.z+=mod(uRoll,info.y); "+Pp));M.add(J);let $=Fp(y),he=Qo($.tips,Hr("",{},"G*=smoothstep(.35,.1,abs(fract(uTime*.45+P.x*.01)-.5));"));M.add($.o,he);let G=Up();G.m.uniforms.uNz.value=v.t2;let ee=new as;ee.add(G.G);let ce=Op();ee.add(ce.G),ce.G.visible=!1;let we=zp();ee.add(we.o);let me=Bp(Si?200:420);M.add(me);let le=new ji("#ffb35a",0,26,1.5);M.add(le);let Je=Np();M.add(Je.G);let Me=Dp(Si?220:420);M.add(Me);let We=0,pt=0,ne=0,de={uMorph:{value:0},uBurst:{value:0},uMS:{value:40},uMP:{value:_()},uPtr:{value:_()}},_e=Lp(Si?18e3:34e3,de);M.add(_e);let Ue=null,Se=(()=>{let P=document.createElement("video");P.src=Cc("../cruise.mp4"),P.muted=P.loop=P.playsInline=!0,P.preload="auto";let W=new go(P);return W.colorSpace=tn,W.generateMipmaps=!0,W.minFilter=_i,P.addEventListener("canplay",()=>{Ue=P},{once:!0}),W})(),et=[Rc({w:5,h:2.8125,r:.62,tex:c,frost:l}),Rc({w:5,h:2.6,r:.62,tex:h,tex2:p,frost:l}),Rc({w:2.55,h:3.9,r:.95,tex:g,frost:l,crop:[0,.145,1,.855]})],$e=[h,p,d,f];et.forEach(P=>{u.add(P.G),P.G.visible=!1});let Xe=ei,Ve=new Ge(new nn(2,2)),Ke=new as,U=new zs(-1,1,1,-1,0,1);Ve.frustumCulled=!1,Ke.add(Ve);let ht=(P,W,X={})=>new Yt({glslVersion:bn,vertexShader:_p,fragmentShader:P,uniforms:W,depthTest:!1,depthWrite:!1,defines:X}),it=(P,W)=>{Ve.material=P,m.setRenderTarget(W),m.render(Ke,U)},gt=(P,W,X={})=>new zn(Math.max(2,P|0),Math.max(2,W|0),{type:Xe,depthBuffer:!1,...X}),ge=ht(yp,{...y,uN:{value:v.t},uDepth:{value:null},uB:{value:330},uT:{value:760},uCov:{value:.6},uSig:{value:.03},uFrame:{value:0},uCity:{value:0},uOff:{value:new fe},uPlane:{value:_()},uSteps:{value:64},uFl:{value:new Ut(0,0,0,0)},uRes:{value:new fe}}),Gt=ht(Mp,{...y,uCur:{value:null},uDist:{value:null},uHist:{value:null},uPrevVP:{value:E()},uDOff:{value:new fe},uRes:{value:new fe},uKeep:{value:.9}}),tt=ht(Sp,{...y,uScene:{value:null},uDepth:{value:null},uCloud:{value:null},uCRes:{value:new fe},uFog:{value:1e-4}}),st=ht("precision highp float; in vec2 v; out vec4 o; uniform sampler2D uT0; void main(){ o=texture(uT0,v); }",{uT0:{value:null}});st.transparent=!0,st.blending=Tl,st.blendSrc=Al,st.blendDst=Fo;let C=new hn,b=new hn,q=new Xn,pe=new Xn,ae=_(),Ae=E(),Le=new ct(1,1,1),se=ht(bp,{uT0:{value:null},uE:{value:new fe},uFirst:{value:0}}),oe=ht(Ep,{uT0:{value:null},uT1:{value:null},uE:{value:new fe},uMix:{value:.85}}),Re=ht(wp,{uT0:{value:null},uBloom:{value:null},uExp:{value:1},uTime:{value:0},uRush:{value:0},uIn:{value:0},uAir:{value:new Ut(0,0,0,0)},uAirC:{value:_()},uNz:{value:v.t2},uShade:{value:_()},uRays:{value:_()},uRayC:{value:_()},uRes:{value:new fe}}),qe=[[1.75,.5,72,4],[1.35,.42,64,4],[1,.36,54,4],[.85,.3,44,2],[.7,.25,34,0]],D=Ys.has("q")?+Ys.get("q"):Si?2:(navigator.hardwareConcurrency||4)>=8?0:1,B=null,ve=0,Ee=0,De=1;function Pe(P,W){let[X,Te,re,ye]=qe[D],Be=typeof P=="number";ve=Be?P:Hn.clientWidth,Ee=Be?W:Hn.clientHeight,De=Be?1:Math.min(devicePixelRatio||1,X)*(ve*Ee>26e5&&D?.85:1);let Ne=Math.round(ve*De),He=Math.round(Ee*De);if(m.setPixelRatio(1),m.setSize(Ne,He,!1),B){for(let on of[B.s,B.c,B.h0,B.h1,B.m,B.rf,B.rc,...B.d,...B.u])on.dispose();B.s.depthTexture?.dispose(),B.rf.depthTexture?.dispose()}let vt=gt(Ne,He,{depthBuffer:!0,samples:ye});vt.depthTexture=new ai(Ne,He,Fn),vt.depthTexture.minFilter=vt.depthTexture.magFilter=Zt;let Ft=Math.round(Ne*Te),Wt=Math.round(He*Te),En=gt(Ne*.5,He*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:_i});B={w:Ne,h:He,cw:Ft,ch:Wt,s:vt,c:gt(Ft,Wt,{count:2}),h0:gt(Ft,Wt),h1:gt(Ft,Wt),m:gt(Ne,He),rf:En,rc:gt(Ne*.25,He*.25,{count:2}),d:[],u:[],fresh:!0};for(let on=1;on<=6;on++)B.d.push(gt(Ne>>on,He>>on)),on<6&&B.u.push(gt(Ne>>on,He>>on));En.depthTexture=new ai(En.width,En.height,Fn),En.depthTexture.minFilter=En.depthTexture.magFilter=Zt,B.steps=re,H.uRT.value=D<3?1:0,ge.uniforms.uRes.value.set(Ft,Wt),Gt.uniforms.uRes.value.set(Ft,Wt),tt.uniforms.uCRes.value.set(Ft,Wt),I.uRefl.value=En.texture;for(let on of[k,J,_e,Me,Je.P,he,me])on.material.uniforms.uH.value=He;u.aspect=Ne/He}Pe();let ut=0,xe=innerWidth;addEventListener("resize",()=>{dt?.busy||Si&&innerWidth===xe||(xe=innerWidth,clearTimeout(ut),ut=setTimeout(Pe,120))});let _t=new Ur(m),je=null,Oe=-9,at=new wn,Bt=new fp({autoRaf:!1,lerp:.085,wheelMultiplier:.9});Bt.stop();let Gn=sn("main"),ta=sn("header"),Ms=()=>Math.max(1,Gn.offsetHeight-innerHeight),Gr=()=>At(scrollY/Ms()),Vr=(P,W)=>{Bt.start(),Bt.scrollTo(P*Ms(),{duration:W??At(Math.abs(P-Gr())*17,1.6,8),easing:X=>X<.5?4*X*X*X:1-Math.pow(-2*X+2,3)/2})},Wr=[...document.querySelectorAll("main > section")].map(P=>{let[W,X]=P.dataset.at.split(",").map(Number);return{el:P,a:W,b:X,cab:"cabin"in P.dataset,on:null}}),li=P=>P.dataset.s?+P.dataset.s:wh(+P.dataset.p),ts=[...document.querySelectorAll("#plan button")];ts.forEach(P=>P.addEventListener("click",()=>Vr(li(P)))),ts.forEach(P=>{let W=li(P);W>0&&W<1&&(P.parentNode.style.left=W*100+"%")}),sn("#takeoff").addEventListener("click",()=>Vr(wh(.44),11));let na=sn("#alt"),ia=sn("#planfill"),Lt={x:0,y:0,sx:0,sy:0,on:0,px:0},$t=new No;addEventListener("pointermove",P=>{Lt.x=P.clientX/innerWidth*2-1,Lt.y=1-P.clientY/innerHeight*2,Lt.on=1},{passive:!0}),addEventListener("pointerdown",P=>{Lt.x=P.clientX/innerWidth*2-1,Lt.y=1-P.clientY/innerHeight*2,Lt.on=1,P.pointerType==="touch"&&setTimeout(()=>{Lt.on=0},500)},{passive:!0}),document.addEventListener("pointerleave",()=>{Lt.on=0});let en=Gr(),Fe=Th(en),Kt=Vp(en),dt=null,Bi=-99,Xt=99,sa=1,ns=0,bi=0,w=0,z=new fe,j=E(),Y=0,Z=0,ue=0,Ye=0,Ce=-1,Ie=_(),ze=_(),ot=_(),St=H.uHits.value.map(P=>({v:P,age:9})),Qe=I.uRip.value,yt=_(),jt=_(),bt=_(),zt=null,mn=0,Ze=0,cn=null,Nt=-9,Ei=null,Mn=(P,W,X)=>{let Te=St[mn++%8];Te.v.set(P,W,X,Te.v.w*.4),Te.age=0},zi=[["#143a6b","#2468b4","#f3a93a"],["#b23a1e","#e8702c","#c5cbd3"],["#0f4a45","#1f8474","#bfe3d5"]],On=0,An=9,Mt=9,qt=9,Rn=!1,Vt=ge.uniforms.uFl.value,un=[0,.085,.2,.52],Bn=null,Xr=0;function Ah(){if(!(An<1.7)){for(let P=0;P<3;P++)H.uLA.value[P].copy(H.uLB.value[P]);On=(On+1)%zi.length,zi[On].forEach((P,W)=>H.uLB.value[W].set(P)),An=0,Bn?.("paint")}}function Rh(P){if(Mt<.9)return;let W=u.position.y,X=ge.uniforms.uB.value,Te=ge.uniforms.uT.value,re=W<X?(X+90-W)/Math.max(P.y,.05):W>Te?(Te-70-W)/Math.min(P.y,-.03):900;re=At(Math.abs(re),420,3600);let ye=u.position.clone().addScaledVector(P,re);ye.y=At(ye.y,X+50,Te-60),Vt.set(ye.x,ye.y,ye.z,0),Mt=0,Rn=W<X,Rn&&we.strike(ye,new N(ye.x+(Math.random()-.5)*re*.22,0,ye.z+(Math.random()-.5)*120),u.position),Bn?.("thunder",re)}function Xp(P){An+=P;{let X=At(An/1.6),Te=Dt(20.5,-21,X*X*(3-2*X));H.uLF.value=An>1.7?-40:Te,H.uLG.value=An>1.7?0:1-be(1.35,1.65,An),(Te<15||An>1.7)&&L.marks.forEach(re=>{re.color.set(zi[On][2]),re.emissive.set(zi[On][2])})}Mt+=P;let W=0;Mt<1.6&&un.forEach((X,Te)=>{Mt>X&&(W+=[1,.55,.9,.35][Te]*Math.exp(-(Mt-X)*[16,20,9,5][Te]))}),Vt.w=W*(3.2+3.4*Math.max(0,y.uSunI.value-.9)),we.o.visible=Rn&&W>.015,we.U.uI.value=W,we.U.uP.value=At(Mt/.05),Xr=W*(Rn?.55:.3),qt+=P,de.uBurst.value=qt<3.6?qt<.55?1-Math.pow(1-qt/.55,3):1-be(1.1,3.5,qt):0}let qp=P=>{if(de.uMorph.value<.97)return!1;let W=(-150-u.position.z)/P.z,X=u.position.x+P.x*W-de.uMP.value.x,Te=u.position.y+P.y*W-de.uMP.value.y;return W>0&&Math.hypot(X,Te)<de.uMS.value*.5},Yp=()=>{O.updateMatrixWorld(!0);let P=$t.intersectObjects([...L.engines.map(X=>X.feel),...L.touchable],!1)[0];if(P)return P.object.userData.engine!==void 0?["engine",P.object.userData.engine]:P.object===L.touchable[5]?["tail"]:["hull"];let W=$t.ray.direction;return qp(W)?["mark"]:W.y>.012||u.position.y>700&&W.y<-.03?["sky"]:["ground"]},nt={on:!1,i:0,t:0,k:0,shake:0,over:-1,glow:0,n:0,quit:!1},Zp=P=>1+(1.9+1)*Math.pow(P-1,3)+1.9*Math.pow(P-1,2),qr=sn("#enginetip");L.engines.forEach(P=>P.doors.forEach(W=>{W.children[1].visible=!1}));function Ch(P){nt.on||K.G.visible||(Object.assign(nt,{on:!0,i:P,t:0,n:0,quit:!1,s0:en}),yn.classList.add("show"),zt?.())}function Jp(P){let W=L.engines[nt.i];if(nt.glow+=((nt.over>=0?1:0)-nt.glow)*(1-Math.exp(-P*7)),nt.over>=0&&(L.fans[nt.over].rotation.z+=P*16*nt.glow),!nt.on){nt.k=0,nt.shake=0,ce.G.visible&&(ce.G.visible=!1,le.intensity=0);return}!nt.quit&&Math.abs(en-nt.s0)>.006&&(nt.quit=!0,yn.classList.remove("show")),nt.t+=P*(nt.quit?nt.t<3.4?6:2:1);let X=nt.t,Te=At(X<3.35?Zp(At((X-.75)/1.15)):1-Math.pow(At((X-3.35)/.5),3),0,1.2),re=be(0,1.6,X)*(1-be(5.1,6.2,X)),ye=At((X-3.92)/1.35);nt.k=be(.05,1.15,X)*(1-be(4.75,6.1,X)),nt.quit&&(nt.k*=At(1-(Math.abs(en-nt.s0)-.006)*45)),nt.shake=re*.16*(Te>.5?.6:1)+(X>3.92?1.5*Math.exp(-(X-3.92)*2.6):0),W.lip.position.z=W.inlet.position.z=-1.75*Te,W.F.position.z=.72-.95*Te,W.bm.visible=Te<.03,W.doors.forEach(He=>{He.rotation.z=He.userData.s*1.28*Te,He.children[1].visible=Te>.01}),ce.wave2.visible=O.position.y<14,W.cowl.position.z=1.75*Te,W.cone.position.z=2.1*Te,W.core.visible=Te>.004,W.stages.forEach(He=>{He.position.z=He.userData.z+He.userData.to*Te,He.rotation.z+=P*He.userData.spin*(4+re*15)}),L.fans[nt.i].rotation.z+=P*re*24;let Be=1+.22*Math.sin(X*19)+.12*Math.sin(X*43);W.hot.color.setRGB(3.4*Be*re+.3,1.35*Be*re+.1,.32*Be*re),ce.G.visible=!0,O.updateMatrixWorld(!0),ce.G.position.copy(L.G.localToWorld(ze.copy(W.E.position))),ce.G.quaternion.copy(O.quaternion);let Ne=ce.U;if(Ne.uTime.value=ue,Ne.uSuck.value=re*(1-be(3.7,3.95,X)),Ne.uJet.value=be(3.9,4.05,X)*(1-be(4.7,5.9,X)),Ne.uWave.value=ye>0&&ye<1?1-Math.pow(1-ye,2):0,le.position.copy(L.G.localToWorld(ze.set(W.E.position.x+W.s*.7,W.E.position.y+.1,W.E.position.z+(X<3.9?2.4:5.2)))),le.intensity=Te*re*42*Be+(X>3.92?260*Math.exp(-(X-3.92)*2.2):0),X>3.92&&nt.n<14){let He=Math.floor((X-3.92)/.055);for(;nt.n<He&&nt.n<14;){let vt=nt.n++,Ft=Math.ceil(vt/2)*(vt%2?1:-1)*2.7;Mn(W.s*1.9,.35,-4.5+Ft),vt<4&&Qe[Ze++%6].set(O.position.x+W.s*(4+vt*2.5),-4+vt*4,ue)}}X>6.25&&(nt.on=!1,nt.k=0,yn.classList.remove("show"),W.lip.position.z=W.inlet.position.z=0,W.F.position.z=.72,W.bm.visible=!0,W.core.visible=!1,W.cowl.position.z=W.cone.position.z=0,W.doors.forEach(He=>{He.rotation.z=0,He.children[1].visible=!1}))}addEventListener("click",P=>{if(P.target.closest("a,button,input,label,#after,#laptop")||dt?.moved||($t.setFromCamera(ze.set(P.clientX/innerWidth*2-1,1-P.clientY/innerHeight*2,.5),u),yn.classList.contains("past")||K.G.visible||nt.on))return;let[W,X]=Yp();W==="engine"?Ch(X):W==="tail"?Ah():W==="mark"?qt>3.4&&(qt=0,Bn?.("burst")):W==="sky"&&Ce<0&&Rh($t.ray.direction)});let Yr=!1;function $p(P,W){let X=null,Te=Lt.on&&!K.G.visible&&!(dt&&dt.busy)&&Ce<0&&!nt.on;if(nt.over=-1,Te){$t.setFromCamera(ze.set(Lt.x,Lt.y,.5),u),O.updateMatrixWorld(!0);let Be=$t.intersectObjects([...L.engines.map(He=>He.feel),...L.touchable],!1)[0];Be&&Be.object.userData.engine!==void 0&&(nt.over=Be.object.userData.engine);let Ne=nt.over<0?Be:null;if(nt.over>=0){let He=L.engines[nt.over].E;L.G.localToWorld(ze.set(He.position.x,He.position.y-1.5,He.position.z)).project(u),qr.style.transform=`translate(${((ze.x*.5+.5)*Hn.clientWidth).toFixed(0)}px,${((.5-ze.y*.5)*Hn.clientHeight).toFixed(0)}px)`}else if(Ne)if(X=Ne,L.G.worldToLocal(bt.copy(Ne.point)),!cn||bt.distanceTo(yt)>.85){let He=St[mn++%8];He.v.set(bt.x,bt.y,bt.z,He.age>1.6?0:He.v.w*.5),He.age=0,cn=He,yt.copy(bt),Ei?.()}else cn.age=Math.min(cn.age,.34);else if(W[1]<30&&$t.ray.direction.y<-.002){let He=-$t.ray.origin.y/$t.ray.direction.y;He<170&&(bt.copy($t.ray.origin).addScaledVector($t.ray.direction,He),bt.distanceTo(jt)>1.5+He*.03&&ue-Nt>.09&&(Qe[Ze++%6].set(bt.x,bt.z,ue),jt.copy(bt),Nt=ue))}}X||(cn=null);let re=0;for(let Be of St){Be.age+=P;let Ne=Be.age<.36?1:0;Be.v.w+=(Ne-Be.v.w)*(1-Math.exp(-P*(Ne?11:2.6))),Be.v.w<.002&&(Be.v.w=0),re=Math.max(re,Be.v.w)}L.frames.forEach(Be=>{Be.visible=re>.004}),Hn.style.cursor=nt.over>=0?"pointer":X?"crosshair":"",sn("#photopad").style.cursor=nt.over>=0?"pointer":"",Yr=X&&bt.z>9&&bt.y>2,Yr&&(L.G.localToWorld(ze.set(0,9.3,17)).project(u),qr.style.transform=`translate(${((ze.x*.5+.5)*Hn.clientWidth).toFixed(0)}px,${At((.5-ze.y*.5)*Hn.clientHeight-60,76,innerHeight-90).toFixed(0)}px)`,Hn.style.cursor="pointer");let ye=Yr?"Click to repaint the aircraft":"Click to start the engine";(Yr||nt.over>=0)&&qr.firstChild.textContent!==ye&&(qr.firstChild.textContent=ye),qr.classList.toggle("on",(nt.over>=0||Yr)&&!Si&&!nt.on),L.engines[0].lip.material.emissive&&L.engines.forEach((Be,Ne)=>{Be.lip.material.emissive.set("#ffae42"),Be.lip.material.emissiveIntensity=(Ne===nt.over||nt.on&&Ne===nt.i,0)})}function Zs(P,W){ue+=P;let X=Xt<5?Dt(7,1,be(1.2,4,Xt)):1,Te=Fe;dt?(Fe=dt.p,Kt=0):(en+=(W-en)*(1-Math.exp(-P*7)),Math.abs(W-en)<1e-6&&(en=W),Fe=Th(en),Kt=Vp(en)),bi=Dt(bi,(Fe-Te)/Math.max(P,.001),1-Math.exp(-P*6)),Z=Math.min(1,Z+P/1.6),y.uTime.value=ue;let re=xp(dt?dt.sky:Fe),ye=Hp(Fe),Be=Fy(Fe+.058*be(.3,.8,Kt)*(1-be(_s,.79,Fe))),Ne=At((1.25-u.aspect)/.7);y.uZen.value.set(...re.z),y.uMid.value.set(...re.m),y.uHor.value.set(...re.h),y.uBand.value.set(...re.b),y.uSunC.value.set(...re.s),y.uSunI.value=re.i,y.uStars.value=re.st,y.uAmb.value=re.am;let He=re.e*Math.PI/180,vt=re.a*Math.PI/180;y.uSun.value.set(Math.sin(vt)*Math.cos(He),Math.sin(He),-Math.cos(vt)*Math.cos(He)).normalize();let Ft=ye[0],Wt=be(kn+1,60,ye[1]),En=Wt*(1-be(.9,.95,Fe));O.position.set(Math.sin(ue*.5)*.35*En,ye[1]+Math.sin(ue*.73)*.3*En,0),O.rotation.set(ye[2]*Math.PI/180+Math.sin(ue*.6)*.004*En,0,(ye[3]+Math.sin(ue*.41)*.9*En)*Math.PI/180,"YXZ"),Te<.952&&Fe>=.952&&Fe<.98&&(Bi=ue);let on=ue-Bi,nm=on<3?-.4*Math.exp(-on*2.9)*Math.sin(on*6.2):0,im=-.85*be(.112,.124,Fe)*(1-be(.128,.15,Fe));O.position.y+=nm,O.rotation.x+=(im+(on<3?1.1*Math.exp(-on*2.4)*Math.sin(on*4.6):0))*Math.PI/180;let Vh=[[.229,.247,.877,.895],[.236,.254,.884,.902],[.221,.238,.87,.888]].map(te=>1-be(te[0],te[1],Fe)+be(te[2],te[3],Fe));L.gear.visible=!0;let sm=Math.sin(O.rotation.x);L.legs.forEach((te,lt)=>{let dn=Vh[lt],ki=te.userData;te.visible=dn>.02,te.rotation.x=lt===2?(1-dn)*-1.5:0,te.rotation.z=lt===0?(1-dn)*-1.45:lt===1?(1-dn)*1.45:0;let Cn=O.position.y-kn-ki.at[1]*sm;ki.wheel.position.y=ki.base-At(Cn,-.34,.36)*(dn>.98?1:dn)}),L.doors.forEach(te=>{let lt=Vh[te.k],dn=te.k===2?Math.min(1,lt*4):Math.pow(Math.sin(Math.PI*At(lt,0,1)),.6);te.g.visible=dn>.02,te.g.rotation.z=te.k===2?-te.s*1.45*dn:-te.s*1.35*dn});let oa=dt?0:Math.max(.55*(1-be(.238,.285,Fe)),be(.85,.885,Fe)),Wh=dt?0:be(.9525,.9565,Fe)*(1-be(.978,.987,Fe)),Xh=te=>H.uFlex.value*Math.pow(Math.max(te-2,0)/15,2);L.flaps.forEach(te=>{let lt=te.userData;te.visible=oa>.015,te.rotation.x=oa*.62,te.position.set(te.position.x,lt.y-oa*.2+Xh(lt.x),lt.z+oa*.62)}),L.spoilers.forEach(te=>{te.visible=Wh>.01,te.rotation.x=-Wh*.92,te.position.y=te.userData.y+Xh(te.userData.x)});{let te=me.material.uniforms,lt=be(.955,.959,Fe)*(1-be(.97,.981,Fe));me.visible=lt>.01&&!dt,te.uV.value=lt,te.uTime.value=ue,te.uCol.value.set(...re.h).multiplyScalar(.8).addScaledVector(ze.set(...re.m),.7).addScalar(.09)}L.fans.forEach((te,lt)=>{te.rotation.z+=P*(3+22*be(.08,.16,Fe)*(1-be(.965,1,Fe)*.85))*1});let qh=72*be(.1,.155,Fe)*(1-be(.2,.225,Fe));We+=qh*P;let Oc=ye[1]-kn;ne=Dt(ne,At(qh+At((Ft-pt)/Math.max(P,.004),0,60),0,90),1-Math.exp(-P*7)),pt=Ft,I.uRoll.value=J.material.uniforms.uRoll.value=We,I.uHigh.value=Math.max(0,Oc),L.legs.forEach(te=>{te.userData.wheel.rotation.x-=Math.min(ne/te.userData.r,47)*P});let Bc=ne/72*(1-be(0,.5,Oc));O.position.y+=(Math.sin(ue*43)*.012+Math.sin(ue*27.3)*.01)*Bc,O.rotation.x+=Math.sin(ue*33)*9e-4*Bc,O.rotation.z+=Math.sin(ue*21.7)*.0012*Bc;{let te=Me.material.uniforms;te.uV.value=At(ne/72)*(1-be(.05,1.6,Oc))*(1+1.6*be(.95,.953,Fe)*(1-be(.955,.972,Fe))),te.uTime.value=ue,te.uCol.value.set(...re.h).multiplyScalar(.75).addScaledVector(ze.set(...re.m),.5).addScalar(.06),Me.visible=te.uV.value>.02}if(Jp(P),Xp(P),Xt<5){if(Xt+=P*sa,J.material.uniforms.uFront.value=Dt(1150,-2950,Math.pow(At((Xt-.15)/1.9),1.6)),H.uCab.value=Dt(-20,20,At((Xt-1.5)/1.1)),Xt>2.75&&yn.classList.contains("boot")){yn.classList.remove("boot");let te=Wr.find(lt=>lt.on);te&&Ih(te.el.querySelector("h1,h2"))}Xt>=5&&(J.material.uniforms.uFront.value=-1e6,H.uCab.value=99)}Lt.sx+=(Lt.x*Lt.on-Lt.sx)*(1-Math.exp(-P*3)),Lt.sy+=(Lt.y*Lt.on-Lt.sy)*(1-Math.exp(-P*3));let Yh=1+Ne*.75,Zh=be(.13,.18,Fe)*(1-be(.2,.23,Fe))+be(.945,.953,Fe)*(1-be(.955,.975,Fe)),zc=Xt<5?Math.pow(1-At(Xt/4.7),3):0;ot.set(Be[0]*Yh-zc*3,Be[1]+zc*9.5,Be[2]*Yh-zc*26),ot.applyAxisAngle(Ie.set(0,1,0),-Lt.sx*.07+Math.sin(ue*.13)*.012),ot.y+=Lt.sy*-1.1*(ot.y>0?1:.25);let rm=Math.max(1.05,ye[1]+ot.y);u.position.set(ot.x+Math.sin(ue*31)*.035*Zh,rm+Math.sin(ue*37)*.05*Zh,ot.z),Ie.set(Be[3],ye[1]+Be[4]+Ne*(Be[4]>5?-2:0),Be[5]),u.up.set(0,1,0),u.lookAt(Ie),u.fov=Be[6]+Ne*8;let Hc=Dt(Be[7],0,Ne),kc=Dt(Be[8],Be[8]*.5+.13,Ne);u.setViewOffset(B.w,B.h,-Hc*B.w,kc*B.h,B.w,B.h),u.updateProjectionMatrix(),u.updateMatrixWorld(!0);let aa=Kt>0&&Kt<1;if(ns=0,K.G.visible=aa,K.light(aa?be(.02,.3,Kt)*(1-be(.72,.98,Kt)):0),aa){C.copy(u.quaternion),q.setFromQuaternion(C,"YXZ"),b.setFromEuler(pe.set(0,q.y,0)),K.G.position.copy(u.position).add(ae.set(0,0,7.6).applyQuaternion(b)),K.G.quaternion.copy(b),K.lamps.position.copy(K.G.position),K.lamps.quaternion.copy(b);let te=Vn=>Vn*Vn*Vn*(Vn*(Vn*6-15)+10),lt=te(At(Kt/.42))*(1-te(At((Kt-.7)/.3)));ns=lt;let dn=Ap(40,u.aspect),ki=be(.3,1,lt),Cn=Dt(-7.6,-2.4,be(.08,.56,lt)),bs=be(0,.3,lt),wi=b.clone().invert().multiply(C).slerp(dn.q,ki);ae.set(0,0,Cn).lerp(dn.pos,be(.32,1,lt)),ae.z+=7.6,u.position.add(ae.applyQuaternion(b)),u.quaternion.copy(b).multiply(wi),u.fov=Dt(u.fov,40,lt);let Es=Dt(Hc*(1-bs),Ne>.5?0:.145,be(.35,1,lt)),Qs=Dt(kc*(1-bs),Ne>.5?.13:.02,be(.35,1,lt));u.setViewOffset(B.w,B.h,-Es*B.w,Qs*B.h,B.w,B.h),u.updateProjectionMatrix(),K.win.color.setRGB(...re.h).lerp(Le,.35)}if(dt){let te=dt;te.yaw+=(te.ty-te.yaw)*(1-Math.exp(-P*9)),te.pit+=(te.tp-te.pit)*(1-Math.exp(-P*9)),te.dist+=(te.td-te.dist)*(1-Math.exp(-P*7)),u.clearViewOffset(),u.fov=38;let lt=te.dist*(1+At((1.2-u.aspect)/.7)*.9);u.position.set(Math.sin(te.yaw)*Math.cos(te.pit)*lt,Math.max(.9,ye[1]+Math.sin(te.pit)*lt),-Math.cos(te.yaw)*Math.cos(te.pit)*lt),u.lookAt(0,ye[1]+.4,-1),u.updateProjectionMatrix()}if(nt.k>5e-4){let te=nt.i?-1:1,lt=1+Ne*.95,dn=C.copy(u.quaternion),ki=u.fov;O.updateMatrixWorld(!0);let Cn=L.G.localToWorld(new N(5.75*te+te*(5.6+nt.t*.25)*lt,-.95,-5.1-(7.2-nt.t*.35)*lt)),bs=L.G.localToWorld(new N(5.75*te,-2.05,-2.9));Cn.y=Math.max(1.1,Cn.y);let wi=u.position.clone();u.position.copy(Cn),u.lookAt(bs);let Es=u.quaternion.clone();if(u.position.lerpVectors(wi,Cn,nt.k),wi.z>O.position.z){let Vn=Math.sin(nt.k*Math.PI);u.position.x+=te*9*Vn,u.position.y=Math.max(1.1,u.position.y-1.5*Vn)}u.quaternion.copy(dn).slerp(Es,nt.k);let Qs=nt.shake*.09;u.position.x+=Math.sin(ue*61)*Qs,u.position.y+=Math.sin(ue*73)*Qs,u.fov=Dt(ki,40,nt.k),u.view?.enabled&&u.setViewOffset(B.w,B.h,u.view.offsetX*(1-nt.k),u.view.offsetY*(1-nt.k)+Ne*.1*B.h*nt.k,B.w,B.h),u.updateProjectionMatrix()}if(u.updateMatrixWorld(!0),window.__cam){let te=window.__cam;u.clearViewOffset(),u.fov=te[6]||30,u.position.set(te[0],ye[1]+te[1],te[2]),u.lookAt(te[3],ye[1]+te[4],te[5]),u.updateProjectionMatrix(),u.updateMatrixWorld(!0)}y.uCam.value.copy(u.position),y.uInvP.value.copy(u.projectionMatrixInverse),y.uCamW.value.copy(u.matrixWorld),x.position.copy(u.position),$p(P,ye);let om=be(-.5,3,re.e)*(re.st>.9?.5:1);V.position.copy(O.position).addScaledVector(y.uSun.value,60),V.target.position.copy(O.position),V.color.setRGB(...re.s),V.intensity=re.i*1.25*om,y.uAmb.value+=Xr,ie.position.copy(u.position).add(ze.set(-10,26,0)),ie.target.position.copy(O.position);{let te=1-be(.18,.26,Fe);ie.color.set(te>.01?"#ffe6cc":"#9db8ff"),ie.intensity=Math.max(te*1.15,re.st*1.7*be(.78,.86,Fe))}let am=be(500,820,ye[1])*(1-be(.76,.84,Fe));if(y.uBelow.value.set(...re.h).lerp(ze.set(...re.m),.3).multiplyScalar(Dt(.12,.62,am)),Math.abs(Fe-Oe)>.008){let te=je;je=_t.fromScene(R,0,.1,100),M.environment=je.texture,te?.dispose(),Oe=Fe}M.environmentIntensity=re.am*1.05,O.updateMatrixWorld(!0),H.uShipI.value.copy(O.matrixWorld).invert();let lm=Math.max(re.st,.25);L.M.body.emissiveIntensity=Dt(0,1.7,be(.02,.5,re.st))*(Xt<5?Dt(6,1,be(1.2,4,Xt)):1),k.material.uniforms.uGain.value=Dt(.35,1,lm)*(Xt<5?(Xt<2.15?0:Xt<2.24?1.8:Xt<2.33?.1:Dt(1.9,1,At((Xt-2.33)*1.6)))*Dt(3.2,1,be(1.2,4,Xt)):1),k.material.uniforms.uBeam.value=1-be(.27,.33,Fe)+be(.85,.875,Fe),k.material.uniforms.uTime.value=_e.material.uniforms.uTime.value=ue;let jr=ye[1]<760||Fe>.78;F.visible=jr,F.position.set(u.position.x,0,u.position.z),I.uGo.value=Ft,J.position.z=Ft,J.visible=jr,A.value=1-be(110,430,ye[1]);{Je.G.visible=jr&&(Fe<.3||Fe>.86),Je.G.position.z=Ft+(Fe<.5?330:-17130);let te=Math.max(.12,be(0,.5,re.st));Je.lit.forEach(lt=>{lt.emissiveIntensity=lt.userData.k*te*(Xt<5?(Xt<.8?0:Xt<.88?.7:Xt<.97?.15:1)*X*.8:1)}),Je.P.material.uniforms.uGain.value=te}J.material.uniforms.uGain.value=Dt(.25,1.1,be(0,.6,re.st))*X,I.uLand.value=(1-be(6,26,ye[1]))*Dt(.2,1,re.st);let Ks=Fe<.5,Jh=Ks?11400:0,Ss=dt?ye[1]<700?Math.max(.12,re.st):0:Ks?.55*(1-be(.3,.36,Fe)):be(.77,.84,Fe);I.uCityG.value=Ss,I.uCityZ.value=Jh,_e.visible=Ss>.01;let Gc=be(.963,.998,Fe);de.uMorph.value=Gc;let cm=Dt(1,.62,Ne);de.uMS.value=54*cm,de.uMP.value.set(Dt(12,0,Ne),Dt(47,62,Ne),-150-Ft),_e.position.z=$.o.position.z=he.position.z=Ft+Jh,$.o.visible=Ss>(Ks?.3:.01),$.o.scale.y=Ks?.36:1,he.visible=!Ks&&Ss>.01,$.o.material.uniforms.uK.value=Math.max(.12,re.st)*(Ks?.9:1.25)*Math.min(1,Ss*2),he.material.uniforms.uGain.value=Ss,he.material.uniforms.uTime.value=ue;{let te=G.m.uniforms;te.uK.value=be(830,985,ye[1])*(1-.55*re.st),G.G.visible=te.uK.value>.01,te.uTime.value=ue,te.uCol.value.set(...re.h).multiplyScalar(1.05).addScaledVector(ze.set(...re.s),Math.min(re.i,3)*.42).addScaledVector(ze.set(...re.m),.22)}H.uFlex.value=Dt(-.24,.66,be(.15,.2,Fe)*(1-be(.951,.963,Fe)))+.3*be(.192,.204,Fe)*(1-be(.206,.235,Fe))-(ue-Bi<3?.34*Math.exp(-(ue-Bi)*2.6)*Math.sin((ue-Bi)*8.5):0)+Math.sin(ue*1.3)*.03*Wt+Math.sin(ue*37)*.012*At(ne/72)*(1-Wt),_e.material.uniforms.uGain.value=Ss*5;let $h=be(.33,.4,Fe)*(1-be(.74,.8,Fe));if(Re.uniforms.uShade.value.set((1-Ne)*Math.max(.48,$h*.86),0,Ne*Math.max(.5,$h*.9)),Gc>.5){$t.setFromCamera(ze.set(Lt.x,Lt.y,.5),u);let te=(-150-$t.ray.origin.z)/$t.ray.direction.z;de.uPtr.value.set($t.ray.origin.x+$t.ray.direction.x*te,$t.ray.origin.y+$t.ray.direction.y*te,Lt.on*be(.9,1,Gc))}else de.uPtr.value.z=0;w+=P*Dt(4,42,Wt);let gn=ge.uniforms;gn.uOff.value.set(900,-Ft-w);let la=be(.3,.4,Fe)*(1-be(.79,.87,Fe));gn.uCov.value=Dt(Dt(.5,.41,be(.8,.9,Fe)),.74,la)-be(.95,1,Fe)*.1,gn.uB.value=Dt(330,430,la),gn.uT.value=Dt(760,985,la),gn.uSig.value=Dt(.022,.032,la),gn.uPlane.value.copy(O.position),gn.uCity.value=be(.78,.85,Fe)*.22,gn.uFrame.value=Y++%64;for(let te of["uB","uT","uCov","uSig","uFrame"])H[te].value=gn[te].value;H.uOff.value.copy(gn.uOff.value),H.uLowG.value=jr?1:0,tt.uniforms.uFog.value=Dt(75e-6,6e-5,be(.8,.9,Fe));let hi=-1,ca=Math.tan(u.fov*Math.PI/360),ua=ca*u.aspect;if(et.forEach((te,lt)=>{let[dn,ki]=Uy[lt],Cn=(Fe-dn)/(ki-dn),bs=Cn>0&&Cn<1&&!dt;if(te.G.visible=bs,!bs)return;hi=lt;let wi=1-Math.pow(1-At(Cn/.36),3),Es=Math.pow(At((Cn-.68)/.32),2.6),Qs=(Cn-.36)*.5,Vn=lt===2,ha=Ne>.5?(Vn?4.5:6.2)/(ua*2*.92):Math.max((Vn?5.6:4.1)/(ca*2*.8),(Vn?3.4:5.9)/(ua*2*.5)),Vc=-(ha+(1-wi)*150-Es*(ha+2)-Qs*.5),um=Ne>.5?0:ua*ha*(Vn?.42:.405),hm=Ne>.5?ca*ha*(Vn?.3:.34):0;te.G.position.set(um+Es*4.6+(1-wi)*16-Hc*2*ua*-Vc,hm-(1-wi)*9+Math.sin(ue*.8+lt)*.035-kc*2*ca*-Vc,Vc),te.G.rotation.set(-Lt.sy*.1+Math.sin(ue*.5+lt)*.012,(Ne>.5?0:-.24)-(1-wi)*.7+Lt.sx*.16+Math.sin(ue*.43+lt*2)*.016-Es*.5,(1-wi)*.22),te.u.uClear.value=be(.2,.5,Cn)*(Si?1.3:[.98,.98,1.12][lt]);let dm=u.matrixWorldInverse;if(te.u.uSunV.value.copy(y.uSun.value).transformDirection(dm),te.u.uSunCol.value.set(...re.s).multiplyScalar(re.i*.4),te.u.uSkyC.value.set(...re.m).multiplyScalar(.5).addScaledVector(ze.set(...re.h),.55).multiplyScalar(re.am),te.u.uGainW.value=1.06/re.x,lt===1){let jh=At((Cn-.3)/.42)*2.999,Wc=Math.floor(jh);te.u.uA.value=$e[Wc],te.u.uA2.value=$e[Wc+1],te.u.uX.value=be(.25,.75,jh-Wc)}}),hi!==Ce){Ce=hi;let te=Se.image;hi===0?te.play().catch(()=>{}):te.pause()}if(hi===0&&Ue&&Ue.readyState>2&&!Ue.paused&&(et[0].u.uA.value=Se),hi>=0&&Lt.on&&!Si){$t.setFromCamera(ze.set(Lt.x,Lt.y,.5),u);let te=$t.intersectObject(et[hi].pane)[0];te?et[hi].wipeAt(te.uv):et[hi].lift()}(Ye+=P)>.12&&(Ye=0,hi>=0&&et[hi].regrow()),m.info.reset();let Kh=jr?1-be(20,90,ye[1]):0;if(I.uReflA.value=Kh,Kh>.01){at.copy(u,!1),at.position.set(u.position.x,-u.position.y,u.position.z),at.up.set(0,-1,0);let te=u.getWorldDirection(ze);Ie.copy(at.position).add(ot.set(te.x,-te.y,te.z)),at.up.set(0,1,0),at.lookAt(Ie),at.updateMatrixWorld(!0),at.projectionMatrix.copy(u.projectionMatrix),at.projectionMatrixInverse.copy(u.projectionMatrixInverse),I.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(at.projectionMatrix).multiply(at.matrixWorldInverse),F.visible=!1,x.position.copy(at.position),m.setRenderTarget(B.rf),m.clear(),m.render(M,at),F.visible=!0,Ae.copy(y.uCamW.value),y.uCam.value.copy(at.position),y.uCamW.value.copy(at.matrixWorld),gn.uDepth.value=B.rf.depthTexture,gn.uSteps.value=26,gn.uRes.value.set(B.rc.width,B.rc.height),it(ge,B.rc),st.uniforms.uT0.value=B.rc.textures[0],it(st,B.rf),y.uCam.value.copy(u.position),y.uCamW.value.copy(Ae),x.position.copy(u.position),m.shadowMap.autoUpdate=!1}m.setRenderTarget(B.s),m.clear(),m.render(M,u),m.shadowMap.autoUpdate=!0,gn.uDepth.value=B.s.depthTexture,gn.uSteps.value=B.steps,gn.uRes.value.set(B.cw,B.ch),it(ge,B.c);let js=Gt.uniforms;js.uCur.value=B.c.textures[0],js.uDist.value=B.c.textures[1],js.uHist.value=B.h0.texture,js.uDOff.value.set(gn.uOff.value.x-z.x,gn.uOff.value.y-z.y),js.uPrevVP.value.copy(j),js.uKeep.value=B.fresh?0:.9,B.fresh=!1,it(Gt,B.h1),[B.h0,B.h1]=[B.h1,B.h0],z.copy(gn.uOff.value),j.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),tt.uniforms.uScene.value=B.s.texture,tt.uniforms.uDepth.value=B.s.depthTexture,tt.uniforms.uCloud.value=B.h0.texture,it(tt,B.m),ce.U.uDepth.value=B.s.depthTexture,ce.U.uH.value=B.h,we.U.uDepth.value=B.s.depthTexture,(ce.G.visible||G.G.visible||we.o.visible)&&(G.G.position.copy(O.position),G.G.rotation.set(0,0,O.rotation.z),G.m.uniforms.uDepth.value=B.s.depthTexture,m.setRenderTarget(B.m),m.render(ee,u));let Hi=B.m;B.d.forEach((te,lt)=>{se.uniforms.uT0.value=Hi.texture,se.uniforms.uE.value.set(1/Hi.width,1/Hi.height),se.uniforms.uFirst.value=lt?0:1,it(se,te),Hi=te});for(let te=4;te>=0;te--)oe.uniforms.uT0.value=Hi.texture,oe.uniforms.uT1.value=B.d[te].texture,oe.uniforms.uE.value.set(1/Hi.width,1/Hi.height),it(oe,B.u[te]),Hi=B.u[te];let Jn=Re.uniforms;Jn.uT0.value=B.m.texture,Jn.uBloom.value=Hi.texture,Jn.uExp.value=re.x,Jn.uTime.value=ue,Jn.uRush.value=At(Math.abs(bi)*.3,0,.022),Jn.uIn.value=be(0,1,Z)*(Xt<5?Dt(.1,1,be(1.2,4,Xt)):1),Jn.uRes.value.set(B.w,B.h);{let te=ye[1],lt=K.G.visible||dt?0:1,dn=be(300,420,te)*(1-be(800,990,te))*lt;Jn.uAir.value.set(dn*.85,Math.max(be(430,640,te)*(1-be(.355,.425,Fe))*be(.25,.3,Fe),be(.812,.835,Fe)*(1-be(.86,.885,Fe)))*lt,Math.exp(-Math.pow((te-655)/55,2))*.42*lt,0),Jn.uAirC.value.set(...re.h).multiplyScalar(.42).addScaledVector(ze.set(...re.m),.42).addScaledVector(ze.set(...re.s),Math.min(re.i,3)*.1)}{Ie.copy(y.uSun.value).multiplyScalar(9e3).add(u.position).project(u);let te=u.getWorldDirection(ze).dot(y.uSun.value),lt=Math.max(Math.abs(Ie.x),Math.abs(Ie.y));Jn.uRays.value.set(Ie.x*.5+.5,Ie.y*.5+.5,te>.05&&re.st<.9?.17*(1-be(1,1.9,lt))*Dt(1,.35,ns):0),Jn.uRayC.value.set(...re.s)}dt?Jn.uShade.value.set(0,0,0):aa&&Jn.uShade.value.multiplyScalar(Dt(1,Ne>.5?.72:.62,ns)),it(Re,null)}let Pc=sn("#laptop"),Kp=[[-1,1],[1,-1]].map(P=>new N(P[0]*ln.w/2,P[1]*ln.h/2,0)),ci=null,Ic=!1;function jp(){if(!ci&&Kt>.02&&Kt<1&&!Ys.has("test")&&(ci=document.createElement("iframe"),ci.title="Deskliner, the real app",ci.src=Cc("../live/laptop.html?v=2"),ci.addEventListener("load",()=>{setTimeout(()=>{Ic=!0},900),ci.contentWindow.addEventListener("wheel",P=>{P.preventDefault(),Hn.dispatchEvent(new WheelEvent("wheel",{deltaY:P.deltaY,deltaMode:P.deltaMode,cancelable:!0,bubbles:!0}))},{passive:!1})}),Pc.prepend(ci)),ci&&Math.abs(en-.6)>.16&&(ci.remove(),ci=null,Ic=!1),Pc.classList.toggle("on",Ic&&Kt>.425&&Kt<.695&&!dt),Kt>.3&&Kt<.85){let[P,W]=Kp.map(re=>re.clone().applyMatrix4(K.scr.matrixWorld).project(u)),X=Hn.clientWidth,Te=Hn.clientHeight;Pc.style.transform=`translate(${((P.x*.5+.5)*X).toFixed(1)}px,${((.5-P.y*.5)*Te).toFixed(1)}px) scale(${((W.x-P.x)*.5*X/1280).toFixed(5)})`}}sn("#startform").addEventListener("submit",P=>{P.preventDefault();let W=sn("#task").value.trim()||"Finish chapter 4";sn("#task").blur(),ci?.contentWindow.takeoff?.(W),sn("#startnote").textContent="You are off, sped up for this test. In the app it takes exactly your focus time."});let Ph="ABCDEFGHJKLMNOPRSTUVYZ";document.querySelectorAll("main h1, main h2").forEach(P=>{P.setAttribute("aria-label",P.innerHTML.replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"").replace(/&nbsp;|\s+/g," ").replace(/&rsquo;/g,"\u2019").trim());let W=document.createTreeWalker(P,NodeFilter.SHOW_TEXT),X=[];for(;W.nextNode();)X.push(W.currentNode);for(let Be of X){let Ne=document.createDocumentFragment();Be.textContent.split(/(\s+)/).forEach(He=>{if(!He.trim()){He&&Ne.append(" ");return}let vt=document.createElement("span");vt.className="fw",vt.setAttribute("aria-hidden","true");for(let Ft of He){let Wt=document.createElement("i");Wt.textContent=Wt.dataset.c=Ft,vt.append(Wt)}Ne.append(vt)}),Be.replaceWith(Ne)}let Te=parseFloat(getComputedStyle(P).fontSize),re=[...P.querySelectorAll("i")],ye=re.map(Be=>Be.getBoundingClientRect().width/Te);re.forEach((Be,Ne)=>{Be.style.width=ye[Ne].toFixed(4)+"em"}),P._c=re});function Ih(P){if(!P?._c)return;let W=P._id=(P._id||0)+1;P._c.forEach((X,Te)=>{let re=3+Te*7%3;X.classList.add("off");let ye=()=>{P._id===W&&(X.classList.remove("off","fp"),X.offsetWidth,X.classList.add("fp"),re-- >0?(X.textContent=X.dataset.c.toUpperCase()===X.dataset.c?Ph[Math.random()*22|0]:Ph[Math.random()*22|0].toLowerCase(),setTimeout(ye,62)):X.textContent=X.dataset.c)};setTimeout(ye,30+Te*26)})}function Lc(){for(let X of Wr){let Te=X.cab?Kt:Fe,re=!dt&&(X.cab?Kt>X.a&&Kt<X.b:(Kt<=.02||Kt>=.98)&&Fe>=X.a&&Fe<=X.b),ye=X.cab?.07:.016;if(re!==X.on&&(X.el.classList.toggle("on",re),X.on=re,re&&!yn.classList.contains("boot")&&Ih(X.el.querySelector("h1,h2"))),re){let Be=X.a<=0?1:be(X.a,X.a+ye,Te),Ne=X.b>=1?1:1-be(X.b-ye,X.b,Te);X.el.style.opacity=Math.min(Be,Ne).toFixed(3),X.el.style.setProperty("--y",((1-Be)*46-(1-Ne)*46).toFixed(1)+"px")}}let P=Math.round(At((Hp(Fe)[1]-kn)/1036,0,1)*3400)*10;na.textContent=P<30?"On the ground":P.toLocaleString("en-US")+" ft",ia.style.transform=`scaleX(${en.toFixed(4)})`;let W=0;ts.forEach((X,Te)=>{en>=li(X)-.035&&(W=Te)}),jp(),ts.forEach((X,Te)=>{Te===W?X.setAttribute("aria-current","step"):X.removeAttribute("aria-current")})}Zs(.016,en);{let P=[];M.traverse(X=>{X.visible||P.push(X)}),u.traverse(X=>{!X.visible&&!P.includes(X)&&P.push(X)});let W=[];P.forEach(X=>{X.visible=!0}),M.traverse(X=>{X.frustumCulled&&(W.push(X),X.frustumCulled=!1)}),await m.compileAsync(M,u),m.setRenderTarget(B.s),m.render(M,u),G.G.visible=ce.G.visible=!0,await m.compileAsync(ee,u),m.setRenderTarget(B.m),m.render(ee,u),ce.G.visible=!1,P.forEach(X=>{X.visible=!1}),W.forEach(X=>{X.frustumCulled=!0}),B.fresh=!0,Z=0}if(n(),Ys.has("test")){window.__w={async at(P,W=3){Fe=P<0?_s:P,bi=0,en=P<0?ys-Oi*.55-(kr-ys+Oi*1.1)*P:wh(P),Z=1,B.fresh=!0;{let X=en;for(let Te=0;Te<W;Te++)Zs(Te?.016:.001,X)}return Lc(),ea.finish(),m.info.render.triangles},set lv(P){D=P,Pe()},photo(P){dt=P&&{p:.45,sky:.45,yaw:0,pit:.1,dist:42,...P,ty:P.yaw??0,tp:P.pit??.1,td:P.dist??42}},setT(P){ue=P},get cam(){return u},get sp(){return en},engine(P){Ch(P)},en:nt,boot(P){Xt=P},touch(){Bi=ue},repaint:Ah,get fx(){return{li:On,bt:qt,en:nt.on,fl:Vt.w}},spot(P){let W=P==="mark"?new N(de.uMP.value.x,de.uMP.value.y,-150):new oi().setFromObject(L.touchable[5]).getCenter(new N);return W.project(u),[(W.x+1)/2*innerWidth,(1-W.y)/2*innerHeight]},burst(){qt=0},bolt(P,W){$t.setFromCamera(new N(P,W,.5),u),Rh($t.ray.direction)},step(P,W){en=P,Zs(W??.016,P)},get p(){return Fe},W:et,ptr:Lt},i.classList.add("gone"),Bt.start();return}let Zr=sn("#photo"),Lh={runway:0,climb:.29,clouds:.5,city:.872},Jr=sn("#photonote"),Dh=null,Nh=P=>{dt.p=Lh[P.dataset.place],B.fresh=!0,Zr.querySelectorAll("[data-place]").forEach(W=>W.setAttribute("aria-pressed",W===P))};function Qp(P){Dh=P.currentTarget,dt={p:Lh.clouds,sky:.735,yaw:2.7,pit:.12,dist:48,ty:2.25,tp:.1,td:40,busy:!1},sn("#sky3").value=73.5,Jr.textContent="";let W=Zr.querySelector("[data-place=clouds]");Nh(W),yn.classList.add("photo"),Zr.hidden=!1,Bt.stop(),W.focus({preventScroll:!0})}function Fh(){dt=null,B.fresh=!0,yn.classList.remove("photo"),Zr.hidden=!0,Bt.start(),setTimeout(()=>Dh?.focus({preventScroll:!0}),120)}document.querySelectorAll(".photo-open").forEach(P=>P.addEventListener("click",Qp)),sn("#photoX").addEventListener("click",Fh),Zr.querySelectorAll("[data-place]").forEach(P=>P.addEventListener("click",()=>Nh(P))),sn("#sky3").addEventListener("input",P=>{dt.sky=P.target.value/100});let Js=sn("#photopad"),$s=new Map,$r=0,Dc=()=>{dt.tp=At(dt.tp,-.32,1.25),dt.td=At(dt.td,22,95)},Uh=P=>{$s.delete(P.pointerId),$r=0};Js.addEventListener("pointerdown",P=>{Js.setPointerCapture(P.pointerId),$s.set(P.pointerId,[P.clientX,P.clientY]),$r=0,dt.moved=!1,dt.x0=P.clientX,dt.y0=P.clientY}),Js.addEventListener("pointerup",Uh),Js.addEventListener("pointercancel",Uh),Js.addEventListener("pointermove",P=>{let W=$s.get(P.pointerId);if(!(!W||!dt)){if(Math.hypot(P.clientX-dt.x0,P.clientY-dt.y0)>6&&(dt.moved=!0),$s.set(P.pointerId,[P.clientX,P.clientY]),$s.size>1){let[X,Te]=[...$s.values()],re=Math.hypot(X[0]-Te[0],X[1]-Te[1]);$r&&(dt.td*=$r/re),$r=re}else dt.ty+=(P.clientX-W[0])*.0052,dt.tp+=(P.clientY-W[1])*.004;Dc()}}),Js.addEventListener("wheel",P=>{P.preventDefault(),dt&&(dt.td*=1+At(P.deltaY,-120,120)*.0012,Dc())},{passive:!1}),addEventListener("keydown",P=>{if(!dt||dt.busy)return;if(P.key==="Escape")return Fh();if(P.target.id==="sky3")return;let W={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[P.key];W&&(P.preventDefault(),dt.ty+=W[0],dt.tp+=W[1],Dc())});let em="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z";async function Oh(P,W,X){if(dt.busy)return;dt.busy=!0,Jr.textContent="Taking your photo",await new Promise(vt=>setTimeout(vt,50)),Pe(P,W),B.fresh=!0;for(let vt=0;vt<26;vt++)Zs(.012,0);let Te=document.createElement("canvas");Te.width=P,Te.height=W;let re=Te.getContext("2d");re.drawImage(Hn,0,0,P,W);let ye=Math.min(P,W)*.034;re.fillStyle="#f3a93a",re.save(),re.translate(ye*1.5,W-ye*2.5),re.scale(ye/24,ye/24),re.fill(new Path2D(em)),re.restore(),re.fillStyle="rgba(255,255,255,.94)",re.font=`400 ${ye*.95}px "Bodoni Moda", serif`,re.textBaseline="middle",re.fillText("Deskliner",ye*2.75,W-ye*1.98),Pe(),B.fresh=!0,dt.busy=!1;let Be=await new Promise(vt=>Te.toBlob(vt,"image/jpeg",.94)),Ne=new File([Be],X,{type:"image/jpeg"});if(Si&&navigator.canShare?.({files:[Ne]}))try{await navigator.share({files:[Ne]}),Jr.textContent="Shared.";return}catch(vt){if(vt.name==="AbortError"){Jr.textContent="";return}}let He=document.createElement("a");He.href=URL.createObjectURL(Be),He.download=X,He.click(),setTimeout(()=>URL.revokeObjectURL(He.href),8e3),Jr.textContent="Saved in your downloads."}sn("#shotwide").addEventListener("click",()=>Oh(Si?1920:2560,Si?1080:1440,"deskliner-wallpaper.jpg")),sn("#shottall").addEventListener("click",()=>Oh(1170,2532,"deskliner-phone.jpg"));let Rt=null,ra={c:0,p:0},ui=(P,W,X,Te)=>{let re=Rt.a.createOscillator(),ye=Rt.a.createGain(),Be=Rt.a.currentTime+W;re.frequency.value=P,ye.gain.setValueAtTime(0,Be),ye.gain.linearRampToValueAtTime(Te,Be+.02),ye.gain.exponentialRampToValueAtTime(8e-4,Be+X),re.connect(ye).connect(Rt.out),re.start(Be),re.stop(Be+X)},tm=()=>{let P=Rt.a.createBufferSource(),W=Rt.a.createBiquadFilter(),X=Rt.a.createGain(),Te=Rt.a.currentTime;P.buffer=Rt.b,W.type="bandpass",W.frequency.setValueAtTime(2300,Te),W.frequency.exponentialRampToValueAtTime(900,Te+.4),W.Q.value=5,X.gain.setValueAtTime(2.6,Te),X.gain.exponentialRampToValueAtTime(.001,Te+.5),P.connect(W).connect(X).connect(Rt.out),P.start(Te,1,.6)},Nc=sn("#sound");Nc.addEventListener("click",()=>{if(!Rt){let P=new AudioContext,W=P.createBuffer(1,P.sampleRate*4,P.sampleRate),X=W.getChannelData(0),Te=0;for(let He=0;He<X.length;He++)Te=Te*.97+(Math.random()*2-1)*.03,X[He]=Te*6;let re=(He,vt,Ft)=>{let Wt=P.createBufferSource();Wt.buffer=W,Wt.loop=!0;let En=P.createBiquadFilter();En.type=He,En.frequency.value=vt;let on=P.createGain();return on.gain.value=Ft,Wt.connect(En).connect(on),Wt.start(0,Math.random()*3),{F:En,G:on}},ye=P.createGain();ye.gain.value=0,ye.connect(P.destination);let Be=re("lowpass",160,.5),Ne=re("bandpass",700,.1);Be.G.connect(ye),Ne.G.connect(ye),Rt={a:P,b:W,out:ye,eng:Be,wind:Ne,on:!1}}Rt.on=!Rt.on,Rt.a.resume(),Rt.out.gain.setTargetAtTime(Rt.on?.5:0,Rt.a.currentTime,.4),Nc.setAttribute("aria-pressed",Rt.on),Nc.textContent=Rt.on?"Sound on":"Sound off"}),Hn.addEventListener("webglcontextlost",P=>{P.preventDefault(),m.setAnimationLoop(null),yn.classList.remove("gl"),yn.classList.add("flat")}),Bn=(P,W)=>{if(!Rt?.on)return;let X=Rt.a,Te=X.currentTime;if(P==="thunder"){let re=Math.min(1.6,W/1500),ye=X.createBufferSource(),Be=X.createBiquadFilter(),Ne=X.createGain();ye.buffer=Rt.b,Be.type="lowpass",Be.frequency.setValueAtTime(900,Te+re),Be.frequency.exponentialRampToValueAtTime(70,Te+re+2.6),Ne.gain.setValueAtTime(0,Te),Ne.gain.setValueAtTime(2.6,Te+re),Ne.gain.linearRampToValueAtTime(1.2,Te+re+.3),Ne.gain.linearRampToValueAtTime(1.9,Te+re+.55),Ne.gain.exponentialRampToValueAtTime(.002,Te+re+3),ye.connect(Be).connect(Ne).connect(Rt.out),ye.start(Te+re,0,3.2)}else if(P==="paint")[523,659,784,1047,1319].forEach((re,ye)=>ui(re,ye*.24,.5,.06));else for(let re=0;re<16;re++)ui(700+Math.random()*2600,.05+Math.random()*1.1,.12,.05);P==="burst"&&ui(60,0,.7,.9)},zt=()=>{if(!Rt?.on)return;let P=Rt.a,W=P.currentTime,X=P.createOscillator(),Te=P.createOscillator(),re=P.createGain(),ye=P.createBiquadFilter();X.type="sawtooth",Te.type="triangle";for(let[vt,Ft]of[[X,1],[Te,2.01]])vt.frequency.setValueAtTime(48*Ft,W),vt.frequency.exponentialRampToValueAtTime(410*Ft,W+3.3),vt.frequency.exponentialRampToValueAtTime(520*Ft,W+3.9),vt.frequency.exponentialRampToValueAtTime(70*Ft,W+6),vt.connect(ye),vt.start(W),vt.stop(W+6.2);ye.type="lowpass",ye.frequency.setValueAtTime(260,W),ye.frequency.exponentialRampToValueAtTime(2600,W+3.6),ye.frequency.exponentialRampToValueAtTime(200,W+6),re.gain.setValueAtTime(1e-4,W),re.gain.exponentialRampToValueAtTime(.13,W+1.2),re.gain.linearRampToValueAtTime(.2,W+3.8),re.gain.exponentialRampToValueAtTime(5e-4,W+6.1),ye.connect(re).connect(Rt.out),ui(150,.78,.25,.3),ui(210,1.5,.2,.2),ui(120,3.82,.2,.5);let Be=P.createBufferSource(),Ne=P.createBiquadFilter(),He=P.createGain();Be.buffer=Rt.b,Ne.type="lowpass",Ne.frequency.setValueAtTime(2400,W+3.92),Ne.frequency.exponentialRampToValueAtTime(110,W+6),He.gain.setValueAtTime(0,W),He.gain.setValueAtTime(3.4,W+3.92),He.gain.exponentialRampToValueAtTime(.002,W+6.1),Be.connect(Ne).connect(He).connect(Rt.out),Be.start(W+3.9,.5,2.4),ui(44,3.92,1.5,1.6)};{let P=0;Ei=()=>{Rt?.on&&ui([392,440,523,587,659][P++%5]*2,0,.22,.035)}}if(window.__lenis=Bt,en<.004&&!Ys.has("nointro")){Xt=0,yn.classList.add("boot");for(let P of["wheel","keydown","pointerdown","touchstart"])addEventListener(P,()=>{sa=6},{once:!0,passive:!0})}Zs(.016,en),Lc(),await new Promise(P=>setTimeout(P,60)),i.classList.add("gone"),Bt.start();let Bh="",zh=performance.now(),Fc=0,Hh=0,kh=0,Kr=0,Gh=D,Uc=!1;Se.image.load(),m.setAnimationLoop(P=>{let W=P-zh;zh=P;let X=At(W/1e3,.001,.05);if(Bt.raf(P),dt?.busy)return;let Te=Kt,re=Fe;ta.classList.toggle("solid",scrollY>Gn.offsetHeight-90);{let ye=(1-be(0,innerHeight*.42,scrollY-Ms())).toFixed(3);ye!==Bh&&(Bh=ye,yn.style.setProperty("--out",ye),yn.classList.toggle("past",ye<.02))}if(Zs(X,Gr()),Lc(),ra.c=Te,ra.p=re,Rt?.on){ra.c<.3&&Kt>=.3&&Kt<.6&&(ui(784,0,1.5,.2),ui(622,.42,1.8,.18)),ra.p<.952&&Fe>=.952&&Fe<.97&&(tm(),ui(52,.02,.7,.8));let ye=Rt.a.currentTime,Be=be(.07,.16,Fe)*(1-be(.93,1,Fe)*.7);Rt.eng.F.frequency.setTargetAtTime(110+Be*260+Math.abs(bi)*700,ye,.3),Rt.eng.G.gain.setTargetAtTime(.25+Be*.5,ye,.3),Rt.wind.G.gain.setTargetAtTime((be(.16,.3,Fe)*.22+Math.min(.3,Math.abs(bi)*2))*(1-ns*.7),ye,.3),Rt.eng.F.frequency.setTargetAtTime((110+Be*260+Math.abs(bi)*700)*(1-ns*.45),ye,.3)}if(kh++>50&&W<250&&!document.hidden&&(Fc+=W,++Hh===45)){let ye=Fc/45;if(Fc=Hh=0,Ys.has("q")||Uc)return;Kr&&ye>Kr*.88?(D=Gh,Pe(),Uc=!0):ye>22&&D<qe.length-1?(Kr||(Gh=D),Kr=ye,D++,Pe(),kh=0):Kr=0,yn.dataset.level=D+(Uc?" kept":"")}})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
